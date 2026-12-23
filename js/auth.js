import {createUserWithEmailAndPassword,signInWithEmailAndPassword,onAuthStateChanged,signOut,updateProfile,RecaptchaVerifier,signInWithPhoneNumber} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,getDoc,setDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {ref,uploadBytes,getDownloadURL} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";
import {auth,db,storage} from "./firebase.js";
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
 if(file){const r=ref(storage,`users/${u.uid}/avatar`);await uploadBytes(r,file);photo=await getDownloadURL(r)}
 await setDoc(doc(db,'users',u.uid),{name, nameLower:name.trim().toLocaleLowerCase(),about:about||'',email:u.email,...(photo&&{photo}),updatedAt:serverTimestamp()},{merge:true})
}
export const logout=()=>signOut(auth);

let phoneConfirmation=null,phoneVerifier=null;
export async function startPhoneVerification(phone,containerId){
 if(phoneVerifier){try{phoneVerifier.clear()}catch{} phoneVerifier=null}
 phoneVerifier=new RecaptchaVerifier(auth,containerId,{size:"invisible"});
 await phoneVerifier.render();
 phoneConfirmation=await signInWithPhoneNumber(auth,phone,phoneVerifier);
 return true;
}
export async function verifyPhoneCode(code){
 if(!phoneConfirmation)throw new Error("Please request an SMS code first.");
 const result=await phoneConfirmation.confirm(code.trim());
 phoneConfirmation=null;
 try{phoneVerifier?.clear()}catch{} phoneVerifier=null;
 return result;
}
