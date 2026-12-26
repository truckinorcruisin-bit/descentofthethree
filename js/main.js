'use strict';
/* Title screen, hero select, respawn and the main game loop. Loads last. */
/* ---------- title / flow ---------- */
function portrait(cnv,id){const c=cnv.getContext('2d');c.fillStyle='#120d0a';c.fillRect(0,0,150,150);const gr=c.createRadialGradient(75,90,5,75,90,80);gr.addColorStop(0,'#3a2216');gr.addColorStop(1,'#120d0a');c.fillStyle=gr;c.fillRect(0,0,150,150);c.save();c.scale(2,2);drawHero(c,id,37,70,.3,0,false,null,0);c.restore()}
const cardsEl=document.getElementById('cards');
for(const id of ['sean','mikey','mark','steve']){const c=CL[id],b=document.createElement('button');b.className='card';b.innerHTML=`<canvas width="150" height="150"></canvas><h2>${c.name}</h2><div class="role">${c.role}</div><p>${c.desc}</p><ul>${c.skills.map(s=>`<li><b>${s.n}</b> (Lv ${s.lv}): ${s.d}</li>`).join('')}</ul>`;
 b.addEventListener('click',()=>startGame(id));cardsEl.appendChild(b);portrait(b.querySelector('canvas'),id)}
let hcOn=false;
{const b=document.getElementById('hcbtn'),h=document.getElementById('hchelp');b.onclick=()=>{hcOn=!hcOn;b.textContent='Hardcore mode: '+(hcOn?'ON':'OFF');b.classList.toggle('hc',hcOn);h.textContent=hcOn?'HARDCORE: one life. If you fall, your run is over and goes on the Hardcore leaderboard.':'Standard: if you fall, you rise again.'}}
function showBest(){try{const b=+localStorage.getItem('dot-best')||0;document.getElementById('best').textContent=b?`Deepest descent so far: depth ${b}`:''}catch(e){}}
function startGame(id){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}document.getElementById('title').hidden=true;document.getElementById('dead').hidden=true;resize();newHero(id);P.hc=hcOn;sfxPreload(id);state='play';paused=false;fade=0;fadeDir=0}
document.getElementById('rise').addEventListener('click',()=>{P.dead=false;state='play';P.hp=P.hpMax;P.mp=P.mpMax;P.x=P.sx;P.y=P.sy;P.inv=2.5;P.moveTo=null;P.target=null;cam.x=P.x;cam.y=P.y;document.getElementById('dead').hidden=true;msg('You rise again, lighter in coin.','#9b8a6e')});
document.getElementById('swap').addEventListener('click',()=>{document.getElementById('dead').hidden=true;document.getElementById('title').hidden=false;state='title';showBest()});
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(state==='play'||state==='dead'){
  if(fadeDir===1){fade+=dt*2.5;if(fade>=1){if(goFn)goFn();goFn=null;fadeDir=-1}}else if(fadeDir===-1){fade-=dt*2.5;if(fade<=0){fade=0;fadeDir=0}}
  if(!paused&&state==='play'&&fadeDir!==1)update(dt);else if(state==='dead'&&!paused){time+=dt;for(const f of floats)f.t+=dt;for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.t-=dt}}
  draw()}
 requestAnimationFrame(frame)}
resize();showBest();requestAnimationFrame(frame);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(resize);
