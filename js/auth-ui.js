import {loginEmail, signupEmail, logout, onAuthStateChanged, getUser, setUserLanguage} from "./auth.js";
import {auth} from "./firebase.js";
import {sendPasswordResetEmail} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const style = document.createElement("style");
style.textContent = `
#authDialog{border:0;border-radius:24px;padding:0;width:min(92vw,440px);box-shadow:0 25px 90px #071b1240;color:#173326;overflow:hidden;background:#fff}
#authDialog::backdrop{background:#071b12b8;backdrop-filter:blur(5px)}
.auth-wrap{padding:30px 28px 26px;font-family:inherit;background:linear-gradient(180deg,#f2faf4 0,#fff 145px)}
.auth-wrap h2{margin:12px 0 6px;color:#075f36;font-size:25px;letter-spacing:.2px}
.auth-wrap p{margin:0 0 22px;color:#617268;font-size:14px;line-height:1.6}
.auth-wrap label{display:block;font-size:13px;margin:12px 0 5px}
.auth-wrap input{box-sizing:border-box;width:100%;padding:13px 14px;border:1px solid #d8e4dc;border-radius:12px;font:inherit;background:#fbfdfb;transition:.18s}.auth-wrap input:focus{outline:0;border-color:#0b9957;box-shadow:0 0 0 4px #0b995718;background:#fff}
.auth-row{display:flex;gap:8px;margin-top:16px}
.auth-row button,.auth-close{border:0;border-radius:12px;padding:12px 15px;font:inherit;cursor:pointer;transition:.18s}
.auth-submit{background:linear-gradient(135deg,#0b9957,#066638);color:white;flex:1;font-weight:700;box-shadow:0 6px 16px #087a4328}
.auth-switch{background:#edf5ef;color:#087a43;font-weight:600}\n.auth-forgot{display:block;width:100%;margin:12px 0 0;padding:10px;border:0;background:transparent;color:#087a43;font:inherit;font-size:14px;font-weight:700;text-align:center;cursor:pointer}
.auth-close{float:right;background:#e9f3ec;color:#087a43;font-size:22px;width:38px;height:38px;padding:0}
#authStatus{font-size:13px;color:#087a43;margin-top:14px;min-height:18px;line-height:1.5}
`;
style.textContent += `.auth-brand{display:flex;align-items:center;gap:12px;color:#087a43}.auth-brand>span:last-child{display:flex;flex-direction:column;line-height:1.1}.auth-brand b{font-size:22px;letter-spacing:0}.auth-brand small{font-size:12px;color:#68796e;font-weight:700}.auth-brand small strong{color:#e53935;font-size:10px}.auth-symbol{width:48px;height:42px;position:relative;display:block;flex:0 0 48px}.auth-symbol:before,.auth-symbol:after{content:"";position:absolute;top:5px;width:24px;height:27px;border-radius:17px 17px 14px 14px}.auth-symbol:before{left:3px;background:#e51d25;transform:rotate(-12deg)}.auth-symbol:after{right:3px;background:#07863e;transform:rotate(12deg)}.auth-symbol i,.auth-symbol b{position:absolute;z-index:1;top:0;width:12px;height:12px;border-radius:50%}.auth-symbol i{left:9px;background:#e51d25}.auth-symbol b{right:9px;background:#07863e}.auth-symbol em{position:absolute;z-index:2;left:10px;top:17px;width:29px;height:20px;border-radius:12px;background:#fff;box-shadow:0 1px 4px #102b1a30;display:flex;align-items:center;justify-content:center;gap:3px}.auth-symbol s{width:4px;height:4px;border-radius:50%;background:#087a43}`;
document.head.append(style);

const dialog=document.createElement("dialog");
dialog.id="authDialog";
dialog.innerHTML=`<div class="auth-wrap">
<button type="button" class="auth-close" id="authClose">×</button>
<div class="auth-brand"><span class="auth-symbol"><i></i><b></b><em><s></s><s></s><s></s></em></span><span><b>যোগাযোগ</b><small>JOGAJOG</small></span></div><h2>JOGAJOG-এ স্বাগতম</h2>
<p id="authIntro">আপনার অ্যাকাউন্টে প্রবেশ করুন অথবা নতুন অ্যাকাউন্ট খুলুন।</p>
<form id="authForm">
<div id="nameField" hidden><label for="authName">আপনার নাম</label><input id="authName" autocomplete="name" maxlength="80"></div>
<label for="authEmail" id="authEmailLabel">ইমেইল</label><input id="authEmail" type="email" autocomplete="email" placeholder="আপনার ইমেইল ঠিকানা" required>
<label for="authPassword" id="authPasswordLabel">পাসওয়ার্ড</label><input id="authPassword" type="password" autocomplete="current-password" minlength="6" placeholder="আপনার পাসওয়ার্ড" required>
<div class="auth-row"><button class="auth-submit" id="authSubmit" type="submit">লগইন</button><button class="auth-switch" id="authToggle" type="button">নতুন অ্যাকাউন্ট</button></div>
</form><div class="auth-bottom-row"><div class="auth-language-control"><label class="auth-language-label" for="authLanguageSelect">ভাষা নির্বাচন করুন</label><select id="authLanguageSelect" class="language-select auth-language-select" data-language-select aria-label="ভাষা নির্বাচন"><option value="bn">বাংলা</option><option value="en">English</option><option value="ur">اردو</option><option value="hi">हिन्दी</option><option value="zh-CN">中文（简体）</option><option value="ar">العربية</option><option value="fr">Français</option><option value="es">Español</option><option value="pt">Português</option><option value="de">Deutsch</option><option value="ru">Русский</option><option value="ja">日本語</option><option value="ko">한국어</option><option value="it">Italiano</option><option value="tr">Türkçe</option><option value="id">Bahasa Indonesia</option><option value="sw">Kiswahili</option><option value="nl">Nederlands</option><option value="fa">فارسی</option></select></div><button type="button" class="auth-forgot" id="authForgot">পাসওয়ার্ড ভুলে গেছেন?</button></div><div id="authStatus" role="status"></div><div class="auth-footer"><span class="auth-footer-globe">◎</span> All Countries <i>•</i> Free Forever</div>
</div>`;
document.body.append(dialog);

const open=document.querySelector("#authOpen");
const authLanguageSelect=dialog.querySelector("#authLanguageSelect");
authLanguageSelect.value=window.JOGAJOG_I18N?.getLanguage?.()||"bn";
const nameField=dialog.querySelector("#nameField");
const nameInput=dialog.querySelector("#authName");
const emailInput=dialog.querySelector("#authEmail");
const passInput=dialog.querySelector("#authPassword");
const submit=dialog.querySelector("#authSubmit");
const toggle=dialog.querySelector("#authToggle");
const status=dialog.querySelector("#authStatus");
const forgot=dialog.querySelector("#authForgot");
const intro=dialog.querySelector("#authIntro");
function applyAuthLanguage(){
 const t=window.JOGAJOG_I18N?.t||((value)=>value);
 dialog.querySelector("#authEmailLabel").textContent=t("ইমেইল");
 emailInput.placeholder=t("আপনার ইমেইল ঠিকানা");
 dialog.querySelector("#authPasswordLabel").textContent=t("পাসওয়ার্ড");
 passInput.placeholder=t("আপনার পাসওয়ার্ড");
 dialog.querySelector(".auth-language-label").textContent=t("ভাষা নির্বাচন করুন");
 forgot.textContent=t("পাসওয়ার্ড ভুলে গেছেন?");
 submit.textContent=t(mode==="signup"?"অ্যাকাউন্ট খুলুন":"লগইন");
 toggle.textContent=t(mode==="signup"?"আগে থেকেই অ্যাকাউন্ট আছে?":"নতুন অ্যাকাউন্ট");
}
document.addEventListener("jogajog:language-changed",applyAuthLanguage);
let mode="login";
applyAuthLanguage();

function setMode(next){
 mode=next;
 nameField.hidden=mode!=="signup";
 nameInput.required=mode==="signup";
 passInput.autocomplete=mode==="signup"?"new-password":"current-password";
 applyAuthLanguage();
 forgot.hidden=mode!=="login";
 intro.textContent=mode==="signup"?"নতুন JOGAJOG অ্যাকাউন্ট তৈরি করুন।":"আপনার অ্যাকাউন্টে প্রবেশ করুন।";
 status.textContent="";
}
dialog.querySelector("#authClose").addEventListener("click",()=>dialog.close());
toggle.addEventListener("click",()=>setMode(mode==="login"?"signup":"login"));
forgot.addEventListener("click",async()=>{
 const email=emailInput.value.trim().toLowerCase();
 if(!email){status.textContent="আগে আপনার অ্যাকাউন্টের ইমেইল লিখুন।";emailInput.focus();return;}
 forgot.disabled=true;status.textContent="রিসেট লিংক পাঠানো হচ্ছে…";
 try{await sendPasswordResetEmail(auth,email);status.textContent="পাসওয়ার্ড পরিবর্তনের লিংক আপনার ইমেইলে পাঠানো হয়েছে। Inbox ও Spam ফোল্ডার দেখুন।";}
 catch(err){const map={"auth/invalid-email":"সঠিক ইমেইল লিখুন।","auth/user-not-found":"এই ইমেইলে অ্যাকাউন্ট পাওয়া যায়নি।","auth/too-many-requests":"অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।","auth/network-request-failed":"ইন্টারনেট সংযোগ পরীক্ষা করুন।"};status.textContent=map[err.code]||"রিসেট ইমেইল পাঠানো যায়নি: "+(err.message||"আবার চেষ্টা করুন।");}
 finally{forgot.disabled=false;}
});

dialog.querySelector("#authForm").addEventListener("submit",async e=>{
 e.preventDefault();
 submit.disabled=true;status.textContent="অপেক্ষা করুন…";
 try{
  const email=emailInput.value.trim().toLowerCase();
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
   "auth/wrong-password":"পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।",
   "auth/user-not-found":"এই ইমেইলে অ্যাকাউন্ট পাওয়া যায়নি। সঠিক ইমেইল দিন।",
   "auth/user-disabled":"এই অ্যাকাউন্টটি সাময়িকভাবে বন্ধ আছে।",
   "auth/too-many-requests":"অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।",
   "auth/operation-not-allowed":"ইমেইল-পাসওয়ার্ড লগইন Firebase-এ চালু নেই।",
   "auth/invalid-api-key":"অ্যাপের Firebase কনফিগারেশন পরীক্ষা করতে হবে।",
   "auth/network-request-failed":"ইন্টারনেট সংযোগ পরীক্ষা করুন।",
   "permission-denied":"ডেটাবেস অনুমতি পরীক্ষা করতে হবে।"
  };
  if(err.accountCreated){
   status.textContent="আপনার অ্যাকাউন্ট তৈরি হয়েছে, কিন্তু প্রোফাইলের ডেটা সংরক্ষণে Firebase ডেটাবেস অনুমতি দেয়নি। নতুন অ্যাকাউন্ট আবার খুলবেন না—এই ইমেইল দিয়েই লগইন করা যাবে। Firestore Rules প্রকাশ করার পর প্রোফাইল তথ্য আবার সংরক্ষণ হবে।";
   setTimeout(()=>{if(dialog.open)dialog.close()},6500);
  }else{
   status.textContent=messages[err.code]||err.message||"কাজটি সম্পন্ন হয়নি। আবার চেষ্টা করুন।";
  }
 }finally{submit.disabled=false}
});

onAuthStateChanged(auth,async user=>{
 if(!open)return;
 if(user){
  let profile=null;
  try{profile=await getUser(user.uid)}catch{}
  const savedLanguage=profile?.language;
  const currentLanguage=window.JOGAJOG_I18N?.getLanguage?.()||'bn';
  if(savedLanguage&&window.JOGAJOG_I18N?.supported?.includes(savedLanguage))window.JOGAJOG_I18N.setLanguage(savedLanguage);
  else setUserLanguage(currentLanguage).catch(err=>console.warn('Could not save account language',err));
  open.innerHTML=profile?.photo?'<img alt="প্রোফাইল ছবি" src="'+profile.photo+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%">':(profile?.name||user.displayName||"আমার অ্যাকাউন্ট").slice(0,12);
  open.title=profile?.name||"আমার অ্যাকাউন্ট";
  document.querySelectorAll(".user-actions>.avatar,.left-sidebar .profile-short .avatar,.composer .avatar,#postDialog .post-head .avatar").forEach(el=>{if(profile?.photo){el.innerHTML='<img alt="প্রোফাইল ছবি" src="'+profile.photo+'" style="width:100%;height:100%;border-radius:inherit;object-fit:cover">';el.style.padding="0";el.style.overflow="hidden"}else el.textContent=(profile?.name||user.displayName||"আ").charAt(0)});
  document.dispatchEvent(new CustomEvent("jogajog:auth-changed"));
  open.onclick=async()=>{
   const choice=confirm((profile?.name||"আপনার অ্যাকাউন্ট")+"\nলগআউট করতে চান?");
   if(choice){try{await logout()}catch(err){alert(err.message)}}
  };
 }else{
  open.textContent="লগইন";
  document.querySelectorAll(".user-actions>.avatar,.left-sidebar .profile-short .avatar,.composer .avatar,#postDialog .post-head .avatar").forEach(el=>{el.textContent="আ";el.innerHTML="আ"});
  document.dispatchEvent(new CustomEvent("jogajog:auth-changed"));
  open.title="লগইন / নতুন অ্যাকাউন্ট";
  open.onclick=()=>{setMode("login");if(!dialog.open)dialog.showModal()};
  // Page 2 is mandatory for signed-out visitors. Wait only for the
  // welcome overlay to be removed, then open the full-screen auth dialog.
  const revealLoginAfterWelcome=()=>{
   if(auth.currentUser)return;
   if(document.getElementById("welcomeScreen")){setTimeout(revealLoginAfterWelcome,100);return}
   if(!dialog.open){
    try{dialog.showModal()}
    catch(error){dialog.setAttribute("open","");console.warn("Auth dialog fallback:",error)}
   }
  };
  revealLoginAfterWelcome();
 }
});

/* Full-screen page 2: authentication appears after the welcome screen. */
style.textContent += `
#authDialog{position:fixed;inset:0;margin:0;width:100vw;max-width:none;height:100dvh;max-height:none;border:0;border-radius:0;padding:0;box-sizing:border-box;background:linear-gradient(145deg,#e8f6ec 0%,#f8fcf9 48%,#fff 100%);overflow-y:auto}
#authDialog::backdrop{background:#062b19}
.auth-wrap{box-sizing:border-box;width:min(100%,560px);min-height:100dvh;margin:0 auto;padding:clamp(28px,7vh,76px) clamp(22px,6vw,48px);display:flex;flex-direction:column;justify-content:center;background:transparent}
.auth-close{display:none}
.auth-brand{justify-content:center;margin-bottom:clamp(22px,5vh,42px)}
.auth-language-label{display:block;width:100%;max-width:560px;margin:0 auto 6px;color:#294b39;font-size:13px;font-weight:700}
.auth-language-select{display:block;box-sizing:border-box;width:100%;min-width:0;max-width:100%;height:48px;min-height:48px;margin:0;padding:8px 34px 8px 10px;border:1px solid #d8e4dc;border-radius:10px;background:#fff;color:#173326;font:inherit;line-height:1.3;overflow:visible}.auth-bottom-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:10px;margin-top:14px;width:100%;box-sizing:border-box}.auth-language-control{display:block;min-width:0;width:100%}.auth-language-label{display:block;margin:0 0 4px;color:#294b39;font-size:12px;font-weight:700}.auth-forgot{display:block;align-self:center;margin:0;padding:10px 0;white-space:nowrap;font-size:13px}.auth-forgot[hidden]{display:none}
.auth-wrap h2{text-align:center;font-size:clamp(25px,5vw,32px);margin:0 0 9px}
.auth-wrap p{text-align:center;margin:0 0 24px}
#authForm{width:100%}
.auth-wrap label{font-weight:600;color:#294b39;margin:15px 0 7px}
.auth-wrap input{min-height:48px;font-size:16px}
.auth-row{flex-direction:column;margin-top:22px}
.auth-row button{min-height:48px;font-weight:700}
.auth-switch{background:#e9f5ed}
#authStatus{text-align:center;min-height:24px}\n.auth-forgot{margin-top:10px}
@media(min-width:700px){#authDialog{background:radial-gradient(circle at 50% 12%,#d6f0df 0,transparent 44%),linear-gradient(145deg,#e8f6ec,#fff)}.auth-wrap{min-height:100dvh;justify-content:center}}
.auth-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:4px;background:#edf3ef;border:1px solid #dce8df;border-radius:18px}
.auth-row button{min-width:0;border-radius:14px}
.auth-submit{background:linear-gradient(110deg,#07863e,#00652f)}
.auth-switch{background:transparent;color:#24392c}
.auth-switch:hover{background:#fff}
.auth-footer{margin:clamp(24px,6vh,48px) -22px -28px;padding:18px 12px calc(18px + env(safe-area-inset-bottom));text-align:center;background:linear-gradient(170deg,#07863e 0 72%,#e51d25 72% 79%,#006331 79%);color:#fff;font-size:13px;font-weight:700;letter-spacing:.2px}
.auth-footer-globe{font-size:17px;vertical-align:-2px;margin-right:5px}
.auth-footer i{font-style:normal;padding:0 5px;color:#ffdbdd}
@media(min-width:700px){.auth-footer{margin-left:-48px;margin-right:-48px}}

`;

// Keep each account's chosen interface language in its profile for the next login.
document.addEventListener("jogajog:language-changed",event=>{
 const user=auth.currentUser,language=event.detail?.language;
 if(user&&language)setUserLanguage(language).catch(err=>console.warn("Could not save language preference",err));
});

// Authentication labels are translated by the shared language dictionaries in js/i18n.js.
