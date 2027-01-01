import {auth,db} from "./firebase.js";
import {onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {collection,query,where,orderBy,limit,getDocs,addDoc,doc,getDoc,setDoc,deleteDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {uploadMedia} from "./cloudinary.js?v=upload-reliability-20270101";
import {getPrivacySettings,canReadPost} from "./privacy.js?v=privacy-controls-v4-20261228";
const $=s=>document.querySelector(s);
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const toast=msg=>{const el=$("#toast");if(!el)return;el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2800)};
const time=ts=>(ts?.toDate?ts.toDate():new Date()).toLocaleString("bn-BD",{dateStyle:"medium",timeStyle:"short"});
let reelsCache=[];
async function profile(uid){try{const s=await getDoc(doc(db,"userDirectory",uid));return s.exists()?s.data():{}}catch{return {}}}
async function getReels(){
 const user=auth.currentUser;if(!user)return [];
 const [publicSnap,ownSnap,followingSnap]=await Promise.all([
  getDocs(query(collection(db,"reels"),where("audience","==","everyone"),where("profileVisibility","==","everyone"),orderBy("createdAt","desc"),limit(50))),
  getDocs(query(collection(db,"reels"),where("uid","==",user.uid),orderBy("createdAt","desc"),limit(50))),
  getDocs(collection(db,"users",user.uid,"following"))
 ]);
 const followed=await Promise.all(followingSnap.docs.map(d=>getDocs(query(collection(db,"reels"),where("uid","==",d.id),orderBy("createdAt","desc"),limit(30))).catch(()=>null)));
 const map=new Map();[...publicSnap.docs,...ownSnap.docs,...followed.filter(Boolean).flatMap(s=>s.docs)].forEach(d=>map.set(d.id,{id:d.id,...d.data()}));
 const visible=[];for(const reel of map.values())if(await canReadPost(reel))visible.push(reel);
 return visible.sort((a,b)=>(b.createdAt?.toMillis?.()||0)-(a.createdAt?.toMillis?.()||0)).slice(0,70);
}
async function renderReels(){
 const root=$("#reelsFeed");if(!root)return;
 if(!auth.currentUser){root.innerHTML='<div class="empty-state">রিলস দেখতে ও তৈরি করতে আগে লগইন করুন।</div>';return}
 root.innerHTML='<div class="empty-state">রিলস লোড হচ্ছে…</div>';
 try{
  reelsCache=await getReels();root.innerHTML="";
  for(const reel of reelsCache){
   const [likes,comments,ownLike,author]=await Promise.all([
    getDocs(collection(db,"reels",reel.id,"likes")),
    getDocs(query(collection(db,"reels",reel.id,"comments"),orderBy("createdAt","asc"),limit(20))),
    getDoc(doc(db,"reels",reel.id,"likes",auth.currentUser.uid)),
    profile(reel.uid)
   ]);
   const authorPhoto=reel.authorPhoto||author.photo||"";
   const commentsHtml=comments.docs.map(d=>{const c=d.data();return '<div class="reel-comment"><b>'+safe(c.authorName||"ব্যবহারকারী")+'</b><span>'+safe(c.text)+'</span></div>'}).join("");
   const card=document.createElement("article");card.className="reel-card";card.dataset.reelId=reel.id;
   card.innerHTML='<div class="reel-video-wrap"><video controls playsinline preload="metadata" src="'+safe(reel.videoUrl)+'"></video></div><div class="reel-info"><div class="reel-author">'+(authorPhoto?'<img src="'+safe(authorPhoto)+'" alt="">':'<span class="reel-avatar">'+safe((reel.authorName||"আ").charAt(0))+'</span>')+'<b>'+safe(reel.authorName||"JOGAJOG ব্যবহারকারী")+'</b><small>'+time(reel.createdAt)+'</small></div>'+(reel.caption?'<p class="reel-caption">'+safe(reel.caption)+'</p>':'')+'<div class="reel-actions"><button type="button" class="reel-like '+(ownLike.exists()?"active":"")+'">♥ '+likes.size+' লাইক</button><button type="button" class="reel-comment-toggle">মন্তব্য · '+comments.size+'</button><button type="button" class="reel-share">↗ শেয়ার</button></div><div class="reel-comments">'+commentsHtml+'<form class="reel-comment-form"><input name="comment" maxlength="1000" placeholder="মন্তব্য লিখুন…" required><button type="submit">পাঠান</button></form></div></div>';
   root.append(card);
  }
  if(!reelsCache.length)root.innerHTML='<div class="empty-state">এখনো কোনো রিলস নেই। প্রথম রিলসটি তৈরি করুন।</div>';
  const sharedId=new URLSearchParams(location.search).get("reel");
  if(sharedId){const target=[...root.querySelectorAll(".reel-card")].find(el=>el.dataset.reelId===sharedId);if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:"smooth",block:"center"}));}
 }catch(e){root.innerHTML='<div class="empty-state">রিলস লোড হয়নি: '+safe(e.message)+'<br>Firestore Rules ও Firebase Index পরীক্ষা করুন।</div>'}
}
const form=$("#reelUploadForm");
form?.addEventListener("submit",async e=>{
 e.preventDefault();const user=auth.currentUser;if(!user){toast("রিলস দিতে আগে লগইন করুন");return}
 const file=$("#reelFile")?.files?.[0],caption=$("#reelCaption")?.value.trim()||"";
 if(!file||!file.type.startsWith("video/")){toast("একটি ভিডিও নির্বাচন করুন");return}
 if(file.size>100*1024*1024){toast("ভিডিও ১০০ MB-এর কম হতে হবে");return}
 const btn=$("#reelPublishBtn");btn.disabled=true;btn.textContent="আপলোড হচ্ছে…";
 try{
  const uploaded=await uploadMedia(file,{uid:user.uid,kind:"reel"});
  const me=await profile(user.uid),privacy=await getPrivacySettings(user.uid);
  await addDoc(collection(db,"reels"),{uid:user.uid,authorName:me.name||user.displayName||"ব্যবহারকারী",authorPhoto:me.photo||"",caption,videoUrl:uploaded.secure_url,mediaType:file.type,audience:privacy.postVisibility==="followers"?"followers":"everyone",profileVisibility:privacy.profileVisibility==="followers"?"followers":"everyone",createdAt:serverTimestamp()});
  form.reset();$("#reelPreview").innerHTML="";toast("রিলস অনলাইনে প্রকাশ হয়েছে");await renderReels();
 }catch(err){toast("রিলস প্রকাশ হয়নি: "+(err.code||err.message))}
 finally{btn.disabled=false;btn.textContent="রিলস প্রকাশ করুন"}
});
$("#reelFile")?.addEventListener("change",e=>{const f=e.target.files?.[0],preview=$("#reelPreview");if(!preview)return;preview.innerHTML="";if(!f)return;if(!f.type.startsWith("video/")){toast("শুধু ভিডিও ফাইল নির্বাচন করুন");e.target.value="";return}const v=document.createElement("video");v.controls=true;v.playsInline=true;v.preload="metadata";v.src=URL.createObjectURL(f);preview.append(v)});
$("#reelsFeed")?.addEventListener("click",async e=>{
 const card=e.target.closest(".reel-card");if(!card)return;const reel=reelsCache.find(x=>x.id===card.dataset.reelId),user=auth.currentUser;if(!reel)return;
 if(e.target.closest(".reel-like")){if(!user){toast("লাইক দিতে আগে লগইন করুন");return}const ref=doc(db,"reels",reel.id,"likes",user.uid);try{const old=await getDoc(ref);if(old.exists())await deleteDoc(ref);else await setDoc(ref,{uid:user.uid,createdAt:serverTimestamp()});await renderReels()}catch(err){toast("লাইক দেওয়া যায়নি: "+err.message)}}
 else if(e.target.closest(".reel-comment-toggle"))card.querySelector(".reel-comment-form input")?.focus();
 else if(e.target.closest(".reel-share")){const sharePage=new URL(location.href);sharePage.searchParams.set("reel",reel.id);const shareUrl=sharePage.toString();try{if(navigator.share)await navigator.share({title:"JOGAJOG যোগাযোগের রিলস",text:reel.caption||"একটি রিলস দেখুন",url:shareUrl});else{await navigator.clipboard.writeText(shareUrl);toast("JOGAJOG লিংক কপি হয়েছে")}}catch(err){if(err.name!=="AbortError")toast("শেয়ার করা যায়নি")}}
});
$("#reelsFeed")?.addEventListener("submit",async e=>{
 const f=e.target.closest(".reel-comment-form");if(!f)return;e.preventDefault();const card=f.closest(".reel-card"),reel=reelsCache.find(x=>x.id===card?.dataset.reelId),user=auth.currentUser,input=f.elements.comment,body=input.value.trim();if(!reel||!user||!body)return;
 const btn=f.querySelector("button");btn.disabled=true;try{const me=await profile(user.uid);await addDoc(collection(db,"reels",reel.id,"comments"),{uid:user.uid,authorName:me.name||user.displayName||"ব্যবহারকারী",authorPhoto:me.photo||"",text:body,createdAt:serverTimestamp()});await renderReels();toast("মন্তব্য প্রকাশিত হয়েছে")}catch(err){toast("মন্তব্য করা যায়নি: "+err.message)}finally{btn.disabled=false}
});
window.addEventListener("jogajog:show-reels",renderReels);
onAuthStateChanged(auth,()=>{if(new URLSearchParams(location.search).has("reel"))document.querySelector('[data-page="videos"]')?.click();else if(!$("#reelsPage")?.hidden)renderReels()});
