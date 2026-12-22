'use strict';
/* Your companion (chosen once at the Den after act 2). It is a minion that follows you, fights, and grows
   after act 4 (adult) and act 5 (mythic). Tune the numbers in PETS. */
const PETS={
 bear:{n:'Bear',c:'#8a5a32',d:'A tough brawler that soaks up hits. Enemies go for it first.',hp:140,hpL:26,dm:.45,r:17,rng:16,cd:.8,sp:140,sight:260,
  hit:(m,t)=>{hurt(t,m.dmg,{noCrit:true})}},
 eagle:{n:'Eagle',c:'#d8c89a',d:'A fast ranged striker that also pulls gold and potions toward you.',hp:60,hpL:10,dm:.3,r:10,rng:230,cd:.5,sp:190,sight:300,
  hit:(m,t)=>{bolt(m,t,'#e8d8a0');hurt(t,m.dmg,{noCrit:true})}},
 dragon:{n:'Dragon',c:'#d8502a',d:'Spits fire that burns whole groups.',hp:90,hpL:14,dm:.65,r:13,rng:210,cd:1.1,sp:150,sight:300,
  hit:(m,t)=>{bolt(m,t,'#ff7a2a');strike(t.x,t.y,58,m.dmg,{noCrit:true});ring(t.x,t.y,4,58,'#ff7a2a',.4,3)}}};
const petStage=()=>(acted(3)?1:0)+(acted(4)?1:0);
const PETSTAGE=['Hatchling','Adult','Mythic'];
function spawnPet(){if(!P.pet||minions.some(m=>m.pet&&!m.dead))return;const t=PETS[P.pet];
 minions.push({pet:P.pet,x:P.x+30,y:P.y+10,r:t.r,hp:1,hpMax:1,dmg:0,cd:0,face:0,ph:rnd(0,6),flash:0,sc:1});const m=minions[minions.length-1];updPet(m,0);m.hp=m.hpMax}
function updPet(m,dt){const pt=PETS[m.pet],st=petStage(),sc=[1.4,1.7,2.05][st];m.cd-=dt;m.flash-=dt;m.atk=(m.atk||0)-dt;m.sc=sc;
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
function drawPet(m){const d=Math.cos(m.face||0)>=0?1:-1,sc=m.sc||1,t=m.pet,bob=Math.sin(time*8+m.ph),st=petStage(),T0=time;
 g.save();g.translate(m.x,m.y+9);g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(0,0,(t==='eagle'?15:19)*sc,6.5*sc,0,0,7);g.fill();g.scale(d*sc,sc);
 if(st>=2)glow(g,0,-18,34,t==='dragon'?'255,120,40':t==='eagle'?'255,235,150':'150,200,255');
 const gold='#d4af37';
 if(t==='bear'){const w=Math.sin(time*9+m.ph)*3.2,fur=lg(g,0,-34,0,-6,['#7a5230','#4a2c16','#2a170b']);
  /* far legs, then body */
  for(const [lx,o] of [[-12,-w],[8,w]]){limb(g,lx,-16,lx+o*.4,-3,6.5,'#2e1a0c');g.fillStyle='#d8d0bc';for(let k=0;k<3;k++)g.fillRect(lx+o*.4+k*2-3,-1.5,1.2,2.6)}
  g.fillStyle=fur;g.beginPath();g.moveTo(-18,-14);g.quadraticCurveTo(-18,-26,-6,-30);g.quadraticCurveTo(4,-37,12,-29);g.quadraticCurveTo(21,-24,19,-14);g.quadraticCurveTo(10,-5,-6,-6);g.quadraticCurveTo(-17,-6,-18,-14);g.fill();g.strokeStyle='#150a04';g.lineWidth=1.2;g.stroke();
  g.fillStyle='#3a210f';for(let k=0;k<6;k++){g.beginPath();g.moveTo(-14+k*5.4,-26-Math.abs(k-2.4)*-1.4-k*.5);g.lineTo(-12+k*5.4,-33-(k<4?k:8-k)*1.2+bob*.4);g.lineTo(-9.6+k*5.4,-27-k*.5);g.fill()}
  for(const [lx,o] of [[-6,w],[13,-w]]){limb(g,lx,-16,lx+o*.4,-3,7.4,'#4a2c16');g.fillStyle='#e8e0cc';for(let k=0;k<3;k++){g.beginPath();g.moveTo(lx+o*.4+k*2.2-2.6,-1);g.lineTo(lx+o*.4+k*2.2-1.6,-1);g.lineTo(lx+o*.4+k*2.2-1,2);g.fill()}}
  g.save();g.translate(0,bob*.5);
  g.fillStyle=lg(g,12,-36,26,-14,['#8a5c34','#4a2c16']);g.beginPath();g.moveTo(12,-30);g.quadraticCurveTo(14,-39,23,-37);g.quadraticCurveTo(29,-34,30,-26);g.quadraticCurveTo(31,-18,25,-16);g.quadraticCurveTo(15,-15,11,-22);g.closePath();g.fill();g.strokeStyle='#150a04';g.stroke();
  g.fillStyle='#3a210f';g.beginPath();g.arc(15.5,-37.5,4.2,0,7);g.arc(24,-38.4,4.2,0,7);g.fill();g.fillStyle='#8a5c34';g.beginPath();g.arc(15.5,-37.5,2,0,7);g.arc(24,-38.4,2,0,7);g.fill();
  g.fillStyle='#b89468';g.beginPath();g.ellipse(27.5,-22,5.4,4,.2,0,7);g.fill();g.fillStyle='#0a0504';g.beginPath();g.ellipse(31,-23.4,2,1.5,0,0,7);g.fill();
  g.strokeStyle='#1a0c06';g.lineWidth=1.6;g.beginPath();g.moveTo(16,-31.6);g.lineTo(22.5,-29.4);g.stroke();eye(g,20.4,-29,1.1,'#ffb02e');
  g.strokeStyle='#d8c8a8';g.lineWidth=.9;g.beginPath();g.moveTo(17,-32);g.lineTo(15,-27);g.stroke();
  if(m.atk>0){g.fillStyle='#fff';for(let k=0;k<3;k++){g.beginPath();g.moveTo(25+k*2.2,-18);g.lineTo(26+k*2.2,-14.6);g.lineTo(27.2+k*2.2,-18);g.fill()}}
  /* royal collar */
  g.strokeStyle=gold;g.lineWidth=3;g.beginPath();g.arc(8,-22,10,-.5,1.9);g.stroke();for(let k=0;k<4;k++){g.fillStyle='#fff0b0';g.beginPath();g.arc(8+Math.cos(.15+k*.55)*10,-22+Math.sin(.15+k*.55)*10,1.1,0,7);g.fill()}
  blob(g,12,-12.5,2.4,2.4,'#c01830');glow(g,12,-12.5,6,'255,60,80');g.restore();
  if(st>=1){poly(g,[-4,-30,6,-36,12,-30,9,-24,-2,-25],lg(g,-4,-36,10,-24,['#aab4bd','#5a646e']),'#0a0c10');g.strokeStyle=gold;g.lineWidth=1.2;g.beginPath();g.moveTo(-4,-30);g.lineTo(6,-36);g.lineTo(12,-30);g.stroke();for(let k=0;k<3;k++)poly(g,[-1+k*5,-35-k*.6,1+k*5,-42-k*.6,3+k*5,-35-k*.6],'#cfd6dc','#0a0c10')}
  if(st>=2){g.strokeStyle='rgba(150,215,255,.9)';g.lineWidth=1.2;g.shadowColor='#9fe0ff';g.shadowBlur=8;for(let k=0;k<3;k++){g.beginPath();g.moveTo(-14+k*5,-17);g.lineTo(-12+k*5,-12);g.lineTo(-10+k*5,-16);g.stroke()}g.shadowBlur=0;eye(g,20.4,-29,1.6,'#9fe0ff')}}
 else if(t==='eagle'){const wy=Math.sin(time*13+m.ph)*13,y0=-34+bob*2.4;
  const wing=(far)=>{g.save();g.translate(-2,y0-3);const col=far?['#2e1d0e','#1c1008']:['#6a4626','#3a2412'];
   for(let k=0;k<6;k++){const a=(far?-2.9:-2.5)+k*.26+(wy*.03)*(1-k*.1),len=(far?26:32)-k*1.2+(k===0?3:0);g.fillStyle=k%2?col[1]:col[0];g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-.12)*len,Math.sin(a-.12)*len-wy*.28);g.lineTo(Math.cos(a+.08)*(len+3),Math.sin(a+.08)*(len+3)-wy*.3);g.lineTo(Math.cos(a+.26)*len*.8,Math.sin(a+.26)*len*.8);g.closePath();g.fill();g.strokeStyle='#120a04';g.lineWidth=.8;g.stroke()}g.restore()};
  wing(true);
  g.fillStyle='#3a2412';g.beginPath();g.moveTo(-8,y0+1);g.lineTo(-26,y0+6);g.lineTo(-23,y0+1);g.lineTo(-27,y0-3);g.lineTo(-8,y0-3);g.fill();g.strokeStyle='#120a04';g.lineWidth=.9;g.stroke();
  g.fillStyle=lg(g,0,y0-9,0,y0+8,['#8a5e32','#5a3a1c','#3a2412']);g.beginPath();g.ellipse(0,y0,13,7.4,-.15,0,7);g.fill();g.stroke();
  g.fillStyle='#e8c46a';g.beginPath();g.ellipse(4,y0+3,7,3,0,0,7);g.fill();
  g.strokeStyle='#e8b830';g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(0,y0+6);g.lineTo(-1,y0+11);g.moveTo(5,y0+6);g.lineTo(6,y0+11);g.stroke();g.fillStyle='#e8b830';g.fillRect(-3,y0+10.4,4,1.5);g.fillRect(3,y0+10.4,4,1.5);
  wing(false);
  g.fillStyle=lg(g,10,y0-12,10,y0+2,['#fffaf0','#e6dcc4']);g.beginPath();g.ellipse(11,y0-5,6.4,5.6,0,0,7);g.fill();g.strokeStyle='#4a3a28';g.lineWidth=.8;g.stroke();
  if(st>=1){g.fillStyle=gold;for(let k=0;k<3;k++){g.beginPath();g.moveTo(8+k*1.6,y0-9);g.lineTo(3-k*2,y0-17+k);g.lineTo(10+k*1.6,y0-10.6);g.fill()}}
  g.fillStyle='#f0b020';g.beginPath();g.moveTo(15,y0-8);g.quadraticCurveTo(24,y0-6.5,22,y0-1);g.quadraticCurveTo(19,y0-4,15,y0-3);g.closePath();g.fill();g.strokeStyle='#5a3a08';g.stroke();
  g.strokeStyle='#3a2412';g.lineWidth=1.6;g.beginPath();g.moveTo(10,y0-8.6);g.lineTo(17,y0-6.8);g.stroke();eye(g,13.6,y0-6.2,1.2,st>=2?'#fff6a0':'#ffe060');
  if(st>=2){g.shadowColor='#ffe890';g.shadowBlur=10;g.strokeStyle='rgba(255,240,170,.9)';g.lineWidth=1.2;g.beginPath();g.moveTo(-6,y0-4);g.lineTo(-26,y0-14-wy*.5);g.stroke();g.shadowBlur=0}}
 else{const fl=Math.sin(time*9+m.ph)*8,tw=Math.sin(time*5+m.ph)*5,w=Math.sin(time*9+m.ph)*2.4,sc2=lg(g,0,-30,0,-6,['#2f7a4a','#1c4a2a','#0f2a18']);
  /* far wing */
  g.fillStyle='rgba(120,24,24,.9)';g.strokeStyle='#2a0808';g.lineWidth=1;g.beginPath();g.moveTo(-4,-28);g.lineTo(-22,-50+fl*.9);g.lineTo(-17,-37+fl*.5);g.lineTo(-11,-44+fl*.7);g.lineTo(-8,-33);g.lineTo(-3,-38);g.closePath();g.fill();g.stroke();
  /* tail with spade tip */
  g.strokeStyle='#1c4a2a';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-12,-15);g.quadraticCurveTo(-26,-10+tw,-38,-18+tw*1.2);g.stroke();g.strokeStyle='#2f7a4a';g.lineWidth=3.4;g.stroke();poly(g,[-38,-18+tw*1.2,-45,-23+tw*1.2,-43,-16+tw*1.2,-46,-13+tw*1.2],'#7a1c1c','#1a0606');
  limb(g,-9,-12,-10+w,-2,5.6,'#1c4a2a');limb(g,6,-12,8-w,-2,5.6,'#1c4a2a');
  g.fillStyle=sc2;g.beginPath();g.moveTo(-17,-14);g.quadraticCurveTo(-16,-27,-3,-28);g.quadraticCurveTo(8,-30,13,-23);g.quadraticCurveTo(15,-12,5,-8);g.quadraticCurveTo(-10,-5,-17,-14);g.fill();g.strokeStyle='#08140c';g.lineWidth=1.2;g.stroke();
  g.fillStyle='#d8bf6a';g.beginPath();g.moveTo(-8,-9);g.quadraticCurveTo(3,-6,12,-12);g.quadraticCurveTo(10,-17,-2,-15);g.fill();g.strokeStyle='#8a7430';g.lineWidth=.7;for(let k=0;k<4;k++){g.beginPath();g.moveTo(-5+k*4.4,-9.6);g.lineTo(-5+k*4.4,-14)}g.stroke();
  g.fillStyle='#8a1c1c';for(let k=0;k<6;k++){g.beginPath();g.moveTo(-14+k*4.6,-22-k*.6);g.lineTo(-12+k*4.6,-30-k*.3-(k%2));g.lineTo(-9.6+k*4.6,-24-k*.6);g.fill()}
  /* neck and head */
  g.save();g.translate(0,bob*.4);g.strokeStyle='#08140c';g.lineWidth=8.4;g.beginPath();g.moveTo(6,-22);g.quadraticCurveTo(14,-30,14,-38);g.stroke();g.strokeStyle='#2f7a4a';g.lineWidth=6.4;g.stroke();
  g.fillStyle='#2f7a4a';g.beginPath();g.moveTo(8,-44);g.quadraticCurveTo(13,-49,22,-46);g.lineTo(31,-42);g.quadraticCurveTo(32,-37,26,-37);g.lineTo(15,-35);g.quadraticCurveTo(8,-37,8,-44);g.fill();g.strokeStyle='#08140c';g.lineWidth=1;g.stroke();
  g.fillStyle='#d8bf6a';g.beginPath();g.moveTo(16,-36);g.lineTo(26,-37.6);g.lineTo(26,-35.4);g.lineTo(17,-34.6);g.fill();
  g.fillStyle='#ecdcb0';g.beginPath();g.moveTo(8,-47);g.quadraticCurveTo(0,-52,-6,-47);g.quadraticCurveTo(2,-47.4,8,-44);g.fill();g.beginPath();g.moveTo(11,-48);g.quadraticCurveTo(5,-56,-3,-54);g.quadraticCurveTo(5,-52,12,-45);g.fill();
  g.strokeStyle='#08140c';g.lineWidth=1.5;g.beginPath();g.moveTo(14,-44.6);g.lineTo(21,-42.6);g.stroke();eye(g,18.4,-42,1.3,st>=2?'#fff0a0':'#ffc02a');
  if(m.atk>0){glow(g,34,-40,24,'255,110,30');g.fillStyle='#fff';for(let k=0;k<3;k++)g.fillRect(19+k*3.4,-36.8,1.2,2.2)}
  g.restore();
  /* near wing */
  g.fillStyle='rgba(150,30,30,.95)';g.strokeStyle='#2a0808';g.beginPath();g.moveTo(-2,-27);g.lineTo(-16,-56+fl);g.lineTo(-10,-42+fl*.6);g.lineTo(-3,-50+fl*.8);g.lineTo(2,-37);g.lineTo(6,-42+fl*.4);g.lineTo(8,-27);g.closePath();g.fill();g.stroke();g.strokeStyle='rgba(30,6,6,.8)';g.lineWidth=1.2;g.beginPath();g.moveTo(-2,-27);g.lineTo(-16,-56+fl);g.moveTo(1,-28);g.lineTo(-3,-50+fl*.8);g.moveTo(4,-28);g.lineTo(6,-42+fl*.4);g.stroke();
  if(st>=1){g.fillStyle=gold;g.beginPath();g.moveTo(8,-44);g.lineTo(5,-52);g.lineTo(11,-46);g.fill();g.beginPath();g.moveTo(13,-46);g.lineTo(13,-55);g.lineTo(17,-46);g.fill()}}
 if(m.flash>0){g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(0,-20,18,16,0,0,7);g.fill()}
 g.restore();
 if(m.hp<m.hpMax){const w=34*sc,x=m.x-w/2,y=m.y-48*sc;g.fillStyle='rgba(0,0,0,.65)';g.fillRect(x-1,y-1,w+2,5);g.fillStyle='#6ad86a';g.fillRect(x,y,w*Math.max(0,m.hp/m.hpMax),3)}}
