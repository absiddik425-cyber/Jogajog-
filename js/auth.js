import {createUserWithEmailAndPassword,signInWithEmailAndPassword,onAuthStateChanged,signOut,updateProfile} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,getDoc,setDoc,updateDoc,deleteField,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {auth,db} from "./firebase.js";
import {uploadMedia} from "./cloudinary.js?v=upload-reliability-20270101";
export {onAuthStateChanged};
export const loginEmail=(email,password)=>signInWithEmailAndPassword(auth,email.trim().toLowerCase(),password);
export async function signupEmail({name,email,password}){
 const cred=await createUserWithEmailAndPassword(auth,email.trim().toLowerCase(),password);
 try{
  await updateProfile(cred.user,{displayName:name.trim()});
  await saveProfile({name:name.trim(),about:''});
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
