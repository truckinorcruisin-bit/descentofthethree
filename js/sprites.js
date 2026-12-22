'use strict';
/* Hero art plus shared drawing helpers. Figures use gradients, outlines, glow and blood for a darker, more lifelike look.
   Local coordinates: feet at (0,0), facing right, about 45 units tall. drawHero() mirrors the figure to face left. */
const lg=(c,x0,y0,x1,y1,st)=>{const k=c.createLinearGradient(x0,y0,x1,y1);st.forEach((s,i)=>k.addColorStop(i/(st.length-1),s));return k};
const rg=(c,x,y,r,st)=>{const k=c.createRadialGradient(x,y,0,x,y,r);st.forEach((s,i)=>k.addColorStop(i/(st.length-1),s));return k};
function limb(c,x1,y1,x2,y2,w,col){c.lineCap='round';c.strokeStyle='#080504';c.lineWidth=w+2;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function leg(c,hx,hy,fx,fy,w,col){const kx=(hx+fx)/2+2,ky=(hy+fy)/2;limb(c,hx,hy,kx,ky,w,col);limb(c,kx,ky,fx,fy,w*.85,col)}
function blob(c,x,y,rx,ry,fill){c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
function poly(c,p,fill,stroke){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}}
function eye(c,x,y,r,col){c.save();c.shadowColor=col;c.shadowBlur=r*5;c.fillStyle=col;c.beginPath();c.ellipse(x,y,r*1.5,r*.8,-.2,0,7);c.fill();c.restore()}
function glow(c,x,y,r,rgb){c.fillStyle=rg(c,x,y,r,[`rgba(${rgb},.9)`,`rgba(${rgb},0)`]);c.fillRect(x-r,y-r,2*r,2*r)}
function skull(c,x,y,s,ec){c.save();c.translate(x,y);c.scale(s,s);blob(c,0,0,4,4.2,'#e6e0cc');blob(c,.6,3.4,2.6,1.6,'#c9c2aa');blob(c,-1.4,-.4,1.2,1.5,'#0a0806');blob(c,1.8,-.4,1.2,1.5,'#0a0806');if(ec){eye(c,-1.4,-.4,.6,ec);eye(c,1.8,-.4,.6,ec)}c.restore()}

const HERO={
sean(c,s){const {sw,bob,back}=s,T0=time;
 blob(c,-3+sw*4,-1,3.6,2,'#120a22');blob(c,3-sw*4,-1,3.6,2,'#120a22');
 c.translate(0,-bob);
 c.fillStyle=lg(c,-12,-30,12,0,['#4a2c92','#1c1040','#0a0618']);c.beginPath();c.moveTo(-8,-29);c.quadraticCurveTo(-14,-16,-13,-5);
 for(let i=0;i<=8;i++)c.lineTo(-13+i*3.25,i%2?-1.2:-5+Math.sin(T0*3+i)*.8);
 c.quadraticCurveTo(14,-16,8,-29);c.closePath();c.fill();c.strokeStyle='#05020c';c.lineWidth=1.2;c.stroke();
 c.strokeStyle='rgba(176,140,255,.8)';c.lineWidth=1.1;c.beginPath();c.moveTo(-9,-9);c.lineTo(-6,-13);c.lineTo(-3,-9);c.moveTo(2,-10);c.lineTo(4,-14);c.lineTo(7,-10);c.moveTo(-1,-27);c.lineTo(-1,-17);c.stroke();
 c.fillStyle='#2a1a10';c.fillRect(-8,-18,16,2.6);skull(c,0,-16.6,.5);
 poly(c,[-8,-30,-15,-32,-11,-24],'#2a1858','#05020c');poly(c,[8,-30,15,-34,12,-24],'#2a1858','#05020c');
 if(!back)blob(c,2,-34,4.6,5.4,lg(c,-2,-39,7,-29,['#d8c4d0','#8a7088']));
 c.fillStyle=lg(c,-8,-46,8,-28,['#33207a','#120a2c']);c.beginPath();
 if(back){c.moveTo(-8,-27);c.quadraticCurveTo(-11,-41,0,-46);c.quadraticCurveTo(10,-44,9,-27)}
 else{c.moveTo(-8,-27);c.quadraticCurveTo(-11,-41,-1,-46);c.quadraticCurveTo(8,-45,9,-38);c.lineTo(4,-40);c.quadraticCurveTo(-1,-36,-2,-27)}
 c.closePath();c.fill();c.strokeStyle='#05020c';c.lineWidth=1;c.stroke();
 if(!back){eye(c,4.6,-34.4,1.1,'#c070ff');eye(c,1.4,-34.6,.9,'#c070ff');c.strokeStyle='rgba(30,10,40,.7)';c.lineWidth=1;c.beginPath();c.moveTo(1,-31);c.quadraticCurveTo(3,-29.5,6,-31);c.moveTo(2.5,-32.4);c.lineTo(5.5,-32.4);c.stroke();
  c.strokeStyle='#1a0a22';c.beginPath();c.moveTo(2,-29.6);c.lineTo(3,-28.8);c.lineTo(4,-29.6);c.lineTo(5,-28.8);c.lineTo(6,-29.8);c.stroke()}
 c.strokeStyle='#d8cfc0';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(-3,-44);c.quadraticCurveTo(-10,-48,-10,-41);c.moveTo(5,-44);c.quadraticCurveTo(11,-50,12,-43);c.stroke();
 limb(c,6,-26,10,-18,3.4,'#2a1858');blob(c,10.5,-17.5,2.2,2,'#cdb8c8');
 limb(c,10.5,-2,10.5,-42,2.6,'#3a2414');c.strokeStyle='#5a3a22';c.lineWidth=1;c.beginPath();c.moveTo(9,-8);c.lineTo(12,-14);c.lineTo(9,-22);c.lineTo(12,-30);c.stroke();
 skull(c,10.5,-45,.8,'#c070ff');glow(c,10.5,-53,11+Math.sin(T0*5)*1.5,'176,110,255');blob(c,10.5,-53,3,3.4,'#f0e0ff');
 for(let i=0;i<3;i++){const a=T0*2.2+i*2.09,x=10.5+Math.cos(a)*9,y=-38+Math.sin(a)*4;poly(c,[x,y-2.5,x+2,y,x,y+2.5,x-2,y],'rgba(200,160,255,.9)')}},
mikey(c,s){const {sw,bob,back,swing,la,d}=s;
 leg(c,-3,-15,-4+sw*5,-2-Math.max(0,-sw)*2.5,6,'#2c1e16');leg(c,4,-15,4-sw*5,-2-Math.max(0,sw)*2.5,6,'#2c1e16');
 blob(c,-4+sw*5,-1.5,5.4,3,'#54402c');blob(c,4-sw*5,-1.5,5.4,3,'#54402c');
 c.translate(0,-bob);
 poly(c,[-8,-17,8,-17,7,-8,0,-5,-7,-8],'#3a2418','#0a0604');
 c.fillStyle=lg(c,-11,-32,11,-17,['#dc9a78','#a85e48','#5e3028']);c.beginPath();c.moveTo(-10,-32);c.quadraticCurveTo(-13,-24,-8,-17);c.lineTo(8,-17);c.quadraticCurveTo(13,-24,10,-32);c.closePath();c.fill();c.strokeStyle='#1a0a06';c.lineWidth=1.3;c.stroke();
 c.strokeStyle='rgba(60,20,14,.75)';c.lineWidth=1;c.beginPath();c.moveTo(0,-30);c.lineTo(0,-18);c.moveTo(-7,-27);c.quadraticCurveTo(0,-22,7,-27);c.moveTo(-5,-22);c.lineTo(5,-22);c.stroke();
 c.strokeStyle='rgba(240,200,190,.7)';c.beginPath();c.moveTo(-8,-30);c.lineTo(-2,-21);c.moveTo(-7,-31);c.lineTo(-1,-22);c.moveTo(4,-26);c.lineTo(8,-21);c.stroke();
 c.fillStyle='rgba(130,10,8,.7)';c.beginPath();c.arc(-4,-24,2,0,7);c.arc(5,-20,1.4,0,7);c.arc(2,-28,1,0,7);c.arc(-7,-19,1.2,0,7);c.fill();
 c.fillStyle='#7a7a82';c.fillRect(-9.5,-19,19,3.4);blob(c,0,-17.3,3,2.2,'#b0b0b8');
 c.strokeStyle='#3a2418';c.lineWidth=2.6;c.beginPath();c.moveTo(-9,-32);c.lineTo(8,-18);c.stroke();
 c.fillStyle=lg(c,-14,-35,14,-26,['#7a6244','#3a2a1c']);c.beginPath();c.moveTo(-14,-26);for(let i=0;i<=6;i++)c.lineTo(-14+i*4.67,i%2?-23:-27);for(let i=6;i>=0;i--)c.lineTo(-14+i*4.67,-33-(i%2?2.5:0));c.closePath();c.fill();c.strokeStyle='#120a04';c.lineWidth=1;c.stroke();
 if(!back){blob(c,2,-37,4.8,5.2,lg(c,-2,-42,7,-32,['#d49070','#8a4e3c']));poly(c,[-1,-35,6,-35,5.5,-29,2.5,-25,-.5,-29],'#241408','#0a0604');c.strokeStyle='#c03a2a';c.lineWidth=1.2;c.beginPath();c.moveTo(0,-39);c.lineTo(6,-38);c.stroke()}
 c.fillStyle=lg(c,-6,-46,8,-36,['#9a9ea8','#50545e','#22242a']);c.beginPath();c.arc(1,-38.5,6.8,Math.PI,0);c.lineTo(7.8,-36);c.lineTo(-6,-36);c.closePath();c.fill();c.strokeStyle='#08090a';c.lineWidth=1.2;c.stroke();
 if(!back){c.fillStyle='#50545e';c.fillRect(3.4,-38,1.8,6.5);eye(c,5.6,-36.2,1,'#ff2a1a');eye(c,.6,-36.4,.9,'#ff2a1a')}
 c.strokeStyle='#e8dcc0';c.lineWidth=3.2;c.lineCap='round';c.beginPath();c.moveTo(-5,-42);c.quadraticCurveTo(-14,-43,-12,-53);c.moveTo(7,-43);c.quadraticCurveTo(16,-44,14,-54);c.stroke();
 const aL=swing?la(swing.a)+d*(-1.3+(1-swing.t/.2)*2.6):-.95+Math.sin(time*2)*.04;
 limb(c,-9,-30,-12,-21,5,'#b06c52');blob(c,-12,-20.5,2.6,2.4,'#c88060');
 const hx=10,hy=-21,tx=hx+Math.cos(aL)*25,ty=hy+Math.sin(aL)*25;
 limb(c,hx-Math.cos(aL)*7,hy-Math.sin(aL)*7,tx,ty,3,'#4a2e18');
 c.save();c.translate(tx,ty);c.rotate(aL);poly(c,[-3,-4,2,-12,9,-9,10,-3,12,0,10,3,9,9,2,12,-3,4],lg(c,-3,-12,12,12,['#d0d4dc','#7a7e88','#3a3c44']),'#0a0a0c');
 c.fillStyle='rgba(140,10,10,.75)';c.beginPath();c.arc(8,-4,2.2,0,7);c.arc(6,6,1.6,0,7);c.arc(10,1,1.2,0,7);c.fill();c.restore();
 limb(c,6,-30,hx,hy,5.4,'#b06c52');blob(c,hx,hy,2.8,2.6,'#c88060')},
mark(c,s){const {sw,bob,back}=s,T0=time;
 leg(c,-3,-15,-4+sw*5,-2-Math.max(0,-sw)*2,4.4,'#14241a');leg(c,3,-15,4-sw*5,-2-Math.max(0,sw)*2,4.4,'#14241a');
 blob(c,-4+sw*5,-1.5,4.4,2.6,'#2a2218');blob(c,4-sw*5,-1.5,4.4,2.6,'#2a2218');
 c.translate(0,-bob);
 c.fillStyle=lg(c,-14,-30,14,0,['#2f6a46','#16341f','#08140c']);c.beginPath();c.moveTo(-8,-30);c.quadraticCurveTo(-16,-16,-14,-4);
 for(let i=0;i<=7;i++)c.lineTo(-14+i*4,i%2?-1.5:-6+Math.sin(T0*3+i)*1);c.quadraticCurveTo(15,-16,8,-30);c.closePath();c.fill();c.strokeStyle='#040a06';c.lineWidth=1.2;c.stroke();
 c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.ellipse(0,-22,6.5,8,0,0,7);c.fill();c.strokeStyle='#e8e2cc';c.lineWidth=1.7;for(let i=0;i<4;i++){c.beginPath();c.ellipse(0,-27+i*3.2,6.2-i*.5,1.9,0,0,Math.PI);c.stroke()}c.beginPath();c.moveTo(0,-29);c.lineTo(0,-15);c.stroke();
 c.strokeStyle='#4a8a30';c.lineWidth=1.6;c.beginPath();c.moveTo(-9,-8);c.bezierCurveTo(-4,-14,3,-6,9,-12);c.moveTo(-8,-22);c.bezierCurveTo(-12,-18,-6,-14,-10,-10);c.stroke();
 skull(c,-9,-29,.75,'#7dff5a');
 c.fillStyle=lg(c,-8,-46,8,-30,['#2a5a3a','#0e2014']);c.beginPath();c.moveTo(-7,-30);c.quadraticCurveTo(-10,-42,0,-47);c.quadraticCurveTo(8,-45,7,-30);c.closePath();c.fill();
 blob(c,1,-37.5,5,5.6,rg(c,0,-39,8,['#f4eed8','#b0a88e']));
 if(!back){blob(c,4.4,-38,1.9,2.3,'#050805');blob(c,-.3,-38.2,1.6,2,'#050805');eye(c,4.5,-37.8,.9,'#7dff5a');eye(c,-.2,-38,.8,'#7dff5a');poly(c,[2,-36,3.4,-33.6,1,-33.6],'#1a1610');
  c.fillStyle='#d8d2bc';c.fillRect(-1,-33,7,2);c.strokeStyle='#1a1610';c.lineWidth=.8;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-.4+i*1.15,-33);c.lineTo(-.4+i*1.15,-31);c.stroke()}}
 c.strokeStyle='#4a3a20';c.lineCap='round';c.lineWidth=2;for(const [x0,dx] of [[-2,-1],[4,1]]){c.beginPath();c.moveTo(x0,-43);c.lineTo(x0+dx*5,-50);c.lineTo(x0+dx*9,-52);c.moveTo(x0+dx*5,-50);c.lineTo(x0+dx*4,-56);c.moveTo(x0+dx*7.5,-51.4);c.lineTo(x0+dx*9,-57);c.stroke();c.fillStyle='#6dd04a';c.beginPath();c.arc(x0+dx*4,-56,1.1,0,7);c.arc(x0+dx*9,-57,1.1,0,7);c.fill()}
 limb(c,6,-27,10,-19,3,'#16341f');limb(c,10,-19,10.6,-17,2,'#d8d2bc');
 limb(c,10.5,-2,10.5,-44,2.6,'#5a4326');c.strokeStyle='#4a8a30';c.lineWidth=1;c.beginPath();c.moveTo(9,-6);c.bezierCurveTo(13,-14,8,-22,12,-30);c.stroke();
 skull(c,10.5,-47,.85,'#7dff5a');glow(c,10.5,-56,10+Math.sin(T0*6)*1.5,'110,255,90');blob(c,10.5,-56,2.6,3.2,'#e8ffd8');
 c.strokeStyle='#e8e2cc';c.lineWidth=1;c.beginPath();c.moveTo(8,-32);c.lineTo(7,-27+Math.sin(T0*3));c.moveTo(13,-32);c.lineTo(14,-26+Math.sin(T0*3+1));c.stroke();
 for(let i=0;i<3;i++){const a=T0*1.6+i*2.09;glow(c,Math.cos(a)*14,-22+Math.sin(a*1.3)*8,4,'130,255,100')}},
steve(c,s){const {sw,bob,back,swing}=s,T0=time,sy=Math.sin(T0*2.2);
 const SK=lg(c,0,-46,0,-33,['#f4e2cb','#d9b896']),HAIR=lg(c,-12,-46,-2,-20,['#efe6c8','#b9ae88','#8a8266']),LEATH='#4a3220',GRN=lg(c,-5,-32,5,-17,['#3f6a3a','#1f3d22']);
 /* cloak behind the body */
 c.fillStyle=lg(c,-12,-34,-6,-4,['#34483a','#18251d','#0e1812']);c.beginPath();c.moveTo(-3,-34);c.quadraticCurveTo(-10,-33,-12+sy,-20);
 for(let i=0;i<=5;i++)c.lineTo(-13+i*2.1+sy*(1-i/6)*1.5,i%2?-3.5:-7+Math.sin(T0*3+i)*.9);c.lineTo(-3,-6);c.quadraticCurveTo(-1,-20,-1,-33);c.closePath();c.fill();c.strokeStyle='#06100a';c.lineWidth=1;c.stroke();
 /* long hair flowing back */
 c.lineCap='round';for(const [dx,w,l] of [[-2,3.6,27],[-4,2.6,24]]){c.strokeStyle='#5a5236';c.lineWidth=w+.9;c.beginPath();c.moveTo(-1,-44);c.bezierCurveTo(-8,-43,-10+dx-sy,-36,-11+dx+sy*1.6,-44+l);c.stroke();c.strokeStyle=HAIR;c.lineWidth=w;c.stroke()}
 /* quiver and fletching */
 poly(c,[-7,-34,-4.2,-35.5,.2,-23,-2.6,-21.6],'#3a2616','#08060a');for(let i=0;i<3;i++){poly(c,[-6.6+i*1.2,-35-i*.3,-5.4+i*1.2,-40-i*.4,-4.6+i*1.2,-35.6],['#e8e4d2','#9bd68a','#e8e4d2'][i])}
 /* legs and tall boots */
 leg(c,-1.8,-17,-3.5+sw*5,-3-Math.max(0,-sw)*2.5,4,'#2a2a1e');leg(c,2,-17,3.5-sw*5,-3-Math.max(0,sw)*2.5,4,'#2a2a1e');
 for(const [fx,up] of [[-3.5+sw*5,Math.max(0,-sw)*2.5],[3.5-sw*5,Math.max(0,sw)*2.5]]){limb(c,fx,-12-up,fx,-3-up,5.2,'#5a4430');poly(c,[fx-2.4,-12-up,fx+2.4,-12-up,fx+2.2,-10.5-up,fx-2.2,-10.5-up],'#8a8a78');blob(c,fx+1.6,-1.6-up,4.2,2.2,'#3a2a1c')}
 c.translate(0,-bob);
 /* tunic skirt, torso, leather vest */
 poly(c,[-5,-19,5,-19,7+sw,-8,3,-6.5+Math.sin(T0*3)*.4,-1,-8.5,-7-sw,-7],lg(c,0,-19,0,-6,['#2c5230','#152a19']),'#06100a');
 c.fillStyle=GRN;c.beginPath();c.moveTo(-5,-32);c.lineTo(5,-32);c.quadraticCurveTo(6.4,-25,5,-17);c.lineTo(-5,-17);c.quadraticCurveTo(-6.4,-25,-5,-32);c.fill();c.strokeStyle='#06100a';c.lineWidth=1.1;c.stroke();
 poly(c,[-4.2,-31.5,4.2,-31.5,3.6,-19,-3.6,-19],LEATH,'#120a05');c.strokeStyle='#c7b88a';c.lineWidth=.6;c.beginPath();c.moveTo(0,-31);c.lineTo(0,-19.5);for(let i=0;i<4;i++){c.moveTo(-1.4,-29+i*3.2);c.lineTo(1.4,-27.6+i*3.2)}c.stroke();
 poly(c,[-5.4,-19,5.4,-19,5.4,-17,-5.4,-17],'#241509','#06040a');blob(c,0,-18,1.6,1.4,'#cfd4d8');
 /* leaf clasp at the throat */
 poly(c,[-1.4,-33,1.4,-33,0,-30.4],'#9bd68a','#06100a');
 /* head, slightly small for an elegant, tall figure */
 c.save();c.translate(1,-34);c.scale(.84,.84);c.translate(-1,34);
 const hx=1;
 if(!back){c.fillStyle=SK;c.fillRect(-.8,-35,3.2,3.4)}
 c.fillStyle=SK;c.beginPath();c.moveTo(hx-3.8,-43);c.quadraticCurveTo(hx-4.6,-37,hx-2.2,-34.2);c.quadraticCurveTo(hx+.4,-32.6,hx+2.6,-34.4);c.quadraticCurveTo(hx+5,-38,hx+4,-43);c.quadraticCurveTo(hx,-46,hx-3.8,-43);c.fill();c.strokeStyle='#1a0e08';c.lineWidth=.9;c.stroke();
 /* swept-back pointed ear */
 poly(c,[hx-3.2,-40.5,hx-10.5,-45.5,hx-3.6,-37],'#e2c6a6','#1a0e08');c.strokeStyle='rgba(150,90,70,.6)';c.lineWidth=.5;c.beginPath();c.moveTo(hx-4.2,-40);c.lineTo(hx-8.6,-43.6);c.stroke();
 /* hair cap and strands over the brow */
 c.fillStyle=HAIR;c.beginPath();c.moveTo(hx-4.6,-40);c.quadraticCurveTo(hx-5.5,-47,hx,-47.4);c.quadraticCurveTo(hx+4.8,-47,hx+4.4,-42.6);c.quadraticCurveTo(hx+1.8,-44.6,hx-1,-43.4);c.quadraticCurveTo(hx-3,-42,hx-4.6,-40);c.fill();c.strokeStyle='#4a4430';c.lineWidth=.5;c.stroke();
 if(!back){
  c.fillStyle='rgba(120,70,50,.18)';c.beginPath();c.ellipse(hx+1.4,-36.6,2.2,1.6,-.4,0,7);c.fill();
  c.strokeStyle='#5a4a2e';c.lineWidth=.9;c.beginPath();c.moveTo(hx+.2,-41.2);c.lineTo(hx+4,-40.4);c.stroke();
  c.fillStyle='#eaf3e4';c.beginPath();c.ellipse(hx+2.4,-39.2,1.5,.7,.12,0,7);c.fill();eye(c,hx+2.7,-39.2,.55,'#4ac478');
  c.strokeStyle='#a06a52';c.lineWidth=.6;c.beginPath();c.moveTo(hx+4.2,-38.4);c.lineTo(hx+4.9,-36.8);c.lineTo(hx+3.9,-36.5);c.stroke();
  c.strokeStyle='#9a5a4a';c.lineWidth=.7;c.beginPath();c.moveTo(hx+2.2,-35.4);c.lineTo(hx+3.9,-35.5);c.stroke()}
 /* silver circlet with a green stone */
 c.strokeStyle='#d6dde6';c.lineWidth=.9;c.beginPath();c.moveTo(hx-4.4,-42);c.quadraticCurveTo(hx,-44,hx+4.4,-42.2);c.stroke();glow(c,hx+3.2,-42.6,3.2+Math.sin(T0*4)*.4,'130,255,170');blob(c,hx+3.2,-42.6,.8,.8,'#e8ffe8');
 c.restore();
 /* pauldron */
 poly(c,[1.5,-32.4,6.6,-32.4,7.4,-29.6,3,-29],'#5a4430','#08060a');c.strokeStyle='#c7ced4';c.lineWidth=.6;c.beginPath();c.moveTo(1.8,-32);c.lineTo(6.8,-32);c.stroke();
 /* bow arm, bow, string and arrow */
 const pull=swing?5:0;
 limb(c,3,-30,11,-28.2,3,'#2f5a33');poly(c,[7.5,-29.6,11.6,-28.6,11.4,-26.8,7.3,-27.4],'#aeb6bc','#06080a');blob(c,12.4,-27.8,1.8,1.6,'#e2c6a6');
 c.lineCap='round';const bx=13,by=-28,R=19;c.strokeStyle='#080504';c.lineWidth=4.2;c.beginPath();c.arc(bx-3,by,R,-1.08,1.08);c.stroke();c.strokeStyle=lg(c,bx,by-18,bx,by+18,['#e0b050','#8a5a2a','#6a4220','#8a5a2a','#e0b050']);c.lineWidth=2.6;c.stroke();
 const tx=bx-3+Math.cos(1.08)*R,ty=by+Math.sin(1.08)*R;blob(c,tx,ty,1.5,1.5,'#f0d070');blob(c,tx,-by*0+by-Math.sin(1.08)*R,1.5,1.5,'#f0d070');
 c.strokeStyle='rgba(235,240,220,.85)';c.lineWidth=.7;c.beginPath();c.moveTo(tx,by-Math.sin(1.08)*R);c.lineTo(8-pull,by);c.lineTo(tx,ty);c.stroke();
 c.strokeStyle='#e8d8a0';c.lineWidth=1.3;c.beginPath();c.moveTo(8-pull,by);c.lineTo(32,by);c.stroke();poly(c,[35.5,by,30,by-2.2,30,by+2.2],'#cfe8d0','#08100a');glow(c,35,by,7+Math.sin(T0*6),'130,255,120');
 poly(c,[8-pull,by,10.4-pull,by-1.8,9.6-pull,by],'#9bd68a');poly(c,[8-pull,by,10.4-pull,by+1.8,9.6-pull,by],'#e8e4d2');
 /* drawing arm with silver bracer */
 limb(c,-1.5,-30,6.4-pull,-28,3,'#2f5a33');poly(c,[3.4-pull,-29.4,6.4-pull,-28.8,6.2-pull,-27,3.2-pull,-27.6],'#aeb6bc','#06080a');blob(c,7-pull,-28,1.6,1.4,'#e2c6a6')}
};
function drawHero(c,id,x,y,face,t,moving,swing,hit){
 c.save();c.translate(x,y);c.scale(1.15,1.15);blob(c,0,0,13,5.5,'rgba(0,0,0,.5)');
 const d=Math.cos(face)>=0?1:-1,ph=moving?t*11:0;c.scale(d,1);
 HERO[id](c,{sw:moving?Math.sin(ph):0,bob:moving?Math.abs(Math.cos(ph))*1.8:0,back:Math.sin(face)<-.45,swing,d,la:a=>d>0?a:Math.PI-a});
 if(hit>0){c.fillStyle='rgba(255,40,30,'+Math.min(.6,hit*1.6)+')';blob(c,0,-22,14,24,c.fillStyle)}
 c.restore()}
