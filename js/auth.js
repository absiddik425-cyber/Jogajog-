import {createUserWithEmailAndPassword,signInWithEmailAndPassword,onAuthStateChanged,signOut,updateProfile} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,getDoc,setDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {auth,db} from "./firebase.js";
import {uploadMedia} from "./cloudinary.js";
export {onAuthStateChanged};
export const loginEmail=(email,password)=>signInWithEmailAndPassword(auth,email.trim(),password);
export async function signupEmail({name,email,password}){
 const cred=await createUserWithEmailAndPassword(auth,email.trim(),password);
 await updateProfile(cred.user,{displayName:name.trim()});
 await saveProfile({name:name.trim(),about:''});
 return cred;
}
export async function getUser(uid){const s=await getDoc(doc(db,'users',uid));return s.exists()?{uid,...s.data()}:null}
export async function saveProfile({name,about,file}){const u=auth.currentUser;let photo;
 if(file){const uploaded=await uploadMedia(file,{uid:u.uid,kind:'avatar'});photo=uploaded.secure_url}
 await setDoc(doc(db,'users',u.uid),{name, nameLower:name.trim().toLocaleLowerCase(),about:about||'',email:u.email,...(photo&&{photo}),updatedAt:serverTimestamp()},{merge:true})
}
export const logout=()=>signOut(auth);
