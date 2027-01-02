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


// Verified badges: grants are Admin-free only. Payment collection/gateway is
// intentionally not implemented in this release.
async function requireOwnerAdmin(request) {
  if (!request.auth) throw new HttpsError("unauthenticated", "Please sign in.");
  const uid = request.auth.uid;
  if (request.auth.token.admin !== true || request.auth.token.adminRole !== "owner") {
    throw new HttpsError("permission-denied", "Owner Admin permission is required.");
  }
  const adminSnap = await db.collection("adminUsers").doc(uid).get();
  if (!adminSnap.exists || adminSnap.data().role !== "owner") {
    throw new HttpsError("permission-denied", "The Owner Admin record is not active.");
  }
  return uid;
}

const BADGE_COLORS = new Set(["green", "yellow", "red"]);
const BADGE_REGION_OPTIONS = {
  region: REGION, maxInstances: 1, concurrency: 5, memory: "256MiB",
  timeoutSeconds: 30, enforceAppCheck: false
};

exports.grantVerifiedBadge = onCall(BADGE_REGION_OPTIONS, async (request) => {
  const adminUid = await requireOwnerAdmin(request);
  const data = request.data || {};
  const targetUid = typeof data.targetUid === "string" ? data.targetUid.trim() : "";
  const color = typeof data.color === "string" ? data.color : "";
  const reason = typeof data.reason === "string" ? data.reason.trim().slice(0, 250) : "";
  if (!targetUid || targetUid.length > 128) {
    throw new HttpsError("invalid-argument", "A valid target account is required.");
  }
  if (!BADGE_COLORS.has(color)) {
    throw new HttpsError("invalid-argument", "Choose green, yellow, or red.");
  }
  let expiresAt = null;
  if (data.expiresAt !== null && data.expiresAt !== undefined && data.expiresAt !== "") {
    const parsed = new Date(data.expiresAt);
    if (Number.isNaN(parsed.getTime()) || parsed.getTime() <= Date.now()) {
      throw new HttpsError("invalid-argument", "Expiry must be a future date.");
    }
    expiresAt = Timestamp.fromDate(parsed);
  }
  const target = await getAuth().getUser(targetUid).catch(() => null);
  if (!target) throw new HttpsError("not-found", "The selected account does not exist.");
  const badgeRef = db.collection("verifiedBadges").doc(targetUid);
  const adminRef = db.collection("verifiedBadgeAdmin").doc(targetUid);
  const auditRef = db.collection("verifiedBadgeAudit").doc();
  const now = Timestamp.now();
  let action = "granted";
  await db.runTransaction(async (tx) => {
    const [oldBadgeSnap, oldAdminSnap] = await Promise.all([tx.get(badgeRef), tx.get(adminRef)]);
    const oldMeta = oldAdminSnap.exists ? oldAdminSnap.data() : {};
    const oldBadge = oldBadgeSnap.exists ? oldBadgeSnap.data() : {};
    const oldExpiry = oldBadge.expiresAt && oldBadge.expiresAt.toMillis ? oldBadge.expiresAt.toMillis() : null;
    const wasActive = oldBadge.status === "active" && (!oldExpiry || oldExpiry > now.toMillis());
    action = wasActive ? "updated" : "granted";
    // Public document contains only the fields required to render the badge.
    tx.set(badgeRef, {uid: targetUid, color, status: "active", expiresAt, updatedAt: now});
    // Internal grant metadata is readable only by the Owner Admin and trusted functions.
    tx.set(adminRef, {
      uid: targetUid, color, status: "active",
      grantType: "admin_free", paymentStatus: "not_applicable",
      grantedBy: adminUid, grantedAt: wasActive && oldMeta.grantedAt ? oldMeta.grantedAt : now,
      createdAt: oldMeta.createdAt || now, updatedAt: now,
      expiresAt, reason, revokedBy: null, revokedAt: null, revokeReason: null
    });
    tx.create(auditRef, {
      action, uid: targetUid, color, grantType: "admin_free",
      paymentStatus: "not_applicable", actorUid: adminUid,
      reason, expiresAt, createdAt: now
    });
  });
  return {success: true, uid: targetUid, color, grantType: "admin_free", action};
});

exports.revokeVerifiedBadge = onCall(BADGE_REGION_OPTIONS, async (request) => {
  const adminUid = await requireOwnerAdmin(request);
  const data = request.data || {};
  const targetUid = typeof data.targetUid === "string" ? data.targetUid.trim() : "";
  const reason = typeof data.reason === "string" ? data.reason.trim().slice(0, 250) : "";
  if (!targetUid || targetUid.length > 128) {
    throw new HttpsError("invalid-argument", "A valid target account is required.");
  }
  const badgeRef = db.collection("verifiedBadges").doc(targetUid);
  const adminRef = db.collection("verifiedBadgeAdmin").doc(targetUid);
  const auditRef = db.collection("verifiedBadgeAudit").doc();
  const now = Timestamp.now();
  await db.runTransaction(async (tx) => {
    const [badgeSnap, adminSnap] = await Promise.all([tx.get(badgeRef), tx.get(adminRef)]);
    if (!badgeSnap.exists) throw new HttpsError("not-found", "No badge exists for this account.");
    const oldMeta = adminSnap.exists ? adminSnap.data() : {};
    if (badgeSnap.data().status !== "active") throw new HttpsError("failed-precondition", "This badge is already inactive.");
    tx.update(badgeRef, {status: "revoked", updatedAt: now});
    if (adminSnap.exists) tx.update(adminRef, {
      status: "revoked", revokedBy: adminUid, revokedAt: now,
      updatedAt: now, revokeReason: reason
    });
    tx.create(auditRef, {
      action: "revoked", uid: targetUid,
      color: badgeSnap.data().color || null,
      grantType: oldMeta.grantType || "admin_free",
      actorUid: adminUid, reason, createdAt: now
    });
  });
  return {success: true, uid: targetUid, action: "revoked"};
});

exports.listVerifiedBadges = onCall(BADGE_REGION_OPTIONS, async (request) => {
  await requireOwnerAdmin(request);
  const snap = await db.collection("verifiedBadgeAdmin").orderBy("updatedAt", "desc").limit(100).get();
  const items = snap.docs.map((d) => {
    const v = d.data();
    const expired = v.status === "active" && v.expiresAt && v.expiresAt.toDate && v.expiresAt.toDate().getTime() <= Date.now();
    return {
      uid: d.id,
      color: v.color || null,
      status: expired ? "expired" : (v.status || "inactive"),
      grantType: v.grantType || null,
      expiresAt: v.expiresAt && v.expiresAt.toDate ? v.expiresAt.toDate().toISOString() : null,
      updatedAt: v.updatedAt && v.updatedAt.toDate ? v.updatedAt.toDate().toISOString() : null
    };
  });
  return {items};
});

exports.listVerifiedBadgeAudit = onCall(BADGE_REGION_OPTIONS, async (request) => {
  await requireOwnerAdmin(request);
  const snap = await db.collection("verifiedBadgeAudit").orderBy("createdAt", "desc").limit(100).get();
  const items = snap.docs.map((d) => {
    const v = d.data();
    return {
      id: d.id,
      uid: v.uid || "",
      color: v.color || null,
      action: v.action || "updated",
      grantType: v.grantType || null,
      actorUid: v.actorUid || "",
      reason: v.reason || "",
      createdAt: v.createdAt && v.createdAt.toDate ? v.createdAt.toDate().toISOString() : null
    };
  });
  return {items};
});
