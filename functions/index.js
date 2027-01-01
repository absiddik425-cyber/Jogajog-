const {onCall, HttpsError} = require("firebase-functions/v2/https");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore, Timestamp} = require("firebase-admin/firestore");
const {Translate} = require("@google-cloud/translate").v2;

initializeApp();
const db = getFirestore();
const translator = new Translate({projectId: process.env.GCLOUD_PROJECT || "jogajog-social-b54fe"});

const REGION = "asia-south1";
const MONTHLY_LIMIT = 500000;
const DAILY_LIMIT = 25000;
const MAX_TEXT_CHARS = 5000;
const MAX_REQUESTS_PER_MINUTE = 8;
const LANGUAGES = new Set(["bn", "en", "zh-CN", "ur", "hi", "ar", "fr", "es", "pt", "de", "ru", "ja", "ko", "it", "tr", "id", "sw", "nl", "fa"]);

function utcKeys(now) {
  const iso = now.toISOString();
  return { month: iso.slice(0, 7), day: iso.slice(0, 10) };
}
function safeHash(value) {
  return require("crypto").createHash("sha256").update(value, "utf8").digest("hex");
}
function charCount(value) {
  return Array.from(value).length;
}

exports.translateText = onCall({
  region: REGION,
  maxInstances: 2,
  concurrency: 10,
  memory: "256MiB",
  timeoutSeconds: 30,
  enforceAppCheck: false
}, async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Please sign in before translating.");
  }

  const data = request.data || {};
  const text = typeof data.text === "string" ? data.text.trim() : "";
  const target = typeof data.targetLanguage === "string" ? data.targetLanguage : "";
  const source = typeof data.sourceLanguage === "string" ? data.sourceLanguage : "auto";

  if (!text) throw new HttpsError("invalid-argument", "Text is required.");
  if (charCount(text) > MAX_TEXT_CHARS) {
    throw new HttpsError("invalid-argument", "Text is longer than the 5,000 character limit.");
  }
  if (!LANGUAGES.has(target) || (source !== "auto" && !LANGUAGES.has(source))) {
    throw new HttpsError("invalid-argument", "Unsupported language.");
  }
  if (source === target) return {translatedText: text, cached: true, charactersCharged: 0};

  const uid = request.auth.uid;
  const now = new Date();
  const {month, day} = utcKeys(now);
  const count = charCount(text);
  const cacheId = safeHash([source, target, text].join("\u0000"));
  const cacheRef = db.collection("translationCache").doc(cacheId);
  const monthRef = db.collection("translationUsage").doc("month_" + month);
  const dayRef = db.collection("translationUsage").doc("day_" + day);
  const rateRef = db.collection("translationRateLimits").doc(uid);
  let cachedText = null;

  await db.runTransaction(async (tx) => {
    const [cacheSnap, monthSnap, daySnap, rateSnap] = await Promise.all([
      tx.get(cacheRef), tx.get(monthRef), tx.get(dayRef), tx.get(rateRef)
    ]);

    const rate = rateSnap.exists ? rateSnap.data() : {};
    const windowStart = rate.windowStart && rate.windowStart.toMillis
      ? rate.windowStart.toMillis() : 0;
    const activeWindow = now.getTime() - windowStart < 60000;
    const requests = activeWindow ? (rate.requests || 0) : 0;
    if (requests >= MAX_REQUESTS_PER_MINUTE) {
      throw new HttpsError("resource-exhausted", "Too many translation requests. Please wait one minute.");
    }
    tx.set(rateRef, {
      windowStart: activeWindow ? rate.windowStart : Timestamp.fromDate(now),
      requests: requests + 1,
      updatedAt: Timestamp.fromDate(now)
    }, {merge: true});

    if (cacheSnap.exists) {
      const cached = cacheSnap.data();
      if (cached.status === "complete" && cached.translatedText && cached.expiresAt?.toMillis?.() > now.getTime()) {
        cachedText = cached.translatedText;
        return;
      }
      if (cached.status === "pending" && cached.updatedAt?.toMillis?.() > now.getTime() - 120000) {
        throw new HttpsError("aborted", "This text is already being translated. Please retry shortly.");
      }
    }

    const monthUsed = monthSnap.exists ? (monthSnap.data().characters || 0) : 0;
    const dayUsed = daySnap.exists ? (daySnap.data().characters || 0) : 0;
    if (monthUsed + count > MONTHLY_LIMIT) {
      throw new HttpsError("resource-exhausted", "The monthly translation limit has been reached. Original text will remain available.");
    }
    if (dayUsed + count > DAILY_LIMIT) {
      throw new HttpsError("resource-exhausted", "The daily translation safety limit has been reached. Please try tomorrow.");
    }

    tx.set(monthRef, {characters: monthUsed + count, limit: MONTHLY_LIMIT, updatedAt: Timestamp.fromDate(now)}, {merge: true});
    tx.set(dayRef, {characters: dayUsed + count, limit: DAILY_LIMIT, updatedAt: Timestamp.fromDate(now)}, {merge: true});
    tx.set(cacheRef, {
      status: "pending",
      sourceLanguage: source,
      targetLanguage: target,
      characters: count,
      updatedAt: Timestamp.fromDate(now),
      expiresAt: Timestamp.fromMillis(now.getTime() + 30 * 24 * 60 * 60 * 1000)
    });
  });

  if (cachedText !== null) {
    return {translatedText: cachedText, cached: true, charactersCharged: 0};
  }

  let translatedText;
  try {
    const options = source === "auto" ? {} : {from: source};
    const [translated] = await translator.translate(text, target, options);
    translatedText = Array.isArray(translated) ? translated.join("") : String(translated || "");
    if (!translatedText) throw new Error("Translation provider returned an empty result.");
  } catch (error) {
    // Refund only when the translation provider itself failed. Once Google
    // returns a translation, keep the reserved characters charged even if
    // writing the cache fails; this prevents billing from exceeding the cap.
    await db.runTransaction(async (tx) => {
      const [monthSnap, daySnap, cacheSnap] = await Promise.all([
        tx.get(monthRef), tx.get(dayRef), tx.get(cacheRef)
      ]);
      if (monthSnap.exists) tx.set(monthRef, {
        characters: Math.max(0, (monthSnap.data().characters || 0) - count),
        updatedAt: Timestamp.fromDate(new Date())
      }, {merge: true});
      if (daySnap.exists) tx.set(dayRef, {
        characters: Math.max(0, (daySnap.data().characters || 0) - count),
        updatedAt: Timestamp.fromDate(new Date())
      }, {merge: true});
      if (cacheSnap.exists && cacheSnap.data().status === "pending") tx.delete(cacheRef);
    });
    console.error("Translation provider failed", {uid, target, error: error.message});
    throw new HttpsError("unavailable", "Translation is temporarily unavailable. The original text is unchanged.");
  }

  // Cache failures must never refund billable characters after Google has
  // already translated the text. Returning the result is still safe.
  try {
    await cacheRef.set({
      status: "complete",
      sourceLanguage: source,
      targetLanguage: target,
      translatedText,
      characters: count,
      updatedAt: Timestamp.fromDate(new Date()),
      expiresAt: Timestamp.fromMillis(Date.now() + 30 * 24 * 60 * 60 * 1000)
    }, {merge: true});
  } catch (cacheError) {
    console.error("Translation succeeded but cache write failed", {uid, target, error: cacheError.message});
  }
  return {translatedText, cached: false, charactersCharged: count};
});


const {getAuth} = require("firebase-admin/auth");
const {FieldValue} = require("firebase-admin/firestore");
exports.claimInitialAdmin = onCall({
 region: REGION, maxInstances: 1, concurrency: 1, memory: "256MiB",
 timeoutSeconds: 30, enforceAppCheck: false
}, async (request) => {
 if (!request.auth) throw new HttpsError("unauthenticated", "Please sign in.");
 const uid=request.auth.uid;
 const email=String(request.auth.token.email||"").trim().toLowerCase();
 if(email!=="siddikab01615281383@gmail.com") return {eligible:false,admin:false};
 if(request.auth.token.email_verified!==true) throw new HttpsError("failed-precondition","Verify the approved Admin email before activation.");
 const bootstrapRef=db.collection("system").doc("adminBootstrap");
 await db.runTransaction(async tx=>{
  const snap=await tx.get(bootstrapRef);
  if(!snap.exists) tx.create(bootstrapRef,{uid,email,role:"owner",claimedAt:FieldValue.serverTimestamp()});
  else if(snap.data().uid!==uid) throw new HttpsError("already-exists","The initial Admin account has already been assigned.");
 });
 const adminAuth=getAuth();
 const user=await adminAuth.getUser(uid);
 await adminAuth.setCustomUserClaims(uid,{...(user.customClaims||{}),admin:true,adminRole:"owner"});
 await db.collection("adminUsers").doc(uid).set({uid,email,role:"owner",updatedAt:FieldValue.serverTimestamp()},{merge:true});
 return {eligible:true,admin:true,role:"owner"};
});
