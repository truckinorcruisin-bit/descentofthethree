'use strict';
/* World drawing: floor and wall tiles, torches, lighting and darkness, effects. */
/* ---------- world drawing ---------- */
function light(wx,wy,rad,a){const sx=(wx-cam.x)*ZOOM+VW/2,sy=(wy-cam.y)*ZOOM+VH/2,R=rad*ZOOM;if(sx<-R||sy<-R||sx>VW+R||sy>VH+R)return;const gr=dg.createRadialGradient(sx,sy,R*.12,sx,sy,R);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');dg.fillStyle=gr;dg.fillRect(sx-R,sy-R,2*R,2*R)}
function drawTiles(){
 const hw=VW/2/ZOOM+T,hh=VH/2/ZOOM+T,i0=Math.max(0,Math.floor((cam.x-hw)/T)),i1=Math.min(MW-1,Math.floor((cam.x+hw)/T)),j0=Math.max(0,Math.floor((cam.y-hh)/T)),j1=Math.min(MH-1,Math.floor((cam.y+hh)/T));
 const FL=TH.fl;
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i*T,y=j*T;
  if(map[j*MW+i]===0){g.fillStyle=FL[(i*7+j*13+((i*j)%5))%4];g.fillRect(x,y,T,T);g.strokeStyle='#120d0a';g.lineWidth=1;g.strokeRect(x+.5,y+.5,T-1,T-1);
   if((i*31+j*17)%9===0){g.strokeStyle='#2a211a';g.beginPath();g.moveTo(x+6,y+9);g.lineTo(x+15,y+14);g.lineTo(x+21,y+10);g.stroke()}}
  else{let near=false;for(let k=0;k<8&&!near;k++){const nx=i+DX[k],ny=j+DY[k];if(nx>=0&&ny>=0&&nx<MW&&ny<MH&&map[ny*MW+nx]===0)near=true}
   if(!near){g.fillStyle='#070504';g.fillRect(x,y,T,T);continue}
   g.fillStyle=TH.wb;g.fillRect(x,y,T,T);
   if(j+1<MH&&map[(j+1)*MW+i]===0){g.fillStyle=TH.wf;g.fillRect(x,y+T*.3,T,T*.7);g.strokeStyle=TH.wm;g.lineWidth=1;g.beginPath();g.moveTo(x,y+T*.55);g.lineTo(x+T,y+T*.55);g.moveTo(x,y+T*.8);g.lineTo(x+T,y+T*.8);
    g.moveTo(x+(j%2?8:20),y+T*.3);g.lineTo(x+(j%2?8:20),y+T*.55);g.moveTo(x+(j%2?22:10),y+T*.55);g.lineTo(x+(j%2?22:10),y+T*.8);g.stroke();g.fillStyle='#120c09';g.fillRect(x,y+T-3,T,3)}
   else{g.fillStyle=TH.wt;g.fillRect(x+2,y+2,T-4,T-4)}}}
 for(const t of torches){if(Math.abs(t.x-cam.x)>hw||Math.abs(t.y-cam.y)>hh)continue;const f=Math.sin(time*11+t.ph)*1.5;
  g.fillStyle='#2a1a10';g.fillRect(t.x-2,t.y,4,9);g.shadowColor=TH.tc;g.shadowBlur=14;g.fillStyle=TH.tc;g.beginPath();g.ellipse(t.x,t.y-3,4+f*.3,6+f,0,0,7);g.fill();g.fillStyle=TH.tc2;g.beginPath();g.ellipse(t.x,t.y-1,2,3,0,0,7);g.fill();g.shadowBlur=0}
}
function drawStairs(){const s=stairs;g.save();g.translate(s.x,s.y);const a=s.active;
 g.fillStyle=a?'#120c1c':'#1c0808';g.beginPath();g.ellipse(0,0,24,16,0,0,7);g.fill();
 for(let i=0;i<4;i++){g.strokeStyle=a?`rgba(${i%2?255:170},${i%2?210:120},255,.7)`:'rgba(190,40,30,.7)';g.lineWidth=2;g.beginPath();g.ellipse(0,0,22-i*5,14-i*3.2,time*(a?1.2:.2)*(i%2?1:-1),0,4.2);g.stroke()}
 if(a){g.shadowColor='#b79cff';g.shadowBlur=24;g.fillStyle='#e9dcff';g.beginPath();g.arc(0,-4+Math.sin(time*3)*2,3,0,7);g.fill()}g.restore()}
function draw(){
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#070504';g.fillRect(0,0,cv.width,cv.height);
 const shx=(Math.random()-.5)*shake,shy=(Math.random()-.5)*shake;
 g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,DPR*(VW/2-(cam.x+shx)*ZOOM),DPR*(VH/2-(cam.y+shy)*ZOOM));
 drawTiles();if(dun){drawStairs();drawUp()}else{drawCamp();drawArenaGate()}
 for(const p of props){g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(p.x,p.y+9,10,4,0,0,7);g.fill();g.fillStyle='#6a4a30';g.beginPath();g.moveTo(p.x-8,p.y-8);g.lineTo(p.x+8,p.y-8);g.lineTo(p.x+10,p.y+8);g.lineTo(p.x-10,p.y+8);g.closePath();g.fill();g.fillStyle='#4a3220';g.fillRect(p.x-9,p.y-2,18,3);g.fillStyle='#8a6444';g.beginPath();g.ellipse(p.x,p.y-8,8,3,0,0,7);g.fill()}
 for(const a of areas){const k=Math.min(1,a.t*3,(a.life-a.t)*2);g.fillStyle=`rgba(${a.c||'90,180,70'},${.22*k})`;g.beginPath();g.arc(a.x,a.y,a.r,0,7);g.fill();g.strokeStyle=`rgba(${a.c2||'150,230,110'},${.5*k})`;g.lineWidth=2;g.stroke()}
 for(const it of items){const bob=Math.sin(time*3+it.ph)*2;
  if(it.k==='item'){const c=RAR[it.it.rar].c;g.shadowColor=c;g.shadowBlur=14;g.fillStyle=c;g.beginPath();g.moveTo(it.x,it.y-8+bob);g.lineTo(it.x+6,it.y+bob);g.lineTo(it.x,it.y+8+bob);g.lineTo(it.x-6,it.y+bob);g.closePath();g.fill();g.shadowBlur=0;
   if(it.it.rar>0||dist(it,P)<120){g.font=`600 11px ${FB}`;g.textAlign='center';g.fillStyle='#000c';const w=g.measureText(it.it.name).width+8;g.fillRect(it.x-w/2,it.y-27,w,14);g.fillStyle=c;g.fillText(it.it.name,it.x,it.y-16)}}
  else if(it.k==='gold'){g.fillStyle='#e8c24a';g.beginPath();g.ellipse(it.x,it.y+bob,6,4,0,0,7);g.fill();g.fillStyle='#fff0a0';g.fillRect(it.x-2,it.y-2+bob,3,1.5)}
  else{const c=it.k==='hp'?'#d83a3a':it.k==='psn'?'#5ad84a':'#3a6ad8';g.shadowColor=c;g.shadowBlur=10;g.fillStyle=c;g.beginPath();g.arc(it.x,it.y+2+bob,5,0,7);g.fill();g.fillStyle='#d9d2bd';g.fillRect(it.x-2,it.y-6+bob,4,4);g.shadowBlur=0}}
 if(boss&&!boss.dead&&boss.wind>0){g.strokeStyle='rgba(255,60,40,.5)';g.lineWidth=boss.r*1.6;g.beginPath();g.moveTo(boss.x,boss.y);g.lineTo(boss.x+Math.cos(boss.cdir)*320,boss.y+Math.sin(boss.cdir)*320);g.stroke()}
 const list=[...enemies,...minions.map(m=>(m.m=1,m)),P].filter(o=>Math.abs(o.x-cam.x)<VW/ZOOM/2+60&&Math.abs(o.y-cam.y)<VH/ZOOM/2+60).sort((a,b)=>a.y-b.y);
 for(const o of list){if(o===P){if(!P.dead){const mv=!!(P.moveTo||P.target||joy.id!==null||keys.w||keys.a||keys.s||keys.d||P.leap);drawHero(g,P.id,P.x,P.y+11,P.face,P.walk,mv&&!P.leap,P.swing,P.hitT);if(P.frozen>0){g.save();g.shadowColor='#8fdcff';g.shadowBlur=16;g.fillStyle='rgba(150,225,255,.45)';g.strokeStyle='rgba(220,248,255,.9)';g.lineWidth=2;g.beginPath();g.moveTo(P.x-11,P.y+11);g.lineTo(P.x-8,P.y-24);g.lineTo(P.x,P.y-30);g.lineTo(P.x+8,P.y-24);g.lineTo(P.x+11,P.y+11);g.closePath();g.fill();g.stroke();g.restore()}}}else if(o.m)drawMinion(o);else{drawEnemy(o);if(o.casting>0){g.save();g.shadowColor=o.spCol;g.shadowBlur=18;g.strokeStyle=o.spCol;g.lineWidth=2.4;g.globalAlpha=.5+.5*Math.sin(time*30);g.beginPath();g.arc(o.x,o.y,o.r+8+(1-o.casting*2)*8,0,7);g.stroke();g.restore()}}}
 if(P.shield>0&&!P.dead){g.strokeStyle='rgba(233,226,207,.6)';g.lineWidth=2;g.beginPath();g.arc(P.x,P.y-2,18,0,7);g.stroke()}
 if(P.spin>0){g.strokeStyle=P.spinCol||'rgba(235,235,245,.75)';g.lineWidth=4;for(let i=0;i<2;i++){g.beginPath();g.arc(P.x,P.y,56,P.spinA+i*Math.PI,P.spinA+i*Math.PI+1.2);g.stroke()}}
 if(P.path>0&&!P.dead)drawCompass();
 if(P.swing){g.strokeStyle=`rgba(255,240,220,${P.swing.t*4})`;g.lineWidth=5;g.beginPath();g.arc(P.x,P.y,P.swing.range*.9,P.swing.a-P.swing.arc/2,P.swing.a+P.swing.arc/2);g.stroke()}
 for(const p of projs){g.shadowColor=p.col;g.shadowBlur=12;g.fillStyle=p.col;if(p.spear){const a=Math.atan2(p.vy,p.vx);g.strokeStyle=p.col;g.lineWidth=p.arrow?2.4:4;g.beginPath();g.moveTo(p.x-Math.cos(a)*(p.arrow?20:24),p.y-Math.sin(a)*(p.arrow?20:24));g.lineTo(p.x+Math.cos(a)*8,p.y+Math.sin(a)*8);g.stroke()}else{g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}g.shadowBlur=0}
 drawHaz(g);for(const r of rings){const k=r.t/r.T;g.strokeStyle=r.col;g.globalAlpha=1-k;g.lineWidth=r.lw;g.beginPath();g.arc(r.x,r.y,r.r0+(r.r1-r.r0)*k,0,7);g.stroke();g.globalAlpha=1}
 for(const b of bolts){g.globalAlpha=1-b.t/b.T;g.strokeStyle=b.col;g.shadowColor=b.col;g.shadowBlur=12;g.lineWidth=3;g.beginPath();b.pts.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();g.shadowBlur=0;g.globalAlpha=1}
 for(const p of parts){g.globalAlpha=Math.max(0,p.t/p.T);g.fillStyle=p.col;g.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}g.globalAlpha=1;
 // darkness
 dg.setTransform(1,0,0,1,0,0);dg.globalCompositeOperation='source-over';dg.clearRect(0,0,dk.width,dk.height);dg.fillStyle=TH.dark;dg.fillRect(0,0,dk.width,dk.height);
 dg.globalCompositeOperation='destination-out';dg.setTransform(DPR,0,0,DPR,0,0);
 light(P.x,P.y,310,1);for(const t of torches)light(t.x,t.y+10,150+Math.sin(time*9+t.ph)*8,.85);
 for(const p of projs)light(p.x,p.y,90,.7);for(const r of rings)light(r.x,r.y,r.r1,.5);for(const h of haz)light(h.x,h.y,h.r+40,.7);light(stairs.x,stairs.y,110,.8);campLight();for(const m of minions)light(m.x,m.y,70,.5);
 g.setTransform(1,0,0,1,0,0);g.drawImage(dk,0,0);
 // floats in screen-lit space
 g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,DPR*(VW/2-cam.x*ZOOM),DPR*(VH/2-cam.y*ZOOM));g.textAlign='center';
 for(const f of floats){g.globalAlpha=Math.min(1,(f.T-f.t)*2.5);g.font=`700 ${f.big?20:14}px ${FD}`;g.fillStyle='#000';g.fillText(f.txt,f.x+1,f.y+1);g.fillStyle=f.col;g.fillText(f.txt,f.x,f.y)}g.globalAlpha=1;
 g.setTransform(DPR,0,0,DPR,0,0);drawHUD();
 if(fade>0){g.fillStyle=`rgba(0,0,0,${Math.min(1,fade)})`;g.fillRect(0,0,VW,VH)}
}

/* Pathfinder: a glowing compass ring around the hero with an arrow toward the next objective. */
function objective(){if(arenaOn){let b=null,bd=1e9;for(const e of enemies)if(!e.dead){const d=dist(e,P);if(d<bd){bd=d;b=e}}return b}
 if(!dun)return P.beat?ARENA:GATES[Math.min(P.unlocked||1,5)-1];
 return boss&&!boss.dead?boss:stairs}
function drawCompass(){const o=objective();if(!o)return;const a=Math.atan2(o.y-P.y,o.x-P.x),R=50,pu=.5+.5*Math.sin(time*6),fade=Math.min(1,P.path/2);
 g.save();g.globalAlpha=fade;g.shadowColor='#9be07a';g.shadowBlur=14;g.strokeStyle='rgba(155,224,122,.55)';g.lineWidth=2;g.beginPath();g.arc(P.x,P.y,R,0,7);g.stroke();
 for(let i=0;i<8;i++){const q=i*.785;g.beginPath();g.moveTo(P.x+Math.cos(q)*R,P.y+Math.sin(q)*R);g.lineTo(P.x+Math.cos(q)*(R+(i%2?4:8)),P.y+Math.sin(q)*(R+(i%2?4:8)));g.stroke()}
 const tx=P.x+Math.cos(a)*(R+6),ty=P.y+Math.sin(a)*(R+6);g.fillStyle=`rgba(210,255,170,${.7+.3*pu})`;g.beginPath();g.moveTo(tx+Math.cos(a)*16,ty+Math.sin(a)*16);g.lineTo(tx+Math.cos(a+2.3)*11,ty+Math.sin(a+2.3)*11);g.lineTo(tx+Math.cos(a-2.3)*11,ty+Math.sin(a-2.3)*11);g.closePath();g.fill();
 g.shadowBlur=0;g.font=`600 11px ${FB}`;g.textAlign='center';g.fillStyle='#d8f0b8';g.fillText(Math.round(dist(o,P)/T)+' paces',P.x+Math.cos(a)*(R+34),P.y+Math.sin(a)*(R+34)+4);g.restore()}
