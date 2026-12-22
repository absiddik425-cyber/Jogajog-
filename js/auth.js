import {RecaptchaVerifier,signInWithPhoneNumber,onAuthStateChanged,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,getDoc,setDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {ref,uploadBytes,getDownloadURL} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";
import {auth,db,storage} from "./firebase.js";
let conf,rv;
export {onAuthStateChanged};
export function sendOtp(phone){rv=rv||new RecaptchaVerifier(auth,'recaptcha',{size:'invisible'});return signInWithPhoneNumber(auth,phone,rv).then(c=>{conf=c})}
export const verifyOtp=code=>conf.confirm(code);
export async function getUser(uid){const s=await getDoc(doc(db,'users',uid));return s.exists()?{uid,...s.data()}:null}
export async function saveProfile({name,about,file}){const u=auth.currentUser;let photo;
if(file){const r=ref(storage,`users/${u.uid}/avatar`);await uploadBytes(r,file);photo=await getDownloadURL(r)}
await setDoc(doc(db,'users',u.uid),{name,about:about||'',phone:u.phoneNumber,...(photo&&{photo}),updatedAt:serverTimestamp()},{merge:true})}
export const logout=()=>signOut(auth);