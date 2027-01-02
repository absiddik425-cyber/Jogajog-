import {auth,db,functions} from "./firebase.js";
import {onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {collection,query,orderBy,startAt,endAt,limit,getDocs,doc,getDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {httpsCallable} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js";

const badgeCache=new Map();
const badgeColors={
 green:{label:"সবুজ",check:"#e53935"},
 yellow:{label:"হলুদ",check:"#087a43"},
 red:{label:"লাল",check:"#087a43"}
};
const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function activeBadge(data){
 if(!data||data.status!=="active"||!badgeColors[data.color])return false;
 const expiry=data.expiresAt?.toDate?data.expiresAt.toDate():data.expiresAt?new Date(data.expiresAt):null;
 return !expiry||(!Number.isNaN(expiry.getTime())&&expiry.getTime()>Date.now());
}
export async function getVerifiedBadge(uid){
 if(!uid)return null;
 const cached=badgeCache.get(uid);
 if(cached&&cached.until>Date.now())return cached.value;
 try{
  const snap=await getDoc(doc(db,"verifiedBadges",uid));
  const data=snap.exists()?snap.data():null;
  const value=activeBadge(data)?data:null;
  badgeCache.set(uid,{value,until:Date.now()+30000});
  return value;
 }catch(error){console.warn("Verified badge lookup failed",error);return null}
}
export function badgeMarkup(badge){
 if(!badge||!badgeColors[badge.color])return "";
 const c=badgeColors[badge.color];
 return '<span class="jog-verified-badge jog-verified-'+badge.color+'" role="img" aria-label="'+c.label+' ভেরিফাইড" title="'+c.label+' ভেরিফাইড"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8 14.7 3l3-.1 1.3 2.7 2.5 1.7-.5 3 1 2.8-2 2.3-.6 3-3 .7-2.4 1.8-2.8-1-2.8 1-2.4-1.8-3-.7-.6-3-2-2.3 1-2.8-.5-3 2.5-1.7 1.3-2.7 3 .1z" fill="currentColor"/><path d="m7.4 12.2 3 3 6.3-6.4" fill="none" stroke="'+c.check+'" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
}
function installStyles(){
 if(document.getElementById("jogVerifiedBadgeStyles"))return;
 const style=document.createElement("style");style.id="jogVerifiedBadgeStyles";
 style.textContent=`.jog-verified-badge{display:inline-flex;vertical-align:middle;align-items:center;justify-content:center;width:19px;height:19px;margin-inline-start:4px;flex:0 0 auto}.jog-verified-badge svg{width:100%;height:100%;display:block}.jog-verified-green{color:#078447}.jog-verified-yellow{color:#e8b923}.jog-verified-red{color:#e53935}.post-author-link,.comment-author{display:inline-flex;align-items:center;gap:1px}.jog-badge-admin{padding:14px;margin-top:14px;border:1px solid #dce8df;border-radius:14px;background:#fbfefc;color:#173326}.jog-badge-admin h3{margin:0 0 8px}.jog-badge-admin p{font-size:13px;color:#64756a}.jog-badge-admin input,.jog-badge-admin select{box-sizing:border-box;width:100%;padding:10px;border:1px solid #d7e4da;border-radius:9px;margin:5px 0 10px;font:inherit}.jog-badge-admin button{border:0;border-radius:9px;padding:9px 12px;background:#087a43;color:#fff;font:inherit;cursor:pointer}.jog-badge-admin button:disabled{opacity:.55;cursor:wait}.jog-badge-results,.jog-badge-list{display:grid;gap:7px;margin:8px 0}.jog-badge-results button,.jog-badge-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px;border:1px solid #e0e9e2;border-radius:9px;background:#fff;color:#173326}.jog-badge-results button{width:100%;text-align:left}.jog-badge-row small{display:block;color:#65766b}.jog-badge-row .revoke{background:#b42318;padding:6px 9px;font-size:12px}`;
 document.head.append(style);
}
function installAdminPanel(){
 const settings=document.querySelector("#settingsDialog");
 if(!settings||document.querySelector("#jogBadgeAdmin"))return;
 const panel=document.createElement("section");panel.id="jogBadgeAdmin";panel.className="jog-badge-admin";panel.hidden=true;
 panel.innerHTML='<h3>Admin · Verified Badge</h3><p>এখান থেকে বিনামূল্যে ভেরিফাইড ব্যাজ দিন, রং পরিবর্তন করুন, মেয়াদ নির্ধারণ করুন অথবা বাতিল করুন। এখানে কোনো পেমেন্ট বা টাকা কাটার ব্যবস্থা নেই। নির্ধারিত মূল্য ১ জানুয়ারি ২০২৭ থেকে ৩১ ডিসেম্বর ২০২৯ পর্যন্ত অপরিবর্তিত থাকবে।</p><label>ব্যবহারকারীর নাম খুঁজুন<input id="jogBadgeSearch" type="search" placeholder="কমপক্ষে ২ অক্ষর লিখুন"></label><div id="jogBadgeSearchResults" class="jog-badge-results"></div><div id="jogBadgeSelected" hidden></div><label>ব্যাজের রং<select id="jogBadgeColor"><option value="green">সবুজ — ৳১৫০/মাস (পরবর্তী পেমেন্ট আপডেট)</option><option value="yellow">হলুদ — ৳২৫০/মাস (পরবর্তী পেমেন্ট আপডেট)</option><option value="red">লাল — ৳৪০০/মাস (পরবর্তী পেমেন্ট আপডেট)</option></select></label><label>মেয়াদ শেষের তারিখ (ঐচ্ছিক)<input id="jogBadgeExpiry" type="date"></label><label>কারণ / নোট (ঐচ্ছিক)<input id="jogBadgeReason" type="text" maxlength="250" placeholder="Admin-এর নোট"></label><button id="jogBadgeGrant" type="button" disabled>বিনামূল্যে ব্যাজ দিন / রং পরিবর্তন</button><p id="jogBadgeStatus" role="status"></p><h4>ব্যাজপ্রাপ্ত অ্যাকাউন্ট</h4><div id="jogBadgeList" class="jog-badge-list">তালিকা লোড হচ্ছে…</div><h4>Admin কার্যক্রমের অডিট ইতিহাস</h4><div id="jogBadgeAudit" class="jog-badge-list">অডিট লোড হচ্ছে…</div>';
 settings.append(panel);
 let selectedUid=null,searchTimer=null;
 const $=s=>panel.querySelector(s);
 const say=message=>$("#jogBadgeStatus").textContent=message;
 async function loadList(){
  $("#jogBadgeList").textContent="তালিকা লোড হচ্ছে…";
  try{
   const result=await httpsCallable(functions,"listVerifiedBadges")({});
   const items=result.data?.items||[];
   if(!items.length){$("#jogBadgeList").textContent="এখনো কোনো ব্যাজ দেওয়া হয়নি।";return}
   const rows=await Promise.all(items.map(async item=>{
    let name=item.uid;try{const s=await getDoc(doc(db,"userDirectory",item.uid));if(s.exists())name=s.data().name||name}catch{}
    const date=item.expiresAt?new Date(item.expiresAt).toLocaleDateString("bn-BD"):"মেয়াদ নেই";
    const status=item.status==="active"?"সক্রিয়":item.status==="expired"?"মেয়াদ শেষ":"বাতিল";
    return '<div class="jog-badge-row"><span>'+badgeMarkup(item.status==="active"?item:null)+'<b>'+esc(name)+'</b><small>'+esc(item.uid)+' · '+status+' · '+date+' · '+(item.grantType==="admin_free"?"Admin Free":"অন্যান্য")+'</small></span>'+(item.status==="active"?'<button class="revoke" type="button" data-revoke="'+esc(item.uid)+'">বাতিল</button>':"")+'</div>';
   }));
   $("#jogBadgeList").innerHTML=rows.join("");
   await loadAudit();
  }catch(error){$("#jogBadgeList").textContent="তালিকা লোড হয়নি: "+(error.message||error)}
 }
 async function loadAudit(){
  const host=$("#jogBadgeAudit");if(!host)return;host.textContent="অডিট লোড হচ্ছে…";
  try{const result=await httpsCallable(functions,"listVerifiedBadgeAudit")({});const items=result.data?.items||[];
   if(!items.length){host.textContent="এখনো কোনো Admin কার্যক্রম নেই।";return}
   host.innerHTML=items.map(item=>{const action=item.action==="granted"?"ব্যাজ দেওয়া":item.action==="updated"?"ব্যাজ/রং পরিবর্তন":"ব্যাজ বাতিল";const date=item.createdAt?new Date(item.createdAt).toLocaleString("bn-BD"):"";return '<div class="jog-badge-row"><span><b>'+esc(action)+'</b><small>'+esc(item.uid)+' · '+esc(item.color||"") +' · '+esc(date)+'</small><small>'+esc(item.reason||"কারণ উল্লেখ নেই")+'</small><small>Admin UID: '+esc(item.actorUid||"") +'</small></span></div>'}).join("");
  }catch(error){host.textContent="অডিট লোড হয়নি: "+(error.message||error)}
 }
 $("#jogBadgeSearch").addEventListener("input",()=>{
  clearTimeout(searchTimer);selectedUid=null;$("#jogBadgeGrant").disabled=true;$("#jogBadgeSelected").hidden=true;
  const term=$("#jogBadgeSearch").value.trim().toLocaleLowerCase();
  if(term.length<2){$("#jogBadgeSearchResults").innerHTML="";return}
  searchTimer=setTimeout(async()=>{
   try{
    const snap=await getDocs(query(collection(db,"userDirectory"),orderBy("nameLower"),startAt(term),endAt(term+"\uf8ff"),limit(10)));
    const results=await Promise.all(snap.docs.map(async d=>{
     const data=d.data(),badge=await getVerifiedBadge(d.id);
     return '<button type="button" data-select-uid="'+esc(d.id)+'" data-select-name="'+esc(data.name||"ব্যবহারকারী")+'">'+esc(data.name||"ব্যবহারকারী")+badgeMarkup(badge)+'<small> · '+esc(d.id)+'</small></button>';
    }));
    $("#jogBadgeSearchResults").innerHTML=results.join("")||"কোনো অ্যাকাউন্ট পাওয়া যায়নি।";
   }catch(error){$("#jogBadgeSearchResults").textContent="সার্চ করা যায়নি: "+(error.message||error)}
  },250);
 });
 $("#jogBadgeSearchResults").addEventListener("click",event=>{
  const button=event.target.closest("[data-select-uid]");if(!button)return;
  selectedUid=button.dataset.selectUid;$("#jogBadgeSelected").hidden=false;$("#jogBadgeSelected").textContent="নির্বাচিত: "+button.dataset.selectName+" ("+selectedUid+")";$("#jogBadgeGrant").disabled=false;
 });
 $("#jogBadgeGrant").addEventListener("click",async()=>{
  if(!selectedUid)return;
  const button=$("#jogBadgeGrant");button.disabled=true;say("সংরক্ষণ হচ্ছে…");
  try{
   const expiry=$("#jogBadgeExpiry").value;
   await httpsCallable(functions,"grantVerifiedBadge")({targetUid:selectedUid,color:$("#jogBadgeColor").value,expiresAt:expiry||null,reason:$("#jogBadgeReason").value.trim()});
   badgeCache.delete(selectedUid);say("বিনামূল্যে ব্যাজ দেওয়া / রং পরিবর্তন সফল হয়েছে। কোনো টাকা কাটা হয়নি।");await loadList();
  }catch(error){say("ব্যাজ দেওয়া যায়নি: "+(error.message||error))}
  finally{button.disabled=!selectedUid}
 });
 $("#jogBadgeList").addEventListener("click",async event=>{
  const button=event.target.closest("[data-revoke]");if(!button)return;
  if(!confirm("এই ব্যবহারকারীর ভেরিফাইড ব্যাজ বাতিল করবেন?"))return;
  button.disabled=true;
  try{await httpsCallable(functions,"revokeVerifiedBadge")({targetUid:button.dataset.revoke,reason:"Admin দ্বারা বাতিল"});badgeCache.delete(button.dataset.revoke);say("ব্যাজ বাতিল করা হয়েছে।");await loadList()}
  catch(error){say("বাতিল করা যায়নি: "+(error.message||error));button.disabled=false}
 });
 panel.addEventListener("toggle",()=>{});
 panel.dataset.initialized="true";
 panel._loadList=loadList;
}
installStyles();
installAdminPanel();
onAuthStateChanged(auth,async user=>{
 installAdminPanel();
 const panel=document.querySelector("#jogBadgeAdmin");if(!panel)return;
 panel.hidden=true;
 if(!user)return;
 try{
  const token=await user.getIdTokenResult();
  if(token.claims?.admin===true&&token.claims?.adminRole==="owner"){
   panel.hidden=false;
   panel._loadList?.();
  }
 }catch(error){console.warn("Admin badge panel permission check failed",error)}
});
