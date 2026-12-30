import {auth,db} from "./firebase.js";
import {collection,doc,getDoc,onSnapshot,orderBy,query,limit,updateDoc,setDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export async function createNotification(uid,{type,targetId,text,id}){
 const me=auth.currentUser;if(!me||!uid||uid===me.uid)return;
 let actor={};try{const s=await getDoc(doc(db,"userDirectory",me.uid));if(s.exists())actor=s.data()}catch{}
 const notificationId=id||[type,targetId,me.uid].join("_").replace(/[^a-zA-Z0-9_-]/g,"_").slice(0,140);
 await setDoc(doc(db,"notifications",uid,"items",notificationId),{
  actorUid:me.uid,actorName:actor.name||me.displayName||"JOGAJOG ব্যবহারকারী",actorPhoto:actor.photo||"",
  type,targetId,text:String(text||"নতুন আপডেট"),createdAt:serverTimestamp(),read:false
 });
}

const $=s=>document.querySelector(s);
const closePanel=()=>{const panel=$("#notificationDialog");if(panel)panel.hidden=true;};
let stop=null,items=[];
function init(){
 const button=$("#notificationBtn");if(!button)return;
 const dialog=document.querySelector("#notificationDialog")||document.createElement("div");dialog.id="notificationDialog";dialog.className="notification-dialog";dialog.setAttribute("role","dialog");dialog.setAttribute("aria-modal","true");dialog.hidden=true;
 dialog.innerHTML='<div class="notification-head"><b>নোটিফিকেশন</b><button type="button" id="notificationClose">×</button></div><div id="notificationItems"><p class="notification-empty">নোটিফিকেশন লোড হচ্ছে…</p></div>';
 if(!dialog.isConnected)document.body.append(dialog);
 const style=document.createElement("style");style.textContent='#notificationDialog{position:fixed;inset:12vh 3vw auto;margin:auto;border:0;border-radius:16px;padding:0;width:min(94vw,430px);max-height:75vh;overflow:auto;box-shadow:0 16px 55px #102b1a35;background:#fff;z-index:10000}#notificationDialog[hidden]{display:none}#notificationDialog:not([hidden]){display:block}.notification-head{display:flex;justify-content:space-between;align-items:center;padding:15px 18px;border-bottom:1px solid #e5eee8;font-size:18px}.notification-head button{border:0;background:#eef5ef;border-radius:9px;font-size:22px;padding:2px 10px}.notification-row{display:flex;gap:10px;align-items:flex-start;width:100%;padding:13px 15px;border:0;border-bottom:1px solid #edf2ee;background:#fff;text-align:left;color:#173326}.notification-row.unread{background:#f0f8f2}.notification-row img,.notification-avatar{width:38px;height:38px;border-radius:50%;object-fit:cover;flex:0 0 38px}.notification-avatar{display:grid;place-items:center;background:#e4f1e7;font-weight:700}.notification-copy{flex:1;font-size:14px}.notification-copy small{display:block;color:#748278;margin-top:4px}.notification-empty{padding:24px;text-align:center;color:#718077}';document.head.append(style);
 $("#notificationClose").onclick=closePanel;
 const openNotifications=()=>{
  dialog.hidden=false;
  if(!auth.currentUser){const root=$("#notificationItems");if(root)root.innerHTML='<p class="notification-empty">নোটিফিকেশন দেখতে আগে লগইন করুন।</p>';}
 };
 button.onclick=openNotifications;
 // Capture the tap before other page handlers; also works if button handlers are replaced.
 document.addEventListener("click",event=>{
  const target=event.target;
  const clicked=target&&typeof target.closest==="function"?target.closest("#notificationBtn"):null;
  if(clicked){event.preventDefault();event.stopPropagation();openNotifications();}
 },true);
 const paint=()=>{const root=$("#notificationItems");if(!root)return;root.innerHTML="";if(!items.length){root.innerHTML='<p class="notification-empty">এখনো কোনো নোটিফিকেশন নেই।</p>';return}
  for(const n of items){const b=document.createElement("button");b.className="notification-row"+(n.read?"":" unread");b.innerHTML=(n.actorPhoto?'<img src="'+String(n.actorPhoto).replace(/"/g,"&quot;")+'" alt="">':'<span class="notification-avatar">'+String(n.actorName||"আ").slice(0,1)+'</span>')+'<span class="notification-copy"><b>'+String(n.actorName||"ব্যবহারকারী").replace(/[&<>"]/g,"")+'</b> '+String(n.text||"আপডেট").replace(/[&<>"]/g,"")+'<small>'+(n.type==="message"?"মেসেজ":n.type==="like"?"লাইক":n.type==="comment"?"কমেন্ট":n.type==="follow"?"নতুন Follow":n.type==="story"?"নতুন Story":"আপডেট")+'</small></span>';
   b.onclick=async()=>{try{if(!n.read)await updateDoc(doc(db,"notifications",auth.currentUser.uid,"items",n.id),{read:true});closePanel();if(n.type==="message")$("#openInbox")?.click();else{document.querySelector('[data-page="home"]')?.click();setTimeout(()=>{const post=document.querySelector('.post[data-id="'+CSS.escape(n.targetId)+'"]');post?.scrollIntoView({behavior:"smooth",block:"center"})},400)}}catch(e){console.warn("Notification action failed",e)}};root.append(b)}
 };
 const badge=()=>{const unread=items.filter(x=>!x.read).length;button.dataset.unread=String(unread);button.setAttribute("aria-label",unread?"নোটিফিকেশন "+unread:"নোটিফিকেশন");button.innerHTML='<svg class="notification-bell-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22a2.25 2.25 0 0 0 2.2-1.8H9.8A2.25 2.25 0 0 0 12 22Zm7-5.2-1.7-2.1V10a5.3 5.3 0 0 0-4.3-5.2V4a1 1 0 1 0-2 0v.8A5.3 5.3 0 0 0 6.7 10v4.7L5 16.8V19h14v-2.2Z"/></svg>'+(unread?'<span class="notification-count">' +(unread>99?"99+":unread)+'</span>':"")};
 let activeUid=null;function listenForUser(user){if(stop&&activeUid===user?.uid)return;if(stop)stop();stop=null;activeUid=user?.uid||null;items=[];paint();badge();const root=$("#notificationItems");if(!user){if(root)root.innerHTML='<p class="notification-empty">নোটিফিকেশন দেখতে আগে লগইন করুন।</p>';return}if(root)root.innerHTML='<p class="notification-empty">নোটিফিকেশন লোড হচ্ছে…</p>';try{stop=onSnapshot(query(collection(db,"notifications",user.uid,"items"),orderBy("createdAt","desc"),limit(40)),snap=>{items=snap.docs.map(d=>({id:d.id,...d.data()}));paint();badge()},err=>{console.warn("Notifications unavailable",err);if(root)root.innerHTML='<p class="notification-empty">নোটিফিকেশন লোড হয়নি: '+String(err.code||err.message||"সংযোগ সমস্যা").replace(/[&<>"]/g,"")+"</p>"})}catch(err){console.warn("Notification listener could not start",err);if(root)root.innerHTML='<p class="notification-empty">নোটিফিকেশন চালু করা যায়নি: '+String(err.message||"অজানা সমস্যা").replace(/[&<>"]/g,"")+"</p>"}}if(auth.currentUser)listenForUser(auth.currentUser);onAuthStateChanged(auth,listenForUser);
}
import {onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
