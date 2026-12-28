/* Ending scene, name entry and the Hall of Heroes leaderboards: Main Quest and Endless Arena (browser localStorage, plus Firebase when LB_URL is set). */
const $=id=>document.getElementById(id);
const GV=typeof GAME_VERSION==='undefined'?'unknown':GAME_VERSION; // set in js/version.js
const fmtT=s=>{s=Math.round(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
const esc=s=>String(s).replace(/[^A-Za-z0-9 .\-]/g,'');
const isA=m=>m==='arena'||m==='hca';
const LBK=m=>m==='arena'?'dot-lba':m==='hca'?'dot-lbha':m==='hc'?'dot-lbh':'dot-lb',LBP=m=>m==='arena'?'arena':m==='hca'?'hcarena':m==='hc'?'hardcore':'scores';
const lbLoad=m=>{try{return JSON.parse(localStorage.getItem(LBK(m)))||[]}catch(e){return[]}};
const lbSeen={},BUILD='r7';
let lbErr='',entryMode='main',lbMode='main',lbSort={k:'t',dir:1},lbNew=null,lbNewMode='',lbFrom='title',lbCache={list:[],online:false};
const lbBase=()=>LB_URL.trim().replace(/\/+$/,'');
async function lbGet(m){if(lbBase()){try{const c=new AbortController();setTimeout(()=>c.abort(),8000);const r=await fetch(lbBase()+'/'+LBP(m)+'.json?orderBy=%22$key%22&limitToLast=500',{signal:c.signal});if(!r.ok)throw 0;const o=await r.json()||{};return{list:Object.entries(o).map(([id,v])=>Object.assign({},v,{id})),online:true}}catch(e){}}return{list:lbLoad(m),online:false}}
async function lbPost(e,m){const c=new AbortController();setTimeout(()=>c.abort(),8000);const r=await fetch(lbBase()+'/'+LBP(m)+'.json',{method:'POST',body:JSON.stringify(e),signal:c.signal});if(!r.ok){let b='';try{b=(await r.text()).slice(0,120)}catch(x){}throw new Error('HTTP '+r.status+' '+b)}return (await r.json()).name}
// Approximate location (city, region, country) from the player's connection, only saved if they tick the box.
let LOC=null;const escH=s=>String(s==null?'':s).replace(/[&<>"'`]/g,'');
let locP=null;
async function locLookup(){LOC=null;const t=$('loctxt'),cb=$('locok');cb.disabled=true;t.textContent='Looking up your location...';
 const get=(u,f)=>new Promise((res,rej)=>{const c=new AbortController();const id=setTimeout(()=>c.abort(),6000);fetch(u,{signal:c.signal}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{clearTimeout(id);const o=f(j);o&&(o.c||o.cc)?res(o):rej()}).catch(()=>rej())});
 const first=ps=>new Promise(res=>{let n=ps.length;ps.forEach(p=>p.then(res,()=>{if(--n===0)res(null)}))});
 LOC=await first([
  get('https://ipwho.is/',j=>j.success===false?null:{c:j.city,r:j.region,cc:j.country_code}),
  get('https://get.geojs.io/v1/ip/geo.json',j=>({c:j.city,r:j.region,cc:j.country_code})),
  get('https://ipapi.co/json/',j=>j.error?null:{c:j.city,r:j.region,cc:j.country_code}),
  get('https://api.country.is/',j=>({cc:j.country}))]);
 if(!LOC){try{const z=Intl.DateTimeFormat().resolvedOptions().timeZone||'',p=z.split('/');if(p.length>1)LOC={c:p[p.length-1].replace(/_/g,' '),r:'',cc:''}}catch(e){}}
 if(LOC){for(const k in LOC)LOC[k]=escH(LOC[k]||'').slice(0,40);cb.disabled=false;t.textContent='Show my location on the leaderboard: '+[LOC.c,LOC.r,LOC.cc].filter(Boolean).join(', ')}
 else{cb.checked=false;t.textContent='Location unavailable (it will not be saved)'}}
const arT=()=>Math.round(P.playT-AR.t0);
const dpTxt=n=>n?`Act ${Math.ceil(n/LV)}-${n-(Math.ceil(n/LV)-1)*LV}`:'Camp';
const stats=()=>entryMode==='hc'?{h:P.c.name,t:Math.round(P.playT),g:P.goldEarned,k:P.kills,l:P.lvl,dp:P.beat?5*LV:(P.deep||0),o:P.hcOut?1:0,by:P.hcOut?'':esc(P.by||'').slice(0,24)}:isA(entryMode)?{h:P.c.name,t:arT(),g:P.goldEarned-AR.g0,k:P.kills-AR.k0,l:P.lvl,w:AR.cleared}:{h:P.c.name,t:Math.round(P.playT),g:P.goldEarned,k:P.kills,l:P.lvl};
function hcDeath(){P.dead=true;P.hp=0;state='end';paused=false;entryMode='hc';P.hcOut=0;$('win').hidden=false;$('roll').hidden=true;$('skip').hidden=true;showEntry()}
function victory(){state='end';paused=false;P.beat=true;entryMode=P.hc?'hc':'main';P.hcOut=1;
 $('win').hidden=false;$('entry').hidden=true;$('roll').hidden=false;$('skip').hidden=false;
 const r=$('rollin');r.style.animation='none';void r.offsetWidth;r.style.animation='';r.onanimationend=showEntry}
function showEntry(){$('roll').hidden=true;$('skip').hidden=true;$('entry').hidden=false;const s=stats(),ar=isA(entryMode);
 $('etitle').textContent=ar?'Arena Over':entryMode==='hc'?(P.hcOut?'Hardcore Legend':'You Have Fallen'):'Name Your Legend';
 $('wstats').textContent=`${s.h} · ${ar?s.w+' rounds cleared · ':entryMode==='hc'?(s.o?'HARDCORE VICTORY · ':'Fell at '+dpTxt(s.dp)+(s.by?' to '+s.by:'')+' · ')+'Level '+s.l+' · ':'Level '+s.l+' · '}${fmtT(s.t)} · ${s.g} gold · ${s.k} slain`+(P.cheat?' · TEST RUN: online saving is off (see Test menu)':'');
 $('nm').value='';$('savescore').disabled=true;$('locok').checked=true;locP=locLookup();setTimeout(()=>$('nm').focus(),50)}
$('skip').onclick=showEntry;
$('nm').oninput=e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'');$('savescore').disabled=e.target.value.length!==3};
$('nm').onkeydown=e=>{if(e.key==='Enter'&&!$('savescore').disabled)$('savescore').click()};
$('savescore').onclick=async()=>{lbSeen.main=lbSeen.arena=lbSeen.hc=lbSeen.hca=null;try{await doSave()}catch(x){$('savescore').disabled=false;$('wstats').textContent='Could not save: '+(x&&x.message||x)}};
async function doSave(){const n=$('nm').value;if(n.length!==3)return;$('savescore').disabled=true;const m=entryMode;lbNewMode=m;try{await locP}catch(x){}
 const e=Object.assign({n,d:Date.now(),v:GV},stats());if(LOC&&$('locok').checked){e.c=LOC.c||'';e.r=LOC.r||'';e.cc=LOC.cc||''}
 const a=lbLoad(m);a.push(e);try{localStorage.setItem(LBK(m),JSON.stringify(a))}catch(x){}lbNew=e;
 lbErr='';if(P.cheat&&!P.testOnline)lbErr='Test run: this score is saved on this browser only, not online. (Test menu > "Online saves" lets test runs post to the shared board.)';
 if(lbBase()&&(!P.cheat||P.testOnline)){try{e.id=await lbPost(e,m)}catch(x){let ok=false;
  if(e.cc!==undefined){const e2=Object.assign({},e);delete e2.c;delete e2.r;delete e2.cc;try{e.id=await lbPost(e2,m);ok=true;lbErr='Your score was saved online WITHOUT location. Paste the newest firebase-rules.json into the Firebase Rules tab to store locations.'}catch(y){}}
  if(!ok)lbErr='Your score was NOT saved online: '+(x.message||'could not reach the database')+'. It is saved on this browser only.'}}showLB('win',m)}
$('skipsave').onclick=()=>{lbNew=null;showLB('win',entryMode)};
const C0=[['n','Name',1],['h','Hero',1]],C1=[['t','Time',1],['g','Gold',-1],['k','Kills',-1],['l','Level',-1],['v','Version',1],['loc','Location',1],['d','Date',-1]];
const colsFor=m=>isA(m)?[...C0,['w','Rounds',-1],...C1]:m==='hc'?[...C0,['dp','Depth',-1],['o','Result',-1],['by','Slain by',1],...C1]:[...C0,...C1];
async function showLB(from,mode){lbFrom=from;lbMode=mode||lbMode;lbSort=isA(lbMode)?{k:'w',dir:-1}:lbMode==='hc'?{k:'dp',dir:-1}:{k:'t',dir:1};
 $('win').hidden=true;$('title').hidden=true;$('lb').hidden=false;$('lbcamp').hidden=from==='title'||(lbMode==='hc'&&P.hc&&!P.hcOut&&P.dead);$('lbback').textContent=from==='title'?'Back':'Main Menu';
 $('tabm').classList.toggle('on',lbMode==='main');$('taba').classList.toggle('on',lbMode==='arena');$('tabh').classList.toggle('on',lbMode==='hc');$('tabha').classList.toggle('on',lbMode==='hca');
 const m=lbMode;if(lbSeen[m]){lbCache=lbSeen[m];drawLB()}else{$('lbt').innerHTML='<tr><td>Loading...</td></tr>'}$('lbsub').textContent='Click a column to sort.';const got=await lbGet(m);if(m!==lbMode)return;lbCache=lbSeen[m]=got;if(lbNew&&!lbNew.id&&lbNewMode===m&&!got.list.some(x=>x.d===lbNew.d&&x.n===lbNew.n))lbCache={online:got.online,list:got.list.concat(lbNew)};
 $('lbsub').textContent='Click a column to sort. '+(lbCache.online?'Online leaderboard: shared by everyone who plays.':lbBase()?'Could not reach the online leaderboard, showing scores saved in this browser.':'Scores are saved in this browser.');if(lbErr)$('lbsub').textContent=lbErr;else if(lbNew&&lbNew.id)$('lbsub').textContent='Your score was saved online. '+$('lbsub').textContent;$('lbsub').textContent+=' ['+GV+' '+BUILD+']';drawLB()}
function drawLB(){const cols=colsFor(lbMode),lk=o=>lbSort.k==='loc'?[o.cc,o.r,o.c].filter(Boolean).join(' '):(o[lbSort.k]||0),a=lbCache.list.slice().sort((x,y)=>{const v=lk(x)<lk(y)?-1:lk(x)>lk(y)?1:0;return v*lbSort.dir||x.t-y.t}).slice(0,50);
 const t=$('lbt');t.innerHTML='<tr><th>#</th>'+cols.map(c=>`<th data-k="${c[0]}" class="${lbSort.k===c[0]?'on':''}">${c[1]}${lbSort.k===c[0]?(lbSort.dir>0?' ▲':' ▼'):''}</th>`).join('')+'</tr>'+
 (a.length?a.map((e,i)=>`<tr class="${lbNew&&((e.id&&e.id===lbNew.id)||(e.d===lbNew.d&&e.n===lbNew.n))?'me':''}"><td>${i+1}</td><td>${esc(e.n)}</td><td>${esc(e.h)}</td>${isA(lbMode)?`<td>${+e.w||0}</td>`:lbMode==='hc'?`<td>${dpTxt(+e.dp||0)}</td><td>${e.o?'Victory':'Died'}</td><td>${esc(e.by||'-')||'-'}</td>`:''}<td>${fmtT(+e.t||0)}</td><td>${+e.g||0}</td><td>${+e.k||0}</td><td>${+e.l||0}</td><td>${esc(e.v||'-')}</td><td>${escH([e.c,e.r,e.cc].filter(Boolean).join(', '))||'-'}</td><td>${new Date(+e.d||0).toLocaleDateString()}</td></tr>`).join(''):`<tr><td colspan="${cols.length+1}">No heroes yet. Be the first.</td></tr>`);
 t.querySelectorAll('th[data-k]').forEach(th=>th.onclick=()=>{const k=th.dataset.k;if(lbSort.k===k)lbSort.dir*=-1;else lbSort={k,dir:cols.find(c=>c[0]===k)[2]};drawLB()})}
$('tabm').onclick=()=>{showLB(lbFrom,'main')};$('taba').onclick=()=>{showLB(lbFrom,'arena')};$('tabh').onclick=()=>{showLB(lbFrom,'hc')};$('tabha').onclick=()=>{showLB(lbFrom,'hca')};
function campReturn(){$('lb').hidden=true;$('win').hidden=true;P.dead=false;P.hp=P.hpMax;P.mp=P.mpMax;P.inv=1;arenaOn=false;state='play';paused=false;fade=0;fadeDir=0;enter(0,1)}
$('lbcamp').onclick=campReturn;
$('lbback').onclick=()=>{$('lb').hidden=true;$('title').hidden=false;state='title';showBest()};
$('hall').onclick=()=>{lbErr='';lbNew=null;showLB('title','main')};
{const v=document.createElement('div');v.id='ver';v.textContent=GV;$('title').appendChild(v)}
