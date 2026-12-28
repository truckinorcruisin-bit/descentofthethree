'use strict';
/* Game logic each frame: player movement, enemy AI, boss moves, minions, projectiles. */
/* ---------- update ---------- */
function stepTo(ent,tx,ty,field,sp,dt){let wx=tx,wy=ty;if(field&&!los(ent,{x:tx,y:ty})){const w=flowDir(field,ent.x,ent.y);if(w){wx=w.x;wy=w.y}}
 const a=Math.atan2(wy-ent.y,wx-ent.x),d=Math.hypot(wx-ent.x,wy-ent.y),st=Math.min(sp*dt,d);moveEnt(ent,Math.cos(a)*st,Math.sin(a)*st);ent.face=a;return Math.hypot(tx-ent.x,ty-ent.y)}
function updPlayer(dt){
 if(P.frozen>0){P.frozen-=dt;P.inv-=dt;P.potCd-=dt;for(let i=0;i<4;i++)P.cd[i]-=dt;P.atkCd-=dt;return}
 for(let i=0;i<4;i++)P.cd[i]-=dt;P.atkCd-=dt;P.pcd=(P.pcd||0)-dt;P.psnCd=(P.psnCd||0)-dt;P.potCd-=dt;P.inv-=dt;P.hitT=(P.hitT||0)-dt;P.war-=dt;P.path=(P.path||0)-dt;
 if(P.shieldT>0){P.shieldT-=dt;if(P.shieldT<=0)P.shield=0}
 const regen=P.id==='mikey'?.4:1+P.lvl*.1;P.mp=Math.min(P.mpMax,P.mp+regen*dt);P.hp=Math.min(P.hpMax,P.hp+(.6+P.lvl*.15)*dt);
 if(P.swing){P.swing.t-=dt;if(P.swing.t<=0)P.swing=null}
 if(P.leap){const L=P.leap;L.t+=dt;const k=Math.min(1,L.t/L.T);P.x=L.sx+(L.tx-L.sx)*k;P.y=L.sy+(L.ty-L.sy)*k;P.face=Math.atan2(L.ty-L.sy,L.tx-L.sx);
  if(k>=1){P.leap=null;strike(P.x,P.y,105,dmgNow()*3.2,{stun:1,kb:60});ring(P.x,P.y,10,105,'#ffa04a',.4,4);burst(P.x,P.y,'#8a7a6a',22,200,.6,4);shake=9;sfx('boom')}return}
 if(P.spin>0){P.spin-=dt;P.spinA+=dt*18;P.spinTick-=dt;if(P.spinTick<=0){P.spinTick=.17;strike(P.x,P.y,88,dmgNow()*1.2,{kb:30});burst(P.x,P.y,'#e8e0d0',4,160,.3,2)}}
 let ix=0,iy=0;if(keys.w||keys.arrowup)iy--;if(keys.s||keys.arrowdown)iy++;if(keys.a||keys.arrowleft)ix--;if(keys.d||keys.arrowright)ix++;
 if(joy.id!==null){ix+=joy.dx;iy+=joy.dy}
 const il=Math.hypot(ix,iy),sp=speedNow();
 if(il>.12){const k=Math.min(1,il)/il;moveEnt(P,ix*k*sp*dt,iy*k*sp*dt);P.moveTo=null;P.target=null;P.face=Math.atan2(iy,ix);P.walk+=dt}
 else{
  if(mouse.down&&!mouse.lock&&!mouse.shift&&!touchMode&&!uiHit(mouse.sx,mouse.sy)){const w=toWorld(mouse.sx,mouse.sy);setMove(w.x,w.y)}
  if(P.moveTo){const d=stepTo(P,P.moveTo.x,P.moveTo.y,P.field,sp,dt);P.walk+=dt;if(d<5)P.moveTo=null}
  else if(P.target){const t=P.target;if(t.dead){P.target=null}else{
   const d=dist(P,t),rng=P.c.melee?P.c.range-4+t.r:P.c.range-10,vis=los(P,t);
   if(d<=rng&&vis){P.face=Math.atan2(t.y-P.y,t.x-P.x);basicAttack(P.face)}
   else{P.fieldT-=dt;const tt=Math.floor(t.y/T)*MW+Math.floor(t.x/T);if(!vis&&(P.fieldT<=0||P.tTile!==tt)){P.field=bfs(Math.floor(t.x/T),Math.floor(t.y/T));P.fieldT=.4;P.tTile=tt}stepTo(P,t.x,t.y,P.field,sp,dt);P.walk+=dt}}}
 }
 const auto=keys[' ']||(touchMode&&held.atk);
 if(auto&&P.atkCd<=0){let a=P.face;if(touchMode){const e=nearestEnemy(P.x,P.y,P.c.melee?90:420,true);if(e)a=Math.atan2(e.y-P.y,e.x-P.x)}else{const w=aimPoint();a=Math.atan2(w.y-P.y,w.x-P.x)}basicAttack(a)}
 if(mouse.down&&mouse.shift&&!touchMode&&P.atkCd<=0){const w=aimPoint();basicAttack(Math.atan2(w.y-P.y,w.x-P.x))}
 for(let i=0;i<4;i++)if(held.s[i])tryCast(i);
 // explore
 const pi=Math.floor(P.x/T),pj=Math.floor(P.y/T);for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const x=pi+i,y=pj+j;if(x>=0&&y>=0&&x<MW&&y<MH&&i*i+j*j<50)expl[y*MW+x]=1}
 // pickups
 for(const it of items){if(it.dead)continue;if(Math.hypot(it.x-P.x,it.y-P.y)<34){it.dead=true;
  if(it.k==='gold'){P.gold+=it.amt;P.goldEarned+=it.amt;float(P.x,P.y-24,`+${it.amt}g`,'#d9b44a');sfx('pick')}
  else if(it.k==='hp'){if(P.hpPot>=potMax()){it.dead=false;if(time-(P.fullMsg||0)>2){P.fullMsg=time;float(P.x,P.y-24,'Potions full','#9b8a6e')}}else{P.hpPot++;float(P.x,P.y-24,'Health potion','#ff7a7a');sfx('pick')}}
  else if(it.k==='mp'){if(P.mpPot>=potMax()){it.dead=false;if(time-(P.fullMsg||0)>2){P.fullMsg=time;float(P.x,P.y-24,'Potions full','#9b8a6e')}}else{P.mpPot++;float(P.x,P.y-24,P.c.res+' potion','#7aa8ff');sfx('pick')}}
  else if(it.k==='psn'){if((P.psnPot||0)>=potMax()){it.dead=false;if(time-(P.fullMsg||0)>2){P.fullMsg=time;float(P.x,P.y-24,'Flasks full','#9b8a6e')}}else{P.psnPot=(P.psnPot||0)+1;float(P.x,P.y-24,'Poison flask','#9be07a');sfx('pick')}}
  else takeItem(it.it)}}
 items=items.filter(i=>!i.dead);props=props.filter(p=>!p.dead);
 if(stairs.active&&Math.hypot(stairs.x-P.x,stairs.y-P.y)<34&&!fadeDir)travel(()=>{if(lvl<LV)enter(dun,lvl+1);else if(dun===5){P.done[4]=1;victory()}else{const dn=dun,first=!P.done[dn-1];P.prog[dn]=1;P.unlocked=Math.max(P.unlocked,dn+1);P.done[dn-1]=1;enter(0,1);if(first)showCine(dn);else msg(`The gate to ${DUN[dn].n} is unsealed.`,'#ffd24a')}});
 if(upS&&Math.hypot(upS.x-P.x,upS.y-P.y)<30&&!fadeDir)travel(()=>{if(arenaOn){arenaEnd();return}stash();enter(0,1)});
}
function setMove(x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T),f=nearFloor(tx,ty);if(!f)return;P.moveTo={x:f.x===tx&&f.y===ty?x:f.x*T+T/2,y:f.x===tx&&f.y===ty?y:f.y*T+T/2};P.field=bfs(f.x,f.y);P.target=null}

function updEnemy(e,dt){
 e.flash-=dt;e.slow-=dt;e.stun-=dt;e.cd-=dt;e.atk-=dt;
 if(Math.abs(e.kx)+Math.abs(e.ky)>8){moveEnt(e,e.kx*dt,e.ky*dt);const f=Math.pow(.02,dt);e.kx*=f;e.ky*=f}
 if(e.stun>0)return;
 let tg=P,td=P.dead?1e9:dist(e,P);for(const m of minions)if(!m.dead){const d=dist(e,m);if(d<td-30){td=d;tg=m}}
 if(!e.aggro){if(td<150||(td<e.t.aggro&&los(e,tg)))wake(e);else return}
 const sp=e.spd*(e.slow>0?.55:1),tr=tg.r||11;
 const chase=(mul)=>{let w=tg;if(!los(e,tg)&&tg===P&&pf){const f=flowDir(pf,e.x,e.y);if(f)w=f}const a=Math.atan2(w.y-e.y,w.x-e.x);moveEnt(e,Math.cos(a)*sp*mul*dt,Math.sin(a)*sp*mul*dt);e.face=Math.atan2(tg.y-e.y,tg.x-e.x)};
 const hitT=(d)=>{e.atk=.2;if(tg===P)hurtPlayer(d,e);else{tg.hp-=d;tg.flash=.1;float(tg.x,tg.y-14,Math.round(d),'#ff9a8a');if(tg.hp<=0){tg.dead=true;burst(tg.x,tg.y,'#9be07a',14,120,.5,3)}}};
 if(e.boss){
  if(e.wind>0){e.wind-=dt;e.face=Math.atan2(tg.y-e.y,tg.x-e.x);e.cdir=e.face;if(e.wind<=0)e.charge=.65;return}
  if(e.charge>0){e.charge-=dt;const bx=e.x,by=e.y;moveEnt(e,Math.cos(e.cdir)*sp*3.4*dt,Math.sin(e.cdir)*sp*3.4*dt);
   if(Math.hypot(e.x-bx,e.y-by)<.5)e.charge=0;if(dist(e,P)<e.r+P.r+4&&!P.dead){hurtPlayer(e.dmg*1.5,e);e.charge=0;shake=8}return}
  e.chCd-=dt;e.slCd-=dt;bossAI(e,tg,td,dt);
  if(e.chCd<=0&&td>130&&td<440&&los(e,tg)){e.wind=.55;e.chCd=rnd(5,7)*(e.b5?.65:1);return}
  if(e.slCd<=0&&td<360){e.slCd=rnd(6,8)*(e.b5?.6:1);const nn=e.b5?22:14;for(let i=0;i<nn;i++){const a=i/nn*6.283+e.ph;projs.push({x:e.x,y:e.y,vx:Math.cos(a)*210,vy:Math.sin(a)*210,life:2,r:6,from:'e',dmg:e.dmg*.6,col:'#ff5a2a',hit:new Set()})}ring(e.x,e.y,10,160,'#ff5a2a',.5,4);shake=6;sfx('boom')}
  if(!e.summ&&e.hp<e.hpMax*.5){e.summ=true;for(let i=0;i<(e.b5?5:3);i++)spawn(e.sm||'fallen',e.x+rnd(-50,50),e.y+rnd(-50,50)).aggro=true;msg(`${e.name} calls his servants!`,'#ff7a5a')}
 }
 if(e.spells){if(e.casting>0){e.casting-=dt;e.face=Math.atan2(tg.y-e.y,tg.x-e.x);burst(e.x,e.y-6,e.spCol,1,50,.25,2);if(e.casting<=0)enemyCast(e,tg);return}
  e.spCd-=dt;if(e.spCd<=0&&td<400&&los(e,tg)){e.spCur=pick(e.spells);e.spCol=e.spCur==='chain'?'#c8b4ff':'#8fdcff';e.casting=e.spCur==='chain'?.6:.5;e.spCd=(e.boss?6.5:8.5)*rnd(.8,1.2);ring(e.x,e.y,8,e.r+22,e.spCol,.5,2);return}}
 if(e.t.ranged){
  if(td<e.t.keep*.7&&los(e,tg)){const a=Math.atan2(e.y-tg.y,e.x-tg.x);moveEnt(e,Math.cos(a)*sp*dt,Math.sin(a)*sp*dt);e.face=a+Math.PI}
  else if(td>e.t.range||!los(e,tg))chase(1);else e.face=Math.atan2(tg.y-e.y,tg.x-e.x);
  if(td<=e.t.range&&e.cd<=0&&los(e,tg)){e.cd=e.t.cd*rnd(.9,1.2);const a=Math.atan2(tg.y-e.y,tg.x-e.x);projs.push({x:e.x,y:e.y,vx:Math.cos(a)*e.t.psp,vy:Math.sin(a)*e.t.psp,life:2.2,r:5,from:'e',dmg:e.dmg,col:e.t.pcol,hit:new Set()});e.atk=.2}
 }else if(e.t.bat){
  if(e.flee>0){e.flee-=dt;const a=Math.atan2(e.y-tg.y,e.x-tg.x)+Math.sin(time*8+e.ph);moveEnt(e,Math.cos(a)*sp*dt,Math.sin(a)*sp*dt)}
  else{chase(1);if(td<e.r+tr+4&&e.cd<=0){hitT(e.dmg);e.cd=e.t.cd;e.flee=.7}}
 }else{
  if(td>e.r+tr+(e.boss?8:3))chase(1);else if(e.cd<=0){e.cd=e.t.cd*rnd(.95,1.15);hitT(e.dmg)}
 }
}
function updMinion(m,dt){if(m.pet){updPet(m,dt);return}m.cd-=dt;m.flash-=dt;let tg=null,bd=270;for(const e of enemies)if(!e.dead&&e.aggro){const d=dist(e,m);if(d<bd&&dist(e,P)<420){bd=d;tg=e}}
 if(dist(m,P)>650){m.x=P.x;m.y=P.y}
 if(tg){if(bd<=m.r+tg.r+6){if(m.cd<=0){m.cd=.8;hurt(tg,m.dmg,{noCrit:true});m.atk=.15}}else stepTo(m,tg.x,tg.y,null,125,dt)}
 else if(dist(m,P)>95){stepTo(m,P.x,P.y,pf,150,dt)}
 for(const o of minions)if(o!==m){const dx=m.x-o.x,dy=m.y-o.y,d=Math.hypot(dx,dy);if(d>0&&d<18)moveEnt(m,dx/d*40*dt,dy/d*40*dt)}}
function updProj(p,dt){const sx=p.vx*dt,sy=p.vy*dt;p.x+=sx;p.y+=sy;p.life-=dt;
 if(Math.random()<.7&&parts.length<700)parts.push({x:p.x,y:p.y,vx:rnd(-20,20),vy:rnd(-20,20),t:.25,T:.25,col:p.col,s:p.r*.6});
 if(solid(p.x,p.y)){p.life=0;burst(p.x,p.y,p.col,6,90,.3,2);if(p.aoe)strike(p.x-sx,p.y-sy,p.aoe,p.dmg*.6)}
 else if(p.from==='p'){smash(p.x,p.y,p.r);for(const e of enemies){if(e.dead||p.hit.has(e))continue;if(Math.hypot(e.x-p.x,e.y-p.y)<e.r+p.r){p.hit.add(e);hurt(e,p.dmg,{p:true});
   if(p.burn)areas.push({x:p.x,y:p.y,r:34,life:2.6,t:0,tick:0,dmg:dmgNow()*.3,c:'255,50,30',c2:'255,150,70'});
   if(p.aoe){strike(p.x,p.y,p.aoe,p.dmg*.6);ring(p.x,p.y,6,p.aoe,'#ff9a3a',.3,3);burst(p.x,p.y,'#ff9a3a',14,160,.4,3);sfx('boom')}
   if(!p.pierce){p.life=0;break}}}}
 else{if(!P.dead&&Math.hypot(P.x-p.x,P.y-p.y)<P.r+p.r){hurtPlayer(p.dmg);if(p.freeze&&!P.dead){P.frozen=p.freeze;P.moveTo=null;P.target=null;burst(P.x,P.y,'#bfeaff',16,120,.5,3);float(P.x,P.y-30,'Frozen!','#8fdcff')}p.life=0}else for(const m of minions)if(!m.dead&&Math.hypot(m.x-p.x,m.y-p.y)<m.r+p.r){m.hp-=p.dmg;m.flash=.1;p.life=0;if(m.hp<=0){m.dead=true;burst(m.x,m.y,'#9be07a',14,120,.5,3)}break}}}
function update(dt){
 time+=dt;P.playT+=dt;updPlayer(dt);updHaz(dt);updFlow();if(!dun)campUpdate(dt);if(arenaOn)arenaUpdate(dt);
 for(const e of enemies)updEnemy(e,dt);
 for(let i=0;i<enemies.length;i++){const a=enemies[i];if(a.dead||!a.aggro)continue;for(let j=i+1;j<enemies.length;j++){const b=enemies[j];if(b.dead||!b.aggro)continue;const dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy),m=a.r+b.r-2;if(d>0&&d<m){const k=(m-d)*.5/d;moveEnt(a,dx*k,dy*k);moveEnt(b,-dx*k,-dy*k)}}}
 enemies=enemies.filter(e=>!e.dead);
 petTick(dt);echoTick(dt);for(const m of minions)updMinion(m,dt);minions=minions.filter(m=>!m.dead);
 for(const p of projs)updProj(p,dt);projs=projs.filter(p=>p.life>0);
 for(const a of areas){a.t+=dt;a.tick-=dt;if(a.tick<=0){a.tick=.5;for(const e of enemies)if(!e.dead&&Math.hypot(e.x-a.x,e.y-a.y)<a.r+e.r)hurt(e,a.dmg,{p:true,dot:true,noCrit:true,slow:.8});smash(a.x,a.y,a.r*.5)}
  if(Math.random()<.5&&parts.length<700)parts.push({x:a.x+rnd(-a.r,a.r)*.8,y:a.y+rnd(-a.r,a.r)*.8,vx:rnd(-15,15),vy:rnd(-30,-8),t:.9,T:.9,col:'#7ad25a',s:rnd(3,6)})}
 areas=areas.filter(a=>a.t<a.life);
 for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.94;p.vy*=.94;p.t-=dt}parts=parts.filter(p=>p.t>0);
 for(const f of floats){f.t+=dt;f.y-=28*dt}floats=floats.filter(f=>f.t<f.T);
 for(const r of rings)r.t+=dt;rings=rings.filter(r=>r.t<r.T);
 for(const b of bolts)b.t+=dt;bolts=bolts.filter(b=>b.t<b.T);
 for(const m of msgs)m.life-=dt;msgs=msgs.filter(m=>m.life>0);
 banner.t-=dt;shake=Math.max(0,shake-dt*30);
 cam.x+=(P.x-cam.x)*Math.min(1,dt*9);cam.y+=(P.y-cam.y)*Math.min(1,dt*9);
}

/* Enemy spells: Chain Lightning arcs between you and your pets; Frost Blast is a slow orb that freezes you for a quarter second. */
function enemyCast(e,tg){const dm=e.dmg*(e.boss?.9:1.15);
 if(e.spCur==='chain'){let cur=e,hit=[],t=tg,d=dm;for(let k=0;k<3&&t;k++){bolt(cur,t,'#c8b4ff');ring(t.x,t.y,5,22,'#c8b4ff',.3,2);
   if(t===P)hurtPlayer(d,e);else{t.hp-=d;t.flash=.1;float(t.x,t.y-14,Math.round(d),'#c8b4ff');if(t.hp<=0){t.dead=true;burst(t.x,t.y,'#c8b4ff',14,120,.5,3)}}
   hit.push(t);cur=t;d*=.7;let nx=null,nd=190;for(const c of [P,...minions]){if(c.dead||hit.includes(c))continue;const q=dist(cur,c);if(q<nd){nd=q;nx=c}}t=nx}sfx('boom')}
 else{const a=Math.atan2(tg.y-e.y,tg.x-e.x);projs.push({x:e.x,y:e.y,vx:Math.cos(a)*250,vy:Math.sin(a)*250,life:2.4,r:10,from:'e',dmg:dm*.9,col:'#8fdcff',freeze:.25,hit:new Set()});burst(e.x,e.y,'#8fdcff',10,100,.4,3);sfx('cast')}}
