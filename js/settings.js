import {auth} from "./firebase.js";
import {EmailAuthProvider,reauthenticateWithCredential,updatePassword,sendPasswordResetEmail,sendEmailVerification,reload,signOut,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const $=s=>document.querySelector(s), dialog=$("#settingsDialog"), status=$("#settingsStatus");
function say(message){if(status)status.textContent=message}
let verificationBusy=false;
async function refreshVerification(user=auth.currentUser){
 const label=$("#emailVerificationStatus"),button=$("#verifyEmail");
 if(!label||!button)return;
 if(!user){label.textContent="ইমেইল যাচাই দেখতে আগে লগইন করুন।";button.textContent="শুধু ইমেইল যাচাই লিংক পাঠান";button.disabled=true;return}
 button.disabled=true;
 try{
  await reload(user);
  const verified=!!auth.currentUser?.emailVerified;
  if(verified){
   label.textContent="আপনার লগইন ইমেইল যাচাই করা হয়েছে।";
   label.style.color="#16803c";
   label.style.fontWeight="700";
   button.textContent="✓ ইমেইল যাচাই সম্পন্ন";
   button.disabled=true;
   if(status?.textContent.includes("auth/too-many-requests")||status?.textContent.includes("যাচাই লিংক পাঠানো যায়নি"))say("");
  }else{
   label.textContent="আপনার লগইন ইমেইল এখনো যাচাই করা হয়নি।";
   label.style.color="";
   label.style.fontWeight="";
   button.textContent="শুধু ইমেইল যাচাই লিংক পাঠান";
   button.disabled=verificationBusy;
  }
 }catch(e){
  label.textContent="যাচাই অবস্থা দেখা যায়নি: "+(e.code||e.message);
  button.textContent="যাচাই অবস্থা আবার দেখুন";
  button.disabled=false;
 }
}
onAuthStateChanged(auth,user=>refreshVerification(user));
window.addEventListener("focus",()=>refreshVerification());
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshVerification()});
$("#verifyEmail")?.addEventListener("click",async()=>{
 const u=auth.currentUser;if(!u?.email){say("আগে ইমেইল দিয়ে লগইন করুন।");return}
 verificationBusy=true;
 const button=$("#verifyEmail");if(button)button.disabled=true;
 try{
  await reload(u);
  if(auth.currentUser?.emailVerified){say("আপনার ইমেইল আগে থেকেই যাচাই করা হয়েছে।");await refreshVerification();return}
  await sendEmailVerification(u);
  say("ইমেইল যাচাইয়ের লিংক পাঠানো হয়েছে। এটি পাসওয়ার্ড রিসেট লিংক নয়। Gmail-এর Inbox ও Spam দেখুন।");
 }catch(e){say("যাচাই লিংক পাঠানো যায়নি: "+(e.code||e.message))}
 finally{verificationBusy=false;await refreshVerification()}
});
$("#closeSettings")?.addEventListener("click",()=>dialog.close());
$("#resetPassword")?.addEventListener("click",async()=>{const u=auth.currentUser;if(!u?.email){say("আগে ইমেইল দিয়ে লগইন করুন।");return}try{await sendPasswordResetEmail(auth,u.email);say("পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।")}catch(e){say("লিংক পাঠানো যায়নি: "+(e.code||e.message))}});
$("#changePassword")?.addEventListener("click",async()=>{const u=auth.currentUser,old=$("#currentPassword").value,next=$("#newPassword").value;if(!u||!u.email){say("আগে লগইন করুন।");return}if(next.length<8){say("নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।");return}try{const credential=EmailAuthProvider.credential(u.email,old);await reauthenticateWithCredential(u,credential);await updatePassword(u,next);$("#currentPassword").value="";$("#newPassword").value="";say("পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে।")}catch(e){say("পাসওয়ার্ড পরিবর্তন হয়নি: "+(e.code||e.message))}});
$("#logoutDevice")?.addEventListener("click",async()=>{if(!auth.currentUser)return;if(!confirm("এই ডিভাইস থেকে লগআউট করবেন?"))return;try{await signOut(auth);dialog.close();say("এই ডিভাইস থেকে লগআউট হয়েছে।")}catch(e){say("লগআউট হয়নি: "+e.message)}});
