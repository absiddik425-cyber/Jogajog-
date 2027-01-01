import {createUserWithEmailAndPassword,signInWithEmailAndPassword,onAuthStateChanged,signOut,updateProfile,sendEmailVerification} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,getDoc,setDoc,updateDoc,deleteField,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {auth,db,functions} from "./firebase.js";
import {httpsCallable} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js";
import {uploadMedia} from "./cloudinary.js?v=upload-reliability-20270101";
export {onAuthStateChanged};
export async function loginEmail(email,password){
 const cred=await signInWithEmailAndPassword(auth,email.trim().toLowerCase(),password);
 if((cred.user.email||'').toLowerCase()==="siddikab01615281383@gmail.com"){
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
 const cred=await createUserWithEmailAndPassword(auth,email.trim().toLowerCase(),password);
 try{
  await updateProfile(cred.user,{displayName:name.trim()});
  await saveProfile({name:name.trim(),about:''});
 if((cred.user.email||'').toLowerCase()==="siddikab01615281383@gmail.com"){
  await sendEmailVerification(cred.user);await signOut(auth);
  const error=new Error('অ্যাকাউন্ট তৈরি হয়েছে। Admin চালু করতে ইমেইলের verification link খুলে যাচাই করুন, তারপর আবার লগইন করুন।');
  error.accountCreated=true;throw error;
 }
  return cred;
 }catch(error){
  // Firebase Auth has already created the account. Preserve it and make the
  // partial-success state explicit so the user is not told to register again.
  error.accountCreated=true;
  throw error;
 }
}
export async function getUser(uid){
 const s=await getDoc(doc(db,'users',uid));
 if(!s.exists())return null;
 const data=s.data();
 // Move legacy email out of the public profile document into the owner-only private area.
 if(auth.currentUser?.uid===uid && data.email){
  await setDoc(doc(db,'users',uid,'private','account'),{email:data.email,updatedAt:serverTimestamp()},{merge:true});
  await updateDoc(doc(db,'users',uid),{email:deleteField(),updatedAt:serverTimestamp()});
  delete data.email;
 }
 // Remove any legacy email accidentally stored in the public searchable directory.
 if(auth.currentUser?.uid===uid){
  const directoryRef=doc(db,'userDirectory',uid);
  const directorySnap=await getDoc(directoryRef);
  if(directorySnap.exists() && directorySnap.data().email){
   await updateDoc(directoryRef,{email:deleteField(),updatedAt:serverTimestamp()});
  }
 }
 const publicData={name:data.name||auth.currentUser?.displayName||'ব্যবহারকারী',nameLower:(data.nameLower||data.name||auth.currentUser?.displayName||'ব্যবহারকারী').toLocaleLowerCase(),about:data.about||'',...(data.photo?{photo:data.photo}:{}),updatedAt:serverTimestamp()};
 await setDoc(doc(db,'userDirectory',uid),publicData,{merge:true});
 return {uid,...data};
}
export async function setUserLanguage(language){
 const u=auth.currentUser;if(!u)throw new Error('লগইন করুন');
 const supported=window.JOGAJOG_I18N?.supported||[];
 const locale=supported.includes(language)?language:'bn';
 await setDoc(doc(db,'users',u.uid),{language:locale,updatedAt:serverTimestamp()},{merge:true});
 await setDoc(doc(db,'userDirectory',u.uid),{language:locale,updatedAt:serverTimestamp()},{merge:true});
 return locale;
}
export async function saveProfile({name,about,file}){
 const u=auth.currentUser;if(!u)throw new Error('লগইন করুন');
 let photo;
 if(file){const uploaded=await uploadMedia(file,{uid:u.uid,kind:'avatar'});photo=uploaded.secure_url}
 let language='bn';try{language=localStorage.getItem('jogajog-language')||'bn'}catch{};
 const publicData={name,nameLower:name.trim().toLocaleLowerCase(),about:about||'',language,...(photo&&{photo}),updatedAt:serverTimestamp()};
 await setDoc(doc(db,'users',u.uid),publicData,{merge:true});
 await setDoc(doc(db,'userDirectory',u.uid),publicData,{merge:true});
 await setDoc(doc(db,'users',u.uid,'private','account'),{email:u.email||'',updatedAt:serverTimestamp()},{merge:true});
}
export const logout=()=>signOut(auth);
