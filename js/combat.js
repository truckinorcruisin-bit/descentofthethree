'use strict';
/* Particles and effects, damage dealing, loot drops, death. */
/* ---------- fx helpers ---------- */
function burst(x,y,col,n,sp,life,size){for(let i=0;i<n&&parts.length<700;i++){const a=rnd(0,6.283),s=rnd(.2,1)*sp;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:rnd(.5,1)*life,T:life,col,s:rnd(.6,1)*size})}}
function ring(x,y,r0,r1,col,T,lw){rings.push({x,y,r0,r1,t:0,T:T||.4,col,lw:lw||2})}
function float(x,y,txt,col,big,life){floats.push({x,y,txt,col,big,t:0,T:life||.9})}
function bolt(a,b,col){const pts=[{x:a.x,y:a.y}],n=Math.max(2,Math.floor(Math.hypot(b.x-a.x,b.y-a.y)/18));for(let i=1;i<n;i++)pts.push({x:a.x+(b.x-a.x)*i/n+rnd(-7,7),y:a.y+(b.y-a.y)*i/n+rnd(-7,7)});pts.push({x:b.x,y:b.y});bolts.push({pts,t:0,T:.25,col})}

/* ---------- combat ---------- */
function hurt(e,dmg,o){o=o||{};if(e.dead)return;let crit=false;
 if(dmg>0){if(!o.noCrit&&Math.random()<critNow()){dmg*=2;crit=true}dmg=Math.max(1,Math.round(dmg));e.hp-=dmg;e.flash=.12;
  float(e.x+rnd(-6,6),e.y-e.r-8,dmg,o.dot?'#9be07a':crit?'#ffd24a':'#fff',crit);
  if(o.p){if(P.g.leech)P.hp=Math.min(P.hpMax,P.hp+dmg*P.g.leech/100);if(P.id==='mikey'&&!o.dot)P.mp=Math.min(P.mpMax,P.mp+3)}
  if(!o.dot)sfx('hit')}
 if(o.slow)e.slow=Math.max(e.slow,o.slow);if(o.stun)e.stun=Math.max(e.stun,o.stun*(e.boss?.3:1));
 if(o.kb&&!e.boss){const a=Math.atan2(e.y-o.y,e.x-o.x);e.kx=Math.cos(a)*o.kb*3.5;e.ky=Math.sin(a)*o.kb*3.5}
 wake(e);if(e.hp<=0)kill(e)}
function wake(e){if(e.aggro)return;e.aggro=true;if(e.boss){shake=14;banner={t:3.2,txt:e.name,sub:BOSSQ[e.art]||''};sfx('boom')}for(const o of enemies)if(!o.aggro&&dist(o,e)<170)o.aggro=true}
function smash(x,y,r){for(const p of props)if(!p.dead&&Math.hypot(p.x-x,p.y-y)<r+p.r){p.dead=true;burst(p.x,p.y,'#7a5a3a',12,120,.6,3);sfx('hit');
 if(chance(.55))drop(p.x,p.y,{k:'gold',amt:ri(4,12)*depth});if(chance(.16))drop(p.x,p.y,{k:chance(.6)?'hp':'mp'})}}
function strike(x,y,r,dmg,o){o=Object.assign({p:true,x,y},o);smash(x,y,r);for(const e of enemies.slice())if(!e.dead&&Math.hypot(e.x-x,e.y-y)<r+e.r)hurt(e,dmg,o)}
function arcStrike(a,range,arc,dmg,o){o=Object.assign({p:true,x:P.x,y:P.y},o);smash(P.x+Math.cos(a)*range*.6,P.y+Math.sin(a)*range*.6,range*.5);
 for(const e of enemies.slice())if(!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<range+e.r&&Math.abs(angDiff(Math.atan2(e.y-P.y,e.x-P.x),a))<arc/2)hurt(e,dmg,o);P.swing={a,t:.2,range,arc}}
function drop(x,y,d){items.push(Object.assign({x:x+rnd(-14,14),y:y+rnd(-14,14),ph:rnd(0,6)},d))}
function kill(e){e.dead=true;P.kills++;gainXp(Math.round(e.t.xp*(1+.35*(depth-1))*(e.elite?3:1)*(P.nm&&!arenaOn?1.5:1)));burst(e.x,e.y,e.k==='bat'?'#7a4aa0':'#a02a22',16,140,.7,3.5);
 const b=e.boss?.25:e.elite?.1:0;
 if(e.boss){stairs.active=true;const fin=arenaOn?e.b5:lvl===LV;if(!arenaOn)msg(fin?'The guardian is slain. The way back to camp is open.':'The way down is open.','#ffd24a');shake=14;const t=(dun-1)/4,n=dun<=2?1:Math.round(fin?1+4*t:1+2*t);for(let i=0;i<n;i++){let it=genItem(depth,b,2);if(fin&&i===0&&dun<=2)it=genItem(depth,0,3);else if(chance(.26*t)&&it.rar<3)it=genItem(depth,0,3);drop(e.x,e.y,{k:'item',it})}}
 else{if(chance((.26+(e.elite?.5:0))*(P.nm&&!arenaOn?1.4:1)))drop(e.x,e.y,{k:'item',it:genItem(depth,b)});if(chance(.35))drop(e.x,e.y,{k:'gold',amt:Math.round(ri(3,9)*depth*(P.nm&&!arenaOn?1.5:1))});if(!arenaOn&&chance(.1))drop(e.x,e.y,{k:'hp'});if(!arenaOn&&chance(.08))drop(e.x,e.y,{k:'mp'});if(!arenaOn&&acted(0)&&chance(.05))drop(e.x,e.y,{k:'psn'})}}
function hurtPlayer(d,from){if(P.dead||P.leap||P.inv>0)return;P.by=from&&from.name||P.by||'';
 const ar=armorNow();d*=1-clamp(ar/(ar+30+P.lvl*8),0,.75);d=Math.max(1,Math.round(d));
 if(P.shield>0){const a=Math.min(P.shield,d);P.shield-=a;d-=a;float(P.x,P.y-20,'absorb','#d9d2bd')}
 if(d>0){P.hp-=d;float(P.x,P.y-20,d,'#ff6a5a',false);P.hitT=.25;sfx('hurt')}
 if(P.hp<=0)die()}
function die(){if(arenaOn){arenaEnd();return}if(P.hc){hcDeath();return}P.dead=true;P.hp=0;state='dead';const lost=Math.floor(P.gold*.25);P.gold-=lost;
 document.getElementById('deadmsg').textContent=`${P.c.name} fell in ${TH.n}, level ${lvl}. The dead take ${lost} gold.`;document.getElementById('dead').hidden=false;
 try{const b=+localStorage.getItem('dot-best')||0;if(depth>b)localStorage.setItem('dot-best',depth)}catch(e){}}
function shoot(a,o){projs.push(Object.assign({x:P.x+Math.cos(a)*14,y:P.y+Math.sin(a)*14,vx:Math.cos(a)*o.sp,vy:Math.sin(a)*o.sp,life:o.range/o.sp,r:5,from:'p',hit:new Set()},o))}
function nearestEnemy(x,y,rad,needLos){let b=null,bd=rad;for(const e of enemies)if(!e.dead){const d=Math.hypot(e.x-x,e.y-y);if(d<bd&&(!needLos||los(P,e))){bd=d;b=e}}return b}
const maxMin=()=>2+Math.floor(P.lvl/4);
