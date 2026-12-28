'use strict';
/* What each hero skill actually does, plus casting and the basic attack. */
/* ---------- skills ---------- */
const FN={
sean:[
 (a)=>{shoot(a,{sp:520,range:540,dmg:dmgNow()*2.2,col:'#ff7a2a',aoe:55,r:6})},
 ()=>{strike(P.x,P.y,150,dmgNow()*1.7,{slow:3,kb:50});ring(P.x,P.y,10,150,'#8fd8ff',.45,4);burst(P.x,P.y,'#bfe8ff',24,200,.6,3);sfx('boom')},
 (a,aim)=>{let f=nearestEnemy(aim.x,aim.y,170,true);if(!f||dist(f,P)>460)f=nearestEnemy(P.x,P.y,400,true);if(!f){msg('No target in sight','#9b8a6e');return false}
  let cur=f,prev=P,hit=[f];bolt(P,f,'#bfe0ff');hurt(f,dmgNow()*2.4,{p:true});
  for(let i=0;i<4;i++){let n=null,bd=170;for(const e of enemies)if(!e.dead&&!hit.includes(e)){const d=dist(e,cur);if(d<bd){bd=d;n=e}}if(!n)break;bolt(cur,n,'#bfe0ff');hurt(n,dmgNow()*(2.2-i*.25),{p:true});hit.push(n);cur=n}},
 (a,aim)=>{const d=Math.min(280,dist(P,aim));let x=P.x,y=P.y;for(let s=8;s<=d;s+=8){const nx=P.x+Math.cos(a)*s,ny=P.y+Math.sin(a)*s;if(!free(nx,ny,P.r*.75))break;x=nx;y=ny}
  burst(P.x,P.y,'#b79cff',20,150,.5,3);P.x=x;P.y=y;burst(x,y,'#b79cff',20,150,.5,3);ring(x,y,6,50,'#b79cff',.3,3);P.moveTo=null;P.inv=.25}],
mikey:[
 (a)=>{arcStrike(a,78,1.6,dmgNow()*3,{stun:.9,kb:45});shake=4;sfx('boom')},
 (a,aim)=>{const d=Math.min(290,dist(P,aim));let x=P.x,y=P.y;for(let s=8;s<=d;s+=8){const nx=P.x+Math.cos(a)*s,ny=P.y+Math.sin(a)*s;if(!free(nx,ny,P.r*.75))break;x=nx;y=ny}P.leap={sx:P.x,sy:P.y,tx:x,ty:y,t:0,T:.32};P.moveTo=null},
 ()=>{P.war=10;strike(P.x,P.y,170,0,{stun:.8,kb:50});ring(P.x,P.y,10,170,'#ffa04a',.5,4);sfx('boom');shake=5;msg('War Cry: +40% damage and armor','#ffa04a')},
 ()=>{P.spin=1.6;P.spinTick=0;P.spinCol=null;P.moveTo=null}],
steve:[
 (a)=>{shoot(a,{sp:640,range:560,dmg:dmgNow()*2,col:'#ff4a2a',aoe:36,r:5,arrow:true,burn:true})},
 (a)=>{for(let i=-1;i<=1;i++)shoot(a+i*.17,{sp:620,range:520,dmg:dmgNow()*1.5,col:'#c8f0a0',r:5,arrow:true});burst(P.x,P.y,'#9be07a',8,120,.3,2)},
 ()=>{P.spin=1.6;P.spinTick=0;P.spinCol='#9be07a';P.moveTo=null},
 ()=>{P.path=25;ring(P.x,P.y,8,70,'#9be07a',.5,3);msg('The compass awakens','#9be07a')}],
mark:[
 (a)=>{shoot(a,{sp:680,range:580,dmg:dmgNow()*2.4,col:'#e9e2cf',pierce:true,r:7,spear:true})},
 (a,aim)=>{if(minions.filter(m=>!m.pet).length>=maxMin()){msg(`You can only control ${maxMin()} skeletons`,'#9b8a6e');return false}
  const d=Math.min(120,dist(P,aim));let x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(!free(x,y,10)){x=P.x;y=P.y}
  minions.push({x,y,r:10,hp:40+P.lvl*10,hpMax:40+P.lvl*10,dmg:dmgNow()*.55,cd:0,face:0,ph:rnd(0,6),flash:0});burst(x,y,'#9be07a',18,120,.6,3);ring(x,y,4,40,'#9be07a',.35,3)},
 (a,aim)=>{const d=Math.min(340,dist(P,aim));let x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;while(!free(x,y,6)&&Math.hypot(x-P.x,y-P.y)>8){x-=Math.cos(a)*8;y-=Math.sin(a)*8}
  areas.push({x,y,r:105,life:5,t:0,tick:0,dmg:dmgNow()*.6})},
 ()=>{P.shield=40+P.lvl*9;P.shieldT=14;ring(P.x,P.y,10,60,'#e9e2cf',.4,4);burst(P.x,P.y,'#e9e2cf',16,110,.5,3);msg('Bone Armor','#e9e2cf')}]};
function tryCast(i){if(state!=='play'||P.dead||paused||P.frozen>0)return;const s=P.c.skills[i];
 if(P.lvl<s.lv){msg(`${s.n} unlocks at level ${s.lv}`,'#9b8a6e');return}
 const rn=(P.runes||[])[i],cost=Math.ceil(s.mana*(rn==='fury'?1.25:rn==='thrift'?.55:1));if(P.cd[i]>0)return;if(P.mp<cost){if(!msgs.length||msgs[0].t.indexOf('Not enough')<0)msg(`Not enough ${P.c.res}`,'#6f9cff');return}
 const aim=aimPoint(),a=Math.atan2(aim.y-P.y,aim.x-P.x);P.rm=rn==='fury'?1.4:1;const sn=skillSfxName(P.id,i),own=!!SFXBUF[sn];if(own)sfxQuiet++;let ok;try{ok=FN[P.id][i](a,aim)}finally{P.rm=1;if(own)sfxQuiet--}if(ok===false)return;if(own)sfxFile(sn);
 P.mp-=cost;P.cd[i]=s.cd*(rn==='swift'?.65:1);P.face=a;if(rn==='echo'&&Math.random()<.35)P.echo.push({t:.3,i,a,aim});if(rn==='siphon')P.hp=Math.min(P.hpMax,P.hp+P.hpMax*.04);if(!own&&(P.id!=='mikey'||i>1))sfx('cast');procOnAttack(a,.35)}
function basicAttack(a){if(P.atkCd>0||P.dead||P.frozen>0)return false;P.face=a;P.atkCd=P.c.acd;const an=attackSfxName(P.id),aown=!!SFXBUF[an];if(aown)sfxQuiet++;
 try{if(P.id==='mikey'){arcStrike(a,66,1.8,dmgNow()*1.5)}
 else if(P.id==='sean')shoot(a,{sp:560,range:400,dmg:dmgNow(),col:'#b79cff',r:4});
 else if(P.id==='steve')shoot(a,{sp:660,range:460,dmg:dmgNow()*.95,col:'#e8f0c8',r:4,arrow:true});
 else shoot(a,{sp:500,range:360,dmg:dmgNow()*.95,col:'#e9e2cf',r:4});
 sfx('cast')}finally{if(aown)sfxQuiet--}if(aown)sfxFile(an);procOnAttack(a,.25);return true}
