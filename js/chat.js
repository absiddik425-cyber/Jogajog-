import {collection,doc,addDoc,setDoc,updateDoc,onSnapshot,query,where,orderBy,getDocs,increment,startAt,endAt,limit} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {ref,uploadBytes,getDownloadURL} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";
import {auth,db,storage} from "./firebase.js";
const cid=(a,b)=>[a,b].sort().join('_');
let cur=null,subs=[],lastTyp=0;
export const opts={receipts:true};
export const presence=on=>updateDoc(doc(db,'users',auth.currentUser.uid),{online:on,lastSeen:Date.now()}).catch(()=>{});
export const watchChats=cb=>onSnapshot(query(collection(db,'conversations'),where('members','array-contains',auth.currentUser.uid)),s=>cb(s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.lastAt||0)-(a.lastAt||0))));
export function open(peer,h){close();const me=auth.currentUser.uid,id=cid(me,peer.uid),cr=doc(db,'conversations',id);cur={id,peer,exists:false};
subs=[onSnapshot(query(collection(cr,'messages'),orderBy('at')),s=>{h.msgs(s.docs.map(d=>({id:d.id,...d.data()})));seen(s.docs,cr)},()=>{}),
onSnapshot(cr,d=>{if(cur)cur.exists=d.exists();h.conv(d.data()||{})},()=>{}),
onSnapshot(doc(db,'users',peer.uid),d=>h.peer(d.data()||{}))]}
export function close(){subs.forEach(u=>u());subs=[];cur=null}
async function seen(ds,cr){const me=auth.currentUser.uid,un=ds.filter(d=>d.data().from!==me&&!d.data().seen);if(!un.length)return;
if(opts.receipts)await Promise.all(un.map(d=>updateDoc(d.ref,{seen:true}).catch(()=>{})));
await updateDoc(cr,{[`unread.${me}`]:0}).catch(()=>{})}
export async function send({text='',file,replyTo}){const me=auth.currentUser.uid,{id,peer}=cur;let media=null;
if(file){const r=ref(storage,`users/${me}/chat/${Date.now()}_${file.name}`);await uploadBytes(r,file);media={url:await getDownloadURL(r),name:file.name,type:file.type}}
const at=Date.now();
await setDoc(doc(db,'conversations',id),{members:[me,peer.uid],lastText:text||('📎 '+(media?.name||'')),lastAt:at,lastFrom:me,unread:{[peer.uid]:increment(1)}},{merge:true});
await addDoc(collection(db,'conversations',id,'messages'),{from:me,text,media,replyTo:replyTo||null,at,seen:false,reactions:{}})}
export function typing(){const n=Date.now();if(!cur?.exists||n-lastTyp<2000)return;lastTyp=n;updateDoc(doc(db,'conversations',cur.id),{[`typing.${auth.currentUser.uid}`]:n}).catch(()=>{})}
const mref=id=>doc(db,'conversations',cur.id,'messages',id);
export const edit=(id,text)=>updateDoc(mref(id),{text,edited:true});
export const remove=id=>updateDoc(mref(id),{text:'',media:null,deleted:true});
export const react=(id,e)=>updateDoc(mref(id),{[`reactions.${auth.currentUser.uid}`]:e});
export async function findUsers(name){
 const term=String(name||'').trim().toLocaleLowerCase();
 if(term.length<2) return [];
 const users=collection(db,'users'),found=new Map();
 const searches=[
  query(users,orderBy('nameLower'),startAt(term),endAt(term+'\\uf8ff'),limit(20)),
  query(users,orderBy('name'),startAt(name.trim()),endAt(name.trim()+'\\uf8ff'),limit(20))
 ];
 for(const q of searches){
  try{const snap=await getDocs(q);snap.forEach(d=>{if(d.id!==auth.currentUser.uid)found.set(d.id,{uid:d.id,...d.data()})})}catch(e){console.warn('Name search query failed',e)}
 }
 return [...found.values()].slice(0,20);
}