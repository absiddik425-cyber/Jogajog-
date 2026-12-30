import {auth,db} from "./firebase.js";
import {collection,doc,getDoc,getDocs,setDoc,deleteDoc,query,orderBy,startAt,endAt,limit,serverTimestamp,arrayUnion,arrayRemove,where,writeBatch} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const defaults={profileVisibility:"everyone",postVisibility:"everyone",messagePermission:"everyone"};
let cachedSettingsUid=null,cachedSettings=null;
export async function getPrivacySettings(uid=auth.currentUser?.uid){if(!uid)return {...defaults};if(uid===auth.currentUser?.uid&&cachedSettingsUid===uid&&cachedSettings)return {...cachedSettings};try{const s=await getDoc(doc(db,"users",uid,"private","settings"));const value={...defaults,...(s.exists()?s.data():{})};if(uid===auth.currentUser?.uid){cachedSettingsUid=uid;cachedSettings=value}return {...value}}catch{return {...defaults}}}
async function follows(target,viewer){if(!target||!viewer)return false;try{return (await getDoc(doc(db,"users",target,"followers",viewer))).exists()}catch{return false}}
export async function isBlockedEitherWay(uid){const me=auth.currentUser?.uid;if(!me||!uid||uid===me)return false;try{const settings=await getPrivacySettings(me);return (settings.blockedUsers||[]).includes(uid)}catch{return false}}
export async function canViewProfile(uid){const me=auth.currentUser?.uid;if(!me||!uid)return false;if(me===uid)return true;if(await isBlockedEitherWay(uid))return false;try{const s=await getDoc(doc(db,"userDirectory",uid));const visibility=s.exists()?s.data().profileVisibility:"everyone";return visibility!=="followers"||await follows(uid,me)}catch{return false}}
export async function canReadPost(post){const me=auth.currentUser?.uid;if(!me||!post?.uid)return false;if(me===post.uid)return true;if(await isBlockedEitherWay(post.uid))return false;return post.audience!=="followers"&&post.profileVisibility!=="followers"||await follows(post.uid,me)}
export async function canMessageUser(uid){const me=auth.currentUser?.uid;if(!me||!uid||me===uid)return false;if(await isBlockedEitherWay(uid))return false;try{const s=await getDoc(doc(db,"userDirectory",uid));const permission=s.exists()?s.data().messagePermission:"everyone";return permission!=="followers"||await follows(uid,me)}catch{return false}}
async function paintBlocked(){const root=$("#blockedUsersList");if(!root||!auth.currentUser)return;root.innerHTML='<p class="settings-note">লোড হচ্ছে…</p>';try{const s=await getDoc(doc(db,"users",auth.currentUser.uid,"private","settings"));const ids=s.exists()?(s.data().blockedUsers||[]):[];const rows=await Promise.all(ids.map(async uid=>{const p=await getDoc(doc(db,"userDirectory",uid));const name=p.exists()?p.data().name:"ব্যবহারকারী";return '<div class="security-info"><b>'+esc(name)+'</b><button type="button" class="secondary settings-save unblock-user" data-uid="'+esc(uid)+'">Unblock</button></div>'}));root.innerHTML=rows.join("")||'<p class="settings-note">কাউকে Block করা হয়নি।</p>'}catch(e){root.innerHTML='<p class="settings-note">Block তালিকা লোড হয়নি: '+esc(e.message)+'</p>'}}
export async function savePrivacySettings(){
 const status=$("#settingsStatus"),button=$("#savePrivacySettings");
 if(!auth.currentUser){if(status)status.textContent="সেটিংস সংরক্ষণ করতে আগে লগইন করুন।";return}
 const user=auth.currentUser;
 const profileVisibility=$("#profileVisibility")?.value||"everyone";
 const postVisibility=$("#postVisibility")?.value||"everyone";
 const messagePermission=$("#messagePermission")?.value||"everyone";
 if(button){button.disabled=true;button.textContent="সংরক্ষণ হচ্ছে…"}
 if(status)status.textContent="গোপনীয়তার সেটিংস সংরক্ষণ হচ্ছে…";
 try{
  const previous=await getPrivacySettings(user.uid);
  const next={...previous,profileVisibility,postVisibility,messagePermission};
  await setDoc(doc(db,"users",user.uid,"private","settings"),{profileVisibility,postVisibility,messagePermission,updatedAt:serverTimestamp()},{merge:true});
  cachedSettingsUid=user.uid;cachedSettings=next;
  await setDoc(doc(db,"userDirectory",user.uid),{profileVisibility,messagePermission,updatedAt:serverTimestamp()},{merge:true});
  const changedPostSettings={};
  if(previous.profileVisibility!==profileVisibility)changedPostSettings.profileVisibility=profileVisibility;
  if(previous.postVisibility!==postVisibility)changedPostSettings.audience=postVisibility;
  if(Object.keys(changedPostSettings).length){
   try{
    const posts=await getDocs(query(collection(db,"posts"),where("uid","==",user.uid)));
    for(let i=0;i<posts.docs.length;i+=400){
     const batch=writeBatch(db);
     posts.docs.slice(i,i+400).forEach(post=>batch.update(post.ref,changedPostSettings));
     await batch.commit();
    }
   }catch(postError){
    if(status)status.textContent="গোপনীয়তার মূল সেটিংস সংরক্ষিত হয়েছে, তবে পুরোনো পোস্ট আপডেট হয়নি: "+(postError.code||postError.message);
    return;
   }
   try{
    const reels=await getDocs(query(collection(db,"reels"),where("uid","==",user.uid)));
    for(let i=0;i<reels.docs.length;i+=400){
     const batch=writeBatch(db);
     reels.docs.slice(i,i+400).forEach(reel=>batch.update(reel.ref,changedPostSettings));
     await batch.commit();
    }
   }catch(reelError){
    if(status)status.textContent="গোপনীয়তার মূল সেটিংস সংরক্ষিত হয়েছে, তবে পুরোনো রিলস আপডেট হয়নি: "+(reelError.code||reelError.message);
    return;
   }
  }
  if(status)status.textContent="গোপনীয়তার সেটিংস সফলভাবে সংরক্ষণ হয়েছে।";
 }catch(e){
  if(status)status.textContent="সেটিংস সংরক্ষণ হয়নি: "+(e.code||e.message||"অজানা সমস্যা");
 }finally{
  if(button){button.disabled=false;button.textContent="গোপনীয়তা সংরক্ষণ করুন"}
 }
}
async function loadPrefs(user){if(!user)return;const s=await getPrivacySettings(user.uid);for(const [id,key] of [["profileVisibility","profileVisibility"],["postVisibility","postVisibility"],["messagePermission","messagePermission"]]){const el=$("#"+id);if(el)el.value=s[key]||"everyone"}await paintBlocked()}

$("#savePrivacySettings")?.addEventListener("click",()=>savePrivacySettings());
$("#blockSearch")?.addEventListener("input",()=>{clearTimeout(window.__jogajogBlockTimer);const term=$("#blockSearch").value.trim().toLocaleLowerCase();if(term.length<2){$("#blockSearchResults").innerHTML="";return}window.__jogajogBlockTimer=setTimeout(async()=>{try{const snap=await getDocs(query(collection(db,"userDirectory"),orderBy("nameLower"),startAt(term),endAt(term+"\uf8ff"),limit(8)));$("#blockSearchResults").innerHTML=snap.docs.filter(d=>d.id!==auth.currentUser?.uid).map(d=>'<button type="button" class="secondary settings-save block-user" data-uid="'+esc(d.id)+'">'+esc(d.data().name||"ব্যবহারকারী")+' — Block</button>').join("")||'<p class="settings-note">কাউকে পাওয়া যায়নি।</p>'}catch(e){$("#blockSearchResults").textContent="ব্যবহারকারী খোঁজা যায়নি: "+(e.code||e.message)}},250)});
$("#blockSearchResults")?.addEventListener("click",async e=>{const b=e.target.closest(".block-user");if(!b||!auth.currentUser)return;try{const me=auth.currentUser.uid,target=b.dataset.uid;await setDoc(doc(db,"users",me,"private","settings"),{blockedUsers:arrayUnion(target),updatedAt:serverTimestamp()},{merge:true});cachedSettings=null;await Promise.all([deleteDoc(doc(db,"users",me,"following",target)),deleteDoc(doc(db,"users",target,"following",me)),deleteDoc(doc(db,"users",target,"followers",me)),deleteDoc(doc(db,"users",me,"followers",target))]);$("#blockSearch").value="";$("#blockSearchResults").innerHTML="";await paintBlocked();$("#settingsStatus").textContent="ব্যবহারকারী Block করা হয়েছে।"}catch(err){$("#settingsStatus").textContent="Block করা যায়নি: "+(err.code||err.message)}});
$("#blockedUsersList")?.addEventListener("click",async e=>{const b=e.target.closest(".unblock-user");if(!b||!auth.currentUser)return;try{await setDoc(doc(db,"users",auth.currentUser.uid,"private","settings"),{blockedUsers:arrayRemove(b.dataset.uid),updatedAt:serverTimestamp()},{merge:true});cachedSettings=null;await paintBlocked();$("#settingsStatus").textContent="Unblock করা হয়েছে।"}catch(err){$("#settingsStatus").textContent="Unblock করা যায়নি: "+(err.code||err.message)}});
onAuthStateChanged(auth,user=>{cachedSettingsUid=user?.uid||null;cachedSettings=null;loadPrefs(user)});if(auth.currentUser)loadPrefs(auth.currentUser);
