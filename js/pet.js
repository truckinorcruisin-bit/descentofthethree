'use strict';
/* Your companion (chosen once at the Den after act 2). It is a minion that follows you, fights, and grows
   after act 4 (adult) and act 5 (mythic). Tune the numbers in PETS. */
const PETS={
 bear:{n:'Bear',c:'#8a5a32',d:'A tough brawler that soaks up hits. Enemies go for it first.',hp:140,hpL:26,dm:.45,r:14,rng:16,cd:.8,sp:140,sight:260,
  hit:(m,t)=>{hurt(t,m.dmg,{noCrit:true})}},
 eagle:{n:'Eagle',c:'#d8c89a',d:'A fast ranged striker that also pulls gold and potions toward you.',hp:60,hpL:10,dm:.3,r:9,rng:230,cd:.5,sp:190,sight:300,
  hit:(m,t)=>{bolt(m,t,'#e8d8a0');hurt(t,m.dmg,{noCrit:true})}},
 dragon:{n:'Dragon',c:'#d8502a',d:'Spits fire that burns whole groups.',hp:90,hpL:14,dm:.65,r:11,rng:210,cd:1.1,sp:150,sight:300,
  hit:(m,t)=>{bolt(m,t,'#ff7a2a');strike(t.x,t.y,58,m.dmg,{noCrit:true});ring(t.x,t.y,4,58,'#ff7a2a',.4,3)}}};
const petStage=()=>(acted(3)?1:0)+(acted(4)?1:0);
const PETSTAGE=['Hatchling','Adult','Mythic'];
function spawnPet(){if(!P.pet||minions.some(m=>m.pet&&!m.dead))return;const t=PETS[P.pet];
 minions.push({pet:P.pet,x:P.x+30,y:P.y+10,r:t.r,hp:1,hpMax:1,dmg:0,cd:0,face:0,ph:rnd(0,6),flash:0,sc:1});const m=minions[minions.length-1];updPet(m,0);m.hp=m.hpMax}
function updPet(m,dt){const pt=PETS[m.pet],st=petStage(),sc=[1,1.2,1.45][st];m.cd-=dt;m.flash-=dt;m.atk=(m.atk||0)-dt;m.sc=sc;
 const hx=Math.round((pt.hp+P.lvl*pt.hpL)*[1,1.5,2.4][st]);if(m.hpMax!==hx){m.hp+=hx-m.hpMax;m.hpMax=hx}
 m.dmg=dmgNow()*pt.dm*[1,1.5,2.2][st];m.r=pt.r*sc;
 if(m.hp<=0){m.dead=true;burst(m.x,m.y,pt.c,16,120,.6,3);msg(`Your ${pt.n.toLowerCase()} has fallen. It will return soon.`,'#ff9a6a');return}
 let tg=null,bd=pt.sight;for(const e of enemies)if(!e.dead&&e.aggro){const d=dist(e,m);if(d<bd&&dist(e,P)<460){bd=d;tg=e}}
 m.fight=!!tg;if(!tg&&m.hp<m.hpMax)m.hp=Math.min(m.hpMax,m.hp+m.hpMax*.02*dt);
 if(dist(m,P)>650){m.x=P.x;m.y=P.y}
 if(tg){m.face=Math.atan2(tg.y-m.y,tg.x-m.x);if(bd<=pt.rng+tg.r){if(m.cd<=0){m.cd=pt.cd;m.atk=.2;pt.hit(m,tg)}}else stepTo(m,tg.x,tg.y,null,pt.sp,dt)}
 else if(dist(m,P)>90){m.face=Math.atan2(P.y-m.y,P.x-m.x);stepTo(m,P.x,P.y,pf,pt.sp+20,dt)}
 if(m.pet==='eagle'&&dt>0)for(const it of items)if(!it.dead&&(it.k==='gold'||it.k==='hp'||it.k==='mp'||it.k==='psn')){const d=dist(it,P);if(d<230&&d>8){it.x+=(P.x-it.x)/d*300*dt;it.y+=(P.y-it.y)/d*300*dt}}}
function petTick(dt){if(!P.pet||P.dead)return;const pm=minions.find(m=>m.pet&&!m.dead);
 if(pm)P.lastPet=pm;else{if(P.lastPet&&P.lastPet.hp<=0){P.petCd=20;P.lastPet=null}P.petCd=(P.petCd||0)-dt;if(P.petCd<=0){spawnPet();P.petCd=0}}}
function drawPet(m){const d=Math.cos(m.face||0)>=0?1:-1,sc=m.sc||1,t=m.pet,bob=Math.sin(time*8+m.ph),st=petStage();
 g.save();g.translate(m.x,m.y+9);g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,0,13*sc,5*sc,0,0,7);g.fill();g.scale(d*sc,sc);
 if(st>=2)glow(g,0,-16,26,t==='dragon'?'255,120,40':t==='eagle'?'255,240,170':'200,150,90');
 if(t==='bear'){const w=Math.sin(time*9+m.ph)*3;
  g.fillStyle='#4a2c16';for(const [lx,o] of [[-10,w],[-4,-w],[5,w],[11,-w]]){g.fillRect(lx-2,-8,4.5,8+o*.3)}
  g.fillStyle='#6a4326';g.beginPath();g.ellipse(0,-15+bob*.6,16,11,0,0,7);g.fill();g.fillStyle='#7a4f2d';g.beginPath();g.arc(15,-21+bob*.6,8,0,7);g.fill();
  g.beginPath();g.arc(11,-28,3.2,0,7);g.arc(19,-28,3.2,0,7);g.fill();g.fillStyle='#a07a50';g.beginPath();g.ellipse(22,-19,4.5,3.4,0,0,7);g.fill();g.fillStyle='#1a0e08';g.beginPath();g.arc(25,-20,1.6,0,7);g.arc(17,-23,1.2,0,7);g.fill();
  if(m.atk>0){g.fillStyle='#fff';g.fillRect(24,-17,2,3);g.fillRect(27,-17,2,3)}}
 else if(t==='eagle'){const wy=Math.sin(time*16+m.ph)*10,y0=-30+bob*2;
  g.fillStyle='#3a2814';g.beginPath();g.moveTo(-2,y0-2);g.lineTo(-15,y0-8+wy);g.lineTo(-20,y0-2+wy);g.lineTo(2,y0+2);g.closePath();g.fill();
  g.fillStyle='#5a3e22';g.beginPath();g.ellipse(0,y0,10,6,-.2,0,7);g.fill();g.fillStyle='#4a331b';g.beginPath();g.moveTo(-8,y0);g.lineTo(-18,y0+4);g.lineTo(-9,y0+4);g.fill();
  g.fillStyle='#f0ead8';g.beginPath();g.arc(9,y0-3,4.6,0,7);g.fill();g.fillStyle='#e8b830';g.beginPath();g.moveTo(13,y0-4);g.lineTo(19,y0-2);g.lineTo(13,y0);g.fill();g.fillStyle='#000';g.fillRect(10,y0-5,1.6,1.6);
  g.fillStyle='#5a3e22';g.beginPath();g.moveTo(-2,y0-2);g.lineTo(-10,y0-12+wy*.8);g.lineTo(-17,y0-6+wy*.8);g.lineTo(3,y0+1);g.fill();g.strokeStyle='#e8b830';g.lineWidth=1.5;g.beginPath();g.moveTo(1,y0+5);g.lineTo(1,y0+9);g.moveTo(5,y0+5);g.lineTo(5,y0+9);g.stroke()}
 else{const fl=Math.sin(time*10+m.ph)*5,tw=Math.sin(time*6+m.ph)*4;
  g.fillStyle='#8a2a2a';g.globalAlpha=.9;g.beginPath();g.moveTo(-2,-22);g.lineTo(-18,-38+fl);g.lineTo(-13,-26+fl*.5);g.lineTo(-8,-30+fl*.6);g.lineTo(-4,-17);g.closePath();g.fill();g.globalAlpha=1;
  g.strokeStyle='#2c5a2a';g.lineWidth=4;g.beginPath();g.moveTo(-12,-13);g.quadraticCurveTo(-24,-9+tw,-31,-14+tw);g.stroke();
  g.fillStyle='#2c5a2a';g.fillRect(-7,-8,4,8);g.fillRect(5,-8,4,8);g.fillStyle='#3d7a3a';g.beginPath();g.ellipse(0,-15+bob*.5,15,9,0,0,7);g.fill();g.fillStyle='#c8b060';g.beginPath();g.ellipse(3,-12+bob*.5,10,4,0,0,7);g.fill();
  g.fillStyle='#3d7a3a';g.beginPath();g.ellipse(15,-23+bob*.5,7.5,5.5,.2,0,7);g.fill();g.fillStyle='#e8d8a0';g.beginPath();g.moveTo(12,-29);g.lineTo(10,-35);g.lineTo(15,-29);g.moveTo(17,-29);g.lineTo(17,-35);g.lineTo(20,-28);g.fill();
  g.fillStyle='#ffd24a';g.fillRect(17,-25,2.2,2.2);if(m.atk>0)glow(g,25,-22,18,'255,120,40')}
 if(m.flash>0){g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(0,-16,13,13,0,0,7);g.fill()}
 g.restore();
 if(m.hp<m.hpMax){const w=26*sc,x=m.x-w/2,y=m.y-34*sc;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x,y,w,3);g.fillStyle='#6ad86a';g.fillRect(x,y,w*Math.max(0,m.hp/m.hpMax),3)}}
