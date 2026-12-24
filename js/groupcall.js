import {collection,doc,setDoc,getDoc,updateDoc,addDoc,onSnapshot,query,where} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {auth,db} from "./firebase.js";
import {ICE} from "./config.js";
let callRef=null,local=null,peers=new Map(),subs=[],ringTimeout=null;
const me=()=>auth.currentUser.uid;
function listenSession(ref,pc,answerSide){
 let ready=false;
 subs.push(onSnapshot(ref,async s=>{const d=s.data();if(!d)return;
  if(!answerSide&&d.answer&&!ready){ready=true;await pc.setRemoteDescription(d.answer);watchCandidates(ref,'calleeCandidates',pc)}
 }));
}
function watchCandidates(ref,name,pc){
 subs.push(onSnapshot(collection(ref,name),s=>s.docChanges().forEach(c=>{
  if(c.type==='added')pc.addIceCandidate(c.doc.data()).catch(()=>{});
 })));
}
async function makePeer(uid,ref,video,ui,offerer){
 const pc=new RTCPeerConnection({iceServers:ICE});
 peers.set(uid,pc);
 local.getTracks().forEach(t=>pc.addTrack(t,local));
 pc.ontrack=e=>ui.remote(uid,e.streams[0]);
 pc.onicecandidate=e=>{if(e.candidate)addDoc(collection(ref,offerer?'callerCandidates':'calleeCandidates'),e.candidate.toJSON()).catch(()=>{})};
 pc.onconnectionstatechange=()=>{if(pc.connectionState==='connected'&&ringTimeout){clearTimeout(ringTimeout);ringTimeout=null}if(pc.connectionState==='failed'||pc.connectionState==='closed')ui.peerState?.(uid,pc.connectionState)};
 if(offerer){
  await setDoc(ref,{from:me(),to:uid,status:'offering'});
  const offer=await pc.createOffer();await pc.setLocalDescription(offer);
  await updateDoc(ref,{offer:{type:offer.type,sdp:offer.sdp}});
  listenSession(ref,pc,false);
 }else{
  const snap=await getDoc(ref),d=snap.data();
  if(!d?.offer)throw new Error('গ্রুপ কলের অফার পাওয়া যায়নি');
  await pc.setRemoteDescription(d.offer);watchCandidates(ref,'callerCandidates',pc);
  const answer=await pc.createAnswer();await pc.setLocalDescription(answer);
  await updateDoc(ref,{answer:{type:answer.type,sdp:answer.sdp},status:'joined'});
  listenSession(ref,pc,true);
 }
 return pc;
}
export async function start(group,video,ui){
 cleanup();
 local=await navigator.mediaDevices.getUserMedia({audio:true,video:video?{facingMode:'user'}:false});
 ui.local(local);
 callRef=doc(collection(db,'groupCalls'));
 const members=(group.members||[]).filter(x=>x!==me());
 if(members.length>7){cleanup(ui);throw new Error('গ্রুপ কলে একসঙ্গে সর্বোচ্চ ৮ জন অংশ নিতে পারবেন।')}
 await setDoc(callRef,{from:me(),groupId:group.id,groupName:group.name||'গ্রুপ',members:[me(),...members],video,status:'ringing',at:Date.now(),participants:{[me()]:'joined'}});
 subs.push(onSnapshot(callRef,s=>{if(s.data()?.status==='ended')cleanup(ui)}));
 ringTimeout=setTimeout(()=>{if(callRef)hangup(ui)},45000);
 for(const uid of members)await makePeer(uid,doc(callRef,'sessions',uid),video,ui,true);
 return callRef.id;
}
export async function answer(id,d,ui){
 cleanup();callRef=doc(db,'groupCalls',id);
 local=await navigator.mediaDevices.getUserMedia({audio:true,video:d.video?{facingMode:'user'}:false});ui.local(local);
 const participantField='participants.'+me();
 await updateDoc(callRef,{[participantField]:'joining'});
 await makePeer(me(),doc(callRef,'sessions',me()),d.video,ui,false);
 await updateDoc(callRef,{[participantField]:'joined'});
 subs.push(onSnapshot(callRef,s=>{if(s.data()?.status==='ended')cleanup(ui)}));
}
export function listenIncoming(cb){
 return onSnapshot(query(collection(db,'groupCalls'),where('members','array-contains',me())),s=>s.docChanges().forEach(c=>{
  const d=c.doc.data();if(c.type==='added'&&d.from!==me()&&d.status==='ringing'&&Date.now()-d.at<60000)cb(c.doc.id,d);
 }));
}
export const watch=(id,cb)=>onSnapshot(doc(db,'groupCalls',id),s=>cb(s.data()||{}));
export async function reject(id){const field='participants.'+me();await updateDoc(doc(db,'groupCalls',id),{[field]:'declined'}).catch(()=>{})}
export async function hangup(ui){if(callRef)await updateDoc(callRef,{status:'ended',endedAt:Date.now()}).catch(()=>{});cleanup(ui)}
function cleanup(ui){if(ringTimeout){clearTimeout(ringTimeout);ringTimeout=null}subs.forEach(x=>x());subs=[];peers.forEach(p=>{try{p.close()}catch{}});peers.clear();local?.getTracks().forEach(t=>t.stop());local=null;callRef=null;ui?.end?.()}
export const mute=()=>{const t=local?.getAudioTracks()[0];if(t)t.enabled=!t.enabled;return t?!t.enabled:false};
export const cam=()=>{const t=local?.getVideoTracks()[0];if(t)t.enabled=!t.enabled;return t?!t.enabled:false};
export async function flip(ui){if(!local?.getVideoTracks().length)return;const facing=local.getVideoTracks()[0].getSettings().facingMode==='environment'?'user':'environment';const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing}}),track=stream.getVideoTracks()[0];for(const pc of peers.values()){const sender=pc.getSenders().find(s=>s.track?.kind==='video');if(sender)await sender.replaceTrack(track)}local.getVideoTracks().forEach(t=>{t.stop();local.removeTrack(t)});local.addTrack(track);ui.local(local)}
