import {collection,doc,addDoc,setDoc,updateDoc,onSnapshot,query,where} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {auth,db} from "./firebase.js";
import {ICE} from "./config.js";
let pc,local,cref,subs=[],face='user',t0=0,ui;
async function prep(video,u){ui=u;face='user';pc=new RTCPeerConnection({iceServers:ICE});
local=await navigator.mediaDevices.getUserMedia({audio:true,video:video?{facingMode:face}:false});
local.getTracks().forEach(k=>pc.addTrack(k,local));pc.ontrack=e=>ui.remote(e.streams[0]);ui.local(local);
pc.onconnectionstatechange=()=>{const s=pc.connectionState;if(s==='connected'){t0=Date.now();ui.connected()}if(s==='failed')hangup()}}
const cands=(col,p)=>onSnapshot(collection(cref,col),q=>q.docChanges().forEach(c=>c.type==='added'&&p.addIceCandidate(c.doc.data()).catch(()=>{})));
export async function start(peer,video,u){await prep(video,u);const r=doc(collection(db,'calls'));cref=r;const p=pc;
p.onicecandidate=e=>e.candidate&&addDoc(collection(r,'callerCandidates'),e.candidate.toJSON());
const o=await p.createOffer();
// Create the parent call document before ICE gathering starts. This prevents
// early ICE candidates from being rejected by participant-only Firestore rules.
await setDoc(r,{from:auth.currentUser.uid,to:peer.uid,video,status:'preparing',at:Date.now()});
await p.setLocalDescription(o);
await updateDoc(r,{offer:{type:o.type,sdp:o.sdp},status:'ringing'});
let got=false;subs.push(onSnapshot(r,async s=>{const d=s.data();if(!d)return;
if(d.answer&&!got){got=true;await p.setRemoteDescription(d.answer);subs.push(cands('calleeCandidates',p))}
if(d.status==='rejected'||d.status==='ended')cleanup()}));
setTimeout(()=>{if(cref===r&&!t0)hangup()},45000)}
export async function answer(id,d,u){await prep(d.video,u);cref=doc(db,'calls',id);const p=pc;
p.onicecandidate=e=>e.candidate&&addDoc(collection(cref,'calleeCandidates'),e.candidate.toJSON());
await p.setRemoteDescription(d.offer);subs.push(cands('callerCandidates',p));
const a=await p.createAnswer();await p.setLocalDescription(a);
await updateDoc(cref,{answer:{type:a.type,sdp:a.sdp},status:'accepted',answeredAt:Date.now()});
subs.push(onSnapshot(cref,s=>{const x=s.data();if(x&&x.status==='ended')cleanup()}))}
export const reject=id=>updateDoc(doc(db,'calls',id),{status:'rejected'});
export async function hangup(){const r=cref;if(r)await updateDoc(r,{status:'ended',duration:t0?Math.round((Date.now()-t0)/1000):0}).catch(()=>{});cleanup()}
function cleanup(){subs.forEach(u=>u());subs=[];local?.getTracks().forEach(k=>k.stop());try{pc?.close()}catch{}pc=local=cref=null;t0=0;ui?.end()}
export const mute=()=>{const k=local?.getAudioTracks()[0];if(k)k.enabled=!k.enabled;return k?!k.enabled:false};
export const cam=()=>{const k=local?.getVideoTracks()[0];if(k)k.enabled=!k.enabled;return k?!k.enabled:false};
export async function flip(){if(!local?.getVideoTracks().length)return;face=face==='user'?'environment':'user';
const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:face}}),nt=s.getVideoTracks()[0];
await pc.getSenders().find(x=>x.track?.kind==='video').replaceTrack(nt);
local.getVideoTracks().forEach(k=>{k.stop();local.removeTrack(k)});local.addTrack(nt);ui.local(local)}
export const listenIncoming=cb=>onSnapshot(query(collection(db,'calls'),where('to','==',auth.currentUser.uid),where('status','==','ringing')),s=>s.docChanges().forEach(c=>{const d=c.doc.data();if(c.type==='added'&&Date.now()-d.at<45000)cb(c.doc.id,d)}));
export const watch=(id,cb)=>onSnapshot(doc(db,'calls',id),s=>cb(s.data()||{}));
export function history(cb){const me=auth.currentUser.uid,m={},f=s=>{s.forEach(d=>m[d.id]={id:d.id,...d.data()});cb(Object.values(m).sort((a,b)=>b.at-a.at))};
return[onSnapshot(query(collection(db,'calls'),where('from','==',me)),f),onSnapshot(query(collection(db,'calls'),where('to','==',me)),f)]}