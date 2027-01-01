import {createUserWithEmailAndPassword,signInWithEmailAndPassword,onAuthStateChanged,signOut,updateProfile,sendEmailVerification} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,getDoc,setDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {auth,db,functions} from "./firebase.js";
import {httpsCallable} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js";
import {uploadMedia} from "./cloudinary.js";
export {onAuthStateChanged};
export async function loginEmail(email,password){
 const cred=await signInWithEmailAndPassword(auth,email.trim(),password);
 if((cred.user.email||'').toLowerCase()==="absiddik425@gmail.com"){
  if(!cred.user.emailVerified){await sendEmailVerification(cred.user);await signOut(auth);throw new Error('Admin ইমেইল যাচাই করা হয়নি। ইনবক্সে পাঠানো verification link খুলে যাচাই করে আবার লগইন করুন।')}
  try {
   const result=await httpsCallable(functions,'claimInitialAdmin')({});
   if(!result.data?.admin)throw new Error('Admin অনুমতি সক্রিয় করা যায়নি। পরে আবার চেষ্টা করুন।');
   await cred.user.getIdToken(true);
  } catch(error) {
   await signOut(auth);
   throw error;
  }
 }
 return cred;
}
export async function signupEmail({name,email,password}){
 const cred=await createUserWithEmailAndPassword(auth,email.trim(),password);
 await updateProfile(cred.user,{displayName:name.trim()});
 await saveProfile({name:name.trim(),about:''});
 if((cred.user.email||'').toLowerCase()==="absiddik425@gmail.com"){
  await sendEmailVerification(cred.user);await signOut(auth);
  const error=new Error('অ্যাকাউন্ট তৈরি হয়েছে। Admin চালু করতে ইমেইলের verification link খুলে যাচাই করুন, তারপর আবার লগইন করুন।');
  error.accountCreated=true;throw error;
 }
 return cred;
}
export async function getUser(uid){const s=await getDoc(doc(db,'users',uid));return s.exists()?{uid,...s.data()}:null}
export async function saveProfile({name,about,file}){const u=auth.currentUser;let photo;
 if(file){const uploaded=await uploadMedia(file,{uid:u.uid,kind:'avatar'});photo=uploaded.secure_url}
 await setDoc(doc(db,'users',u.uid),{name, nameLower:name.trim().toLocaleLowerCase(),about:about||'',email:u.email,...(photo&&{photo}),updatedAt:serverTimestamp()},{merge:true})
}
export const logout=()=>signOut(auth);
