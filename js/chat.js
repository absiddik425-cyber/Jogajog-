import {collection,doc,addDoc,setDoc,updateDoc,onSnapshot,query,where,orderBy,getDocs,increment,startAt,endAt,limit} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {auth,db} from "./firebase.js";
import {uploadMedia} from "./cloudinary.js?v=upload-reliability-20270101";
import {createNotification} from "./notifications.js";
import {canMessageUser} from "./privacy.js?v=privacy-controls-v4-20261228";
const cid=(a,b)=>[a,b].sort().join('_');
let cur=null,subs=[],lastTyp=0;
export const opts={receipts:true};
export const presence=on=>updateDoc(doc(db,'users',auth.currentUser.uid),{online:on,lastSeen:Date.now()}).catch(()=>{});
export const watchChats=cb=>onSnapshot(query(collection(db,'conversations'),where('members','array-contains',auth.currentUser.uid)),s=>cb(s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.lastAt||0)-(a.lastAt||0))));
export function open(peer,h){close();const me=auth.currentUser.uid,id=cid(me,peer.uid),cr=doc(db,'conversations',id);cur={id,peer,members:[me,peer.uid],group:false,exists:false};
subs=[onSnapshot(query(collection(cr,'messages'),orderBy('at')),s=>{h.msgs(s.docs.map(d=>({id:d.id,...d.data()})));seen(s.docs,cr)},()=>{}),
onSnapshot(cr,d=>{if(cur)cur.exists=d.exists();h.conv(d.data()||{})},()=>{}),
onSnapshot(doc(db,'userDirectory',peer.uid),d=>h.peer(d.data()||{}))]}
export function openGroup(group,h){close();const cr=doc(db,'conversations',group.id);cur={id:group.id,peer:null,members:group.members||[],group:true,exists:true};subs=[onSnapshot(query(collection(cr,'messages'),orderBy('at')),s=>{h.msgs(s.docs.map(d=>({id:d.id,...d.data()})));seen(s.docs,cr)},()=>{}),onSnapshot(cr,d=>{if(cur){const data=d.data()||{};cur.members=data.members||cur.members;h.conv(data)}},()=>{})]}
export function close(){subs.forEach(u=>u());subs=[];cur=null}
async function seen(ds,cr){const me=auth.currentUser.uid,un=ds.filter(d=>d.data().from!==me&&!d.data().seen);if(!un.length)return;
if(opts.receipts)await Promise.all(un.map(d=>updateDoc(d.ref,{seen:true}).catch(()=>{})));
await updateDoc(cr,{[`unread.${me}`]:0}).catch(()=>{})}
export async function send({text='',file,replyTo}){const me=auth.currentUser.uid;if(!cur)throw new Error('আগে একটি চ্যাট খুলুন');const {id,peer}=cur;if(!cur.group&&peer?.uid&&!await canMessageUser(peer.uid))throw new Error('এই ব্যবহারকারী শুধু Followers-এর মেসেজ গ্রহণ করেন, অথবা আপনাদের মধ্যে Block চালু আছে।');const members=[...(cur.members||[me,peer.uid])].sort();let media=null;
if(file){const uploaded=await uploadMedia(file,{uid:me,kind:'chat'});media={url:uploaded.secure_url,name:file.name,type:file.type}}
const at=Date.now();
const unread={};members.filter(uid=>uid!==me).forEach(uid=>unread[uid]=increment(1));
await setDoc(doc(db,'conversations',id),{members,lastText:text||('📎 '+(media?.name||'')),lastAt:at,lastFrom:me,unread},{merge:true});
const messageRef=await addDoc(collection(db,'conversations',id,'messages'),{from:me,text,media,replyTo:replyTo||null,at,seen:false,reactions:{}});const preview=text||('📎 '+(media?.name||'ফাইল'));await Promise.all(members.filter(uid=>uid!==me).map(uid=>createNotification(uid,{type:'message',targetId:id,id:messageRef.id,text:'আপনাকে মেসেজ পাঠিয়েছেন: '+preview.slice(0,90)}).catch(e=>console.warn('Notification could not be sent',e))))}
export function typing(){const n=Date.now();if(!cur?.exists||n-lastTyp<2000)return;lastTyp=n;updateDoc(doc(db,'conversations',cur.id),{[`typing.${auth.currentUser.uid}`]:n}).catch(()=>{})}
const mref=id=>doc(db,'conversations',cur.id,'messages',id);
export const edit=(id,text)=>updateDoc(mref(id),{text,edited:true});
export const remove=id=>updateDoc(mref(id),{text:'',media:null,deleted:true});
export const react=(id,e)=>updateDoc(mref(id),{[`reactions.${auth.currentUser.uid}`]:e});
export async function findUsers(name){
 const term=String(name||'').trim().toLocaleLowerCase();
 if(term.length<2) return [];
 const users=collection(db,'userDirectory'),found=new Map();
 const searches=[
  query(users,orderBy('nameLower'),startAt(term),endAt(term+'\\uf8ff'),limit(50)),
  query(users,orderBy('name'),startAt(name.trim()),endAt(name.trim()+'\\uf8ff'),limit(50))
 ];
 for(const q of searches){
  try{
   const snap=await getDocs(q);
   snap.forEach(d=>{if(d.id!==auth.currentUser.uid)found.set(d.id,{uid:d.id,...d.data()})});
  }catch(e){console.warn('Name prefix search failed:',e);}
 }
 if(found.size===0){
  const snap=await getDocs(query(users,limit(300)));
  snap.forEach(d=>{
   const data=d.data(),display=String(data.name||'');
   const normalized=String(data.nameLower||display).trim().toLocaleLowerCase();
   if(d.id!==auth.currentUser.uid && normalized.includes(term))
    found.set(d.id,{uid:d.id,...data});
  });
 } else if(found.size<20){
  try{
   const snap=await getDocs(query(users,limit(300)));
   snap.forEach(d=>{
    const data=d.data(),display=String(data.name||'');
    const normalized=String(data.nameLower||display).trim().toLocaleLowerCase();
    if(d.id!==auth.currentUser.uid && normalized.includes(term))
     found.set(d.id,{uid:d.id,...data});
   });
  }catch(e){console.warn('Name substring search failed:',e);}
 }
 return [...found.values()].slice(0,20);
}
