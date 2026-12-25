import {loginEmail, signupEmail, logout, onAuthStateChanged, getUser} from "./auth.js";
import {auth} from "./firebase.js";

const style = document.createElement("style");
style.textContent = `
#authDialog{border:0;border-radius:18px;padding:0;width:min(92vw,430px);box-shadow:0 20px 70px #1234;color:#173326}
#authDialog::backdrop{background:#071b12aa}
.auth-wrap{padding:24px;font-family:inherit}
.auth-wrap h2{margin:0 0 6px;color:#087a43}
.auth-wrap p{margin:0 0 18px;color:#617268;font-size:14px}
.auth-wrap label{display:block;font-size:13px;margin:12px 0 5px}
.auth-wrap input{box-sizing:border-box;width:100%;padding:12px;border:1px solid #cbd9d0;border-radius:10px;font:inherit}
.auth-row{display:flex;gap:8px;margin-top:16px}
.auth-row button,.auth-close{border:0;border-radius:10px;padding:11px 14px;font:inherit;cursor:pointer}
.auth-submit{background:#087a43;color:white;flex:1}
.auth-switch{background:#edf5ef;color:#087a43}
.auth-close{float:right;background:#f1f4f2}
#authStatus{font-size:13px;color:#087a43;margin-top:12px;min-height:18px}
`;
document.head.append(style);

const dialog=document.createElement("dialog");
dialog.id="authDialog";
dialog.innerHTML=`<div class="auth-wrap">
<button type="button" class="auth-close" id="authClose">×</button>
<h2>JOGAJOG যোগাযোগ</h2>
<p id="authIntro">আপনার অ্যাকাউন্টে প্রবেশ করুন অথবা নতুন অ্যাকাউন্ট খুলুন।</p>
<form id="authForm">
<div id="nameField" hidden><label for="authName">আপনার নাম</label><input id="authName" autocomplete="name" maxlength="80"></div>
<label for="authEmail">ইমেইল</label><input id="authEmail" type="email" autocomplete="email" required>
<label for="authPassword">পাসওয়ার্ড</label><input id="authPassword" type="password" autocomplete="current-password" minlength="6" required>
<div class="auth-row"><button class="auth-submit" id="authSubmit" type="submit">লগইন</button><button class="auth-switch" id="authToggle" type="button">নতুন অ্যাকাউন্ট</button></div>
</form><div id="authStatus" role="status"></div>
</div>`;
document.body.append(dialog);

const open=document.querySelector("#authOpen");
const nameField=dialog.querySelector("#nameField");
const nameInput=dialog.querySelector("#authName");
const emailInput=dialog.querySelector("#authEmail");
const passInput=dialog.querySelector("#authPassword");
const submit=dialog.querySelector("#authSubmit");
const toggle=dialog.querySelector("#authToggle");
const status=dialog.querySelector("#authStatus");
const intro=dialog.querySelector("#authIntro");
let mode="login";

function setMode(next){
 mode=next;
 nameField.hidden=mode!=="signup";
 nameInput.required=mode==="signup";
 passInput.autocomplete=mode==="signup"?"new-password":"current-password";
 submit.textContent=mode==="signup"?"অ্যাকাউন্ট খুলুন":"লগইন";
 toggle.textContent=mode==="signup"?"আগে থেকেই অ্যাকাউন্ট আছে?":"নতুন অ্যাকাউন্ট";
 intro.textContent=mode==="signup"?"নতুন JOGAJOG অ্যাকাউন্ট তৈরি করুন।":"আপনার অ্যাকাউন্টে প্রবেশ করুন।";
 status.textContent="";
}
open?.addEventListener("click",()=>{
 if(auth.currentUser){status.textContent="আপনি ইতিমধ্যে লগইন করেছেন।";dialog.showModal();return}
 setMode("login");dialog.showModal();
});
dialog.querySelector("#authClose").addEventListener("click",()=>dialog.close());
toggle.addEventListener("click",()=>setMode(mode==="login"?"signup":"login"));

dialog.querySelector("#authForm").addEventListener("submit",async e=>{
 e.preventDefault();
 submit.disabled=true;status.textContent="অপেক্ষা করুন…";
 try{
  const email=emailInput.value.trim();
  const password=passInput.value;
  if(mode==="signup"){
   const name=nameInput.value.trim();
   if(!name)throw new Error("আপনার নাম লিখুন।");
   await signupEmail({name,email,password});
   status.textContent="অ্যাকাউন্ট তৈরি হয়েছে এবং লগইন সম্পন্ন!";
  }else{
   await loginEmail(email,password);
   status.textContent="লগইন সফল হয়েছে!";
  }
  setTimeout(()=>dialog.close(),700);
 }catch(err){
  const messages={
   "auth/email-already-in-use":"এই ইমেইলে আগে থেকেই অ্যাকাউন্ট আছে।",
   "auth/invalid-email":"সঠিক ইমেইল লিখুন।",
   "auth/weak-password":"কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।",
   "auth/invalid-credential":"ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।",
   "auth/network-request-failed":"ইন্টারনেট সংযোগ পরীক্ষা করুন।",
   "permission-denied":"ডেটাবেস অনুমতি পরীক্ষা করতে হবে।"
  };
  status.textContent=messages[err.code]||err.message||"কাজটি সম্পন্ন হয়নি। আবার চেষ্টা করুন।";
 }finally{submit.disabled=false}
});

onAuthStateChanged(auth,async user=>{
 if(!open)return;
 if(user){
  let profile=null;
  try{profile=await getUser(user.uid)}catch{}
  open.textContent=(profile?.name||user.displayName||"আমার অ্যাকাউন্ট").slice(0,12);
  open.title=user.email||"লগইন করা আছে";
  open.onclick=async()=>{
   const choice=confirm((profile?.name||user.email)+"\nলগআউট করতে চান?");
   if(choice){try{await logout()}catch(err){alert(err.message)}}
  };
 }else{
  open.textContent="লগইন";
  open.title="লগইন / নতুন অ্যাকাউন্ট";
  open.onclick=()=>{setMode("login");dialog.showModal()};
 }
});
