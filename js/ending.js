/* Ending scene, name entry and the Hall of Heroes leaderboard (saved in the browser's localStorage). */
const $=id=>document.getElementById(id);
const fmtT=s=>{s=Math.round(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
const esc=s=>String(s).replace(/[^A-Za-z0-9 ]/g,'');
const lbLoad=()=>{try{return JSON.parse(localStorage.getItem('dot-lb'))||[]}catch(e){return[]}};
let lbSort={k:'t',dir:1},lbNew=null,lbFrom='title',lbCache={list:[],online:false};
const lbBase=()=>LB_URL.trim().replace(/\/+$/,'');
async function lbGet(){if(lbBase()){try{const c=new AbortController();setTimeout(()=>c.abort(),8000);const r=await fetch(lbBase()+'/scores.json?orderBy=%22$key%22&limitToLast=500',{signal:c.signal});if(!r.ok)throw 0;const o=await r.json()||{};return{list:Object.entries(o).map(([id,v])=>Object.assign({},v,{id})),online:true}}catch(e){}}return{list:lbLoad(),online:false}}
async function lbPost(e){const c=new AbortController();setTimeout(()=>c.abort(),8000);const r=await fetch(lbBase()+'/scores.json',{method:'POST',body:JSON.stringify(e),signal:c.signal});if(!r.ok)throw 0;return (await r.json()).name}
function victory(){state='end';paused=false;P.finalT=P.playT;
 $('win').hidden=false;$('entry').hidden=true;$('roll').hidden=false;$('skip').hidden=false;
 const r=$('rollin');r.style.animation='none';void r.offsetWidth;r.style.animation='';r.onanimationend=showEntry}
function showEntry(){$('roll').hidden=true;$('skip').hidden=true;$('entry').hidden=false;
 $('wstats').textContent=`${P.c.name} · Level ${P.lvl} · ${fmtT(P.playT)} played · ${P.goldEarned} gold collected · ${P.kills} slain`+(P.cheat?' \u00b7 TEST RUN: saved on this browser only':'');
 $('nm').value='';$('savescore').disabled=true;setTimeout(()=>$('nm').focus(),50)}
$('skip').onclick=showEntry;
$('nm').oninput=e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'');$('savescore').disabled=e.target.value.length!==3};
$('nm').onkeydown=e=>{if(e.key==='Enter'&&!$('savescore').disabled)$('savescore').click()};
$('savescore').onclick=async()=>{const n=$('nm').value;if(n.length!==3)return;$('savescore').disabled=true;
 const e={n,h:P.c.name,t:Math.round(P.playT),g:P.goldEarned,k:P.kills,l:P.lvl,d:Date.now()};
 const a=lbLoad();a.push(e);try{localStorage.setItem('dot-lb',JSON.stringify(a))}catch(x){}lbNew=e;
 if(lbBase()&&!P.cheat){try{e.id=await lbPost(e)}catch(x){}}showLB('win')};
$('skipsave').onclick=()=>{lbNew=null;showLB('win')};
const COLS=[['n','Name',1],['h','Hero',1],['t','Time',1],['g','Gold',-1],['k','Kills',-1],['l','Level',-1],['d','Date',-1]];
async function showLB(from){lbFrom=from;$('win').hidden=true;$('title').hidden=true;$('lb').hidden=false;$('lbt').innerHTML='<tr><td>Loading...</td></tr>';$('lbsub').textContent='Click a column to sort.';lbCache=await lbGet();
 $('lbsub').textContent='Click a column to sort. '+(lbCache.online?'Online leaderboard: shared by everyone who plays.':lbBase()?'Could not reach the online leaderboard, showing scores saved in this browser.':'Scores are saved in this browser.');drawLB()}
function drawLB(){const a=lbCache.list.slice().sort((x,y)=>{const v=x[lbSort.k]<y[lbSort.k]?-1:x[lbSort.k]>y[lbSort.k]?1:0;return v*lbSort.dir||x.t-y.t}).slice(0,50);
 const t=$('lbt');t.innerHTML='<tr><th>#</th>'+COLS.map(c=>`<th data-k="${c[0]}" class="${lbSort.k===c[0]?'on':''}">${c[1]}${lbSort.k===c[0]?(lbSort.dir>0?' ▲':' ▼'):''}</th>`).join('')+'</tr>'+
 (a.length?a.map((e,i)=>`<tr class="${lbNew&&((e.id&&e.id===lbNew.id)||(e.d===lbNew.d&&e.n===lbNew.n))?'me':''}"><td>${i+1}</td><td>${esc(e.n)}</td><td>${esc(e.h)}</td><td>${fmtT(+e.t||0)}</td><td>${+e.g||0}</td><td>${+e.k||0}</td><td>${+e.l||0}</td><td>${new Date(+e.d||0).toLocaleDateString()}</td></tr>`).join(''):'<tr><td colspan="8">No heroes yet. Be the first.</td></tr>');
 t.querySelectorAll('th[data-k]').forEach(th=>th.onclick=()=>{const k=th.dataset.k;if(lbSort.k===k)lbSort.dir*=-1;else lbSort={k,dir:COLS.find(c=>c[0]===k)[2]};drawLB()})}
$('lbback').onclick=()=>{$('lb').hidden=true;$('title').hidden=false;state='title';showBest()};
$('hall').onclick=()=>{lbNew=null;showLB('title')};
