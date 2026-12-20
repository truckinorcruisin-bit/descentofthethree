'use strict';
/* Monster, minion and NPC art. Each ENM entry draws one monster type (feet at 0,0, facing right), scaled by the monster's radius.
   Uses the helpers in sprites.js. To restyle a monster, edit its entry; to add one, add an entry whose key matches the ET key in data.js. */
function skelFig(c,o){const sw=o.sw,B='#d6cdb2',D='#8a8068';
 leg(c,-2,-13,-3+sw*4,-1,2.4,B);leg(c,2,-13,3-sw*4,-1,2.4,B);
 blob(c,0,-13.5,4.6,2.4,D);limb(c,0,-14,0,-28,2,B);
 c.fillStyle='rgba(8,5,3,.65)';c.beginPath();c.ellipse(0,-22,5.2,6.4,0,0,7);c.fill();
 c.strokeStyle='#e8e0c8';c.lineWidth=1.6;for(let i=0;i<4;i++){c.beginPath();c.ellipse(0,-27+i*2.7,5.4-i*.4,1.7,0,0,Math.PI);c.stroke()}
 limb(c,-5,-28,-7,-21,1.8,B);limb(c,-7,-21,-6,-15,1.6,B);limb(c,5,-28,8,-21,2,B);limb(c,8,-21,12,-19,1.8,B);
 if(o.bow){c.strokeStyle='#6a4a2a';c.lineWidth=2;c.beginPath();c.arc(12,-19,10,-1.2,1.2);c.stroke();c.strokeStyle='#cfc8b0';c.lineWidth=.7;c.beginPath();c.moveTo(12+10*Math.cos(-1.2),-19+10*Math.sin(-1.2));c.lineTo(12+10*Math.cos(1.2),-19+10*Math.sin(1.2));c.stroke()}
 else{poly(c,[11,-19,13,-21,26,-30,27,-28,14,-17],lg(c,11,-20,27,-29,['#9a8a76','#5a4a3a']),'#1a120c');c.fillStyle='rgba(120,20,10,.7)';c.fillRect(18,-25,3,1.4)}
 blob(c,1,-34,5,5.2,rg(c,0,-36,8,['#f2ecd6','#9a927a']));blob(c,2.4,-29.6,3.4,1.7,'#bdb59c');
 blob(c,3.8,-34.2,1.6,2,'#080604');blob(c,-.6,-34.4,1.4,1.8,'#080604');eye(c,3.9,-34.1,.8,o.ec);eye(c,-.6,-34.3,.7,o.ec);
 c.strokeStyle='#3a3226';c.lineWidth=.8;c.beginPath();c.moveTo(-2,-38);c.lineTo(0,-35.5);c.lineTo(-1,-34);c.moveTo(4,-38.6);c.lineTo(2.6,-36.5);c.stroke();
 c.strokeStyle='#2a2218';for(let i=0;i<4;i++){c.beginPath();c.moveTo(.4+i*1.5,-30.4);c.lineTo(.4+i*1.5,-28.8);c.stroke()}}
const ENM={
skel(c,e,s){skelFig(c,{sw:s.sw,ec:'#ff5a2a'})},
archer(c,e,s){skelFig(c,{sw:s.sw,ec:'#ffb02a',bow:1});c.fillStyle='#4a3220';c.fillRect(-8,-32,3.4,12);c.strokeStyle='#cfc8b0';c.lineWidth=.8;c.beginPath();c.moveTo(-7,-32);c.lineTo(-7,-36);c.moveTo(-5.5,-32);c.lineTo(-5,-36);c.stroke()},
fallen(c,e,s){const sw=s.sw;
 leg(c,-2,-9,-3+sw*3,-1,3,'#5a1a12');leg(c,3,-9,4-sw*3,-1,3,'#5a1a12');
 c.strokeStyle='#8a2a18';c.lineWidth=2;c.beginPath();c.moveTo(-6,-6);c.quadraticCurveTo(-12,-3,-13,-9);c.stroke();
 c.fillStyle=lg(c,-6,-20,6,-6,['#d0502e','#8a2a18','#3a0e08']);c.beginPath();c.ellipse(0,-12,6.5,8,.25,0,7);c.fill();c.strokeStyle='#1a0604';c.lineWidth=1;c.stroke();
 for(let i=0;i<4;i++){const y0=-18+i*3.5;poly(c,[-5,y0,-10,y0-2,-5,y0+3],'#2a0a06')}
 limb(c,-3,-16,-7,-8,2.4,'#8a2a18');limb(c,3,-16,9,-8+s.bob,2.4,'#a83a22');for(let k=-1;k<=1;k++)limb(c,9,-8+s.bob,12,-6+k*2+s.bob,.9,'#e8dcc0');
 blob(c,3.5,-19,5,4.6,lg(c,0,-24,9,-14,['#e0603a','#8a2a18']));
 poly(c,[0,-22,-3,-29,2.5,-23],'#2a0a06');poly(c,[6,-22.5,9,-29,8,-22],'#2a0a06');
 eye(c,5.4,-19.8,1,'#ffe040');eye(c,2.4,-20,.9,'#ffe040');
 c.fillStyle='#150604';c.beginPath();c.moveTo(2,-17);c.lineTo(8,-17.4);c.lineTo(7,-15);c.lineTo(3,-15);c.closePath();c.fill();for(let i=0;i<4;i++)poly(c,[2.6+i*1.4,-17.2,3.6+i*1.4,-17.2,3.1+i*1.4,-15.6],'#f0e8d0')},
bat(c,e,s){const fl=Math.sin(time*22+e.ph),b=s.bob*2;
 for(const k of [-1,1]){c.fillStyle=lg(c,0,-16,k*18,-16,['#4a2260','#1c0a28']);c.strokeStyle='#0a0410';c.lineWidth=1;c.beginPath();c.moveTo(k*2,-16+b);c.lineTo(k*18,-26-fl*8+b);c.quadraticCurveTo(k*17,-20+b,k*12,-17+b);c.quadraticCurveTo(k*11,-12+b,k*7,-14+b);c.quadraticCurveTo(k*5,-10+b,k*2,-12+b);c.closePath();c.fill();c.stroke();c.strokeStyle='rgba(180,100,200,.5)';c.beginPath();c.moveTo(k*2,-15+b);c.lineTo(k*16,-24-fl*7+b);c.moveTo(k*3,-14+b);c.lineTo(k*12,-17+b);c.stroke()}
 blob(c,0,-14+b,4,5,'#2a1238');blob(c,2,-18.5+b,3.4,3,'#3a1a4a');poly(c,[0,-20+b,-1,-25+b,2,-21+b],'#2a1238');poly(c,[4,-20+b,6,-25+b,5.5,-20+b],'#2a1238');
 eye(c,3.4,-18.8+b,.9,'#ff2a2a');eye(c,1,-18.8+b,.8,'#ff2a2a');poly(c,[2,-16.5+b,2.6,-14.2+b,3.2,-16.5+b],'#f0ecdc');poly(c,[3.6,-16.5+b,4.2,-14.2+b,4.8,-16.5+b],'#f0ecdc')},
zombie(c,e,s){const sw=s.sw;
 leg(c,-2,-12,-3+sw*3,-1,4,'#3a4a2a');leg(c,3,-12,4-sw*3,-1,4,'#3a4a2a');
 c.fillStyle=lg(c,-8,-28,8,-10,['#7a8a56','#4a5a34','#232a16']);c.beginPath();c.moveTo(-8,-26);c.quadraticCurveTo(-11,-18,-6,-10);c.lineTo(7,-10);c.quadraticCurveTo(10,-20,7,-26);c.quadraticCurveTo(2,-30,-8,-26);c.fill();c.strokeStyle='#10140a';c.lineWidth=1.2;c.stroke();
 c.fillStyle='#4a3a2a';c.beginPath();c.moveTo(-8,-20);c.lineTo(8,-22);c.lineTo(7,-14);c.lineTo(3,-12);c.lineTo(-1,-15);c.lineTo(-6,-12);c.closePath();c.fill();
 c.strokeStyle='#d8d0b4';c.lineWidth=1.3;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-6,-26+i*2.4);c.lineTo(-1,-25+i*2.4);c.stroke()}
 c.fillStyle='rgba(110,10,10,.8)';c.beginPath();c.ellipse(-3,-22,2.6,2,0,0,7);c.ellipse(5,-14,1.8,1.4,0,0,7);c.fill();
 limb(c,-5,-25,2,-20,3,'#5a6a3a');limb(c,2,-20,10,-19-s.bob,2.4,'#5a6a3a');limb(c,5,-25,12,-24+s.bob,3.2,'#6a7a4a');limb(c,12,-24+s.bob,17,-23+s.bob*1.3,2.4,'#6a7a4a');
 blob(c,3,-29.5,5.2,5,lg(c,-1,-35,9,-25,['#92a070','#4a5a34']));
 c.fillStyle='#120804';c.beginPath();c.ellipse(5,-27.4,2.4,2.2,0,0,7);c.fill();blob(c,5,-26,1.2,1.8,'#c8a888');
 blob(c,5.8,-31,1.5,1.5,'#0a0804');eye(c,5.8,-31,.8,'#e8f0b0');blob(c,1.5,-31.2,1.3,1.4,'#0a0804');
 c.strokeStyle='#4a5a34';c.lineWidth=.8;c.beginPath();c.moveTo(0,-34);c.lineTo(3,-32);c.stroke()},
mage(c,e,s){const T0=time;
 c.fillStyle=lg(c,-10,-30,10,0,['#7a1414','#3a0808','#0e0202']);c.beginPath();c.moveTo(-6,-28);c.quadraticCurveTo(-13,-14,-12,-3);for(let i=0;i<=6;i++)c.lineTo(-12+i*4,i%2?-1:-5+Math.sin(T0*3+i)*.8);c.quadraticCurveTo(13,-14,6,-28);c.closePath();c.fill();c.strokeStyle='#0a0202';c.lineWidth=1.2;c.stroke();
 c.strokeStyle='rgba(255,90,40,.8)';c.lineWidth=1;c.beginPath();c.arc(0,-13,4,0,7);c.moveTo(0,-17.5);c.lineTo(0,-8.5);c.moveTo(-4.5,-13);c.lineTo(4.5,-13);c.stroke();
 c.fillStyle='#2a0a0a';c.beginPath();c.moveTo(-7,-28);c.quadraticCurveTo(-10,-40,0,-44);c.quadraticCurveTo(8,-42,7,-28);c.quadraticCurveTo(1,-31,-7,-28);c.fill();
 blob(c,1.5,-33,4.2,4.8,'#0a0404');blob(c,2.2,-31.4,2.6,2.6,'#c8bca0');eye(c,4,-34,1,'#ff8a2a');eye(c,.4,-34.2,.9,'#ff8a2a');
 limb(c,5,-26,11,-20,2.6,'#5a0e0e');limb(c,11,-20,15,-24+Math.sin(T0*3)*1.5,2,'#d8d0b8');glow(c,16,-27,13,'255,110,40');blob(c,16,-27,3.6,3.6,'#ffe0a0')},
brute(c,e,s){const sw=s.sw;
 leg(c,-4,-13,-5+sw*4,-1,6,'#4a2a22');leg(c,4,-13,5-sw*4,-1,6,'#4a2a22');
 c.fillStyle=lg(c,-12,-32,12,-10,['#b07a68','#7a4a3e','#3a201a']);c.beginPath();c.moveTo(-11,-30);c.quadraticCurveTo(-15,-14,-9,-9);c.lineTo(9,-9);c.quadraticCurveTo(15,-14,11,-30);c.quadraticCurveTo(0,-36,-11,-30);c.fill();c.strokeStyle='#140806';c.lineWidth=1.4;c.stroke();
 c.strokeStyle='#2a1410';c.lineWidth=1.2;c.beginPath();c.moveTo(-6,-28);c.lineTo(-6,-14);c.moveTo(-8,-22);c.lineTo(-4,-22);c.moveTo(-8,-17);c.lineTo(-4,-17);c.moveTo(6,-26);c.lineTo(8,-12);c.stroke();
 c.fillStyle='#4a3224';c.beginPath();c.moveTo(-9,-20);c.lineTo(9,-20);c.lineTo(7,-9);c.lineTo(-7,-9);c.fill();c.fillStyle='rgba(120,10,8,.7)';c.beginPath();c.ellipse(-2,-14,3,2,0,0,7);c.ellipse(4,-17,2,1.4,0,0,7);c.fill();
 limb(c,-10,-28,-14,-17,6,'#8a5a4a');blob(c,-14,-16,3.2,3,'#a06c58');
 limb(c,13,-17,22,-30,3,'#3a2a1a');poly(c,[19,-33,32,-37,34,-24,22,-24],lg(c,19,-36,33,-24,['#b0b4bc','#5a5e68']),'#0a0a0c');c.fillStyle='rgba(130,10,10,.7)';c.fillRect(26,-31,5,2.4);c.fillRect(22,-27,3,2);
 limb(c,11,-24,14,-16,6,'#9a6a58');
 blob(c,2,-34,4.6,4.4,lg(c,-2,-38,8,-30,['#b88470','#6a3e32']));eye(c,4.6,-35,.9,'#ff3a1a');eye(c,.8,-35,.8,'#ff3a1a');
 c.fillStyle='#120806';c.fillRect(1,-32,5,1.6);poly(c,[1,-31,4,-31,5,-35.4,3.2,-32.6],'#f0e8d0');poly(c,[5.5,-31,7,-31.4,7.4,-36,6,-33],'#f0e8d0')},
toad(c,e,s){const b=s.bob;
 c.fillStyle=lg(c,-10,-16,10,0,['#6a9a48','#3a6a2a','#1a3414']);c.beginPath();c.ellipse(0,-8+b*.3,11,8,0,0,7);c.fill();c.strokeStyle='#0a1a08';c.lineWidth=1.2;c.stroke();
 c.fillStyle='#8aba58';for(const [x,y,r] of [[-5,-11,1.4],[2,-13,1.2],[6,-8,1.4],[-8,-6,1.2],[0,-6,1.3]]){c.beginPath();c.arc(x,y+b*.3,r,0,7);c.fill()}
 blob(c,-8,-2,5,2.6,'#2a5a20');blob(c,7,-1.5,5,2.6,'#2a5a20');blob(c,6,-10,5.6,4.4,lg(c,1,-14,12,-6,['#7aaa50','#3a6a2a']));
 c.fillStyle='#1a0a08';c.beginPath();c.moveTo(1,-8);c.lineTo(11,-8.6);c.lineTo(10,-5.5);c.lineTo(2,-5.5);c.closePath();c.fill();for(let i=0;i<5;i++)poly(c,[2+i*1.9,-8.2,3.2+i*1.9,-8.2,2.6+i*1.9,-6.4],'#e8e0c8');blob(c,6.5,-6,2.4,1.1,'#c03a4a');
 for(const x of [3,9]){blob(c,x,-14.6,2.8,2.8,'#4a7a30');blob(c,x,-14.6,1.9,1.9,'#e8d040');c.fillStyle='#0a0a04';c.beginPath();c.ellipse(x+.4,-14.6,.5,1.5,0,0,7);c.fill()}},
scarab(c,e,s){
 c.strokeStyle='#14100a';c.lineCap='round';c.lineWidth=1.6;for(let i=0;i<3;i++){const k=Math.sin(time*16+i*2+e.ph)*2;c.beginPath();c.moveTo(-3+i*3,-5);c.lineTo(-7+i*4,-1+k);c.moveTo(-3+i*3,-5);c.lineTo(-9+i*4,-9-k);c.stroke()}
 c.fillStyle=lg(c,-10,-14,10,-2,['#e0b84a','#8a6a24','#2a200c']);c.beginPath();c.ellipse(-1,-7,9,6.2,0,0,7);c.fill();c.strokeStyle='#120c04';c.lineWidth=1.2;c.stroke();
 c.strokeStyle='rgba(20,12,4,.8)';c.beginPath();c.moveTo(-1,-13);c.lineTo(-1,-1);c.moveTo(-6,-11);c.quadraticCurveTo(-8,-7,-6,-3);c.moveTo(4,-11);c.quadraticCurveTo(6,-7,4,-3);c.stroke();
 blob(c,8,-7,3.6,3.4,'#2a200c');poly(c,[10,-9,14,-12,12,-8],'#c9c0a0');poly(c,[10,-5,14,-2,12,-6],'#c9c0a0');eye(c,9,-8.6,.7,'#ff3a2a');eye(c,9,-5.8,.7,'#ff3a2a')},
imp(c,e,s){const sw=s.sw,T0=time;
 leg(c,-2,-9,-3+sw*3,-1,3,'#4a1408');leg(c,3,-9,4-sw*3,-1,3,'#4a1408');
 c.fillStyle=lg(c,-6,-20,6,-6,['#e06a20','#a02a10','#2a0804']);c.beginPath();c.ellipse(0,-12,6.4,8,.2,0,7);c.fill();c.strokeStyle='#140402';c.lineWidth=1;c.stroke();
 c.strokeStyle='#ffb040';c.lineWidth=1.1;c.beginPath();c.moveTo(-3,-16);c.lineTo(-1,-12);c.lineTo(-4,-9);c.moveTo(3,-17);c.lineTo(1,-13);c.lineTo(4,-9);c.stroke();
 limb(c,-3,-16,-7,-9,2.4,'#a03a14');limb(c,3,-16,9,-9,2.4,'#c04a1c');
 glow(c,3,-27,9,'255,150,40');blob(c,3.5,-19,5,4.6,lg(c,0,-24,9,-14,['#f08030','#a02a10']));
 poly(c,[0,-22,-4,-30,2.5,-23],'#2a0a04');poly(c,[6.5,-22.5,10,-30,8,-22],'#2a0a04');
 for(let i=0;i<3;i++)poly(c,[-1+i*3,-23,.5+i*3,-30-Math.sin(T0*14+i)*2.5-i%2*2,2+i*3,-23],'#ffc040');
 eye(c,5.4,-19.8,1,'#fff080');eye(c,2.4,-20,.9,'#fff080');poly(c,[2.2,-16.6,3.6,-15,5,-16.6,6.4,-15,7.6,-16.8],'#ffe090')},
wraith(c,e,s){const T0=time,b=s.bob;c.save();c.globalAlpha=.88;
 c.fillStyle=lg(c,0,-36,0,0,['#d6f0ff','#7ab0d8','rgba(60,110,170,0)']);c.beginPath();c.moveTo(-6,-30+b);c.quadraticCurveTo(-13,-16,-11,0);for(let i=0;i<=6;i++)c.lineTo(-11+i*3.7,i%2?-2:-9+Math.sin(T0*4+i+e.ph)*3);c.quadraticCurveTo(13,-16,6,-30+b);c.closePath();c.fill();
 limb(c,5,-26,13,-20+b,2,'rgba(190,225,250,.8)');for(let k=-1;k<=1;k++)limb(c,13,-20+b,18,-17+k*3+b,.9,'rgba(220,240,255,.8)');
 blob(c,1,-33+b,5.4,6,lg(c,-3,-40,7,-27,['#f0fbff','#8ab8d8']));
 c.fillStyle='#06182a';c.beginPath();c.ellipse(4,-33.6+b,1.8,2.4,0,0,7);c.ellipse(-.4,-33.8+b,1.6,2.2,0,0,7);c.fill();c.beginPath();c.ellipse(2.4,-29.2+b,2.4,3.2,0,0,7);c.fill();
 eye(c,4,-33.6+b,.8,'#40d0ff');eye(c,-.4,-33.8+b,.7,'#40d0ff');c.restore()},
shade(c,e,s){const T0=time,sw=s.sw;c.save();
 glow(c,0,-20,22,'60,0,90');leg(c,-2,-14,-3+sw*4,-1,3,'#0a0410');leg(c,3,-14,4-sw*4,-1,3,'#0a0410');
 c.fillStyle=lg(c,-8,-34,8,-10,['#2a1640','#0e0618','#04020a']);c.beginPath();c.moveTo(-7,-32);c.quadraticCurveTo(-12,-18,-7,-9);c.lineTo(7,-9);c.quadraticCurveTo(11,-20,6,-32);c.quadraticCurveTo(0,-37,-7,-32);c.fill();
 limb(c,-5,-30,-9,-16,2.4,'#150a24');limb(c,5,-30,12,-18+Math.sin(T0*3)*1.5,2.4,'#150a24');limb(c,12,-18,17,-10,1.8,'#150a24');for(let k=-1;k<=1;k++)limb(c,17,-10,22,-6+k*3,.9,'#d8c8e8');
 blob(c,2,-37,4.6,5.4,'#0a0412');eye(c,4.2,-37.6,1.2,'#ff4a8a');eye(c,.2,-37.8,1,'#ff4a8a');
 c.strokeStyle='#d8c8e8';c.lineWidth=1;c.beginPath();c.moveTo(.4,-33.2);for(let i=0;i<5;i++)c.lineTo(.4+i*1.1,-33.2+(i%2?-1.2:.8));c.stroke();
 for(let i=0;i<4;i++){const a=T0*2+i*1.57;c.fillStyle='rgba(80,30,120,.45)';c.beginPath();c.arc(Math.cos(a)*9,-18+Math.sin(a*1.5)*12,1.6,0,7);c.fill()}c.restore()},
boss(c,e,s){const bc=e.bc||'#5a1a1a',sw=s.sw,hot=e.b5?'#ff2a1a':'#ffa030';
 leg(c,-5,-14,-6+sw*4,-1,7,'#1a0a0a');leg(c,5,-14,6-sw*4,-1,7,'#1a0a0a');blob(c,-6+sw*4,-1,6,3,'#0a0404');blob(c,6-sw*4,-1,6,3,'#0a0404');
 c.fillStyle=lg(c,-14,-34,14,-8,[bc,'#2a0c0c','#0a0404']);c.beginPath();c.moveTo(-13,-32);c.quadraticCurveTo(-18,-16,-9,-8);c.lineTo(9,-8);c.quadraticCurveTo(18,-16,13,-32);c.quadraticCurveTo(0,-38,-13,-32);c.fill();c.strokeStyle='#080202';c.lineWidth=1.5;c.stroke();
 c.save();c.shadowColor=hot;c.shadowBlur=12;c.strokeStyle=hot;c.lineWidth=1.4;c.beginPath();c.moveTo(0,-30);c.lineTo(-3,-24);c.lineTo(1,-19);c.lineTo(-2,-13);c.moveTo(-8,-26);c.lineTo(-5,-20);c.moveTo(8,-27);c.lineTo(5,-21);c.stroke();c.restore();
 for(const k of [-1,1]){poly(c,[k*10,-33,k*18,-34,k*14,-42,k*8,-36],'#1a0a0a','#050202');poly(c,[k*13,-34,k*15,-44,k*17,-34],'#d8cdb8')}
 limb(c,-12,-30,-17,-17,6,'#2a0c0c');for(let k=-1;k<=1;k++)limb(c,-17,-16,-21,-10+k*3,1.4,'#e8dcc0');
 limb(c,12,-30,18,-20,6,'#2a0c0c');for(let k=-1;k<=1;k++)limb(c,18,-20,24,-17+k*3,1.4,'#e8dcc0');
 blob(c,2,-37,6.4,6.4,lg(c,-3,-43,10,-31,['#6a2a22','#240808']));
 c.strokeStyle='#e8dcc0';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(-3,-41);c.quadraticCurveTo(-12,-44,-11,-55);c.moveTo(7,-41);c.quadraticCurveTo(15,-45,13,-56);c.stroke();
 eye(c,5,-37.8,1.6,hot);eye(c,-.4,-38,1.4,hot);
 c.fillStyle='#0a0202';c.fillRect(-.5,-33,8.4,3.6);for(let i=0;i<5;i++)poly(c,[.2+i*1.6,-33,1.2+i*1.6,-33,.7+i*1.6,-30.6],'#f0e8d0')}
};
function drawEnemy(e){
 const s=e.r/12,d=Math.cos(e.face)>=0?1:-1,st={bob:Math.sin(time*9+e.ph)*1.2,sw:Math.sin(time*7+e.ph)*(e.aggro&&e.stun<=0?1:.2),d};
 g.save();g.translate(e.x,e.y+e.r*.85);
 if(e.elite||e.boss){g.fillStyle=e.boss?'rgba(255,70,40,.25)':'rgba(111,156,255,.3)';g.beginPath();g.ellipse(0,0,e.r*1.7,e.r*.8,0,0,7);g.fill()}
 g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(0,0,e.r*1.1,e.r*.42,0,0,7);g.fill();
 g.scale(s*1.12*d,s*1.12);if(e.atk>0)g.translate(5,0);if(e.boss)g.translate(Math.sin(time*43)*.35,Math.sin(time*37)*.3);
 (e.boss&&BOSSART[e.art]||ENM[e.k]||ENM.skel)(g,e,st);
 if(e.flash>0){g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(0,-17,11,19,0,0,7);g.fill()}
 g.restore();
 if(e.hp<e.hpMax&&!e.boss){const w=e.r*2.2;g.fillStyle='#000a';g.fillRect(e.x-w/2,e.y-e.r-12,w,4);g.fillStyle=e.elite?'#6f9cff':'#c0302a';g.fillRect(e.x-w/2,e.y-e.r-12,w*Math.max(0,e.hp/e.hpMax),4)}}
function drawMinion(m){if(m.pet)return drawPet(m);const d=Math.cos(m.face||0)>=0?1:-1;
 g.save();g.translate(m.x,m.y+9);g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,0,10,4,0,0,7);g.fill();
 g.scale(.85*d,.85);glow(g,0,-22,16,'110,255,90');skelFig(g,{sw:Math.sin(time*8+m.ph),ec:'#7dff5a'});
 if(m.flash>0){g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(0,-17,10,19,0,0,7);g.fill()}g.restore()}
function drawFeckard(x,y,fc){const c=g;c.save();c.translate(x,y);c.scale(fc*1.15,1.15);
 blob(c,0,0,12,5,'rgba(0,0,0,.45)');blob(c,-3,-1,3.6,2,'#3a2a1c');blob(c,4,-1,3.6,2,'#3a2a1c');
 c.fillStyle=lg(c,-11,-30,11,0,['#b4b8c2','#767a84','#3a3c44']);c.beginPath();c.moveTo(-8,-28);c.quadraticCurveTo(-13,-14,-11,-2);c.lineTo(11,-2);c.quadraticCurveTo(13,-14,8,-28);c.quadraticCurveTo(0,-34,-8,-28);c.fill();c.strokeStyle='#14161a';c.lineWidth=1.2;c.stroke();
 c.strokeStyle='rgba(30,32,40,.5)';c.lineWidth=1;c.beginPath();c.moveTo(-4,-24);c.lineTo(-6,-3);c.moveTo(3,-24);c.lineTo(5,-3);c.moveTo(-9,-16);c.lineTo(-10,-4);c.stroke();
 c.strokeStyle='#5a4a30';c.lineWidth=2;c.beginPath();c.moveTo(-10,-13);c.lineTo(10,-14.5);c.stroke();blob(c,2,-14,1.6,2,'#5a4a30');
 blob(c,-6,-29,5.4,3,'#8a8e98');
 blob(c,3,-34,4.6,5.2,lg(c,-1,-39,8,-29,['#e0bc98','#a07a58']));blob(c,-1,-35,2.4,3.4,'#e8e6e0');
 limb(c,2.2,-36.4,5.8,-37.2,1.6,'#f0eee8');blob(c,4.6,-35,1,1,'#2a2018');blob(c,7,-33.6,1.6,1.4,'#c89a78');
 c.strokeStyle='rgba(90,60,40,.6)';c.lineWidth=.7;c.beginPath();c.moveTo(1,-38);c.lineTo(5,-38.6);c.moveTo(2,-33.4);c.lineTo(3.6,-32.4);c.stroke();
 c.fillStyle=lg(c,0,-32,6,-12,['#fcfcfa','#b4b2ac']);c.beginPath();c.moveTo(-.5,-32);c.lineTo(7,-32);c.quadraticCurveTo(7,-24,4,-14);c.lineTo(1,-8);c.lineTo(-1,-18);c.quadraticCurveTo(-2,-26,-.5,-32);c.fill();
 c.strokeStyle='rgba(120,118,112,.6)';c.beginPath();c.moveTo(2,-30);c.lineTo(2.4,-14);c.moveTo(5,-29);c.lineTo(4,-17);c.stroke();
 limb(c,6,-27,11,-20,3.4,'#8a8e98');blob(c,11.4,-19.4,2.4,2.2,'#d0aa88');
 limb(c,12,1,12,-38,2.8,'#6a4a2a');c.strokeStyle='#6a4a2a';c.lineWidth=2.6;c.beginPath();c.arc(10,-40,3.2,.3,Math.PI*1.2);c.stroke();
 glow(c,12,-42,9,'120,170,255');blob(c,12,-42,2,2.6,'#bcd8ff');c.restore()}
