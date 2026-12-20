/* Hidden test menu: add levels, unseal dungeons, jump to any floor. Open with the ` key or tap the top-left name 5 times. */
const dbgEl=document.getElementById('dbg'),dd=document.getElementById('dd'),dl=document.getElementById('dl');
dd.innerHTML=DUN.map((d,i)=>`<option value="${i+1}">${i+1}. ${d.n}</option>`).join('');
dl.innerHTML=Array.from({length:LV},(_,i)=>i+1).map(l=>`<option value="${l}">Level ${l}</option>`).join('');
function dbgOpen(){if(state!=='play')return;dbgEl.hidden=false;paused=true}
function dbgClose(){dbgEl.hidden=true;paused=false}
addEventListener('keydown',e=>{if(e.key==='`'){e.preventDefault();dbgEl.hidden?dbgOpen():dbgClose()}else if(e.key==='Escape'&&!dbgEl.hidden)dbgClose()});
let dbgTaps=[];
document.getElementById('game').addEventListener('pointerdown',e=>{const x=e.clientX,y=e.clientY,n=performance.now();
 if(x<240&&y<40){dbgTaps=dbgTaps.filter(t=>n-t<2500);dbgTaps.push(n);if(dbgTaps.length>=5){dbgTaps=[];dbgOpen()}}});
dbgEl.addEventListener('click',e=>{const a=e.target.dataset&&e.target.dataset.a;if(!a)return;
 if(a!=='close')P.cheat=true;
 if(a[0]==='l'&&a[1]==='v'){const n=+a.slice(2);for(let i=0;i<n;i++)gainXp(P.xpNext);msg('Test: now level '+P.lvl,'#9ad0ff')}
 else if(a==='unlock'){P.unlocked=5;P.done=[1,1,1,1,1];recalc();msg('Test: all gates unsealed and every unlock granted','#9ad0ff')}
 else if(a==='heal'){P.hp=P.hpMax;P.mp=P.mpMax;P.hpPot=potMax();P.mpPot=potMax();P.psnPot=potMax()}
 else if(a==='gold'){P.gold+=5000}
 else if(a==='go'){const d=+dd.value,l=+dl.value;P.unlocked=Math.max(P.unlocked,d);for(let i=0;i<d-1;i++)P.done[i]=1;recalc();dbgClose();travel(()=>{enter(d,l)})}
 else if(a==='ping'){if(!lbBase()){msg('Test: LB_URL is empty in config.js','#ff9a6a')}else{msg('Test: sending a test score...','#9ad0ff');lbPost({n:'TST',h:'Sean',t:60,g:1,k:1,l:1,d:Date.now(),w:1,v:'connection-test'},'arena').then(id=>msg('Test OK: Firebase accepted it ('+id+'). Check the Data tab, then delete it.','#8fe08f'),x=>msg('Test FAILED: '+(x.message||'could not reach the database'),'#ff7a7a'))}}
 else if(a==='online'){P.testOnline=!P.testOnline;document.getElementById('donl').textContent='Online saves: '+(P.testOnline?'ON':'off')}
 else if(a==='arena'){P.beat=true;dbgClose();travel(()=>arenaStart())}
 else if(a==='camp'){dbgClose();travel(()=>enter(0,1))}
 else if(a==='end'){dbgClose();victory()}
 else if(a==='close')dbgClose()});
