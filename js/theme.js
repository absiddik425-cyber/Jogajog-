import {auth,db} from "./firebase.js";
import {doc,getDoc,setDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const KEY="jogajog-theme";
const radios=()=>Array.from(document.querySelectorAll('input[name="jogajogTheme"]'));
const status=document.getElementById("themeStatus");
let applyingAccountTheme=false;
function applyTheme(value){
 const theme=value==="dark"?"dark":"light";
 document.body.dataset.theme=theme;
 try{localStorage.setItem(KEY,theme)}catch{}
 radios().forEach(input=>input.checked=input.value===theme);
 return theme;
}
function selectedTheme(){return document.body.dataset.theme==="dark"?"dark":"light"}
function message(text){if(status)status.textContent=text}
applyTheme((()=>{try{return localStorage.getItem(KEY)||"light"}catch{return "light"}})());

radios().forEach(input=>input.addEventListener("change",async()=>{
 const theme=applyTheme(input.value);
 message(theme==="dark"?"ডার্ক মোড চালু হয়েছে।":"লাইট মোড চালু হয়েছে।");
 const user=auth.currentUser;
 if(!user)return;
 try{
  await setDoc(doc(db,"users",user.uid),{theme,updatedAt:Date.now()},{merge:true});
  message(theme==="dark"?"ডার্ক মোড চালু হয়েছে এবং অ্যাকাউন্টে সংরক্ষিত হয়েছে।":"লাইট মোড চালু হয়েছে এবং অ্যাকাউন্টে সংরক্ষিত হয়েছে।");
 }catch(error){
  console.warn("Theme preference could not be saved to account",error);
  message("মোড এই ডিভাইসে সংরক্ষিত হয়েছে; অ্যাকাউন্টে সংরক্ষণ হয়নি।");
 }
}));

auth.onAuthStateChanged(async user=>{
 if(!user||applyingAccountTheme)return;
 applyingAccountTheme=true;
 try{
  const snap=await getDoc(doc(db,"users",user.uid));
  const saved=snap.exists()?snap.data().theme:null;
  if(saved==="light"||saved==="dark")applyTheme(saved);
  else{
   await setDoc(doc(db,"users",user.uid),{theme:selectedTheme(),updatedAt:Date.now()},{merge:true});
  }
 }catch(error){console.warn("Could not load account theme preference",error)}
 finally{applyingAccountTheme=false}
});
