import {auth,db} from "./firebase.js";
import {onAuthStateChanged,loginEmail,signupEmail,getUser,saveProfile,logout,startPhoneVerification,verifyPhoneCode} from "./auth.js";
import * as C from "./chat.js";import * as W from "./webrtc.js";import * as S from "./status.js";
import {t,apply,setLang} from "./language.js";
import {doc,updateDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lnk=s=>esc(s).replace(/(https?:\/\/[^\s]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');
const av=(u,c='')=>u?.photo?`<img class="av ${c}" src="${esc(u.photo)}" alt="">`:`<span class="av ${c}">${esc((u?.name||'?')[0]).toUpperCase()}</span>`;
const time=ms=>new Date(ms).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
const U={};let me,peer,conv={},msgs=[],replyTo=null,sel=null,chats=[],stats=[],hist=[],booted=false,ip,rec,chunks,tm,vt,inUnsub;
const other=c=>c.members.find(x=>x!==me.uid);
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
let phoneFlow={login:null,signup:null};
function phoneFrom(value,code){const raw=value.trim();if(raw.includes('@'))return null;const n=raw.replace(/[\\s()()-]/g,'');const cc=(code||'+966').trim().replace(/[^+0-9]/g,'');return n.startsWith('+')?n:cc+n.replace(/^0/,'')}
function isEmail(value){return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.trim())}
function updateAuthFields(mode){const value=$('#'+mode+'Contact').value.trim(),email=isEmail(value);$('#'+mode+'Code').classList.toggle('hide',email);$('#'+mode+'Password').classList.toggle('hide',!email);$('#'+mode+'OtpArea').classList.add('hide')}
['login','signup'].forEach(mode=>$('#'+mode+'Contact').addEventListener('input',()=>updateAuthFields(mode)));
$('#loginBtn').onclick=async()=>{err();const value=$('#loginContact').value.trim();if(!value)return err({message:t('requiredFields')});try{if(isEmail(value)){const password=$('#loginPassword').value;if(!password)return err({message:t('requiredFields')});await loginEmail(value,password)}else{const phone=phoneFrom(value,$('#loginCode').value);if(!/^\\+[1-9]\\d{7,14}$/.test(phone))return err({message:'Enter a valid phone number with country code.'});await startPhoneVerification(phone,'loginRecaptcha');phoneFlow.login=phone;$('#loginOtpArea').classList.remove('hide');err({message:'SMS code sent. Enter the verification code.'})}}catch(e){err(e)}};
$('#signupBtn').onclick=async()=>{err();const name=$('#signupName').value.trim(),value=$('#signupContact').value.trim();if(!name||!value)return err({message:t('requiredFields')});try{if(isEmail(value)){const password=$('#signupPassword').value;if(!password)return err({message:t('requiredFields')});if(password.length<6)return err({message:t('passwordShort')});await signupEmail({name,email:value,password});await boot(auth.currentUser)}else{const phone=phoneFrom(value,$('#signupCode').value);if(!/^\\+[1-9]\\d{7,14}$/.test(phone))return err({message:'Enter a valid phone number with country code.'});await startPhoneVerification(phone,'signupRecaptcha');phoneFlow.signup={phone,name};$('#signupOtpArea').classList.remove('hide');err({message:'SMS code sent. Enter the verification code.'})}}catch(e){err(e)}};
$('#loginVerify').onclick=async()=>{err();try{const result=await verifyPhoneCode($('#loginOtp').value);let profile=await getUser(result.user.uid);if(!profile){const name=prompt('Enter your full name to finish setting up Jogajog:');if(!name?.trim())return err({message:'Name is required to finish setup.'});await saveProfile({name:name.trim(),about:''})}await boot(result.user)}catch(e){err(e)}};
$('#signupVerify').onclick=async()=>{err();try{const result=await verifyPhoneCode($('#signupOtp').value);await saveProfile({name:phoneFlow.signup?.name||'Jogajog User',about:''});await boot(result.user)}catch(e){err(e)}};
async function boot(u){$('#splash').classList.add('hide');if(!u){booted=false;show('#auth');authMode('login');return}
me=await getUser(u.uid);if(!me?.name){show('#auth');authMode('login');err({message:'This account has no profile. Please create a new account.'});return}if(!me.nameLower){await saveProfile({name:me.name,about:me.about||''});me=await getUser(u.uid)}if(booted)return;booted=true;me.uid=u.uid;U[u.uid]={...me,_t:Date.now()};show('#main');startApp()}
onAuthStateChanged(auth,boot);
function startApp(){C.opts.receipts=me.privacy?.receipts!==false;C.presence(true);
addEventListener('pagehide',()=>C.presence(false));document.addEventListener('visibilitychange',()=>C.presence(!document.hidden));
C.watchChats(async l=>{await Promise.all(l.map(c=>user(other(c))));chats=l;renderChats();notify(l)});
S.watch(g=>{stats=g;renderStatus()});
W.history(async h=>{await Promise.all(h.map(x=>user(x.from===me.uid?x.to:x.from)));hist=h;renderCalls()});
W.listenIncoming(onIncoming)}
const lastUn={};
function notify(l){l.forEach(c=>{const n=c.unread?.[me.uid]||0;if(n>(lastUn[c.id]||0)&&document.hidden&&'Notification'in window&&Notification.permission==='granted')new Notification(U[other(c)]?.name||'Jogajog',{body:c.lastText,icon:'assets/icons/icon-192.png'});lastUn[c.id]=n})}
/* nav */
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.tab').forEach(x=>x.classList.toggle('on',x.id===b.dataset.tab));$('#fab').dataset.t=b.dataset.tab});
$('#bSearch').onclick=()=>{$('#q').classList.toggle('hide');$('#q').focus()};$('#q').oninput=renderChats;
$('#bMenu').onclick=()=>$('#dMenu').showModal();
$('#fab').onclick=()=>$('#fab').dataset.t==='status'?$('#dStat').showModal():$('#dNew').showModal();
$('#mNew').onclick=()=>{$('#dMenu').close();$('#dNew').showModal()};
$('#mSet').onclick=()=>{$('#dMenu').close();openSet()};
$('#mOut').onclick=$('#sOut').onclick=async()=>{await C.presence(false);await logout();location.reload()};
$('#back').onclick=()=>{document.body.classList.remove('inchat');C.close();$('#chat').classList.add('hide');$('#empty').classList.remove('hide')};
/* lists */
function renderChats(){const q=$('#q').value.toLowerCase();
$('#chats').innerHTML=chats.filter(c=>{const u=U[other(c)]||{};return !q||(u.name||'').toLowerCase().includes(q)||(c.lastText||'').toLowerCase().includes(q)}).map(c=>{const p=U[other(c)]||{},n=c.unread?.[me.uid]||0;
return`<div class="row" data-u="${esc(other(c))}">${av(p)}<div class="mid"><b>${esc(p.name||t('unknownUser'))}</b><small>${esc(c.lastText)}</small></div><div class="end"><small>${time(c.lastAt)}</small>${n?`<i class="badge">${n}</i>`:''}</div></div>`}).join('')||`<p class="muted" style="padding:20px">${t('noChats')}</p>`}
$('#chats').onclick=e=>{const r=e.target.closest('[data-u]');r&&openChat(r.dataset.u)};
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
async function openChat(uid){peer=await user(uid);document.body.classList.add('inchat');$('#empty').classList.add('hide');$('#chat').classList.remove('hide');
$('#cName').textContent=peer.name||t('unknownUser');$('#cAv').innerHTML=av(peer);msgs=[];conv={};replyTo=null;$('#replyBar').classList.add('hide');$('#msgs').innerHTML='';$('#cSub').textContent='';
C.open(peer,{msgs:m=>{msgs=m;renderMsgs()},conv:c=>{conv=c;sub()},peer:p=>{peer={...peer,...p,uid};U[uid]={...peer,_t:Date.now()};sub()}})}
function sub(){const ty=conv.typing?.[peer.uid];let s='';if(ty&&Date.now()-ty<4000){s=t('typing');setTimeout(sub,4100)}else if(peer.online)s=t('online');else if(peer.lastSeen&&peer.privacy?.lastSeen!==false)s=t('lastSeen')+' '+new Date(peer.lastSeen).toLocaleString();$('#cSub').textContent=s}
function renderMsgs(){const box=$('#msgs'),down=box.scrollHeight-box.scrollTop-box.clientHeight<120;
box.innerHTML=msgs.map(m=>{const mine=m.from===me.uid;let b='';if(m.replyTo)b+=`<div class="quote">${esc(m.replyTo.text)}</div>`;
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
async function doSend(file){const text=$('#in').value.trim();if(!text&&!file)return;$('#in').value='';const r=replyTo;replyTo=null;$('#replyBar').classList.add('hide');try{await C.send({text,file,replyTo:r})}catch(e){alert(e.message)}}
$('#bSend').onclick=()=>doSend();$('#in').onkeydown=e=>{if(e.key==='Enter')doSend()};$('#in').oninput=()=>C.typing();
$('#bAtt').onclick=()=>$('#fileIn').click();$('#fileIn').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)doSend(f)};
$('#emo').innerHTML='😀 😂 😍 👍 🙏 ❤️ 🎉 😢 😮 🔥 👏 🤝'.split(' ').map(x=>`<button>${x}</button>`).join('');
$('#bEmo').onclick=()=>$('#emo').classList.toggle('hide');$('#emo').onclick=e=>{if(e.target.tagName==='BUTTON'){$('#in').value+=e.target.textContent;$('#in').focus()}};
$('#bLoc').onclick=()=>navigator.geolocation.getCurrentPosition(p=>{$('#in').value=`📍 https://maps.google.com/?q=${p.coords.latitude},${p.coords.longitude}`;doSend()},e=>alert(e.message));
$('#bMic').onclick=async()=>{if(rec){rec.stop();return}try{const st=await navigator.mediaDevices.getUserMedia({audio:true});rec=new MediaRecorder(st);chunks=[];rec.ondataavailable=e=>chunks.push(e.data);
rec.onstop=()=>{st.getTracks().forEach(x=>x.stop());const f=new File(chunks,'voice.webm',{type:'audio/webm'});rec=null;$('#bMic').classList.remove('rec');doSend(f)};rec.start();$('#bMic').classList.add('rec')}catch(e){alert(e.message)}};
/* calls */
const ui={local:s=>{$('#lv').srcObject=s},remote:s=>{$('#rv').srcObject=s},connected:startTimer,end:endUI};
function startTimer(){const t0=Date.now();clearInterval(tm);tm=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);$('#kState').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},1000)}
function endUI(){clearInterval(tm);$('#call').classList.add('hide');$('#lv').srcObject=null;$('#rv').srcObject=null}
function showCall(name,video){$('#call').classList.remove('hide');$('#call').classList.toggle('audio',!video);$('#kName').textContent=name;$('#kState').textContent=t('calling');$$('.kctl button').forEach(b=>b.classList.remove('off'))}
async function call(video){try{showCall(peer.name||t('unknownUser'),video);await W.start(peer,video,ui)}catch(e){alert(e.message);endUI()}}
$('#bVoice').onclick=()=>call(false);$('#bVideo').onclick=()=>call(true);
$('#kEnd').onclick=()=>W.hangup();
$('#kMute').onclick=e=>e.currentTarget.classList.toggle('off',W.mute());$('#kCam').onclick=e=>e.currentTarget.classList.toggle('off',W.cam());$('#kFlip').onclick=()=>W.flip().catch(x=>alert(x.message));
async function onIncoming(id,d){const p=await user(d.from);$('#inName').textContent=(p.name||t('unknownUser'))+(d.video?' 🎥':' 📞');$('#dIn').showModal();inUnsub?.();inUnsub=W.watch(id,x=>{if(x.status!=='ringing'&&$('#dIn').open)$('#dIn').close()});
$('#inYes').onclick=async()=>{$('#dIn').close();try{showCall(p.name||t('unknownUser'),d.video);await W.answer(id,d,ui)}catch(e){alert(e.message);endUI()}};
$('#inNo').onclick=()=>{$('#dIn').close();W.reject(id)}}
/* contacts */
function showRes(l){$('#nRes').innerHTML=l.map(u=>`<div class="row" data-u="${esc(u.uid)}">${av(u)}<div class="mid"><b>${esc(u.name)}</b><small>${esc(u.about||u.email||'')}</small></div></div>`).join('')||`<p class="muted">${t('none')}</p>`}
$('#nRes').onclick=e=>{const r=e.target.closest('[data-u]');if(r){$('#dNew').close();openChat(r.dataset.u)}};
$('#nFind').onclick=async()=>{const name=$('#np').value.trim();if(name.length<2)return alert(t('searchMin'));try{showRes(await C.findUsers(name))}catch(e){alert(e.message)}};


/* settings */
async function openSet(){delete U[me.uid];me=await user(me.uid);$('#sn').value=me.name||'';$('#sa').value=me.about||'';$('#pLast').checked=me.privacy?.lastSeen!==false;$('#pRec').checked=me.privacy?.receipts!==false;apply();$('#dSet').showModal()}
$('#sSave').onclick=async()=>{try{await saveProfile({name:$('#sn').value.trim()||me.name,about:$('#sa').value.trim(),file:$('#sp').files[0]});
const privacy={lastSeen:$('#pLast').checked,receipts:$('#pRec').checked};await updateDoc(doc(db,'users',me.uid),{privacy});C.opts.receipts=privacy.receipts;delete U[me.uid];me=await user(me.uid);$('#dSet').close()}catch(e){alert(e.message)}};
$('#bNotif').onclick=()=>'Notification'in window&&Notification.requestPermission();