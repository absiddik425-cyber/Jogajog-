const {onCall,HttpsError}=require("firebase-functions/v2/https");
const {initializeApp}=require("firebase-admin/app");
const {getFirestore,FieldValue}=require("firebase-admin/firestore");
initializeApp();
const db=getFirestore();
const REGION="asia-south1";

const {getAuth} = require("firebase-admin/auth");
const {FieldValue} = require("firebase-admin/firestore");
exports.claimInitialAdmin = onCall({
 region: REGION, maxInstances: 1, concurrency: 1, memory: "256MiB",
 timeoutSeconds: 30, enforceAppCheck: false
}, async (request) => {
 if (!request.auth) throw new HttpsError("unauthenticated", "Please sign in.");
 const uid=request.auth.uid;
 const email=String(request.auth.token.email||"").trim().toLowerCase();
 if(email!=="absiddik425@gmail.com") return {eligible:false,admin:false};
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

