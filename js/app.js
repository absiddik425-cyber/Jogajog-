import {auth,db} from "./firebase.js";
import {onAuthStateChanged,loginEmail,signupEmail,getUser,saveProfile,logout} from "./auth.js";
import * as C from "./chat.js";import * as W from "./webrtc.js";import * as G from "./groupcall.js";import * as S from "./status.js";
import {t,apply,setLang} from "./language.js";
import {doc,collection,setDoc,updateDoc,addDoc,getDocs,deleteDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lnk=s=>esc(s).replace(/(https?:\/\/[^\s]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');
const av=(u,c='')=>u?.photo?`<img class="av ${c}" src="${esc(u.photo)}" alt="">`:`<span class="av ${c}">${esc((u?.name||'?')[0]).toUpperCase()}</span>`;
const time=ms=>new Date(ms).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
const U={};let me,peer,activeGroup=null,callKind='direct',conv={},msgs=[],replyTo=null,sel=null,chats=[],stats=[],hist=[],booted=false,ip,rec,chunks,tm,vt,inUnsub;
const other=c=>c.type==='group'?null:c.members.find(x=>x!==me.uid);
async function user(uid){if(!U[uid]||Date.now()-U[uid]._t>6e4)U[uid]={...(await getUser(uid)),uid,_t:Date.now()};return U[uid]}
const show=id=>['#auth','#main'].forEach(s=>$(s).classList.toggle('hide',s!==id));
const authMode=s=>['login','signup'].forEach(x=>$('#s-'+x).classList.toggle('hide',x!==s));
const err=e=>{$('#authErr').textContent=e?.message||''};
apply();
$$('.langSel').forEach(s=>s.onchange=e=>{setLang(e.target.value);if(me){renderChats();renderStatus();renderCalls()}});
$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
if('serviceWorker'in navigator)navigator.serviceWorker.register('service-worker.js').catch(()=>{});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e;$('#bInstall').classList.remove('hide')});
$('#bInstall').onclick=()=>ip?.prompt();
/* auth */
$('#showSignup').onclick=()=>{err();authMode('signup')};
$('#showLogin').onclick=()=>{err();authMode('login')};
$('#loginBtn').onclick=async()=>{err();const email=$('#loginContact').value.trim(),password=$('#loginPassword').value;if(!email||!password)return err({message:t('requiredFields')});try{await loginEmail(email,password)}catch(e){err(e)}};
$('#signupBtn').onclick=async()=>{err();const name=$('#signupName').value.trim(),email=$('#signupContact').value.trim(),password=$('#signupPassword').value;if(!name||!email||!password)return err({message:t('requiredFields')});if(password.length<6)return err({message:t('passwordShort')});try{await signupEmail({name,email,password});await boot(auth.currentUser)}catch(e){err(e)}};
async function boot(u){$('#splash').classList.add('hide');if(!u){booted=false;show('#auth');authMode('login');return}
me=await getUser(u.uid);if(!me?.name){show('#auth');authMode('login');err({message:'This account has no profile. Please create a new account.'});return}if(!me.nameLower){await saveProfile({name:me.name,about:me.about||''});me=await getUser(u.uid)}if(booted)return;booted=true;me.uid=u.uid;U[u.uid]={...me,_t:Date.now()};show('#main');startApp()}
onAuthStateChanged(auth,boot);
function startApp(){C.opts.receipts=me.privacy?.receipts!==false;C.presence(me.privacy?.online!==false);
addEventListener('pagehide',()=>C.presence(false));document.addEventListener('visibilitychange',()=>C.presence(!document.hidden && me.privacy?.online!==false));
C.watchChats(async l=>{await Promise.all(l.filter(c=>c.type!=='group').map(c=>user(other(c))));chats=l;renderChats();notify(l)});
S.watch(g=>{stats=g;renderStatus()});
W.history(async h=>{await Promise.all(h.map(x=>user(x.from===me.uid?x.to:x.from)));hist=h;renderCalls()});
W.listenIncoming(onIncoming);G.listenIncoming(onGroupIncoming)}
const lastUn={};
function notify(l){l.forEach(c=>{const n=c.unread?.[me.uid]||0;if(n>(lastUn[c.id]||0)&&document.hidden&&'Notification'in window&&Notification.permission==='granted')new Notification(U[other(c)]?.name||'JO Messenger',{body:c.lastText,icon:'assets/icons/icon-192.png'});lastUn[c.id]=n})}
/* nav */
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.tab').forEach(x=>x.classList.toggle('on',x.id===b.dataset.tab));$('#fab').dataset.t=b.dataset.tab});
$('#bSearch').onclick=()=>{$('#q').classList.toggle('hide');$('#q').focus()};$('#q').oninput=renderChats;
$('#bMenu').onclick=()=>$('#dMenu').showModal();
$('#fab').onclick=()=>$('#fab').dataset.t==='status'?$('#dStat').showModal():$('#dNew').showModal();
$('#mNew').onclick=()=>{$('#dMenu').close();$('#dNew').showModal()};
$('#mSet').onclick=()=>{$('#dMenu').close();openSet()};
$('#mOut').onclick=$('#sOut').onclick=async()=>{await C.presence(false);await logout();location.reload()};
$('#back').onclick=()=>{document.body.classList.remove('inchat');C.close();$('#chat').classList.add('hide');$('#empty').classList.remove('hide')};

let selectedUserForAction=null;
$('#bUserMenu').onclick=()=>{if(!peer)return;selectedUserForAction=peer;$('#uTitle').textContent=peer.name||t('unknownUser');$('#dUser').showModal()};
$('#uBlock').onclick=async()=>{const target=selectedUserForAction;if(!target)return;if(!confirm((target.name||'এই ব্যবহারকারী')+'-কে ব্লক করবেন?'))return;try{await setDoc(doc(db,'users',me.uid,'blocks',target.uid),{uid:target.uid,at:Date.now()});$('#dUser').close();alert('ব্যবহারকারী ব্লক করা হয়েছে।')}catch(e){alert('ব্লক করা যায়নি: '+e.message)}};
$('#uReport').onclick=async()=>{const target=selectedUserForAction;if(!target)return;const reason=prompt('রিপোর্ট করার কারণ লিখুন:');if(!reason||!reason.trim())return;try{await addDoc(collection(db,'reports'),{reporter:me.uid,reported:target.uid,reason:reason.trim().slice(0,1000),createdAt:Date.now(),status:'new'});$('#dUser').close();alert('রিপোর্ট জমা হয়েছে।')}catch(e){alert('রিপোর্ট জমা হয়নি: '+e.message)}};

/* lists */
function renderChats(){const q=$('#q').value.toLowerCase();
$('#chats').innerHTML=chats.filter(c=>{const u=U[other(c)]||{},name=c.type==='group'?c.name:(u.name||'');return !q||name.toLowerCase().includes(q)||(c.lastText||'').toLowerCase().includes(q)}).map(c=>{const group=c.type==='group',p=U[other(c)]||{},n=c.unread?.[me.uid]||0,name=group?(c.name||'গ্রুপ'):(p.name||t('unknownUser'));
return`<div class="row" data-conv="${esc(c.id)}" data-group="${group?'1':'0'}" data-u="${esc(other(c)||'')}">${group?'<span class="av">👥</span>':av(p)}<div class="mid"><b>${esc(name)}</b><small>${group?'গ্রুপ · ':''}${esc(c.lastText||'')}</small></div><div class="end"><small>${time(c.lastAt||c.createdAt||Date.now())}</small>${n?`<i class="badge">${n}</i>`:''}</div></div>`}).join('')||`<p class="muted" style="padding:20px">${t('noChats')}</p>`}
$('#chats').onclick=e=>{const r=e.target.closest('[data-conv]');if(!r)return;r.dataset.group==='1'?openGroupChat(chats.find(c=>c.id===r.dataset.conv)):openChat(r.dataset.u)};
function renderStatus(){const live=stats.map(g=>({...g,items:g.items.filter(i=>i.expires>Date.now())})).filter(g=>g.items.length);
$('#status').innerHTML=`<div class="row" id="myStat">${av(me)}<div class="mid"><b>${t('myStatus')}</b><small>${t('tapStatus')}</small></div></div>`+live.map(g=>{const un=g.items.some(i=>!(i.seenBy||[]).includes(me.uid));
return`<div class="row" data-g="${esc(g.uid)}">${av(g,'ring '+(un?'':'seen'))}<div class="mid"><b>${esc(g.uid===me.uid?t('myStatus'):g.name)}</b><small>${time(g.items.at(-1).at)}</small></div></div>`}).join('');
$('#myStat').onclick=()=>$('#dStat').showModal();
$$('[data-g]').forEach(r=>r.onclick=()=>view(live.find(g=>g.uid===r.dataset.g)))}
function renderCalls(){$('#calls').innerHTML=hist.map(h=>{const out=h.from===me.uid,pid=out?h.to:h.from,p=U[pid]||{},miss=!out&&!h.answeredAt;
return`<div class="row" data-c="${esc(pid)}" data-v="${h.video?1:0}">${av(p)}<div class="mid"><b>${esc(p.name||t('unknownUser'))}</b><small>${out?'↗':'↙'} ${h.video?'🎥':'📞'} ${miss?t('missed'):''} ${new Date(h.at).toLocaleString()}${h.duration?' · '+h.duration+'s':''}</small></div></div>`}).join('')||`<p class="muted" style="padding:20px">${t('noCalls')}</p>`;
$$('[data-c]').forEach(r=>r.onclick=async()=>{peer=await user(r.dataset.c);call(r.dataset.v==='1')})}
/* status */

$('#sFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)try{await S.post({file:f})}catch(x){alert(x.message)}};
$('#stPost').onclick=async()=>{const f=$('#sf').files[0],tx=$('#st').value.trim();if(!f&&!tx)return;try{await S.post({text:tx,bg:$('#sb').value,file:f});$('#st').value='';$('#sf').value='';$('#dStat').close()}catch(x){alert(x.message)}};
function view(g){let i=0;const d=$('#dView');
const go=()=>{clearTimeout(vt);if(i>=g.items.length){d.close();return}const s=g.items[i];S.seen(s.id);const b=$('#vBody');b.style.background=s.bg||'#0755C9';
b.innerHTML=(s.media?(s.media.type.startsWith('video/')?`<video src="${esc(s.media.url)}" autoplay playsinline controls></video>`:`<img src="${esc(s.media.url)}" alt="">`):'')+(s.text?`<div>${esc(s.text)}</div>`:'');vt=setTimeout(()=>{i++;go()},s.media?.type?.startsWith('video/')?15000:5000)};
d.onclick=e=>{if(e.target.tagName==='VIDEO')return;i++;go()};d.onclose=()=>clearTimeout(vt);d.showModal();go()}
/* chat */
async function openChat(uid){activeGroup=null;peer=await user(uid);document.body.classList.add('inchat');$('#empty').classList.add('hide');$('#chat').classList.remove('hide');$('#bVoice').classList.remove('hide');$('#bVideo').classList.remove('hide');
$('#cName').textContent=peer.name||t('unknownUser');$('#cAv').innerHTML=av(peer);msgs=[];conv={};replyTo=null;$('#replyBar').classList.add('hide');$('#msgs').innerHTML='';$('#cSub').textContent='';
C.open(peer,{msgs:m=>{msgs=m;renderMsgs()},conv:c=>{conv=c;sub()},peer:p=>{peer={...peer,...p,uid};U[uid]={...peer,_t:Date.now()};sub()}})}
function openGroupChat(group){if(!group)return;activeGroup=group;peer=null;document.body.classList.add('inchat');$('#empty').classList.add('hide');$('#chat').classList.remove('hide');$('#bVoice').classList.remove('hide');$('#bVideo').classList.remove('hide');$('#cName').textContent=group.name||'গ্রুপ';$('#cAv').innerHTML='<span class="av">👥</span>';$('#cSub').textContent=(group.members?.length||0)+' জন সদস্য';msgs=[];conv={members:group.members||[]};replyTo=null;$('#replyBar').classList.add('hide');$('#msgs').innerHTML='';C.openGroup(group,{msgs:m=>{msgs=m;renderMsgs()},conv:data=>{conv=data;$('#cSub').textContent=(data.members?.length||group.members?.length||0)+' জন সদস্য'}})}
function sub(){if(!peer){$('#cSub').textContent=(conv.members?.length||0)+' জন সদস্য';return}const ty=conv.typing?.[peer.uid];let s='';if(ty&&Date.now()-ty<4000){s=t('typing');setTimeout(sub,4100)}else if(peer.online)s=t('online');else if(peer.lastSeen&&peer.privacy?.lastSeen!==false)s=t('lastSeen')+' '+new Date(peer.lastSeen).toLocaleString();$('#cSub').textContent=s}
function renderMsgs(){const box=$('#msgs'),down=box.scrollHeight-box.scrollTop-box.clientHeight<120;
box.innerHTML=msgs.map(m=>{const mine=m.from===me.uid;let b='';if(m.forwarded)b+=`<div class="forwarded">↪ ${t('forwarded')}</div>`;if(m.replyTo)b+=`<div class="quote">${esc(m.replyTo.text)}</div>`;
if(m.deleted)b+=`<i class="muted">🚫 ${t('deleted')}</i>`;else{const md=m.media;if(md){const ty=md.type||'';b+=ty.startsWith('image/')?`<img class="media" src="${esc(md.url)}" alt="">`:ty.startsWith('video/')?`<video class="media" controls src="${esc(md.url)}"></video>`:ty.startsWith('audio/')?`<audio controls src="${esc(md.url)}"></audio>`:`<a href="${esc(md.url)}" target="_blank" rel="noopener">📄 ${esc(md.name)}</a>`}if(m.text)b+=`<div>${lnk(m.text)}</div>`}
const rx=Object.values(m.reactions||{}).join('');
return`<div class="msg ${mine?'me':''}" data-id="${m.id}"><div class="bub">${b}<small>${m.edited?t('edited')+' · ':''}${time(m.at)}${mine?` <span class="${m.seen?'seen':''}">${m.seen?'✓✓':'✓'}</span>`:''}</small>${rx?`<span class="rx">${esc(rx)}</span>`:''}</div></div>`}).join('');
if(down)box.scrollTop=box.scrollHeight}
$('#msgs').onclick=e=>{const el=e.target.closest('.msg');if(!el||e.target.closest('a,video,audio'))return;const m=msgs.find(x=>x.id===el.dataset.id);if(!m||m.deleted)return;sel=m;const mine=m.from===me.uid;
$('#aEdit').classList.toggle('hide',!mine||!!m.media);$('#aDel').classList.toggle('hide',!mine);$('#dMsg').showModal()};
$$('.rxb').forEach(b=>b.onclick=()=>{$('#dMsg').close();C.react(sel.id,b.dataset.e).catch(x=>alert(x.message))});
$('#aReply').onclick=()=>{$('#dMsg').close();replyTo={id:sel.id,text:(sel.text||sel.media?.name||'').slice(0,100)};$('#replyTxt').textContent=replyTo.text;$('#replyBar').classList.remove('hide');$('#in').focus()};
$('#replyX').onclick=()=>{replyTo=null;$('#replyBar').classList.add('hide')};
$('#aEdit').onclick=()=>{$('#dMsg').close();const n=prompt(t('edit'),sel.text);if(n&&n.trim())C.edit(sel.id,n.trim()).catch(x=>alert(x.message))};
$('#aDel').onclick=()=>{$('#dMsg').close();if(confirm(t('del')+'?'))C.remove(sel.id).catch(x=>alert(x.message))};
$('#aCopy').onclick=()=>{$('#dMsg').close();navigator.clipboard?.writeText(sel.text||'')};
$('#aForward').onclick=()=>{if(!sel)return;$('#dMsg').close();$('#dNew').showModal();$('#np').value='';$('#nRes').innerHTML=`<p class="muted">${t('find')}</p>`;forwardSelection=sel};
let forwardSelection=null;
async function doSend(file){const text=$('#in').value.trim();if(!text&&!file)return;$('#in').value='';const r=replyTo;replyTo=null;$('#replyBar').classList.add('hide');try{await C.send({text,file,replyTo:r})}catch(e){alert(e.message)}}
$('#bSend').onclick=()=>doSend();$('#in').onkeydown=e=>{if(e.key==='Enter')doSend()};$('#in').oninput=()=>C.typing();
$('#bAtt').onclick=()=>$('#fileIn').click();$('#fileIn').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)doSend(f)};
$('#emo').innerHTML='😀 😂 😍 👍 🙏 ❤️ 🎉 😢 😮 🔥 👏 🤝'.split(' ').map(x=>`<button>${x}</button>`).join('');
$('#bEmo').onclick=()=>$('#emo').classList.toggle('hide');$('#emo').onclick=e=>{if(e.target.tagName==='BUTTON'){$('#in').value+=e.target.textContent;$('#in').focus()}};
$('#bLoc').onclick=()=>{
 if(!navigator.geolocation){alert(t('locationUnavailable'));return}
 const btn=$('#bLoc');btn.disabled=true;
 navigator.geolocation.getCurrentPosition(async p=>{
  try{
   const lat=Number(p.coords.latitude.toFixed(6)),lon=Number(p.coords.longitude.toFixed(6));
   if(!Number.isFinite(lat)||!Number.isFinite(lon))throw new Error('সঠিক লোকেশন পাওয়া যায়নি।');
   $('#in').value=`📍 আমার লোকেশন: https://www.google.com/maps?q=${lat},${lon}`;
   await doSend();
  }catch(e){alert('লোকেশন পাঠানো যায়নি: '+(e.message||e))}
  finally{btn.disabled=false}
 },e=>{
  const messages={1:'লোকেশন শেয়ার করতে Location permission অনুমতি দিন।',2:'বর্তমান লোকেশন পাওয়া যায়নি। GPS চালু করে আবার চেষ্টা করুন।',3:'লোকেশন পেতে সময় শেষ হয়েছে। আবার চেষ্টা করুন।'};
  alert(messages[e.code]||'লোকেশন পাওয়া যায়নি। আবার চেষ্টা করুন।');btn.disabled=false;
 },{enableHighAccuracy:true,timeout:20000,maximumAge:0});
};
$('#bMic').onclick=async()=>{if(rec){rec.stop();return}try{const st=await navigator.mediaDevices.getUserMedia({audio:true});rec=new MediaRecorder(st);chunks=[];rec.ondataavailable=e=>chunks.push(e.data);
rec.onstop=()=>{st.getTracks().forEach(x=>x.stop());const f=new File(chunks,'voice.webm',{type:'audio/webm'});rec=null;$('#bMic').classList.remove('rec');doSend(f)};rec.start();$('#bMic').classList.add('rec')}catch(e){alert(e.message)}};
/* Original melodic call ringtone. Similar call-alert feel, not copied from another app. */
let ringTimer=null,ringCtx=null;
function ringStop(){if(ringTimer){clearInterval(ringTimer);ringTimer=null}}
function ringStart(kind='incoming'){
 ringStop();
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 try{
  ringCtx ||= new AC();
  const playPhrase=()=>{
   if(!ringCtx||ringCtx.state!=='running')return;
   const now=ringCtx.currentTime;
   // A warm, rising four-note chime with a short answering phrase.
   const notes=kind==='outgoing'?[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46]:[659.25,783.99,987.77,783.99,659.25,783.99,987.77,1174.66];
   notes.forEach((freq,i)=>{
    const t=now+i*0.19,osc=ringCtx.createOscillator(),harm=ringCtx.createOscillator(),gain=ringCtx.createGain();
    osc.type='sine';osc.frequency.setValueAtTime(freq,t);
    harm.type='sine';harm.frequency.setValueAtTime(freq*2.01,t);
    const volume=(i===3||i===7)?0.075:0.11;
    gain.gain.setValueAtTime(0.0001,t);
    gain.gain.exponentialRampToValueAtTime(volume,t+0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001,t+0.17);
    osc.connect(gain);harm.connect(gain);gain.connect(ringCtx.destination);
    osc.start(t);harm.start(t);osc.stop(t+0.19);harm.stop(t+0.19);
   });
  };
  ringCtx.resume().then(()=>{playPhrase();ringTimer=setInterval(playPhrase,kind==='outgoing'?3000:2600)}).catch(()=>{});
 }catch(e){console.warn('Ringtone unavailable',e)}
}
document.addEventListener('pointerdown',()=>{if(ringCtx?.state==='suspended')ringCtx.resume().then(()=>{if($('#dIn').open&&!ringTimer)ringStart('incoming')}).catch(()=>{})});
$('#dIn').addEventListener('close',ringStop);
/* calls */
const ui={local:s=>{$('#lv').srcObject=s},remote:s=>{$('#rv').srcObject=s},connected:()=>{ringStop();startTimer()},end:endUI};
function startTimer(){const t0=Date.now();clearInterval(tm);tm=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);$('#kState').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},1000)}
function endUI(){ringStop();clearInterval(tm);$('#call').classList.add('hide');$('#call').classList.remove('group');$('#rv').classList.remove('hide');$('#gRemote').innerHTML='';$('#lv').srcObject=null;$('#rv').srcObject=null}
function showCall(name,video,group=false){$('#call').classList.remove('hide');$('#call').classList.toggle('audio',!video);$('#call').classList.toggle('group',group);$('#rv').classList.toggle('hide',group);$('#gRemote').innerHTML='';$('#kName').textContent=name;$('#kState').textContent=t('calling');$$('.kctl button').forEach(b=>b.classList.remove('off'))}
const gUi={local:s=>{$('#lv').srcObject=s},remote:(uid,s)=>{let el=$('#gRemote').querySelector('[data-uid="'+uid+'"]');if(!el){el=document.createElement(s.getVideoTracks().length?'video':'audio');el.autoplay=true;el.playsInline=true;el.dataset.uid=uid;$('#gRemote').append(el)}el.srcObject=s;ringStop();startTimer()},end:endUI};
async function call(video){try{if(activeGroup){callKind='group';showCall(activeGroup.name||'গ্রুপ',video,true);ringStart('outgoing');await G.start(activeGroup,video,gUi)}else{callKind='direct';showCall(peer.name||t('unknownUser'),video);ringStart('outgoing');await W.start(peer,video,ui)}}catch(e){alert(e.message);endUI()}}
$('#bVoice').onclick=()=>call(false);$('#bVideo').onclick=()=>call(true);
$('#kEnd').onclick=()=>callKind==='group'?G.hangup(gUi):W.hangup();
$('#kMute').onclick=e=>e.currentTarget.classList.toggle('off',callKind==='group'?G.mute():W.mute());$('#kCam').onclick=e=>e.currentTarget.classList.toggle('off',callKind==='group'?G.cam():W.cam());$('#kFlip').onclick=()=> (callKind==='group'?G.flip(gUi):W.flip()).catch(x=>alert(x.message));
async function onIncoming(id,d){callKind='direct';const p=await user(d.from);$('#inName').textContent=(p.name||t('unknownUser'))+(d.video?' 🎥':' 📞');$('#dIn').showModal();ringStart('incoming');inUnsub?.();inUnsub=W.watch(id,x=>{if(x.status!=='ringing'&&$('#dIn').open)$('#dIn').close()});
$('#inYes').onclick=async()=>{ringStop();$('#dIn').close();try{showCall(p.name||t('unknownUser'),d.video);await W.answer(id,d,ui)}catch(e){alert(e.message);endUI()}};
$('#inNo').onclick=()=>{ringStop();$('#dIn').close();W.reject(id)}}
async function onGroupIncoming(id,d){activeGroup={id:d.groupId,name:d.groupName,members:d.members||[]};$('#inName').textContent=(d.groupName||'গ্রুপ')+(d.video?' 🎥':' 📞')+' · গ্রুপ কল';$('#dIn').showModal();ringStart();inUnsub?.();inUnsub=G.watch(id,x=>{if(x.status==='ended'&&$('#dIn').open)$('#dIn').close()});$('#inYes').onclick=async()=>{ringStop();$('#dIn').close();callKind='group';showCall(d.groupName||'গ্রুপ',d.video,true);try{await G.answer(id,d,gUi)}catch(e){alert(e.message);endUI()}};$('#inNo').onclick=()=>{ringStop();$('#dIn').close();G.reject(id)}}
/* group chat creation */
const groupMembers=new Map();
$('#bNewGroup').onclick=()=>{$('#dNew').close();groupMembers.clear();$('#gName').value='';$('#gSearch').value='';$('#gRes').innerHTML='';$('#dGroup').showModal()};
$('#gFind').onclick=async()=>{const q=$('#gSearch').value.trim();if(q.length<2)return alert(t('minTwo'));try{const found=await C.findUsers(q);$('#gRes').innerHTML=found.map(u=>`<label class="row"><input type="checkbox" data-guid="${esc(u.uid)}" ${groupMembers.has(u.uid)?'checked':''}><span>${esc(u.name||'ব্যবহারকারী')}</span></label>`).join('')||`<p>${t('none')}</p>`;$('#gRes').querySelectorAll('[data-guid]').forEach(el=>el.onchange=()=>{const id=el.dataset.guid;if(el.checked)groupMembers.set(id,found.find(x=>x.uid===id));else groupMembers.delete(id)})}catch(e){alert(e.message)}};
$('#gCreate').onclick=async()=>{const name=$('#gName').value.trim(),members=[me.uid,...groupMembers.keys()];if(!name)return alert(t('groupName'));if(members.length<3)return alert(t('groupMin'));try{const ref=doc(collection(db,'conversations'));const data={type:'group',name,members,createdBy:me.uid,createdAt:Date.now(),lastAt:Date.now(),lastText:t('groupCreated'),unread:{}};await setDoc(ref,data);$('#dGroup').close();chats=[{id:ref.id,...data},...chats];renderChats();openGroupChat({id:ref.id,...data})}catch(e){alert('গ্রুপ তৈরি হয়নি: '+e.message)}};
/* contacts */
function showRes(l){$('#nRes').innerHTML=l.map(u=>`<div class="row" data-u="${esc(u.uid)}">${av(u)}<div class="mid"><b>${esc(u.name)}</b><small>${esc(u.about||u.email||'')}</small></div></div>`).join('')||`<p class="muted">${t('none')}</p>`}
$('#nRes').onclick=async e=>{const r=e.target.closest('[data-u]');if(r){$('#dNew').close();if(forwardSelection){const original=forwardSelection;forwardSelection=null;try{await C.forwardMessage(r.dataset.u,original);alert(t('forwardedDone'));}catch(x){alert(x.message)}}else openChat(r.dataset.u)}};
$('#nFind').onclick=async()=>{const name=$('#np').value.trim();if(name.length<2)return alert(t('searchMin'));try{showRes(await C.findUsers(name))}catch(e){alert(e.message)}};


/* settings */
const profilePreview=(()=>{const img=document.createElement('img');img.id='spPreview';img.className='av hide';img.alt='Profile photo preview';img.style.cssText='width:76px;height:76px;margin:0 auto 8px;object-fit:cover';$('#sp').insertAdjacentElement('beforebegin',img);return img})();
async function openSet(){delete U[me.uid];me=await user(me.uid);$('#sn').value=me.name||'';$('#sa').value=me.about||'';$('#pLast').checked=me.privacy?.lastSeen!==false;$('#pOnline').checked=me.privacy?.online!==false;$('#pRec').checked=me.privacy?.receipts!==false;$('#pDark').checked=document.body.dataset.theme==='dark';profilePreview.src=me.photo||'';profilePreview.classList.toggle('hide',!me.photo);$('#sp').value='';apply();await renderBlockedUsers();$('#dSet').showModal()}
$('#sp').onchange=e=>{const f=e.target.files?.[0];if(!f)return;if(!f.type.startsWith('image/')){alert(t('chooseImage'));e.target.value='';return}profilePreview.src=URL.createObjectURL(f);profilePreview.classList.remove('hide')};
$('#sSave').onclick=async()=>{try{await saveProfile({name:$('#sn').value.trim()||me.name,about:$('#sa').value.trim(),file:$('#sp').files[0]});
const privacy={lastSeen:$('#pLast').checked,online:$('#pOnline').checked,receipts:$('#pRec').checked};await updateDoc(doc(db,'users',me.uid),{privacy});C.opts.receipts=privacy.receipts;C.presence(privacy.online);setTheme($('#pDark').checked?'dark':'light');delete U[me.uid];me=await user(me.uid);$('#dSet').close()}catch(e){alert(e.message)}};
function setTheme(theme){document.body.dataset.theme=theme;localStorage.setItem('jo-theme',theme)}
async function renderBlockedUsers(){const box=$('#blockedList');box.innerHTML=`<small>${t('loading')}</small>`;try{const snap=await getDocs(collection(db,'users',me.uid,'blocks'));if(!snap.size){box.innerHTML=`<small>${t('noBlocked')}</small>`;return}box.innerHTML=snap.docs.map(d=>`<div class="blocked-row"><span>${esc(d.data().name||d.id)}</span><button type="button" data-unblock="${esc(d.id)}">${t('unblock')}</button></div>`).join('')}catch(e){box.innerHTML=`<small>${esc(e.message)}</small>`}}
$('#blockedList').onclick=async e=>{const b=e.target.closest('[data-unblock]');if(!b)return;try{await deleteDoc(doc(db,'users',me.uid,'blocks',b.dataset.unblock));await renderBlockedUsers()}catch(x){alert(x.message)}};
$('#bNotif').onclick=async()=>{if(!('Notification'in window)){alert(t('notifUnsupported'));return}const p=await Notification.requestPermission();alert(p==='granted'?t('notifEnabled'):t('notifDenied'))};
setTheme(localStorage.getItem('jo-theme')||'light');