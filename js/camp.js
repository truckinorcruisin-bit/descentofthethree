'use strict';
/* Camp hub: Feckard Dain's camp, the five dungeon gates, the shop, and travel between areas. */
let shopTab='buy',shopFrom='npc',shopPos=null,shopAsk=null,shopOpen=false,shopStock=null,gateMsgT=0,lore='';
const NPC={x:0,y:0},ROMAN=['I','II','III','IV','V'];
let CAMPFIRE={x:0,y:0},GATES=[];const ARENA={x:0,y:0};
const LORE=['Five gates, and nothing kind behind any of them. Start with the mire.','Slay the guardian at the bottom and the next gate will unseal.','The deeper you go, the less the dead care about your feelings.','Buy a potion or two. I would rather sell you one than bury you.','The cold gate took my apprentice. I still hear the wind at night.'];

function travel(fn){if(!fadeDir){goFn=fn;fadeDir=1}}
let SAVED={}; // levels you left through the camp portal, kept so you can resume them
function stash(){if(!dun)return;P.prog[dun]=lvl;SAVED[dun+'.'+lvl]={map,expl,rooms,enemies:enemies.filter(e=>!e.dead),items,props,torches,stairs,boss,upS}}
function enter(d,l){dun=d;lvl=l;if(d&&P.hc)P.deep=Math.max(P.deep||0,(d-1)*LV+l);depth=d?(d-1)*5+Math.ceil(l*5/3):0;arenaOn=false;if(d){P.maxD=Math.max(P.maxD||1,depth);P.prog[d]=l}shopOpen=false;menu=null;
 const s=d&&SAVED[d+'.'+l];
 if(s){delete SAVED[d+'.'+l];({map,expl,rooms,enemies,items,props,torches,stairs,boss,upS}=s);minions.forEach(m=>m.dead=true);minions=[];projs=[];haz=[];areas=[];parts=[];floats=[];rings=[];bolts=[];pfTile=-1;TH=DUN[d-1];
  if(!upS||!stairs){genLevel();return}P.x=upS.x+T*2;P.y=upS.y;P.sx=P.x;P.sy=P.y;P.moveTo=null;P.target=null;P.inv=1.5;banner={t:3.2,txt:TH.n+' - Level '+l,sub:'You return to where you left off'};if(!stairs||map[Math.floor(stairs.y/T)*MW+Math.floor(stairs.x/T)]!==0||!upS){genLevel();return}updFlow();cam.x=P.x;cam.y=P.y;return}
 genLevel();if(!d){P.hp=P.hpMax;P.mp=P.mpMax;shopStock=null}}

function genCamp(){
 map=new Uint8Array(MW*MH).fill(1);expl=new Uint8Array(MW*MH).fill(1);rooms=[];enemies=[];props=[];items=[];
 for(let j=20;j<=44;j++)for(let i=10;i<=53;i++)map[j*MW+i]=0;
 for(let i=12;i<=52;i+=4)torches.push({x:i*T+T/2,y:19*T+T*.6,ph:i});
 CAMPFIRE={x:32*T+T/2,y:35*T};NPC.x=CAMPFIRE.x-130;NPC.y=CAMPFIRE.y+10;
 ARENA.x=32*T+T/2;ARENA.y=29*T;GATES=DUN.map((d,i)=>({i,x:(14+i*9)*T+T/2,y:23*T+T/2}));buildSpots();
 P.x=CAMPFIRE.x;P.y=CAMPFIRE.y+90;P.sx=P.x;P.sy=P.y;P.moveTo=null;P.target=null;
 stairs={x:-9999,y:-9999,active:false};boss=null;
 banner={t:3.2,txt:"Feckard's Camp",sub:'Rest here. Five gates wait.'};
 updFlow();cam.x=P.x;cam.y=P.y}

function campUpdate(dt){gateMsgT-=dt;
 if(P.beat&&Math.hypot(ARENA.x-P.x,ARENA.y-P.y)<34&&!fadeDir)travel(()=>arenaStart());
 for(const gt of GATES)if(Math.hypot(gt.x-P.x,gt.y-P.y)<34&&!fadeDir){
  if(gt.i<P.unlocked)travel(()=>enter(gt.i+1,P.prog[gt.i+1]||1));
  else if(gateMsgT<=0){gateMsgT=3;msg(`The gate is sealed. Defeat the guardian of ${DUN[gt.i-1].n} first.`,'#ff9a6a')}}
 if(shopOpen&&dist(P,shopPos||NPC)>230)shopOpen=false;if(menu&&menu.spot&&dist(P,menu.spot)>260)menu=null}

function campLight(){
 if(arenaOn)for(const [x,y] of [[23,24],[41,24],[23,42],[41,42],[32,33]])light(x*T,y*T,300,.6);
 if(!dun){if(P.beat)light(ARENA.x,ARENA.y,130,.9);for(const s of SPOTS)light(s.x,s.y,spotOpen(s)?140:70,spotOpen(s)?.8:.4);light(CAMPFIRE.x,CAMPFIRE.y,380,1);for(const gt of GATES)light(gt.x,gt.y,130,gt.i<P.unlocked?.9:.4)}
 else if(upS)light(upS.x,upS.y,90,.7)}

function drawUp(){if(!upS)return;g.save();g.translate(upS.x,upS.y);g.fillStyle='#0c1220';g.beginPath();g.ellipse(0,0,20,13,0,0,7);g.fill();
 g.strokeStyle='rgba(140,190,255,.75)';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,0,18-i*5,11-i*3,time*(i%2?1:-1),0,4.2);g.stroke()}
 g.textAlign='center';g.font=`600 10px ${FD}`;g.fillStyle='#bcd8ff';g.fillText('Camp',0,-18);g.restore()}

function drawCamp(){
 const f=CAMPFIRE,fl=Math.sin(time*12)*2;
 g.fillStyle='rgba(70,48,28,.45)';g.beginPath();g.ellipse(f.x,f.y+8,90,42,0,0,7);g.fill();
 for(const [tx,ty,c] of [[f.x-215,f.y-10,'#5a4a36'],[f.x+225,f.y+10,'#4a3a2c']]){
  g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(tx,ty+24,52,14,0,0,7);g.fill();
  g.fillStyle=c;g.beginPath();g.moveTo(tx-48,ty+24);g.lineTo(tx,ty-40);g.lineTo(tx+48,ty+24);g.closePath();g.fill();
  g.fillStyle='#1a1410';g.beginPath();g.moveTo(tx-12,ty+24);g.lineTo(tx,ty-4);g.lineTo(tx+12,ty+24);g.closePath();g.fill()}
 g.fillStyle='#4a4038';for(let i=0;i<9;i++){const a=i*.698;g.beginPath();g.arc(f.x+Math.cos(a)*22,f.y+8+Math.sin(a)*10,4,0,7);g.fill()}
 g.strokeStyle='#5a3a20';g.lineWidth=5;g.beginPath();g.moveTo(f.x-15,f.y+8);g.lineTo(f.x+15,f.y-2);g.moveTo(f.x-15,f.y-2);g.lineTo(f.x+15,f.y+8);g.stroke();
 g.shadowColor='#ff8a2a';g.shadowBlur=26;g.fillStyle='#ff9a30';g.beginPath();g.ellipse(f.x,f.y-8,9,16+fl,0,0,7);g.fill();
 g.fillStyle='#ffe080';g.beginPath();g.ellipse(f.x,f.y-4,5,9+fl*.5,0,0,7);g.fill();g.shadowBlur=0;
 g.textAlign='center';
 for(const gt of GATES){const d=DUN[gt.i],open=gt.i<P.unlocked,x=gt.x,y=gt.y,p=.6+.4*Math.sin(time*2+gt.i);
  g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(x,y+18,40,10,0,0,7);g.fill();
  g.fillStyle=open?d.col:'#120e0c';g.globalAlpha=open?.3+.25*p:1;g.fillRect(x-22,y-48,44,66);g.globalAlpha=1;
  if(open){g.shadowColor=d.col;g.shadowBlur=18;g.fillStyle=d.col;g.globalAlpha=.55*p;g.beginPath();g.ellipse(x,y-14,14,30,0,0,7);g.fill();g.globalAlpha=1;g.shadowBlur=0}
  else{g.strokeStyle='#6a5a4a';g.lineWidth=3;g.beginPath();g.moveTo(x-20,y-40);g.lineTo(x+20,y+10);g.moveTo(x+20,y-40);g.lineTo(x-20,y+10);g.stroke()}
  g.fillStyle='#4a3e34';g.fillRect(x-30,y-54,12,74);g.fillRect(x+18,y-54,12,74);g.fillRect(x-32,y-66,64,16);
  g.fillStyle='#5a4c40';g.fillRect(x-30,y-54,4,74);g.fillRect(x-32,y-66,64,4);
  g.font=`700 12px ${FD}`;g.fillStyle=open?'#e9dcc0':'#7a6a5a';g.fillText(ROMAN[gt.i],x,y-53);
  g.font=`600 12px ${FD}`;g.fillStyle=open?d.col:'#7a6a5a';g.fillText(d.n,x,y+36);
  if(!open){g.font=`italic 400 11px ${FB}`;g.fillStyle='#7a6a5a';g.fillText('Sealed',x,y+50)}}
 const n=NPC;drawFeckard(n.x,n.y+11,P.x<n.x?-1:1);
 g.font=`600 12px ${FD}`;g.fillStyle='#ffd24a';g.fillText('Feckard Dain',n.x,n.y-54);drawSpots()}

/* ---------- shop ---------- */
function stockShop(){shopStock=[];const d=(P.maxD||1)+1;for(let i=0;i<5;i++){const it=genItem(d,.05,1);shopStock.push({it,price:Math.round(20+score(it)*3.2)})}}
function campTalk(){if(dun||P.dead)return;if(menu){closeMenu();return}
 const s=nearSpot(100),dn=dist(P,NPC);if(s&&(dn>170||dist(P,s)<dn)){spotUse(s);return}
 if(dn<170){if(shopOpen&&shopFrom==='forge'){shopOpen=false;return}shopOpen=!shopOpen;if(shopOpen){shopFrom='npc';shopPos=NPC;shopTab='buy';if(!shopStock)stockShop();lore=pick(LORE)}}else msg('Walk closer to a person or place in camp.','#9b8a6e')}
function npcTap(sx,sy){const w=toWorld(sx,sy);if(Math.hypot(w.x-NPC.x,w.y-NPC.y+6)<36){campTalk();return true}
 for(const s of SPOTS)if(Math.hypot(w.x-s.x,w.y-s.y+14)<48){if(dist(P,s)<130)spotUse(s);else msg('Walk closer.','#9b8a6e');return true}return false}
const potPrice=()=>25+P.lvl*3;
function shopBuy(s){P.gold-=s.price;s.sold=true;const old=P.gear[s.it.slot];if(old&&old.crafted)vaultPut(old);else if(old)P.gold+=Math.round(5+score(old)*.8);
 P.gear[s.it.slot]=s.it;recalc();msg(`Bought ${s.it.name}`,RAR[s.it.rar].c);sfx('pick')}
function shopClick(id){
 if(id==='shopblk')return;
 if(id==='shopno'){shopAsk=null;return}
 if(id==='shopyes'){const s=shopStock&&shopStock[shopAsk];shopAsk=null;if(!s||s.sold)return;if(P.gold<s.price){msg('Not enough gold','#ff9a6a');return}shopBuy(s);return}
 if(id==='shopx'){shopAsk=null;fgAsk=false;shopOpen=false;return}
 if(id==='shophp'||id==='shopmp'){if((id==='shophp'?P.hpPot:P.mpPot)>=potMax()){msg('You can only carry '+potMax()+' of each potion','#ff9a6a');return}if(P.gold<potPrice()){msg('Not enough gold','#ff9a6a');return}P.gold-=potPrice();if(id==='shophp')P.hpPot++;else P.mpPot++;sfx('pick');return}
 const s=shopStock&&shopStock[+id.slice(4)];if(!s||s.sold)return;if(P.gold<s.price){msg('Not enough gold','#ff9a6a');return}
 if(P.gear[s.it.slot])shopAsk=+id.slice(4);else shopBuy(s)}
function fit(t,w){let s=t;while(g.measureText(s).width>w&&s.length>4)s=s.slice(0,-2);return s===t?t:s+'...'}
function campHUD(){
 if(!shopOpen){voiceStop();shopAsk=null;shopTab='buy';fgAsk=false;if(dist(P,NPC)<170&&!P.dead)shadowText(touchMode?'Tap Feckard to trade':'Press F or click Feckard to trade',VW/2,VH*.7,`italic 400 15px ${FB}`,'#e9dcc0','center');return}
 if(shopTab!=='talk')voiceStop();
 if(shopTab==='craft'){forgeHUD();return}
 if(shopTab==='talk'){talkHUD();return}
 const w=Math.min(470,VW-16),x=(VW-w)/2,rh=clamp((VH-170)/7.2,30,46),h=84+rh*7+8,y=Math.max(6,(VH-h-(touchMode?0:84))/2);
 g.fillStyle='rgba(14,9,7,.96)';g.fillRect(x,y,w,h);g.strokeStyle='#8a6a44';g.lineWidth=2;g.strokeRect(x,y,w,h);
 shadowText('Feckard Dain',x+14,y+26,`700 17px ${FD}`,'#ffd24a');shadowText(`${P.gold} gold`,x+w-44,y+26,`600 14px ${FD}`,'#e8c24a','right');
 buttons.push({id:'shopx',x:x+w-18,y:y+18,r:13});g.strokeStyle='#8a6a44';g.lineWidth=1.5;g.beginPath();g.arc(x+w-18,y+18,13,0,7);g.stroke();shadowText('X',x+w-18,y+23,`600 13px ${FD}`,'#e9dcc0','center');fgBtn('fg:talk',x+166,y+20,52,24,'Talk','#ffd24a',true);
 g.font=`italic 400 13px ${FB}`;const m=lore.length>46?lore.indexOf(' ',lore.length>>1):-1,l1=m>0?lore.slice(0,m):lore,l2=m>0?lore.slice(m+1):'';
 shadowText(l1,x+14,y+47,`italic 400 13px ${FB}`,'#bfae8a');if(l2)shadowText(l2,x+14,y+62,`italic 400 13px ${FB}`,'#bfae8a');
 const rows=[{id:'shophp',n:'Health Potion',sub:'Restores 45% of your life',pr:potPrice()},{id:'shopmp',n:`${P.c.res} Potion`,sub:`Restores half your ${P.c.res.toLowerCase()}`,pr:potPrice()}];
 shopStock.forEach((s,i)=>rows.push({id:'shop'+i,s,pr:s.price}));
 rows.forEach((r,i)=>{const cy=y+76+rh*(i+.5),rx=x+8,rw=w-16,ok=P.gold>=r.pr&&!(r.s&&r.s.sold);
  buttons.push({id:r.id,x:x+w/2,y:cy,w:rw,h:rh-4});g.fillStyle=ok?'#241a13':'#17110e';g.fillRect(rx,cy-rh/2+2,rw,rh-4);g.strokeStyle=r.s&&!r.s.sold?RAR[r.s.it.rar].c:'#3a2a20';g.lineWidth=1;g.strokeRect(rx+.5,cy-rh/2+2.5,rw-1,rh-5);
  g.globalAlpha=r.s&&r.s.sold?.4:1;
  if(!r.s){g.font=`600 14px ${FB}`;shadowText(r.n,rx+10,cy-1,`600 14px ${FB}`,'#e9dcc0');g.font=`400 11px ${FB}`;shadowText(r.sub,rx+10,cy+12,`400 11px ${FB}`,'#9b8a6e')}
  else{const it=r.s.it,d=score(it)-score(P.gear[it.slot]),pre=`${d>=0?'+':''}${Math.round(d)} power  `;
   g.font=`600 14px ${FB}`;shadowText(fit(it.name,rw-90),rx+10,cy-1,`600 14px ${FB}`,RAR[it.rar].c);
   g.font=`400 11px ${FB}`;shadowText(pre,rx+10,cy+12,`400 11px ${FB}`,d>=0?'#8fd86a':'#e07a6a');const pw=g.measureText(pre).width;
   const t=[(it.s.dmg?`${it.s.dmg} dmg`:''),(it.s.armor?`${it.s.armor} armor`:''),...it.lines].filter(Boolean).join(' - ');g.font=`400 11px ${FB}`;shadowText(fit(t,rw-90-pw),rx+10+pw,cy+12,`400 11px ${FB}`,'#9b8a6e')}
  shadowText(r.s&&r.s.sold?'Sold':`${r.pr}g`,rx+rw-10,cy+5,`600 14px ${FD}`,ok?'#e8c24a':'#7a6a5a','right');g.globalAlpha=1});
 shadowText('Gear you buy replaces your current piece, which Feckard buys back.',x+w/2,y+h-8,`italic 400 11px ${FB}`,'#7a6a5a','center');
 if(shopAsk!==null)shopConfirm()}
function shopConfirm(){
 const s=shopStock[shopAsk];if(!s){shopAsk=null;return}
 const it=s.it,old=P.gear[it.slot];if(!old){shopAsk=null;return}
 const w=Math.min(400,VW-24),h=232,x=(VW-w)/2,y=Math.max(10,(VH-h)/2);
 buttons.push({id:'shopblk',x:VW/2,y:VH/2,w:VW*2,h:VH*2});
 g.fillStyle='rgba(0,0,0,.62)';g.fillRect(0,0,VW,VH);
 g.fillStyle='rgba(18,12,9,.98)';g.fillRect(x,y,w,h);g.strokeStyle='#8a6a44';g.lineWidth=2;g.strokeRect(x,y,w,h);
 const cx=x+w/2,dn=RAR[it.rar].m<RAR[old.rar].m,d=Math.round(score(it)-score(old)),bb=Math.round(5+score(old)*.8);
 shadowText('Replace your '+it.slot+'?',cx,y+28,`700 17px ${FD}`,'#e8742c','center');
 shadowText('Buying',cx,y+54,`italic 400 12px ${FB}`,'#9b8a6e','center');
 g.font=`700 16px ${FB}`;shadowText(fit(it.name+' ('+RAR[it.rar].n+')',w-24),cx,y+74,`700 16px ${FB}`,RAR[it.rar].c,'center');
 shadowText('will replace your current',cx,y+98,`italic 400 12px ${FB}`,'#9b8a6e','center');
 g.font=`700 16px ${FB}`;shadowText(fit(old.name+' ('+itRar(old)+')',w-24),cx,y+118,`700 16px ${FB}`,itCol(old),'center');
 shadowText(`${d>=0?'+':''}${d} power  -  costs ${s.price}g${old.crafted?'':', Feckard pays '+bb+'g for yours'}`,cx,y+142,`400 12px ${FB}`,d>=0?'#8fd86a':'#e07a6a','center');
 if(dn)shadowText('Warning: this is a LOWER rarity than what you wear!',cx,y+158,`700 12px ${FB}`,'#ff6a5a','center');
 if(old.crafted)shadowText('Note: your CRAFTED item goes to storage at the forge.',cx,y+174,`700 12px ${FB}`,'#5fe05f','center');
 const bw=(w-48)/2,by=y+h-30;
 buttons.push({id:'shopyes',x:x+16+bw/2,y:by,w:bw,h:36},{id:'shopno',x:x+w-16-bw/2,y:by,w:bw,h:36});
 g.fillStyle=dn?'#5a1a14':'#2a4a1c';g.fillRect(x+16,by-18,bw,36);g.strokeStyle=dn?'#ff6a5a':'#8fd86a';g.lineWidth=1.5;g.strokeRect(x+16,by-18,bw,36);
 g.fillStyle='#2a1c14';g.fillRect(x+w-16-bw,by-18,bw,36);g.strokeStyle='#8a6a44';g.strokeRect(x+w-16-bw,by-18,bw,36);
 shadowText('Yes, buy',x+16+bw/2,by+5,`700 14px ${FD}`,'#e9dcc0','center');shadowText('No, keep mine',x+w-16-bw/2,by+5,`700 14px ${FD}`,'#e9dcc0','center')}
