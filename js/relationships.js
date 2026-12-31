import {auth,db} from "./firebase.js";
import {onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {collection,doc,getDoc,getDocs,query,where,orderBy,limit,setDoc,updateDoc,deleteDoc,serverTimestamp,writeBatch} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let currentUser=null, busy=false;
const requestId=(from,to)=>from+"_"+to;
function notify(msg){const t=$("#toast");if(t){t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}}
function ensurePanel(){
 let panel=$("#relationshipPanel");if(panel)return panel;
 panel=document.createElement("section");panel.id="relationshipPanel";panel.className="card";panel.style.cssText="padding:14px;margin:12px 0";
 const profile=$("#profilePage");const anchor=profile?.querySelector(".my-follow-counts");
 if(anchor)anchor.insertAdjacentElement("afterend",panel);else $("#homeContent")?.prepend(panel);
 return panel;
}
function ensureDialog(){
 let d=$("#relationshipDialog");if(d)return d;
 d=document.createElement("dialog");d.id="relationshipDialog";d.style.cssText="width:min(94vw,520px);max-height:82vh;border:0;border-radius:16px;padding:18px;box-shadow:0 15px 50px #0004";
 d.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><h3 id="relationshipTitle" style="margin:0;color:#087a43">বন্ধু অনুরোধ</h3><button type="button" id="relationshipClose" style="font-size:25px">×</button></div><div id="relationshipContent" style="padding-top:12px"></div>';
 document.body.append(d);d.querySelector("#relationshipClose").onclick=()=>d.close();return d;
}
async function readRequest(from,to){if(!currentUser)return null;const s=await getDoc(doc(db,"friendRequests",requestId(from,to)));return s.exists()?{id:s.id,...s.data()}:null}
async function renderRequestButton(uid,host){
 if(!currentUser||uid===currentUser.uid||!host)return;
 const [outgoing,incoming,friend]=await Promise.all([
  readRequest(currentUser.uid,uid),readRequest(uid,currentUser.uid),
  getDoc(doc(db,"users",currentUser.uid,"friends",uid))
 ]);
 let label="＋ Friend Request",action="send";
 if(friend.exists()){label="✓ বন্ধু";action="none"}
 else if(incoming?.status==="pending"){label="অনুরোধ গ্রহণ করুন";action="accept"}
 else if(outgoing?.status==="pending"){label="অনুরোধ পাঠানো হয়েছে";action="cancel"}
 let b=host.querySelector("[data-jfriend]");
 if(!b){b=document.createElement("button");b.dataset.jfriend="";b.className="primary";b.style.cssText="margin-left:8px;padding:8px 12px;border-radius:9px;font-weight:600";host.append(b)}
 b.textContent=label;b.dataset.friendUid=uid;b.dataset.friendAction=action;b.disabled=action==="none";
}
async function sendRequest(uid){
 if(!currentUser||busy)return;busy=true;
 try{
  const ref=doc(db,"friendRequests",requestId(currentUser.uid,uid));
  const existing=await getDoc(ref);
  if(existing.exists()&&existing.data().status==="pending"){notify("অনুরোধ আগেই পাঠানো হয়েছে");return}
  const me=await getDoc(doc(db,"userDirectory",currentUser.uid));
  await setDoc(ref,{from:currentUser.uid,to:uid,fromName:me.data()?.name||currentUser.displayName||"ব্যবহারকারী",fromPhoto:me.data()?.photo||"",status:"pending",createdAt:serverTimestamp(),updatedAt:serverTimestamp()});
  notify("বন্ধু অনুরোধ পাঠানো হয়েছে");await refreshPublicButtons();
 }catch(e){notify("অনুরোধ পাঠানো যায়নি: "+(e.code||e.message))}
 finally{busy=false}
}
async function acceptRequest(from){
 if(!currentUser||busy)return;busy=true;
 try{
  const req=doc(db,"friendRequests",requestId(from,currentUser.uid)),snap=await getDoc(req);
  if(!snap.exists()||snap.data().status!=="pending")throw new Error("অনুরোধটি আর সক্রিয় নেই");
  const batch=writeBatch(db),stamp=serverTimestamp();
  batch.update(req,{status:"accepted",updatedAt:stamp});
  batch.set(doc(db,"users",currentUser.uid,"friends",from),{uid:from,createdAt:stamp});
  batch.set(doc(db,"users",from,"friends",currentUser.uid),{uid:currentUser.uid,createdAt:stamp});
  await batch.commit();notify("বন্ধু অনুরোধ গ্রহণ করা হয়েছে");await openRelationships("requests");
 }catch(e){notify("অনুরোধ গ্রহণ হয়নি: "+(e.code||e.message))}
 finally{busy=false}
}
async function cancelRequest(from,to){
 const ref=doc(db,"friendRequests",requestId(from,to));await deleteDoc(ref);
}
async function openRelationships(tab="requests"){
 if(!currentUser){notify("আগে লগইন করুন");return}
 const d=ensureDialog(),body=$("#relationshipContent"),title=$("#relationshipTitle");
 title.textContent=tab==="friends"?"আমার বন্ধুরা":tab==="history"?"পুরোনো স্টোরি / হিস্ট্রি":"বন্ধু অনুরোধ";
 body.innerHTML='<p style="color:#718078">লোড হচ্ছে…</p>';d.showModal();
 try{
  if(tab==="history"){
   const snap=await getDocs(query(collection(db,"storyHistory"),where("uid","==",currentUser.uid),orderBy("createdAt","desc"),limit(100)));
   if(!snap.size){body.innerHTML='<p>এখনো কোনো পুরোনো স্টোরি সংরক্ষিত নেই।</p>';return}
   body.innerHTML=snap.docs.map(x=>{const s=x.data(),media=s.mediaType?.startsWith("video/")?'<video controls playsinline src="'+esc(s.mediaUrl)+'" style="width:100%;max-height:260px;border-radius:10px"></video>':'<img src="'+esc(s.mediaUrl)+'" alt="পুরোনো স্টোরি" style="width:100%;max-height:260px;object-fit:contain;border-radius:10px">';return '<article style="padding:10px 0;border-bottom:1px solid #e4ebe6">'+media+'<small style="display:block;color:#718078;margin-top:6px">সংরক্ষিত পুরোনো স্টোরি</small></article>'}).join("");return;
  }
  if(tab==="friends"){
   const snap=await getDocs(collection(db,"users",currentUser.uid,"friends"));
   if(!snap.size){body.innerHTML='<p>এখনো বন্ধু যোগ হয়নি।</p>';return}
   const rows=await Promise.all(snap.docs.map(async x=>{const p=await getDoc(doc(db,"userDirectory",x.id)),v=p.data()||{};return '<div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #e4ebe6">'+(v.photo?'<img src="'+esc(v.photo)+'" style="width:40px;height:40px;border-radius:50%;object-fit:cover">':'<span class="avatar">'+esc((v.name||"আ").charAt(0))+'</span>')+'<b>'+esc(v.name||"ব্যবহারকারী")+'</b><button data-open-friend="'+esc(x.id)+'" style="margin-left:auto;color:#087a43">প্রোফাইল</button></div>'}));body.innerHTML=rows.join("");return;
  }
  const [incoming,outgoing]=await Promise.all([
   getDocs(query(collection(db,"friendRequests"),where("to","==",currentUser.uid),limit(100))),
   getDocs(query(collection(db,"friendRequests"),where("from","==",currentUser.uid),limit(100)))
  ]);
  let html='<h4>আপনার কাছে আসা অনুরোধ</h4>';
  if(!incoming.size)html+='<p style="color:#718078">নতুন অনুরোধ নেই।</p>';
  for(const x of incoming.docs.filter(x=>x.data().status==="pending")){const v=x.data();html+='<div style="display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid #e4ebe6"><b style="flex:1">'+esc(v.fromName||"ব্যবহারকারী")+'</b><button class="primary" data-accept-friend="'+esc(v.from)+'">গ্রহণ</button><button data-reject-friend="'+esc(v.from)+'">বাতিল</button></div>'}
  html+='<h4>আপনার পাঠানো অনুরোধ</h4>';
  if(!outgoing.size)html+='<p style="color:#718078">পাঠানো অনুরোধ নেই।</p>';
  for(const x of outgoing.docs.filter(x=>x.data().status==="pending")){const v=x.data();let recipientName=v.toName||"";try{const recipient=await getDoc(doc(db,"userDirectory",v.to));if(recipient.exists())recipientName=recipient.data().name||recipientName}catch(nameError){console.warn("Could not load friend-request recipient name",nameError)}html+='<div style="display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid #e4ebe6"><b style="flex:1">'+esc(recipientName||"ব্যবহারকারী")+'</b><button data-cancel-friend="'+esc(v.to)+'">অনুরোধ বাতিল</button></div>'}
  body.innerHTML=html;
 }catch(e){body.innerHTML='<p>তালিকা লোড হয়নি: '+esc(e.code||e.message)+'</p>'}
}
async function refreshPublicButtons(){
 const card=document.querySelector("#posts .profile-public-head");
 const follow=card?.querySelector("[data-follow-uid]");if(follow)await renderRequestButton(follow.dataset.followUid,card);
}
document.addEventListener("click",async e=>{
 const f=e.target.closest("[data-jfriend]");if(f){const uid=f.dataset.friendUid,action=f.dataset.friendAction;if(action==="send")await sendRequest(uid);else if(action==="accept")await acceptRequest(uid);return}
 if(e.target.closest("#myFriendRequests")){openRelationships("requests");return}
 if(e.target.closest("#myFriendsList")){openRelationships("friends");return}
 if(e.target.closest("#myStoryHistory")){openRelationships("history");return}
 const accept=e.target.closest("[data-accept-friend]");if(accept){await acceptRequest(accept.dataset.acceptFriend);return}
 const reject=e.target.closest("[data-reject-friend]");if(reject){try{await cancelRequest(reject.dataset.rejectFriend,currentUser.uid);notify("অনুরোধ বাতিল করা হয়েছে");await openRelationships("requests")}catch(err){notify("বাতিল হয়নি: "+err.message)}return}
 const cancel=e.target.closest("[data-cancel-friend]");if(cancel){try{await cancelRequest(currentUser.uid,cancel.dataset.cancelFriend);notify("পাঠানো অনুরোধ বাতিল হয়েছে");await openRelationships("requests")}catch(err){notify("বাতিল হয়নি: "+err.message)}return}
 const open=e.target.closest("[data-open-friend]");if(open){$("#relationshipDialog")?.close();document.dispatchEvent(new CustomEvent("jogajog:open-profile",{detail:{uid:open.dataset.openFriend}}))}
});
function addProfileControls(){
 const profile=$("#profilePage");if(profile&&!profile.querySelector("#myFriendRequests")){
  const bar=document.createElement("div");bar.style.cssText="display:flex;gap:8px;flex-wrap:wrap;padding:0 16px 12px";
  bar.innerHTML='<button id="myFriendRequests" class="secondary" style="padding:9px 13px;border-radius:9px">বন্ধু অনুরোধ</button><button id="myFriendsList" class="secondary" style="padding:9px 13px;border-radius:9px">আমার বন্ধুরা</button>';
  profile.querySelector(".my-follow-counts")?.insertAdjacentElement("afterend",bar);
 }
 const stories=document.querySelector(".stories .section-heading");
 if(stories&&!$("#myStoryHistory")){const b=document.createElement("button");b.id="myStoryHistory";b.type="button";b.textContent="পুরোনো স্টোরি";b.style.cssText="margin-left:10px;color:#087a43;font-weight:600";stories.append(b)}
 const publicHead=document.querySelector("#posts .profile-public-head");
 const follow=publicHead?.querySelector("[data-follow-uid]");
 if(follow&&!publicHead.querySelector("[data-jfriend]"))renderRequestButton(follow.dataset.followUid,publicHead);
}
const observer=new MutationObserver(()=>addProfileControls());
observer.observe(document.body,{childList:true,subtree:true});
document.addEventListener("jogajog:open-profile",e=>{const uid=e.detail?.uid;if(uid)document.querySelector("#searchInput")?.dispatchEvent(new Event("input"))});
onAuthStateChanged(auth,user=>{currentUser=user;addProfileControls()});
