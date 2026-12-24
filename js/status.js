import {collection,doc,addDoc,getDoc,updateDoc,onSnapshot,query,where,arrayUnion} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {auth,db} from "./firebase.js";
import {uploadMedia} from "./cloudinary.js";
export async function post({text='',bg='#0755C9',file}){const u=auth.currentUser;let media=null;
if(file){const uploaded=await uploadMedia(file,{uid:u.uid,kind:'status'});media={url:uploaded.secure_url,type:file.type}}
const d=(await getDoc(doc(db,'users',u.uid))).data()||{},n=Date.now();
await addDoc(collection(db,'status'),{uid:u.uid,name:d.name||'',photo:d.photo||null,text,bg,media,at:n,expires:n+864e5,seenBy:[]})}
export const seen=id=>updateDoc(doc(db,'status',id),{seenBy:arrayUnion(auth.currentUser.uid)}).catch(()=>{});
export const watch=cb=>onSnapshot(query(collection(db,'status'),where('expires','>',Date.now())),s=>{const g={};
s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>a.at-b.at).forEach(x=>(g[x.uid]??={uid:x.uid,name:x.name,photo:x.photo,items:[]}).items.push(x));cb(Object.values(g))});
