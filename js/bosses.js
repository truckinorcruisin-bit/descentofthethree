'use strict';
/* Unique boss art. Key = 'b' + dungeon number + level (level 2 or LV), set in genLevel(). Each draws a bespoke figure with animation
   (breathing, twitching, falling drips, embers, snow). BOSSQ holds the line shown when a boss wakes. Uses helpers from sprites.js. */
const BOSSQ={b13:'Hungry. Always hungry.',b15:'She still waits for her child.',b23:'Wrapped in a thousand years of silence.',b25:'Kneel, or be sand.',b33:'The forge never forgot its prisoners.',b35:'Everything burns. Even you.',b43:'The cold keeps what it takes.',b45:'The winter has been waiting for you.',b53:'Listen. It is singing for you.',b55:'The stars went quiet. Now it is hungry.'};
function motes(c,col,n,x0,w,y0,h,dir,sz,sp){for(let i=0;i<n;i++){const p=(time*(sp||.5)+i*.6180339)%1,x=x0+((i*53)%97)/97*w+Math.sin(time*2+i)*2,y=y0+dir*p*h;c.globalAlpha=Math.max(0,1-p)*.9;c.fillStyle=col;c.beginPath();c.arc(x,y,sz*(1-p*.4),0,7);c.fill()}c.globalAlpha=1}
function madEye(c,x,y,r){blob(c,x,y,r,r*1.08,'#f0e8d4');c.strokeStyle='rgba(190,30,30,.75)';c.lineWidth=.6;for(let k=0;k<5;k++){const a=k*1.26+x;c.beginPath();c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.lineTo(x+Math.cos(a)*r*.45,y+Math.sin(a)*r*.45);c.stroke()}blob(c,x+Math.sin(time*23+x)*r*.25,y+Math.cos(time*19+y)*r*.2,r*.28,r*.28,'#050202')}
const BOSSART={
/* Grubnash the Bog Tyrant: a bloated swamp king, something alive inside his belly */
b13(c,e,s){const T0=time,br=Math.sin(T0*2)*.7,sw=s.sw;
 leg(c,-8,-10,-10+sw*4,-1,9,'#3a4a1c');leg(c,8,-10,10-sw*4,-1,9,'#3a4a1c');blob(c,-10+sw*4,-1,9,3.6,'#1e2a10');blob(c,10-sw*4,-1,9,3.6,'#1e2a10');
 limb(c,-15,-28,-25,-14,9,'#587a2a');blob(c,-26,-12,5,4.4,'#6a8a30');for(let k=-1;k<=1;k++)limb(c,-27,-9,-29+k*2,-5,1.6,'#e8e0b0');
 c.fillStyle=lg(c,-18,-34,18,-2,['#aac04e','#6a8a30','#26340f']);c.beginPath();c.ellipse(0,-17,18+br,15+br*.6,0,0,7);c.fill();c.strokeStyle='#0a1006';c.lineWidth=1.6;c.stroke();
 for(const [x,y,r] of [[-9,-24,1.6],[-4,-11,1.3],[8,-26,1.5],[11,-13,1.7],[-13,-16,1.2],[3,-7,1.2],[-5,-28,1.2]]){blob(c,x,y,r,r,'#c4d466');blob(c,x+.4,y+.4,r*.5,r*.5,'#4a5a1a')}
 c.fillStyle='rgba(130,20,20,.7)';c.beginPath();c.ellipse(-8,-9,3,2,.4,0,7);c.ellipse(12,-21,2.2,3,0,0,7);c.fill();
 c.fillStyle='rgba(210,230,120,.45)';for(let k=0;k<4;k++){c.beginPath();c.ellipse(-11+k*2.6,-24-(k%3===1?2:0)+Math.sin(T0*3)*.8,1.5,3.2,.3,0,7);c.fill()}
 const mo=2+Math.max(0,Math.sin(T0*3))*3.4;c.fillStyle='#160606';c.beginPath();c.ellipse(3,-14,7,mo,0,0,7);c.fill();for(let i=0;i<6;i++)poly(c,[-2+i*2,-14-mo*.8,-1+i*2,-14-mo*.8,-1.5+i*2,-14-mo*.8+2.6],'#eadfae');
 c.fillStyle=lg(c,-10,-50,16,-30,['#a4ba48','#5a7a28','#1e2c0c']);c.beginPath();c.ellipse(3,-38,14,10,0,0,7);c.fill();c.strokeStyle='#0a1006';c.lineWidth=1.5;c.stroke();
 c.fillStyle='#140606';c.beginPath();c.moveTo(-9,-37);c.quadraticCurveTo(3,-31,16,-37);c.quadraticCurveTo(4,-26-Math.sin(T0*4)*1.2,-9,-37);c.fill();
 for(let i=0;i<7;i++)poly(c,[-8+i*3.4,-36,-6.6+i*3.4,-36,-7.3+i*3.4,-32.6],'#e4d8a4');for(let i=0;i<5;i++)poly(c,[-5+i*3.6,-29.4,-3.6+i*3.6,-29.4,-4.3+i*3.6,-32.6],'#cfc490');
 blob(c,5,-29,4.2,2,'#a85a6a');madEye(c,-3,-45,5);madEye(c,9,-44,3.9);
 for(let i=0;i<5;i++)poly(c,[-7+i*4.6,-47,-5.4+i*4.6,-55-(i%2)*3,-3.6+i*4.6,-47],'#7a6a48','#1a1408');
 c.strokeStyle='#6a1018';c.lineWidth=2.2;c.lineCap='round';for(let i=0;i<3;i++){const x=-6+i*8;c.beginPath();c.moveTo(x,-45);c.quadraticCurveTo(x+Math.sin(T0*3+i)*3,-39,x+Math.sin(T0*3+i+1)*4,-33+i);c.stroke()}
 limb(c,16,-28,24,-17,9,'#587a2a');blob(c,25,-15,5,4.4,'#6a8a30');limb(c,24,-17,34,-40,4,'#3a2a18');blob(c,35,-43,6,6,'#4a3a22');
 for(let k=0;k<5;k++){const a=k*1.26;poly(c,[35+Math.cos(a)*5,-43+Math.sin(a)*5,35+Math.cos(a)*10,-43+Math.sin(a)*10,35+Math.cos(a+.4)*5,-43+Math.sin(a+.4)*5],'#8a8a90')}
 for(let i=0;i<6;i++){const a=T0*3+i*1.05;blob(c,3+Math.cos(a)*18,-44+Math.sin(a*1.3)*6,.9,.9,'#0a0a0a')}
 motes(c,'rgba(150,210,60,.9)',9,-14,30,-30,34,1,1.3,.6)},
/* Mother Vhelm, the Drowned Queen: a waterlogged corpse-queen, fish swimming in her ribs, a doll in her hand */
b15(c,e,s){const T0=time;c.translate(Math.sin(T0*1.5)*.4,0);c.lineCap='round';
 for(let i=0;i<8;i++){const x=-15+i*4.2,ph=T0*2.2+i;c.strokeStyle=i%2?'#1e5a4a':'#143a34';c.lineWidth=2.6;c.beginPath();c.moveTo(x,-12);c.bezierCurveTo(x+Math.sin(ph)*5,-6,x-Math.sin(ph)*5,0,x+Math.sin(ph+1)*4,5);c.stroke()}
 c.fillStyle=lg(c,-16,-52,16,-4,['#4a8a88','#245a5a','#0a1e24']);c.beginPath();c.moveTo(-9,-48);c.quadraticCurveTo(-18,-26,-17,-10);for(let i=0;i<=8;i++)c.lineTo(-17+i*4.25,i%2?-3:-12+Math.sin(T0*3+i)*1.5);c.quadraticCurveTo(18,-26,9,-48);c.closePath();c.fill();c.strokeStyle='#04100e';c.lineWidth=1.3;c.stroke();
 c.fillStyle='rgba(6,16,18,.85)';c.beginPath();c.ellipse(0,-36,6.5,8,0,0,7);c.fill();c.strokeStyle='#c8d8d0';c.lineWidth=1.3;for(let i=0;i<4;i++){c.beginPath();c.ellipse(0,-41+i*3.4,6-i*.4,1.6,0,0,Math.PI);c.stroke()}
 for(let i=0;i<3;i++){const fx=Math.sin(T0*1.3+i*2)*3.5,fy=-38+i*3;poly(c,[fx-2,fy,fx+1.5,fy-1.2,fx+1.5,fy+1.2],'#e0a050');poly(c,[fx-2,fy,fx-3.5,fy-1.2,fx-3.5,fy+1.2],'#e0a050')}
 limb(c,-8,-46,-21,-30,3,'#9ab6b4');limb(c,-21,-30,-25,-12,2.4,'#9ab6b4');for(let k=-1;k<=1;k++)limb(c,-25,-12,-27+k*2.5,-4,.9,'#d8e4e0');
 limb(c,8,-46,22,-38,3,'#9ab6b4');limb(c,22,-38,30,-32,2.4,'#9ab6b4');for(let k=-1;k<=1;k++)limb(c,30,-32,35,-31+k*2.6,.9,'#d8e4e0');
 c.strokeStyle='#6a5a40';c.lineWidth=1;c.beginPath();c.moveTo(32,-30);c.lineTo(32,-22);c.stroke();blob(c,32,-19,3,3.4,'#b8a888');blob(c,32,-13,2.6,3.6,'#5a6a5a');eye(c,31,-19.6,.5,'#e8e8e8');eye(c,33.2,-19.6,.5,'#e8e8e8');
 limb(c,0,-48,1,-54,4,'#9ab6b4');blob(c,1,-60,6.6,8.2,lg(c,-5,-68,8,-52,['#c4d8d4','#6e8c8a']));
 for(let i=0;i<9;i++){const side=i%2?1:-1,ph=T0*2+i*.9,x0=1+side*5;c.strokeStyle=i%3?'#0a2a2a':'#1e4a40';c.lineWidth=2.4-(i%3)*.4;c.beginPath();c.moveTo(x0,-64);c.bezierCurveTo(x0+side*(8+i),-66+Math.sin(ph)*4,x0+side*(10+i*1.5)+Math.sin(ph)*3,-44,x0+side*(6+i)+Math.cos(ph)*4,-30+i);c.stroke()}
 blob(c,-1.2,-61,2.2,2.6,'#e8f0ee');blob(c,4,-61,2.2,2.6,'#e8f0ee');eye(c,-1.2,-61,.5,'#fff');eye(c,4,-61,.5,'#fff');
 c.strokeStyle='#060c0c';c.lineWidth=.9;c.beginPath();c.moveTo(-1.2,-58.6);c.lineTo(-1.8,-48);c.moveTo(4,-58.6);c.lineTo(4.8,-48);c.stroke();
 c.fillStyle='#050a0a';c.beginPath();c.ellipse(1.6,-54,2.4,4.4+Math.sin(T0*5)*.6,0,0,7);c.fill();for(let i=0;i<4;i++)poly(c,[i*.9,-58,.6+i*.9,-58,.3+i*.9,-56],'#e0e8e0');
 c.strokeStyle='#3a8a7a';c.lineWidth=2;c.beginPath();c.moveTo(1.6,-52);c.quadraticCurveTo(5+Math.sin(T0*4)*2,-50,7,-45);c.stroke();blob(c,7,-45,1.4,1,'#3a8a7a');
 for(let i=0;i<5;i++)poly(c,[-4+i*3,-66,-3+i*3,-74-(i%2)*3,-2+i*3,-66],'#d46a6a','#401818');
 motes(c,'rgba(120,190,230,.85)',12,-20,40,-48,56,1,1.4,.7)},
/* Khet-Amun the Embalmed: a giant mummy, chest cavity swarming with scarabs, jaw hanging slack */
b23(c,e,s){const T0=time,sw=s.sw;
 leg(c,-6,-14,-7+sw*4,-1,8,'#b8a47a');leg(c,6,-14,7-sw*4,-1,8,'#b8a47a');blob(c,-7+sw*4,-1,7,3,'#8a7650');blob(c,7-sw*4,-1,7,3,'#8a7650');
 c.fillStyle=lg(c,-14,-44,14,-12,['#d8c8a0','#a89468','#5a4a30']);c.beginPath();c.moveTo(-12,-42);c.quadraticCurveTo(-16,-24,-9,-12);c.lineTo(9,-12);c.quadraticCurveTo(16,-24,12,-42);c.quadraticCurveTo(0,-47,-12,-42);c.fill();c.strokeStyle='#241a0c';c.lineWidth=1.4;c.stroke();
 c.strokeStyle='rgba(60,44,20,.6)';c.lineWidth=1;for(let i=0;i<7;i++){c.beginPath();c.moveTo(-13,-40+i*4.2);c.lineTo(13,-37+i*4.2-(i%2)*3);c.stroke()}
 c.fillStyle='rgba(90,20,10,.55)';c.beginPath();c.ellipse(-6,-20,3,5,.3,0,7);c.ellipse(8,-30,2,3,0,0,7);c.fill();
 c.fillStyle='#070402';c.beginPath();c.moveTo(-5,-36);c.lineTo(6,-38);c.lineTo(8,-24);c.lineTo(0,-20);c.lineTo(-6,-26);c.closePath();c.fill();
 for(let i=0;i<7;i++){const a=T0*5+i*1.7,x=1+Math.cos(a)*4,y=-29+Math.sin(a*1.4)*5;blob(c,x,y,1.6,1.1,'#1a1408');blob(c,x,y-.2,1.1,.8,'#c8a040')}
 eye(c,-1,-30,.7,'#ff4a2a');eye(c,4,-30,.7,'#ff4a2a');
 c.fillStyle=lg(c,-14,-46,14,-40,['#f4d060','#b88a20']);c.beginPath();c.ellipse(0,-43,14,4.4,0,0,7);c.fill();c.strokeStyle='#4a3208';c.lineWidth=1;c.stroke();for(let i=0;i<7;i++)blob(c,-10+i*3.4,-42,1.1,1.1,i%2?'#3a8ad0':'#d84a3a');
 c.lineCap='round';c.lineWidth=2;c.strokeStyle='#cbb88e';for(let i=0;i<4;i++){const y0=-38+i*7,ph=T0*3+i;c.beginPath();c.moveTo(-12,y0);c.bezierCurveTo(-20,y0+Math.sin(ph)*4,-26,y0-4,-32,y0+Math.sin(ph+1)*5);c.stroke()}
 blob(c,2,-55,8,10,lg(c,-5,-66,10,-46,['#d8c8a0','#9a8458']));c.strokeStyle='rgba(60,44,20,.6)';c.lineWidth=.9;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-5,-61+i*3.5);c.lineTo(9,-59+i*3.5);c.stroke()}
 c.fillStyle=lg(c,0,-62,10,-48,['#f4d060','#b88a20']);c.beginPath();c.moveTo(3,-62);c.lineTo(10,-60);c.lineTo(9,-49);c.lineTo(5,-46);c.lineTo(4,-52);c.closePath();c.fill();c.strokeStyle='#4a3208';c.lineWidth=1;c.stroke();
 madEye(c,0,-56,2.8);blob(c,6.6,-56,2.4,2.4,'#050302');eye(c,6.6,-56,1.2,'#7dff5a');
 const jaw=Math.abs(Math.sin(T0*2.2))*5+3;c.fillStyle='#070402';c.beginPath();c.moveTo(-2,-50);c.lineTo(8,-50);c.lineTo(7,-48+jaw);c.lineTo(-1,-48+jaw);c.fill();for(let i=0;i<5;i++)poly(c,[-1+i*2,-50,i*2,-50,-.5+i*2,-47.6],'#e0d4a8');blob(c,3,-48+jaw,4.4,1.8,'#a89468');
 limb(c,-13,-40,-22,-26,7,'#b8a47a');limb(c,-22,-26,-26,-10,6,'#a89468');blob(c,-27,-8,4,3.6,'#8a7650');
 limb(c,13,-40,24,-30,7,'#b8a47a');limb(c,24,-30,32,-34,6,'#a89468');blob(c,33,-34,4,3.6,'#8a7650');
 c.strokeStyle='#8a5a1a';c.lineWidth=2.6;c.beginPath();c.moveTo(33,-34);c.lineTo(34,-46);c.stroke();c.strokeStyle='#d8dcc8';c.lineWidth=3;c.beginPath();c.moveTo(34,-46);c.bezierCurveTo(46,-56,54,-46,48,-34);c.stroke();c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.moveTo(35,-47);c.bezierCurveTo(46,-56,52,-47,47,-35);c.stroke();
 motes(c,'rgba(220,190,120,.8)',10,-10,30,-44,40,1,1.1,.5)},
/* Pharaoh Sethrakar, Sand Eternal: four-armed golden death mask over a vortex of sand, screaming sand */
b25(c,e,s){const T0=time;
 for(let i=0;i<9;i++){const y=-2-i*3.6,w=7+i*1.6,off=Math.sin(T0*4+i*.8)*3;c.fillStyle=`rgba(${190-i*6},${150-i*6},${90-i*4},${.9-i*.06})`;c.beginPath();c.ellipse(off,y,w,2.6,0,0,7);c.fill()}
 c.fillStyle='rgba(214,176,108,.42)';for(const k of [-1,1]){c.beginPath();c.moveTo(k*6,-48);c.quadraticCurveTo(k*38,-70+Math.sin(T0*2)*3,k*44,-30);for(let i=0;i<5;i++)c.lineTo(k*(40-i*7),-24-i*(2+Math.sin(T0*3+i)));c.lineTo(k*6,-30);c.closePath();c.fill()}
 c.fillStyle=lg(c,-12,-50,12,-24,['#b89a58','#6a5428','#2a1e0a']);c.beginPath();c.moveTo(-11,-48);c.quadraticCurveTo(-14,-34,-8,-24);c.lineTo(8,-24);c.quadraticCurveTo(14,-34,11,-48);c.quadraticCurveTo(0,-52,-11,-48);c.fill();c.strokeStyle='#150e04';c.lineWidth=1.3;c.stroke();
 c.fillStyle='#060402';c.beginPath();c.ellipse(0,-36,6.4,9,0,0,7);c.fill();c.strokeStyle='#e8d8a8';c.lineWidth=1.5;for(let i=0;i<4;i++){c.beginPath();c.ellipse(0,-42+i*3.3,6-i*.4,1.6,0,0,Math.PI);c.stroke()}
 motes(c,'rgba(230,196,120,.95)',10,-5,10,-34,18,1,1,1);
 c.fillStyle=lg(c,-15,-52,15,-46,['#f8d868','#b08418']);c.beginPath();c.ellipse(0,-49,15,4.6,0,0,7);c.fill();c.strokeStyle='#4a3208';c.lineWidth=1;c.stroke();for(let i=0;i<8;i++)blob(c,-11+i*3.2,-48,1.1,1.1,['#3a8ad0','#d84a3a','#2aa87a'][i%3]);
 limb(c,-12,-46,-24,-56,4,'#8a6e34');limb(c,-24,-56,-28,-68,3.4,'#8a6e34');c.strokeStyle='#f0c850';c.lineWidth=2.6;c.beginPath();c.moveTo(-28,-68);c.quadraticCurveTo(-28,-76,-22,-74);c.stroke();
 limb(c,12,-46,24,-56,4,'#8a6e34');limb(c,24,-56,29,-66,3.4,'#8a6e34');c.strokeStyle='#4a3a1a';c.lineWidth=2;c.beginPath();c.moveTo(29,-66);c.lineTo(29,-78);c.stroke();
 for(let i=0;i<3;i++){const a=T0*5+i*2,fx=29+Math.cos(a)*9,fy=-80+Math.sin(a)*5;c.strokeStyle='#d8c070';c.lineWidth=1;c.beginPath();c.moveTo(29,-78);c.lineTo(fx,fy);c.stroke();blob(c,fx,fy,2,2,'#8a8a90')}
 limb(c,-10,-42,-22,-34,4,'#7a6230');for(let k=-1;k<=1;k++)limb(c,-22,-34,-30,-30+k*3.4,1.3,'#e8d8a8');
 limb(c,10,-42,22,-34,4,'#7a6230');for(let k=-1;k<=1;k++)limb(c,22,-34,30,-30+k*3.4,1.3,'#e8d8a8');
 c.fillStyle=lg(c,-14,-72,14,-40,['#f8d868','#2a5aa8','#f8d868','#2a5aa8','#b08418']);c.beginPath();c.moveTo(-9,-68);c.lineTo(9,-68);c.lineTo(15,-42);c.lineTo(8,-40);c.lineTo(-8,-40);c.lineTo(-15,-42);c.closePath();c.fill();c.strokeStyle='#3a2806';c.lineWidth=1.2;c.stroke();
 blob(c,0,-56,7.4,9,lg(c,-5,-66,6,-47,['#fbe27a','#c8962a']));c.strokeStyle='#5a3a08';c.lineWidth=.9;c.beginPath();c.moveTo(-5,-60);c.lineTo(-1,-61);c.moveTo(5,-60);c.lineTo(1,-61);c.stroke();
 blob(c,-3,-57,2.4,2.8,'#0a0602');blob(c,3,-57,2.4,2.8,'#0a0602');eye(c,-3,-57,1.5,'#fff6b8');eye(c,3,-57,1.5,'#fff6b8');
 c.fillStyle='#060402';c.beginPath();c.ellipse(0,-50.5,3.4,4.4+Math.sin(T0*8)*.8,0,0,7);c.fill();motes(c,'rgba(235,200,120,.95)',6,-3,6,-50,12,1,.9,1.2);
 c.fillStyle='#38a868';c.beginPath();c.ellipse(0,-70,3.2,4.4,0,0,7);c.fill();eye(c,-1,-71,.5,'#ff3a2a');eye(c,1,-71,.5,'#ff3a2a');
 motes(c,'rgba(230,196,120,.8)',14,-26,52,-20,50,-1,1.2,.4)},
/* Ignarok Slagheart: obsidian golem with a beating slag heart and the broken chains of the forge */
b33(c,e,s){const T0=time,sw=s.sw,pu=.5+.5*Math.sin(T0*3);
 leg(c,-8,-14,-10+sw*4,-1,10,'#241a18');leg(c,8,-14,10-sw*4,-1,10,'#241a18');blob(c,-10+sw*4,-1,9,3.6,'#120c0a');blob(c,10-sw*4,-1,9,3.6,'#120c0a');
 c.fillStyle=lg(c,-18,-52,18,-12,['#4a4044','#241c20','#0c0808']);c.beginPath();c.moveTo(-16,-48);c.quadraticCurveTo(-22,-28,-12,-12);c.lineTo(12,-12);c.quadraticCurveTo(22,-28,16,-48);c.quadraticCurveTo(0,-54,-16,-48);c.fill();c.strokeStyle='#050303';c.lineWidth=1.6;c.stroke();
 c.save();c.shadowColor='#ff5a10';c.shadowBlur=10;c.strokeStyle='#ff8a2a';c.lineWidth=1.5;c.beginPath();c.moveTo(-12,-46);c.lineTo(-8,-38);c.lineTo(-12,-30);c.lineTo(-9,-22);c.moveTo(12,-44);c.lineTo(9,-36);c.lineTo(13,-28);c.moveTo(-3,-14);c.lineTo(0,-20);c.lineTo(4,-14);c.stroke();c.restore();
 c.fillStyle='#0a0404';c.beginPath();c.ellipse(0,-33,8,9,0,0,7);c.fill();glow(c,0,-33,16+pu*5,'255,110,20');blob(c,0,-33,5+pu*1.2,5.6+pu*1.2,rg(c,0,-33,7,['#fff2b0','#ff8a1a','#c02a08']));
 c.strokeStyle='#050303';c.lineWidth=1.4;for(const k of [-1,1]){c.beginPath();c.moveTo(k*8,-40);c.lineTo(k*5,-35);c.lineTo(k*8,-30);c.stroke()}
 c.strokeStyle='#6a6a70';c.lineWidth=1.6;for(const k of [-1,1])for(let i=0;i<5;i++){c.beginPath();c.ellipse(k*14+Math.sin(T0*2+i),-46+i*4.6,1.5,2.4,0,0,7);c.stroke()}
 limb(c,-17,-46,-28,-32,11,'#2a2024');blob(c,-29,-30,7,6,'#3a2e30');c.strokeStyle='#ff8a2a';c.lineWidth=1.2;c.beginPath();c.moveTo(-32,-34);c.lineTo(-28,-29);c.lineTo(-31,-25);c.stroke();
 limb(c,-29,-30,-34,-60,4,'#3a2a1a');poly(c,[-46,-72,-26,-72,-24,-60,-48,-60],lg(c,-46,-72,-24,-60,['#7a7076','#2a2428']),'#050303');c.fillStyle='rgba(255,100,20,.8)';c.fillRect(-45,-62,21,2);
 limb(c,17,-46,28,-32,11,'#2a2024');blob(c,29,-30,8,7,lg(c,22,-36,36,-24,['#ffb040','#c03a0a','#4a1006']));
 c.fillStyle=lg(c,-8,-70,10,-50,['#4a4044','#1a1214']);c.beginPath();c.moveTo(-9,-52);c.lineTo(-10,-64);c.lineTo(-3,-70);c.lineTo(8,-68);c.lineTo(12,-58);c.lineTo(10,-50);c.closePath();c.fill();c.strokeStyle='#050303';c.lineWidth=1.3;c.stroke();
 c.save();c.fillStyle='#ff7a1a';c.shadowColor='#ff5a10';c.shadowBlur=14;const mw=Math.abs(Math.sin(T0*3))*3;c.beginPath();c.moveTo(-6,-58);c.lineTo(10,-58);c.lineTo(9,-52-mw);c.lineTo(-5,-52-mw);c.fill();c.restore();
 for(let i=0;i<5;i++)poly(c,[-5+i*3.2,-58,-3.4+i*3.2,-58,-4.2+i*3.2,-54.6],'#2a2024');
 eye(c,-1,-63,1.8,'#fff2b0');eye(c,7,-62.5,1.5,'#fff2b0');poly(c,[-8,-66,-14,-78,-4,-68],'#1a1214','#050303');poly(c,[9,-66,15,-80,5,-68],'#1a1214','#050303');
 motes(c,'rgba(255,140,30,.95)',6,-10,20,-30,34,1,1.6,.8);motes(c,'rgba(255,200,80,.9)',10,-20,40,-14,60,-1,1,.5)},
/* Surtharax, the Cinder Lord: towering flame demon, wings of fire, a burning sword and a whip of flame */
b35(c,e,s){const T0=time,sw=s.sw,fl=Math.sin(T0*6);
 for(const k of [-1,1])for(let j=0;j<3;j++){c.fillStyle=['rgba(255,60,10,.35)','rgba(255,140,30,.4)','rgba(255,210,90,.45)'][j];c.beginPath();c.moveTo(k*8,-50);c.quadraticCurveTo(k*(40+j*4),-84+fl*3-j*3,k*(52-j*4),-44);for(let i=0;i<6;i++)c.lineTo(k*(50-j*3-i*7),-36-i*(3+Math.sin(T0*7+i+j)*2)+j*2);c.lineTo(k*8,-40);c.closePath();c.fill()}
 leg(c,-6,-20,-9+sw*4,-1,6,'#1a0a08');leg(c,6,-20,9-sw*4,-1,6,'#1a0a08');poly(c,[-12+sw*4,-1,-6+sw*4,-1,-9+sw*4,3],'#0a0404');poly(c,[6-sw*4,-1,12-sw*4,-1,9-sw*4,3],'#0a0404');
 c.fillStyle=lg(c,-13,-56,13,-20,['#3a1a14','#1a0a08','#0a0404']);c.beginPath();c.moveTo(-12,-52);c.quadraticCurveTo(-15,-34,-8,-20);c.lineTo(8,-20);c.quadraticCurveTo(15,-34,12,-52);c.quadraticCurveTo(0,-58,-12,-52);c.fill();c.strokeStyle='#050202';c.lineWidth=1.4;c.stroke();
 glow(c,0,-38,20,'255,90,20');c.fillStyle='#ff6a1a';c.beginPath();c.ellipse(0,-38,6,10,0,0,7);c.fill();c.strokeStyle='#ffb04a';c.lineWidth=1.8;for(let i=0;i<5;i++){c.beginPath();c.ellipse(0,-44+i*3.8,7-i*.6,1.8,0,0,Math.PI);c.stroke()}
 for(let i=0;i<4;i++)poly(c,[-4+i*3,-30,-3+i*3,-40-Math.sin(T0*9+i)*4-i%2*3,-2+i*3,-30],'#ffd060');
 limb(c,-12,-50,-24,-40,5,'#2a1210');limb(c,-24,-40,-34,-30,4,'#2a1210');for(let k=-1;k<=1;k++)limb(c,-34,-30,-39,-28+k*3,1.4,'#e8c890');
 c.strokeStyle='#ff9a2a';c.lineWidth=2;c.beginPath();c.moveTo(-36,-30);c.bezierCurveTo(-52,-24+Math.sin(T0*5)*6,-50,-8,-40,2+Math.sin(T0*6)*3);c.stroke();
 limb(c,12,-50,24,-46,5,'#2a1210');limb(c,24,-46,32,-54,4,'#2a1210');blob(c,33,-55,3.6,3.2,'#3a1a14');
 c.fillStyle=lg(c,30,-100,38,-50,['#fff2b0','#ff7a1a','#c02a08']);c.beginPath();c.moveTo(31,-56);c.lineTo(36,-56);c.lineTo(38+fl,-92);c.lineTo(33,-100);c.lineTo(30,-92);c.closePath();c.fill();glow(c,34,-80,20,'255,120,30');
 blob(c,0,-64,8,9,lg(c,-6,-74,8,-56,['#6a4a40','#2a1410']));c.strokeStyle='#050202';c.lineWidth=1.2;c.stroke();
 c.save();c.fillStyle='#ff7a1a';c.shadowColor='#ff5a10';c.shadowBlur=12;c.beginPath();c.moveTo(-5,-58);c.lineTo(5,-58);c.lineTo(4,-54-Math.abs(fl)*3);c.lineTo(-4,-54-Math.abs(fl)*3);c.fill();c.restore();
 for(let i=0;i<5;i++)poly(c,[-4.4+i*2.2,-58,-3.4+i*2.2,-58,-3.9+i*2.2,-55.6],'#f0e0c0');
 eye(c,-3,-66,1.9,'#fff6c0');eye(c,3.6,-66,1.9,'#fff6c0');
 c.strokeStyle='#2a1410';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-6,-70);c.quadraticCurveTo(-18,-72,-16,-88);c.moveTo(6,-70);c.quadraticCurveTo(18,-72,16,-88);c.stroke();
 for(let i=0;i<7;i++){const a=-2.4+i*.5;poly(c,[Math.cos(a)*7,-72+Math.sin(a)*8,Math.cos(a)*10+Math.sin(T0*8+i),-82+Math.sin(a)*10-Math.abs(Math.sin(T0*6+i))*5,Math.cos(a+.3)*7,-72+Math.sin(a+.3)*8],'#ff9a2a')}
 motes(c,'rgba(255,150,40,.95)',16,-40,80,-20,90,-1,1.4,.5)},
/* Rimewarden Skadi: a frost-rimed warden, a screaming face trapped in her shield, mouth frozen open */
b43(c,e,s){const T0=time,sw=s.sw;
 leg(c,-5,-15,-7+sw*4,-1,6,'#2a4a6a');leg(c,5,-15,7-sw*4,-1,6,'#2a4a6a');blob(c,-7+sw*4,-1,6,3,'#c8e4f4');blob(c,7-sw*4,-1,6,3,'#c8e4f4');
 c.fillStyle=lg(c,-18,-50,18,-8,['#dcecf6','#8fb0cc','#3a5a7a']);c.beginPath();c.moveTo(-10,-46);c.quadraticCurveTo(-20,-26,-16,-8);for(let i=0;i<=8;i++)c.lineTo(-16+i*4,i%2?-3:-9);c.quadraticCurveTo(20,-26,10,-46);c.closePath();c.fill();c.strokeStyle='#0a1a28';c.lineWidth=1.2;c.stroke();
 c.fillStyle=lg(c,-11,-48,11,-16,['#bfe0f4','#5a8ab0','#1e3a56']);c.beginPath();c.moveTo(-9,-46);c.quadraticCurveTo(-12,-30,-7,-16);c.lineTo(7,-16);c.quadraticCurveTo(12,-30,9,-46);c.quadraticCurveTo(0,-50,-9,-46);c.fill();c.strokeStyle='#08161f';c.lineWidth=1.3;c.stroke();
 c.strokeStyle='rgba(240,250,255,.8)';c.lineWidth=1;c.beginPath();c.moveTo(0,-46);c.lineTo(0,-16);c.moveTo(-8,-38);c.lineTo(8,-38);c.moveTo(-7,-28);c.lineTo(7,-28);c.stroke();
 for(const k of [-1,1])for(let i=0;i<3;i++)poly(c,[k*(9+i*3),-48+i*1.5,k*(13+i*5),-60-i*4,k*(12+i*3),-46+i*1.5],'#e8f6ff','#2a4a6a');
 c.strokeStyle='#9ab4c8';c.lineWidth=1.6;for(let i=0;i<7;i++){c.beginPath();c.ellipse(-9+i*3,-34+Math.sin(T0*2+i)*.8+i*1.4,1.5,2.3,.6,0,7);c.stroke()}
 limb(c,-10,-44,-20,-32,4.4,'#5a8ab0');c.save();c.translate(-24,-30);c.fillStyle=lg(c,-10,-12,10,12,['#e4f4ff','#7aa6c8','#2a4a6a']);c.beginPath();c.ellipse(0,0,11,14,0,0,7);c.fill();c.strokeStyle='#0a1a28';c.lineWidth=1.4;c.stroke();
 blob(c,0,-1,5.6,6.4,'#9ab8d0');eye(c,-2,-3,.8,'#bfe8ff');eye(c,2,-3,.8,'#bfe8ff');c.fillStyle='#1a2a3a';c.beginPath();c.ellipse(0,3,1.8,2.8+Math.sin(T0*4)*.8,0,0,7);c.fill();
 c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=.9;c.beginPath();c.moveTo(-8,-6);c.lineTo(-4,-2);c.moveTo(8,5);c.lineTo(4,2);c.stroke();c.restore();
 limb(c,10,-44,22,-36,4.4,'#5a8ab0');blob(c,23,-35,3.4,3.2,'#bfe0f4');
 c.strokeStyle='#3a5a7a';c.lineWidth=2.6;c.beginPath();c.moveTo(20,-6);c.lineTo(26,-84);c.stroke();poly(c,[22,-80,26,-96,30,-80,26,-76],lg(c,22,-96,30,-76,['#ffffff','#8fd0f4']),'#2a4a6a');for(let i=0;i<4;i++)poly(c,[25.5,-70+i*7,29+i%2*2,-68+i*7,26,-66+i*7],'#e8f6ff');
 blob(c,0,-58,6.8,8,lg(c,-4,-66,6,-50,['#d8ecf6','#7a9ab4']));
 c.fillStyle=lg(c,-8,-72,8,-54,['#bfe0f4','#3a5a7a']);c.beginPath();c.moveTo(-8,-56);c.lineTo(-7,-66);c.lineTo(0,-70);c.lineTo(7,-66);c.lineTo(8,-56);c.lineTo(5,-60);c.lineTo(-5,-60);c.closePath();c.fill();c.strokeStyle='#08161f';c.lineWidth=1.1;c.stroke();
 eye(c,-2.6,-58,1.4,'#6ad8ff');eye(c,2.8,-58,1.4,'#6ad8ff');
 c.fillStyle='#08141c';c.beginPath();c.ellipse(0,-52,2.6,3.6,0,0,7);c.fill();for(let i=0;i<4;i++)poly(c,[-2+i*1.4,-55,-1.4+i*1.4,-55,-1.7+i*1.4,-52],'#e8f6ff');for(let i=0;i<3;i++)poly(c,[-1.6+i*1.6,-49,-.8+i*1.6,-49,-1.2+i*1.6,-45.4-i%2*1.6],'#dff2ff');
 for(let i=0;i<7;i++){const x=-6+i*2;poly(c,[x,-62,x+1.2,-62,x+.6,-50-(i%3)*5+Math.sin(T0*2+i)],'#d8f0ff')}
 poly(c,[-4,-68,-8,-82,-1,-70],'#e8f6ff','#2a4a6a');poly(c,[4,-68,9,-84,1,-70],'#e8f6ff','#2a4a6a');
 motes(c,'rgba(220,240,255,.9)',16,-30,60,-80,80,1,1.2,.35)},
/* Hrimnir, Lord of the Long Winter: a skeletal ice king, frozen faces in his cloak, a frozen heart, an antler crown */
b45(c,e,s){const T0=time;
 c.fillStyle=lg(c,-24,-80,24,0,['#bcd8ea','#5a82a4','#142a40']);c.beginPath();c.moveTo(-10,-64);c.quadraticCurveTo(-30,-34,-24,-6);for(let i=0;i<=9;i++)c.lineTo(-24+i*5.3,i%2?-1:-8+Math.sin(T0*3+i)*2);c.quadraticCurveTo(30,-34,10,-64);c.closePath();c.fill();c.strokeStyle='#050f1a';c.lineWidth=1.4;c.stroke();
 for(const [x,y,r] of [[-15,-30,3.4],[12,-22,3],[-7,-14,2.6],[18,-40,2.6],[-19,-46,2.4]]){blob(c,x,y,r,r*1.15,'#9ab8cc');blob(c,x-r*.35,y-r*.2,r*.22,r*.3,'#10202c');blob(c,x+r*.35,y-r*.2,r*.22,r*.3,'#10202c');c.fillStyle='#10202c';c.beginPath();c.ellipse(x,y+r*.45,r*.3,r*.5+Math.sin(T0*3+x)*.3,0,0,7);c.fill()}
 c.fillStyle='#0a1622';c.beginPath();c.ellipse(0,-46,9,13,0,0,7);c.fill();c.strokeStyle='#d8ecf8';c.lineWidth=1.8;for(let i=0;i<5;i++){c.beginPath();c.ellipse(0,-56+i*4.6,9-i*.7,2,0,0,Math.PI);c.stroke()}c.beginPath();c.moveTo(0,-58);c.lineTo(0,-34);c.stroke();
 glow(c,0,-46,16,'120,200,255');blob(c,0,-46,3.4,4,rg(c,0,-46,5,['#ffffff','#8fd8ff','#2a6aa8']));
 limb(c,-9,-62,-24,-70,4.2,'#8ab0cc');limb(c,-24,-70,-32,-84,3.4,'#8ab0cc');for(let k=-2;k<=2;k++)poly(c,[-32+k*1.6,-84,-34+k*3.2,-98+Math.abs(k)*2,-31+k*1.6,-84],'#e4f4ff','#2a4a6a');
 limb(c,9,-62,24,-70,4.2,'#8ab0cc');limb(c,24,-70,32,-84,3.4,'#8ab0cc');for(let k=-2;k<=2;k++)poly(c,[32+k*1.6,-84,34+k*3.2,-98+Math.abs(k)*2,31+k*1.6,-84],'#e4f4ff','#2a4a6a');
 blob(c,0,-74,8,9.4,rg(c,-1,-76,12,['#f4fbff','#a4c4d8']));
 c.fillStyle='#04101a';c.beginPath();c.ellipse(-3.4,-75,2.4,3.2,.2,0,7);c.ellipse(3.4,-75,2.4,3.2,-.2,0,7);c.fill();eye(c,-3.4,-75,1.6,'#e8faff');eye(c,3.4,-75,1.6,'#e8faff');
 poly(c,[-1,-72,1,-72,0,-69],'#04101a');c.fillStyle='#04101a';c.beginPath();c.ellipse(0,-67.4,4,2.4+Math.abs(Math.sin(T0*2))*3,0,0,7);c.fill();for(let i=0;i<6;i++)poly(c,[-3.6+i*1.4,-69.6,-2.8+i*1.4,-69.6,-3.2+i*1.4,-67],'#f0f8ff');
 for(let i=0;i<9;i++){const x=-5+i*1.25;poly(c,[x,-67,x+1,-67,x+.5,-52-(i%3)*5-Math.sin(T0*2+i)*1.2],'#e8f6ff')}
 c.strokeStyle='#cfe6f4';c.lineWidth=2.6;c.lineCap='round';for(const k of [-1,1]){c.beginPath();c.moveTo(k*5,-82);c.lineTo(k*12,-92);c.lineTo(k*20,-96);c.moveTo(k*12,-92);c.lineTo(k*11,-102);c.moveTo(k*16,-94);c.lineTo(k*20,-104);c.stroke()}
 motes(c,'rgba(235,248,255,.95)',24,-36,72,-100,100,1,1.4,.55)},
/* The Hollow Cantor: a tall hooded priest-wraith, bleeding black eyes, needle grin, a swinging censer and a skull-topped staff */
b53(c,e,s){const T0=time,sw=Math.sin(T0*1.6),gr=3+Math.abs(Math.sin(T0*1.4))*3;c.lineCap='round';
 c.fillStyle=lg(c,-18,-70,18,0,['#3c2c3e','#150b16','#040204']);c.beginPath();c.moveTo(-8,-66);c.quadraticCurveTo(-21,-30,-18,-3);for(let i=0;i<=8;i++)c.lineTo(-18+i*4.5,i%2?2:-6+Math.sin(T0*3+i)*2.2);c.quadraticCurveTo(21,-30,8,-66);c.closePath();c.fill();c.strokeStyle='#000';c.lineWidth=1.4;c.stroke();
 c.fillStyle=lg(c,-4,-62,4,-4,['#a01624','#44060e']);c.beginPath();c.moveTo(-3.6,-62);c.lineTo(3.6,-62);c.lineTo(5.4,-5+Math.sin(T0*3));c.lineTo(-5.4,-5);c.closePath();c.fill();
 c.strokeStyle='#b8903c';c.lineWidth=.9;for(const y of [-50,-35,-21]){c.beginPath();c.moveTo(0,y-5);c.lineTo(0,y+5);c.moveTo(-2.4,y+2);c.lineTo(2.4,y+2);c.stroke()}
 c.strokeStyle='rgba(120,20,30,.55)';c.lineWidth=1.1;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-14+i*7,-24);c.lineTo(-13+i*7,-10);c.stroke()}
 limb(c,7,-58,20,-48,4,'#1a0e1c');limb(c,20,-48,25,-42,3,'#1a0e1c');blob(c,25,-41,3,3,'#cfc8c0');for(let k=0;k<4;k++)limb(c,26,-41,29+k*.8,-37+k*1.6,.8,'#e6e0d8');
 c.strokeStyle='#2a1a22';c.lineWidth=2.4;c.beginPath();c.moveTo(26,-98);c.lineTo(26,-1);c.stroke();
 blob(c,26,-99,5,5.6,'#e4dccc');c.fillStyle='#0a0204';c.beginPath();c.ellipse(24.4,-100,1.4,1.8,0,0,7);c.ellipse(27.8,-100,1.4,1.8,0,0,7);c.fill();glow(c,26,-100,4,'255,40,40');
 c.strokeStyle='#c8a050';c.lineWidth=1.4;c.beginPath();c.moveTo(26,-90);c.lineTo(26,-80);c.moveTo(22,-86);c.lineTo(30,-86);c.stroke();
 limb(c,-7,-58,-20,-50,4,'#1a0e1c');limb(c,-20,-50,-26,-40,3,'#1a0e1c');blob(c,-26,-39,3,3,'#cfc8c0');for(let k=0;k<4;k++)limb(c,-27,-39,-30-k*.6,-35+k*1.6,.8,'#e6e0d8');
 const cx=-27+sw*7,cy=-14+Math.abs(sw)*2;c.strokeStyle='#8a7a5a';c.lineWidth=.9;c.beginPath();c.moveTo(-26,-37);c.lineTo(cx,cy-5);c.stroke();
 blob(c,cx,cy,5,4.6,'#5a4a2e','#1a1208');glow(c,cx,cy+1,7,'255,110,30');motes(c,'rgba(210,90,60,.85)',7,cx-4,8,cy-4,-1,26,1.2,.7);
 c.fillStyle='#07030a';c.beginPath();c.moveTo(-11,-62);c.quadraticCurveTo(-13,-82,0,-95);c.quadraticCurveTo(13,-82,11,-62);c.quadraticCurveTo(0,-58,-11,-62);c.fill();c.strokeStyle='#000';c.lineWidth=1.2;c.stroke();
 blob(c,0,-73,6.6,8.4,lg(c,-4,-80,5,-64,['#f0ebe4','#8e8478']));
 c.fillStyle='#050204';c.beginPath();c.ellipse(-2.7,-75,2,2.8,.15,0,7);c.ellipse(2.9,-75,2,2.8,-.15,0,7);c.fill();
 glow(c,-2.7,-75,4,'255,30,30');glow(c,2.9,-75,4,'255,30,30');blob(c,-2.7,-75,.8,.8,'#ffd0c0');blob(c,2.9,-75,.8,.8,'#ffd0c0');
 poly(c,[-.8,-72,.8,-72,0,-69],'#2a1418');
 c.fillStyle='#08020a';c.beginPath();c.moveTo(-5.2,-68);c.quadraticCurveTo(0,-66+gr,5.2,-68);c.quadraticCurveTo(0,-67-gr*.2,-5.2,-68);c.fill();
 for(let i=0;i<9;i++){const x=-4.4+i;poly(c,[x-.4,-68.2,x+.4,-68.2,x,-65.8-gr*.35],'#f6f2ea');if(gr>3.6)poly(c,[x-.4,-66.4+gr*.7,x+.4,-66.4+gr*.7,x,-68.6+gr*.3],'#e8e2d8')}
 c.strokeStyle='#0a0204';c.lineWidth=1.5;for(const x of [-2.7,2.9]){c.beginPath();c.moveTo(x,-72);c.bezierCurveTo(x-1,-64,x+1.4,-58,x,-46+Math.sin(T0*2+x)*3);c.stroke()}
 c.strokeStyle='rgba(190,40,50,.75)';c.lineWidth=1.3;c.beginPath();c.arc(0,-96,9,Math.PI*1.1,Math.PI*1.9);c.stroke();
 motes(c,'rgba(150,40,50,.8)',9,-18,36,-10,-1,64,1.1,.35)},
/* Azmodrael, Eater of Stars: a towering horned fallen god, wings of dead sky, a burning rift in his chest, fanged maw */
b55(c,e,s){const T0=time,br=Math.sin(T0*1.8);c.lineCap='round';
 c.strokeStyle='rgba(200,160,255,.85)';c.lineWidth=2.4;c.beginPath();c.arc(0,-86,24,Math.PI*1.08+T0*.25,Math.PI*1.92+T0*.25);c.stroke();
 for(const k of [-1,1]){c.fillStyle=lg(c,k*10,-86,k*66,-20,['#34185a','#12082a','#04010a']);c.beginPath();c.moveTo(k*8,-60);c.quadraticCurveTo(k*38,-104+br*4,k*70,-72);c.lineTo(k*56,-60);c.quadraticCurveTo(k*62,-46,k*48,-36);c.lineTo(k*40,-46);c.quadraticCurveTo(k*38,-26,k*22,-20);c.lineTo(k*10,-36);c.closePath();c.fill();c.strokeStyle='#03010a';c.lineWidth=1.4;c.stroke();
  limb(c,k*8,-60,k*70,-72,2.2,'#1e0e38');for(let i=0;i<9;i++){const tw=.4+.6*Math.abs(Math.sin(T0*2+i+k));c.fillStyle=`rgba(230,215,255,${tw})`;c.fillRect(k*(16+((i*13)%38)),-62-((i*7)%14)+(i%3)*8,1.2,1.2)}}
 leg(c,-8,-26,-13,-1,9,'#0e0618');leg(c,8,-26,13,-1,9,'#0e0618');blob(c,-14,-1,8,3.6,'#06020c');blob(c,14,-1,8,3.6,'#06020c');
 c.fillStyle=lg(c,-18,-68,18,-24,['#46346a','#180e2c','#06020e']);c.beginPath();c.moveTo(-13,-66);c.quadraticCurveTo(-24,-48,-13,-22);c.lineTo(13,-22);c.quadraticCurveTo(24,-48,13,-66);c.quadraticCurveTo(0,-72,-13,-66);c.fill();c.strokeStyle='#03010a';c.lineWidth=1.5;c.stroke();
 c.save();c.shadowColor='#c070ff';c.shadowBlur=16+br*4;c.fillStyle=rg(c,0,-44,16,['#ffffff','#c88aff','#5a1aa0']);c.beginPath();c.moveTo(-1,-62);c.lineTo(-5,-52);c.lineTo(2,-46);c.lineTo(-6,-36);c.lineTo(0,-26);c.lineTo(6,-37);c.lineTo(-1,-46);c.lineTo(5,-53);c.closePath();c.fill();c.restore();
 for(let i=0;i<7;i++){const tw=.5+.5*Math.sin(T0*3+i);c.fillStyle=`rgba(255,255,255,${tw})`;c.fillRect(-9+((i*17)%18),-62+((i*11)%34),1.1,1.1)}
 poly(c,[-12,-66,-24,-70,-30,-84,-18,-76,-10,-72],'#26164a','#03010a');poly(c,[12,-66,24,-70,30,-84,18,-76,10,-72],'#26164a','#03010a');
 limb(c,-14,-58,-30,-48,6,'#1a0e32');limb(c,-30,-48,-38,-28+Math.sin(T0*2)*3,5,'#1a0e32');blob(c,-39,-26+Math.sin(T0*2)*3,4.4,4.4,'#0e0620');for(let k=-1;k<=1;k++)poly(c,[-39+k*3.4,-24+Math.sin(T0*2)*3,-37+k*4.2,-12+Math.sin(T0*2)*3,-41+k*3.6,-24+Math.sin(T0*2)*3],'#e4daf4');
 limb(c,14,-58,30,-52,6,'#1a0e32');limb(c,30,-52,40,-70+Math.sin(T0*2+1)*4,5,'#1a0e32');blob(c,41,-72+Math.sin(T0*2+1)*4,4.4,4.4,'#0e0620');for(let k=-1;k<=1;k++)poly(c,[41+k*3.4,-74+Math.sin(T0*2+1)*4,43+k*4.2,-86+Math.sin(T0*2+1)*4,39+k*3.6,-74+Math.sin(T0*2+1)*4],'#e4daf4');
 c.strokeStyle='#e8e0cc';c.lineWidth=3.6;c.beginPath();c.moveTo(-5,-80);c.bezierCurveTo(-12,-90,-22,-90,-24,-106);c.moveTo(5,-80);c.bezierCurveTo(12,-90,22,-90,24,-106);c.stroke();
 c.strokeStyle='#8a7e68';c.lineWidth=1;c.beginPath();c.moveTo(-5,-80);c.bezierCurveTo(-12,-90,-22,-90,-24,-106);c.moveTo(5,-80);c.bezierCurveTo(12,-90,22,-90,24,-106);c.stroke();
 blob(c,0,-73,8.4,9.6,lg(c,-6,-82,6,-64,['#3a2a58','#0e0618']));c.strokeStyle='#03010a';c.lineWidth=1.3;c.stroke();
 for(const k of [-1,1]){poly(c,[k*2,-77,k*8,-79,k*5.6,-74],'#fff');glow(c,k*4.8,-76,5,'255,235,255')}
 const mj=2.4+Math.abs(Math.sin(T0*1.5))*3;c.fillStyle='#04010a';c.beginPath();c.moveTo(-5.4,-69);c.quadraticCurveTo(0,-67+mj*2,5.4,-69);c.quadraticCurveTo(0,-70,-5.4,-69);c.fill();
 for(let i=0;i<7;i++){const x=-4.8+i*1.6;poly(c,[x-.7,-69.4,x+.7,-69.4,x,-66.6-(i%2)*1.4],'#f6f0e8')}for(let i=0;i<5;i++){const x=-3.2+i*1.6;poly(c,[x-.7,-67+mj*1.5,x+.7,-67+mj*1.5,x,-69.4+mj*.4],'#e8e0d4')}
 motes(c,'rgba(210,170,255,.9)',14,-34,68,-16,-1,80,1.2,.4)}
};

/* ---- Boss attacks: each boss has two signature moves in BOSSMV, picked in turn by bossAI() ---- */
let haz=[];
function hazard(x,y,r,wait,dur,dmg,col,slow){haz.push({x,y,r,w:wait,dur,dmg,col,slow,t:0,tick:0,boom:false})}
function updHaz(dt){if(P.slowT>0)P.slowT-=dt;
 for(const h of haz){h.t+=dt;if(h.t<h.w)continue;
  if(!h.boom){h.boom=true;ring(h.x,h.y,h.r*.3,h.r,h.col,.45,4);burst(h.x,h.y,h.col,12,150,.6,4);
   if(!h.dur){if(dist(h,P)<h.r+P.r*.5){hurtPlayer(h.dmg,boss||h);if(h.slow)P.slowT=1.6}shake=Math.max(shake,3)}}
  else if(h.dur){h.tick-=dt;if(h.tick<=0){h.tick=.5;if(dist(h,P)<h.r){hurtPlayer(h.dmg,boss||h);if(h.slow)P.slowT=1.2}}}}
 haz=haz.filter(h=>h.t<h.w+(h.dur||.5))}
function drawHaz(g){for(const h of haz){const w=h.t<h.w,k=w?h.t/h.w:1;g.globalAlpha=w?.2+.3*k:.32;g.fillStyle=h.col;g.beginPath();g.arc(h.x,h.y,h.r*(w?.35+.65*k:1),0,7);g.fill();g.globalAlpha=w?.9:.6;g.strokeStyle=h.col;g.lineWidth=w?2.5:1.5;g.beginPath();g.arc(h.x,h.y,h.r,0,7);g.stroke();g.globalAlpha=1}}
function fan(e,a,n,sp,v,dm,col,life,r){for(let i=0;i<n;i++){const b=a+(n>1?(i/(n-1)-.5)*sp:0);projs.push({x:e.x,y:e.y,vx:Math.cos(b)*v,vy:Math.sin(b)*v,life:life||2.2,r:r||6,from:'e',dmg:e.dmg*dm,col,hit:new Set()})}}
function bring(e,n,v,dm,col,off,gaps){for(let i=0;i<n;i++){if(gaps&&gaps.some(g=>((i-g)%n+n)%n<2))continue;const a=i/n*6.283+off;projs.push({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:2.8,r:6,from:'e',dmg:e.dmg*dm,col,hit:new Set()})}}
const sayM=(e,t,col)=>float(e.x,e.y-e.r*3.2-24,t,col,true,1.4);
const scat=(t,n,rad,f)=>{for(let i=0;i<n;i++){const a=rnd(0,6.283),d=i?rnd(20,rad):0;f(t.x+Math.cos(a)*d,t.y+Math.sin(a)*d,i)}};
const BOSSMV={
b13:[(e,t,a)=>{sayM(e,'BOG BELCH','#a8e04a');scat(t,e.b5?5:3,100,(x,y)=>hazard(x,y,46,.9,5,e.dmg*.35,'#7ac43a',1))},
     (e,t,a)=>{sayM(e,'GUT SPEW','#a8e04a');fan(e,a,e.b5?11:7,1.2,190,.5,'#9ad03a',2.2,7)}],
b15:[(e,t,a)=>{sayM(e,'UNDERTOW','#6ad0e0');e.pull=1.4;e.pullc='#6ad0e0';hazard(e.x,e.y,85,1.4,0,e.dmg*1.2,'#4ab0d0')},
     (e,t,a)=>{sayM(e,'DROWNING WAIL','#6ad0e0');fan(e,a,e.b5?13:9,2.6,150,.5,'#7ad8f0',2.6,6)}],
b23:[(e,t,a)=>{sayM(e,'SCARAB SWARM','#e8c860');for(let i=0;i<(e.b5?5:3);i++)spawn('scarab',e.x+rnd(-40,40),e.y+rnd(-40,40)).aggro=true},
     (e,t,a)=>{sayM(e,'SICKLE FAN','#e8d890');fan(e,a,e.b5?5:3,.7,310,.8,'#e8d890',1.8,7)}],
b25:[(e,t,a)=>{sayM(e,'SAND BLINK','#e0b050');const nx=t.x-Math.cos(a)*80,ny=t.y-Math.sin(a)*80;if(free(nx,ny,e.r*.75)){ring(e.x,e.y,10,80,'#e0b050',.4,4);e.x=nx;e.y=ny}hazard(e.x,e.y,95,.7,0,e.dmg*1.1,'#e0b050');bring(e,e.b5?18:12,170,.45,'#e8c070',rnd(0,6),null)},
     (e,t,a)=>{sayM(e,'SANDSTORM','#d8b060');scat(t,e.b5?6:4,120,(x,y)=>hazard(x,y,52,1,4,e.dmg*.3,'#d8b060',1))}],
b33:[(e,t,a)=>{sayM(e,'MAGMA QUAKE','#ff7a30');for(let i=1;i<=7;i++)hazard(e.x+Math.cos(a)*i*55,e.y+Math.sin(a)*i*55,44,.5+i*.16,0,e.dmg*.9,'#ff6a20')},
     (e,t,a)=>{sayM(e,'SLAG THROW','#ff7a30');scat(t,e.b5?5:3,90,(x,y,i)=>hazard(x,y,42,.8+i*.25,3.5,e.dmg*.4,'#ff5a10'))}],
b35:[(e,t,a)=>{sayM(e,'HELLFIRE RAIN','#ff5a20');scat(t,e.b5?11:7,170,(x,y,i)=>hazard(x,y,48,1.1+i*.12,0,e.dmg*.9,'#ff4a10'))},
     (e,t,a)=>{sayM(e,'INFERNAL LASH','#ffb040');fan(e,a,e.b5?5:3,.4,390,.9,'#ffb040',1.6,7)}],
b43:[(e,t,a)=>{sayM(e,'ICE LANCES','#bfeaff');fan(e,a,e.b5?7:5,.5,350,.8,'#bfeaff',1.6,5)},
     (e,t,a)=>{sayM(e,'FROST NOVA','#9ad8ff');hazard(e.x,e.y,125,.9,0,e.dmg,'#9ad8ff',1);scat(t,3,80,(x,y)=>hazard(x,y,42,1.1,0,e.dmg*.8,'#9ad8ff',1))}],
b45:[(e,t,a)=>{sayM(e,'BLIZZARD','#d8f4ff');e.spi=e.b5?4.6:3.2;e.spt=0;e.spa=rnd(0,6);e.spc='#d8f4ff'},
     (e,t,a)=>{sayM(e,"WINTER'S GRASP",'#aee6ff');for(let i=0;i<(e.b5?9:7);i++){const b=i/(e.b5?9:7)*6.283;hazard(t.x+Math.cos(b)*105,t.y+Math.sin(b)*105,40,1+i*.07,0,e.dmg*.8,'#aee6ff',1)}hazard(t.x,t.y,40,1.5,0,e.dmg*.8,'#aee6ff',1)}],
b53:[(e,t,a)=>{sayM(e,'DIRGE','#e0384a');const o=rnd(0,6.283);bring(e,26,140,.5,'#d82a3a',o,[0,13]);bring(e,26,200,.5,'#d82a3a',o+.12,[6,19])},
     (e,t,a)=>{sayM(e,'CHOIR OF THE DAMNED','#e0384a');for(let i=0;i<(e.b5?3:2);i++)spawn(e.sm||'shade',e.x+rnd(-50,50),e.y+rnd(-50,50)).aggro=true;scat(t,4,110,(x,y)=>hazard(x,y,46,1.2,0,e.dmg*.9,'#b01828'))}],
b55:[(e,t,a)=>{sayM(e,'STARFALL','#d0a8ff');scat(t,e.b5?14:9,230,(x,y,i)=>hazard(x,y,42,1+i*.1,0,e.dmg*.9,'#c8a0ff'))},
     (e,t,a)=>{sayM(e,'DEVOURING VOID','#a050ff');e.pull=1.7;e.pullc='#a050ff';hazard(e.x,e.y,115,1.7,0,e.dmg*1.4,'#8a30e0');bring(e,16,120,.4,'#c090ff',rnd(0,6),null)}]
};
function bossAI(e,tg,td,dt){
 if(e.spi>0){e.spi-=dt;e.spt-=dt;if(e.spt<=0){e.spt=.07;e.spa+=.55;fan(e,e.spa,1,0,170,.4,e.spc,2.6,5)}}
 if(e.pull>0){e.pull-=dt;const a=Math.atan2(e.y-P.y,e.x-P.x);if(dist(e,P)>50)moveEnt(P,Math.cos(a)*125*dt,Math.sin(a)*125*dt);if(Math.random()<.5)burst(P.x,P.y,e.pullc,1,40,.4,3)}
 e.mCd=(e.mCd===undefined?3:e.mCd)-dt;const mv=BOSSMV[e.art];
 if(!mv||e.mCd>0||td>520||!los(e,tg))return;
 const enr=e.hp<e.hpMax*.35;e.mCd=rnd(3.6,5.2)*(e.b5?.75:1)*(enr?.7:1);e.mi=(e.mi||0)+1;
 mv[e.mi%mv.length](e,tg,Math.atan2(tg.y-e.y,tg.x-e.x));ring(e.x,e.y,8,70,'#fff',.3,3);shake=Math.max(shake,5);sfx('boom')}
