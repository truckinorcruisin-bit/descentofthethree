'use strict';
/* On-screen interface: orbs, skill bar, minimap, gear panel, skill icons. */
/* ---------- HUD ---------- */
const ICONS={
 farrow:(s)=>{g.strokeStyle='#e8d8a0';g.lineWidth=3;g.beginPath();g.moveTo(-s*.7,s*.55);g.lineTo(s*.45,-s*.35);g.stroke();g.fillStyle='#ff8a2a';g.beginPath();g.moveTo(s*.8,-s*.7);g.lineTo(s*.15,-s*.5);g.lineTo(s*.5,-s*.05);g.fill();g.fillStyle='#ffd070';g.beginPath();g.arc(s*.5,-s*.38,s*.16,0,7);g.fill()},
 triple:(s)=>{g.strokeStyle='#c8f0a0';g.lineWidth=2.6;for(let i=-1;i<=1;i++){const a=-.55+i*.32;g.beginPath();g.moveTo(-Math.cos(a)*s*.6,-Math.sin(a)*s*.6);g.lineTo(Math.cos(a)*s*.7,Math.sin(a)*s*.7);g.stroke();g.beginPath();g.moveTo(Math.cos(a)*s*.85,Math.sin(a)*s*.85);g.lineTo(Math.cos(a+2.6)*s*.25+Math.cos(a)*s*.6,Math.sin(a+2.6)*s*.25+Math.sin(a)*s*.6);g.lineTo(Math.cos(a-2.6)*s*.25+Math.cos(a)*s*.6,Math.sin(a-2.6)*s*.25+Math.sin(a)*s*.6);g.fill()}},
 sblade:(s)=>{g.strokeStyle='#9be07a';g.lineWidth=3.5;for(let i=0;i<2;i++){g.beginPath();g.arc(0,0,s*.55,i*Math.PI,i*Math.PI+1.5);g.stroke()}g.strokeStyle='#e9f5d8';g.lineWidth=3;g.beginPath();g.moveTo(-s*.3,s*.3);g.lineTo(s*.3,-s*.3);g.stroke()},
 compass:(s)=>{g.strokeStyle='#9be07a';g.lineWidth=2.6;g.beginPath();g.arc(0,0,s*.6,0,7);g.stroke();g.fillStyle='#d8f8b0';g.beginPath();g.moveTo(s*.1,-s*.5);g.lineTo(s*.22,0);g.lineTo(-s*.1,s*.05);g.closePath();g.fill();g.fillStyle='#6a8a58';g.beginPath();g.moveTo(-s*.1,s*.5);g.lineTo(-s*.22,0);g.lineTo(s*.1,-s*.05);g.closePath();g.fill()},
 fire:(s)=>{g.fillStyle='#ff9a3a';g.beginPath();g.arc(s*.15,0,s*.38,0,7);g.fill();g.fillStyle='#ffd070';g.beginPath();g.arc(s*.2,0,s*.18,0,7);g.fill();g.strokeStyle='#ff6a2a';g.lineWidth=3;g.beginPath();g.moveTo(-s*.7,s*.3);g.lineTo(-s*.2,s*.05);g.stroke()},
 nova:(s)=>{g.strokeStyle='#9fe0ff';g.lineWidth=2.5;g.beginPath();g.arc(0,0,s*.5,0,7);g.stroke();for(let i=0;i<6;i++){const a=i*1.047;g.beginPath();g.moveTo(Math.cos(a)*s*.15,Math.sin(a)*s*.15);g.lineTo(Math.cos(a)*s*.75,Math.sin(a)*s*.75);g.stroke()}},
 chain:(s)=>{g.strokeStyle='#bfe0ff';g.lineWidth=3;g.beginPath();g.moveTo(-s*.6,-s*.5);g.lineTo(-s*.1,-s*.05);g.lineTo(-s*.3,s*.1);g.lineTo(s*.2,s*.45);g.lineTo(s*.1,s*.1);g.lineTo(s*.6,-s*.2);g.stroke()},
 blink:(s)=>{g.strokeStyle='#c7b3ff';g.lineWidth=3.5;for(let i=0;i<2;i++){g.beginPath();g.moveTo(-s*.55+i*s*.45,-s*.45);g.lineTo(-s*.1+i*s*.45,0);g.lineTo(-s*.55+i*s*.45,s*.45);g.stroke()}},
 bash:(s)=>{g.strokeStyle='#ffd7a0';g.lineWidth=3;for(let i=0;i<8;i++){const a=i*.785;g.beginPath();g.moveTo(Math.cos(a)*s*.25,Math.sin(a)*s*.25);g.lineTo(Math.cos(a)*s*.7,Math.sin(a)*s*.7);g.stroke()}g.fillStyle='#e9e2cf';g.beginPath();g.arc(0,0,s*.2,0,7);g.fill()},
 leap:(s)=>{g.strokeStyle='#ffd7a0';g.lineWidth=3.5;g.beginPath();g.arc(0,s*.5,s*.7,-2.5,-.65);g.stroke();g.fillStyle='#ffd7a0';g.beginPath();g.moveTo(s*.45,-s*.1);g.lineTo(s*.75,-s*.1);g.lineTo(s*.6,s*.25);g.fill()},
 cry:(s)=>{g.strokeStyle='#ffa04a';g.lineWidth=4;g.beginPath();g.moveTo(-s*.6,-s*.5);g.quadraticCurveTo(-s*.5,s*.3,0,s*.5);g.quadraticCurveTo(s*.5,s*.3,s*.6,-s*.5);g.stroke()},
 whirl:(s)=>{g.strokeStyle='#e9e2f0';g.lineWidth=3.5;for(let i=0;i<3;i++){g.beginPath();g.arc(0,0,s*.55,i*2.09,i*2.09+1.4);g.stroke()}},
 spear:(s)=>{g.strokeStyle='#e9e2cf';g.lineWidth=3.5;g.beginPath();g.moveTo(-s*.7,s*.5);g.lineTo(s*.35,-s*.35);g.stroke();g.fillStyle='#e9e2cf';g.beginPath();g.moveTo(s*.75,-s*.75);g.lineTo(s*.2,-s*.5);g.lineTo(s*.5,-s*.2);g.fill()},
 raise:(s)=>{g.fillStyle='#d4ddb8';g.beginPath();g.arc(0,-s*.1,s*.45,0,7);g.fill();g.fillRect(-s*.25,s*.2,s*.5,s*.3);g.fillStyle='#14210c';g.beginPath();g.arc(-s*.17,-s*.1,s*.1,0,7);g.arc(s*.17,-s*.1,s*.1,0,7);g.fill()},
 cloud:(s)=>{g.fillStyle='#7ad25a';g.beginPath();g.arc(-s*.3,s*.1,s*.3,0,7);g.arc(s*.1,-s*.1,s*.38,0,7);g.arc(s*.35,s*.2,s*.27,0,7);g.fill()},
 armor:(s)=>{g.fillStyle='#e9e2cf';g.beginPath();g.moveTo(-s*.5,-s*.55);g.lineTo(s*.5,-s*.55);g.lineTo(s*.5,s*.1);g.quadraticCurveTo(s*.4,s*.55,0,s*.75);g.quadraticCurveTo(-s*.4,s*.55,-s*.5,s*.1);g.closePath();g.fill();g.strokeStyle='#7a6a50';g.lineWidth=2;g.beginPath();g.moveTo(0,-s*.45);g.lineTo(0,s*.5);g.stroke()},
 atk:(s)=>{g.strokeStyle='#e9dcc0';g.lineWidth=4;g.beginPath();g.moveTo(-s*.5,s*.5);g.lineTo(s*.5,-s*.5);g.stroke();g.beginPath();g.moveTo(-s*.35,s*.15);g.lineTo(-s*.1,s*.4);g.stroke()}};
function drawBtn(x,y,r,o){
 g.save();g.translate(x,y);g.fillStyle='rgba(12,8,6,.82)';g.beginPath();g.arc(0,0,r,0,7);g.fill();
 g.globalAlpha=o.dim?.4:1;if(o.ic)ICONS[o.ic](r*.8);if(o.pot){g.fillStyle=o.pot;g.shadowColor=o.pot;g.shadowBlur=8;g.beginPath();g.arc(0,r*.12,r*.34,0,7);g.fill();g.shadowBlur=0;g.fillStyle='#d9d2bd';g.fillRect(-r*.1,-r*.42,r*.2,r*.2)}g.globalAlpha=1;
 if(o.cd>0){g.fillStyle='rgba(0,0,0,.65)';g.beginPath();g.moveTo(0,0);g.arc(0,0,r,-Math.PI/2,-Math.PI/2+6.283*o.cd);g.closePath();g.fill()}
 g.lineWidth=2;g.strokeStyle=o.lock?'#3a2a20':o.warn?'#3a5aa0':'#8a6a44';g.beginPath();g.arc(0,0,r,0,7);g.stroke();
 if(o.lock){g.fillStyle='#000a';g.beginPath();g.arc(0,0,r-1,0,7);g.fill();g.fillStyle='#9b8a6e';g.font=`600 ${Math.round(r*.5)}px ${FD}`;g.textAlign='center';g.fillText('Lv '+o.lock,0,r*.18)}
 g.textAlign='center';if(o.key){g.fillStyle='#e9dcc0';g.font=`600 11px ${FD}`;g.fillText(o.key,0,r+13)}if(o.count!=null){g.fillStyle='#fff';g.font=`700 12px ${FD}`;g.strokeStyle='#000';g.lineWidth=3;g.strokeText(o.count,r*.6,r*.75);g.fillText(o.count,r*.6,r*.75)}
 g.restore()}
function orb(x,y,r,f,cols,txt){g.save();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#0d0908';g.fill();g.clip();const h=2*r*clamp(f,0,1),gr=g.createLinearGradient(0,y+r-h,0,y+r);gr.addColorStop(0,cols[0]);gr.addColorStop(1,cols[1]);g.fillStyle=gr;g.fillRect(x-r,y+r-h,2*r,h);
 g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(x-r*.3,y-r*.45,r*.4,r*.2,-.5,0,7);g.fill();g.restore();g.lineWidth=4;g.strokeStyle='#5b4332';g.beginPath();g.arc(x,y,r,0,7);g.stroke();
 g.fillStyle='#fff';g.font=`600 ${Math.round(r*.28)}px ${FD}`;g.textAlign='center';g.strokeStyle='#000';g.lineWidth=3;g.strokeText(txt,x,y+r*.1);g.fillText(txt,x,y+r*.1)}
function bar(x,y,w,h,f,c1,c2){g.fillStyle='#0d0908';g.fillRect(x,y,w,h);const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,c2);gr.addColorStop(1,c1);g.fillStyle=gr;g.fillRect(x,y,w*clamp(f,0,1),h);g.strokeStyle='#5b4332';g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,h-1)}
const mm=document.createElement('canvas');mm.width=MW;mm.height=MH;const mg=mm.getContext('2d');let mmT=0;
function drawMini(x,y,s){if(time-mmT>.25){mmT=time;mg.clearRect(0,0,MW,MH);for(let j=0;j<MH;j++)for(let i=0;i<MW;i++)if(expl[j*MW+i]&&map[j*MW+i]===0){mg.fillStyle='#6a5240';mg.fillRect(i,j,1,1)}
  const pt=(o,c)=>{if(!o)return;const i=Math.floor(o.x/T),j=Math.floor(o.y/T);if(expl[j*MW+i]){mg.fillStyle='#000';mg.fillRect(i-2,j-2,5,5);mg.fillStyle=c;mg.fillRect(i-1,j-1,3,3)}};
  if(dun){pt(upS,'#6ab4ff');pt(stairs,stairs.active?'#c7a8ff':'#d83a3a')}
  for(const e of enemies)if(!e.dead&&expl[Math.floor(e.y/T)*MW+Math.floor(e.x/T)]&&dist(e,P)<260){mg.fillStyle='#d83a3a';mg.fillRect(Math.floor(e.x/T),Math.floor(e.y/T),1,1)}
  mg.fillStyle='#fff';mg.fillRect(Math.floor(P.x/T)-1,Math.floor(P.y/T)-1,3,3)}
 g.fillStyle='rgba(8,5,4,.7)';g.fillRect(x,y,s,s);g.imageSmoothingEnabled=false;g.drawImage(mm,x,y,s,s);g.strokeStyle='#5b4332';g.lineWidth=1;g.strokeRect(x+.5,y+.5,s-1,s-1)}
const locName=()=>(P.hc?'HC ':'')+(arenaOn?`Arena - Round ${AR.cleared+1}`:dun?`${TH.n} ${lvl}/${LV}`:'Camp');
function shadowText(t,x,y,font,col,al){g.font=font;g.textAlign=al||'left';g.strokeStyle='#000';g.lineWidth=3;g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y)}
function drawHUD(){
 buttons=[];const c=P.c,wide=!touchMode&&VW>=680,sk=c.skills;
 if(wide){
  const R=clamp(VH*.1,40,60),y0=VH-16-R;orb(16+R,y0,R,P.hp/P.hpMax,['#e04040','#6a0f0f'],`${Math.ceil(P.hp)}/${P.hpMax}`);orb(VW-16-R,y0,R,P.mp/P.mpMax,c.resCol,`${Math.floor(P.mp)}/${P.mpMax}`);
  const r=25,gap=10,ids=['s0','s1','s2','s3','hp','mp'].concat(acted(0)?['psn']:[]);
  ids.forEach((id,i)=>{const x=VW/2+(i-(ids.length-1)/2)*(2*r+gap),y=VH-18-r;buttons.push({id,x,y,r});
   if(id==='hp')drawBtn(x,y,r,{pot:'#d83a3a',count:P.hpPot,key:'Q',cd:Math.max(0,P.potCd/1.2)});else if(id==='mp')drawBtn(x,y,r,{pot:c.resCol[0],count:P.mpPot,key:'E',cd:Math.max(0,P.potCd/1.2)});else if(id==='psn')drawBtn(x,y,r,{pot:'#5ad84a',count:P.psnPot||0,key:'R',cd:Math.max(0,(P.psnCd||0)/1)});
   else{const i2=+id[1],s=sk[i2];drawBtn(x,y,r,{ic:s.ic,key:String(i2+1),cd:P.cd[i2]>0?P.cd[i2]/s.cd:0,lock:P.lvl<s.lv?s.lv:0,dim:P.mp<s.mana,warn:P.mp<s.mana})}});
  const bw=ids.length*(2*r+gap)-gap;bar(VW/2-bw/2,VH-9,bw,5,P.xp/P.xpNext,'#ffd24a','#8a6a1a');
  shadowText(`${c.name}  ·  Level ${P.lvl}`,16,26,`700 17px ${FD}`,'#e9dcc0');shadowText(`${locName()}   ${P.gold} gold   ${P.kills} slain`,16,46,`400 14px ${FB}`,'#bfae8a');
  drawMini(VW-16-128,14,128);buttons.push({id:'char',x:VW-16-110,y:170,r:15},{id:'pause',x:VW-16-70,y:170,r:15});
  for(const [b,t] of [[buttons[buttons.length-2],'C'],[buttons[buttons.length-1],'II']]){g.fillStyle='rgba(12,8,6,.8)';g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill();g.strokeStyle='#8a6a44';g.lineWidth=1.5;g.stroke();shadowText(t,b.x,b.y+4,`600 12px ${FD}`,'#e9dcc0','center')}
 }else{
  bar(16,14,150,12,P.hp/P.hpMax,'#e04040','#6a0f0f');bar(16,29,150,9,P.mp/P.mpMax,c.resCol[0],c.resCol[1]);bar(16,41,150,4,P.xp/P.xpNext,'#ffd24a','#8a6a1a');
  shadowText(`${Math.ceil(P.hp)}/${P.hpMax}`,20,24,`600 10px ${FD}`,'#fff');shadowText(`${c.name} Lv ${P.lvl} · ${locName()} · ${P.gold}g`,16,62,`600 12px ${FD}`,'#e9dcc0');
  const ax=VW-64,ay=VH-76;buttons.push({id:'atk',x:ax,y:ay,r:38});drawBtn(ax,ay,38,{ic:'atk'});
  for(let i=0;i<4;i++){const a=(180+32*i)*Math.PI/180,x=ax+Math.cos(a)*96,y=ay+Math.sin(a)*96,s=sk[i];buttons.push({id:'s'+i,x,y,r:28});drawBtn(x,y,28,{ic:s.ic,cd:P.cd[i]>0?P.cd[i]/s.cd:0,lock:P.lvl<s.lv?s.lv:0,dim:P.mp<s.mana,warn:P.mp<s.mana})}
  /* potions on the right so the right thumb can throw them: a column at the screen edge when there is room, else a column beside the skill arc */
  {const pr=22,room=(ay-124)-(151+pr)>=2*52+pr,px=room?VW-30:VW-226,py=room?ay-124-pr:ay,step=room?-52:-54,pl=[['hp',{pot:'#d83a3a',count:P.hpPot,cd:Math.max(0,P.potCd/1.2)}],['mp',{pot:c.resCol[0],count:P.mpPot,cd:Math.max(0,P.potCd/1.2)}]];
   if(acted(0))pl.push(['psn',{pot:'#5ad84a',count:P.psnPot||0,cd:Math.max(0,(P.psnCd||0)/1)}]);
   pl.forEach(([id,o],k)=>{const y=py+k*step;buttons.push({id,x:px,y,r:pr});drawBtn(px,y,pr,o)})}
  drawMini(VW-16-96,14,96);buttons.push({id:'char',x:VW-30,y:134,r:17},{id:'pause',x:VW-76,y:134,r:17});
  for(const [b,t] of [[buttons[buttons.length-2],'C'],[buttons[buttons.length-1],'II']]){g.fillStyle='rgba(12,8,6,.8)';g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill();g.strokeStyle='#8a6a44';g.lineWidth=1.5;g.stroke();shadowText(t,b.x,b.y+4,`600 12px ${FD}`,'#e9dcc0','center')}
  if(joy.id!==null){g.strokeStyle='rgba(233,220,192,.35)';g.lineWidth=2;g.beginPath();g.arc(joy.ox,joy.oy,48,0,7);g.stroke();g.fillStyle='rgba(233,220,192,.3)';g.beginPath();g.arc(joy.ox+joy.dx*48,joy.oy+joy.dy*48,20,0,7);g.fill()}
 }
 // target / boss bar
 let tg=boss&&!boss.dead&&boss.aggro?boss:P.target&&!P.target.dead?P.target:null;
 if(!tg&&!touchMode){const w=toWorld(mouse.sx,mouse.sy);tg=enemies.find(e=>!e.dead&&Math.hypot(e.x-w.x,e.y-w.y)<e.r+8)||null}
 if(tg){const w=Math.min(360,VW-32),x=(VW-w)/2,y=wide?14:78;bar(x,y,w,12,tg.hp/tg.hpMax,tg.boss?'#e0402a':tg.elite?'#6f9cff':'#c0302a','#4a0f0f');shadowText(tg.name,VW/2,y-3,`600 13px ${FD}`,tg.elite?'#8fb4ff':tg.boss?'#ff8a6a':'#e9dcc0','center')}
 // messages
 let my=wide?60:104;for(const m of msgs){g.globalAlpha=Math.min(1,m.life);shadowText(m.t,VW/2,my,`400 ${wide?15:13}px ${FB}`,m.c,'center');my+=wide?19:17}g.globalAlpha=1;
 if(banner.t>0){g.globalAlpha=Math.min(1,banner.t,(3.2-banner.t)*2);shadowText(banner.txt,VW/2,VH*.32,`700 ${Math.round(clamp(Math.min(VW/12,VW*1.5/banner.txt.length),16,44))}px ${FD}`,'#e8742c','center');shadowText(banner.sub,VW/2,VH*.32+30,`italic 400 18px ${FB}`,'#e9dcc0','center');g.globalAlpha=1}
 if(stairs.active&&dist(stairs,P)<260&&banner.t<=0){shadowText((lvl<LV?'The stairs lead deeper':'This portal leads back to camp'),VW/2,VH*.6,`italic 400 14px ${FB}`,'#c7b3ff','center')}
 if(P.hitT>0){const gr=g.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.35,VW/2,VH/2,Math.max(VW,VH)*.7);gr.addColorStop(0,'rgba(160,0,0,0)');gr.addColorStop(1,`rgba(160,0,0,${P.hitT*1.4})`);g.fillStyle=gr;g.fillRect(0,0,VW,VH)}
 if(!dun){campHUD();spotHint()}if(menu)menuHUD();if(showChar)drawChar();
 if(paused){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,0,VW,VH);buttons.push({id:'setg',x:VW/2,y:VH/2+78,w:190,h:42});g.fillStyle='#2a1d14';g.fillRect(VW/2-95,VH/2+57,190,42);g.strokeStyle='#8a6a44';g.lineWidth=1.5;g.strokeRect(VW/2-94.5,VH/2+57.5,189,41);shadowText('Settings / Sound',VW/2,VH/2+84,`600 14px ${FB}`,'#e9dcc0','center');shadowText('Paused',VW/2,VH/2,`700 36px ${FD}`,'#e8742c','center');shadowText(touchMode?'Tap to resume':'Press Esc or click to resume',VW/2,VH/2+30,`italic 400 16px ${FB}`,'#e9dcc0','center')}
}
function drawChar(){
 const cmp=touchMode||VW<680;let w=Math.min(430,VW-24),x=(VW-w)/2,y=Math.max(12,VH*.08),h=Math.min(VH-24,420);
 /* phone layouts: keep the C / pause buttons (top right, y~134) uncovered */
 if(cmp&&VH>=520){y=134+17+10;h=Math.min(VH-y-10,420)}else if(cmp){w=Math.min(430,VW-120);x=12;y=12;h=VH-24}
 g.fillStyle='rgba(14,9,7,.94)';g.fillRect(x,y,w,h);g.strokeStyle='#8a6a44';g.lineWidth=2;g.strokeRect(x,y,w,h);
 shadowText(`${P.c.name}, ${P.c.role}`,x+16,y+28,`700 18px ${FD}`,'#e8742c');
 const st=[['Level',P.lvl],['Damage',Math.round(dmgNow())],['Armor',Math.round(armorNow())],['Life',P.hpMax],[P.c.res,P.mpMax],['Crit',Math.round(critNow()*100)+'%'],['Speed',Math.round(speedNow())],['Leech',P.g.leech+'%']];
 st.forEach((s,i)=>{const cx=x+16+(i%4)*((w-32)/4),cy=y+58+Math.floor(i/4)*34;shadowText(s[0],cx,cy,`400 12px ${FB}`,'#9b8a6e');shadowText(String(s[1]),cx,cy+16,`600 15px ${FD}`,'#e9dcc0')});
 let yy=y+140;for(const sl of SLOTS){const it=P.gear[sl];shadowText(sl.toUpperCase(),x+16,yy,`600 11px ${FD}`,'#9b8a6e');
  if(it){shadowText(it.name,x+16,yy+17,`600 14px ${FB}`,itCol(it));const t=[(it.s.dmg?`${it.s.dmg} dmg`:''),(it.s.armor?`${it.s.armor} armor`:''),...it.lines].filter(Boolean).join(' · ');g.font=`400 12px ${FB}`;shadowText(t,x+16,yy+33,`400 12px ${FB}`,'#bfae8a')}else shadowText('Empty',x+16,yy+17,`italic 400 14px ${FB}`,'#5b4332');yy+=54}
 buttons.push({id:'char',x:x+w-22,y:y+22,r:16});g.strokeStyle='#8a6a44';g.lineWidth=1.5;g.beginPath();g.arc(x+w-22,y+22,15,0,7);g.stroke();g.strokeStyle='#e9dcc0';g.lineWidth=2;g.beginPath();g.moveTo(x+w-28,y+16);g.lineTo(x+w-16,y+28);g.moveTo(x+w-16,y+16);g.lineTo(x+w-28,y+28);g.stroke();
 shadowText(touchMode?'Tap C or X to close':'Press C to close',x+w-14,y+h-12,`italic 400 12px ${FB}`,'#9b8a6e','right')}
