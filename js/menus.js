'use strict';
/* Camp areas: six spots that look abandoned until their act is cleared, plus the small menu screen they share.
   Each spot's act (0-4) is the act that unlocks it. Edit the foreshadowing text in buildSpots(). */
let menu=null;const SPOTS=[];
function buildSpots(){SPOTS.length=0;const at=(x,y)=>({x:x*T+T/2,y:y*T+T/2});
 const S=(o,x,y)=>SPOTS.push(Object.assign(o,at(x,y)));
 S({id:'alch',act:0,name:'Marlow the Alchemist',empty:"Alchemist's bench",c:'#9bd47a',txt:['Dusty bottles line a warped bench. Something dark has dried at the bottom of a cracked flask. Whoever worked here left in a hurry... or was taken.','Every bottle is labelled in a neat, patient hand. The last label reads only: "For the water."']},13,31);
 S({id:'den',act:1,name:'The Den',empty:'Empty nest',c:'#d9a84a',txt:['A nest of old straw and a few gnawed bones. The straw is pressed into the shape of something large that slept here once. It is not warm.','Three shallow hollows in the straw, each about the size of an egg. Sand sifts from nowhere and fills them in.']},13,40);
 S({id:'forge',act:2,name:'Brunna the Forge Master',empty:'Cold forge',c:'#ff7a2a',txt:['A cold anvil sits beneath a rusted bellows. The hammer lies where it was dropped. Cinders drift in a draught that comes from nowhere.','The anvil bears a maker\'s mark you do not recognise, scratched over again and again. As if someone wanted the world to remember her name.']},51,31);
 S({id:'runes',act:3,name:'Tamsin the Rune-Keeper',empty:'Empty table',c:'#8fd8ff',txt:['A stone table carved with strange runes that no longer glow. Frost clings to its legs even beside the fire. It has not been used in a very long time.','Two stools, one worn smooth and one barely touched. Whoever sat on the second one never finished learning.']},51,40);
 S({id:'seal',act:0,name:'The Seal Stone',empty:'Dim stone',c:'#e8c24a',txt:['A ring of old stones around a hollow socket. Five notches cut into its face, all dull. The fire\'s glow seems to bend toward it.','The stone is faintly warm, as if something beneath it is breathing very slowly.']},41,42);
 S({id:'obelisk',act:4,name:'The Star Obelisk',empty:'Cracked obelisk',c:'#c07aff',txt:['A tall black obelisk, split by a long crack and threaded with the ghost of starlight. It hums when no one is listening.','You feel, very faintly, that the sky above it is looking back.']},23,42)}
const spotOpen=s=>acted(s.act);
function nearSpot(r){let b=null,bd=r||110;for(const s of SPOTS){const d=dist(P,s);if(d<bd){bd=d;b=s}}return b}
function openMenu(m){menu=m;shopOpen=false;sfx('pick')}
const closeMenu=()=>{menu=null};
function spotUse(s){if(!spotOpen(s)){const i=(s.n=((s.n||0)+1))%s.txt.length;openMenu({title:s.empty,lines:()=>[s.txt[i]],rows:()=>[{l:'Step back',fn:closeMenu}],spot:s});return}
 ({alch:alchMenu,den:denMenu,forge:forgeOpen,runes:runesMenu,seal:sealMenu,obelisk:nmMenu})[s.id](s)}
function spotHint(){if(shopOpen||menu||P.dead)return;const s=nearSpot();if(!s)return;
 shadowText(`${touchMode?'Tap':'Press F to'} ${spotOpen(s)?'speak with':'investigate'} ${spotOpen(s)?s.name.replace(/^The /,'the '):'the '+s.empty.toLowerCase()}`.replace('Tap speak','Tap to speak').replace('Tap investigate','Tap to investigate'),VW/2,VH*.7-26,`italic 400 15px ${FB}`,'#e9dcc0','center')}
function menuHUD(){const m=menu;if(!m)return;const w=Math.min(460,VW-16),fs=`italic 400 14px ${FB}`,lines=[].concat(...m.lines().map(t=>wrapLines(t,w-40,fs))),rows=m.rows(),
 sf=`400 12px ${FB}`,lay=rows.map(r=>{g.font=`600 13px ${FB}`;const lw=r.l?g.measureText(r.l).width:0;g.font=sf;const sw=r.s?g.measureText(r.s).width:0;if(!r.s||lw+sw+44<w-24)return{n:0,h:44};const sl=wrapLines(r.s,w-52,sf);return{n:sl.length,sl,h:30+sl.length*15+8}}),tot=lay.reduce((a,l)=>a+l.h,0),
 h=Math.min(VH-12,60+lines.length*20+14+tot+8),x=(VW-w)/2,y=Math.max(6,(VH-h-(touchMode?0:60))/2);
 buttons.push({id:'mn:blk',x:VW/2,y:VH/2,w:VW*2,h:VH*2});
 g.fillStyle='rgba(14,9,7,.97)';g.fillRect(x,y,w,h);g.strokeStyle='#8a6a44';g.lineWidth=2;g.strokeRect(x,y,w,h);
 shadowText(fit(m.title,w-70),x+16,y+28,`700 17px ${FD}`,m.col||'#ffd24a');
 buttons.push({id:'mn:x',x:x+w-18,y:y+18,r:13});g.strokeStyle='#8a6a44';g.lineWidth=1.5;g.beginPath();g.arc(x+w-18,y+18,13,0,7);g.stroke();shadowText('X',x+w-18,y+23,`600 13px ${FD}`,'#e9dcc0','center');
 lines.forEach((ln,i)=>shadowText(ln,x+20,y+60+i*20,fs,'#d8cdb0'));
 const y0=y+60+lines.length*20+14;
 let yy=y0;rows.forEach((r,i)=>{const L=lay[i],bh=L.h-6,cy=yy+bh/2,on=r.on!==false;buttons.push({id:'mn:'+i,x:x+w/2,y:cy,w:w-24,h:bh});
  g.fillStyle=on?'#2a1d14':'#17110e';g.fillRect(x+12,cy-bh/2,w-24,bh);g.strokeStyle=on?(r.c||'#8a6a44'):'#3a2a20';g.lineWidth=1.5;g.strokeRect(x+12.5,cy-bh/2+.5,w-25,bh-1);
  const lc=on?(r.c||'#e9dcc0'):'#7a6a5a';
  if(L.n){shadowText(fit(r.l,w-50),x+22,cy-bh/2+19,`600 13px ${FB}`,lc);L.sl.forEach((s,j)=>shadowText(s,x+22,cy-bh/2+36+j*15,sf,'#bfae8a'))}
  else{shadowText(fit(r.l,w-(r.s?150:50)),x+22,cy+5,`600 13px ${FB}`,lc);if(r.s)shadowText(r.s,x+w-22,cy+5,sf,'#bfae8a','right')}
  yy+=L.h})}
function menuClick(id){const m=menu;if(!m)return;const k=id.slice(3);if(k==='blk')return;if(k==='x'){closeMenu();return}
 const r=m.rows()[+k];if(!r)return;if(r.on===false){msg(r.why||'Not available','#ff9a6a');return}r.fn()}
/* ---- Marlow: alchemist ---- */
function alchMenu(s){const buy=(n,get,set,pr,label)=>({l:`${label}`,s:`${get()}/${potMax()}  -  ${pr}g`,c:'#9bd47a',on:P.gold>=pr&&get()<potMax(),why:get()>=potMax()?'Your belt is full':'Not enough gold',fn:()=>{P.gold-=pr;set(get()+1);msg(`Bought: ${label}`,'#9bd47a');sfx('pick')}});
 openMenu({title:s.name,col:s.c,spot:s,lines:()=>['"A bottle for every ailment, dear. And a few for your enemies."',`Your belt holds ${potMax()} of each. Marlow sells potions a little cheaper than Feckard.`],
  rows:()=>[buy(0,()=>P.hpPot,v=>P.hpPot=v,Math.round(potPrice()*.75),'Health potion'),buy(0,()=>P.mpPot,v=>P.mpPot=v,Math.round(potPrice()*.75),P.c.res+' potion'),
   buy(0,()=>P.psnPot||0,v=>P.psnPot=v,40+P.lvl*2,'Poison flask (throw with R)'),{l:'Leave',fn:closeMenu}]})}
/* ---- the Den: pet ---- */
function denMenu(s){if(P.pet){const pt=PETS[P.pet];openMenu({title:'Your '+pt.n,col:pt.c,spot:s,lines:()=>[`${PETSTAGE[petStage()]} ${pt.n}. ${pt.d}`,'It grows into an adult after the Frostbound Deep and becomes mythic after the Black Cathedral.'],rows:()=>[{l:'Leave',fn:closeMenu}]});return}
 openMenu({title:'The Den',col:s.c,spot:s,lines:()=>['Three eggs lie in the straw, and one is awake. You may take only one companion, and the choice is forever.'],
  rows:()=>Object.keys(PETS).map(k=>({l:PETS[k].n,s:PETS[k].d.split('.')[0]+'.',c:PETS[k].c,fn:()=>petConfirm(k,s)})).concat([{l:'Leave',fn:closeMenu}])})}
function petConfirm(k,s){const pt=PETS[k];openMenu({title:`Choose the ${pt.n}?`,col:pt.c,spot:s,lines:()=>[pt.d,'You can never change this.'],rows:()=>[{l:`Yes, the ${pt.n} is mine`,c:pt.c,fn:()=>{P.pet=k;P.petCd=0;closeMenu();msg(`Your ${pt.n.toLowerCase()} joins you!`,pt.c);sfx('boom')}},{l:'No, let me think',fn:()=>denMenu(s)}]})}
/* ---- Brunna: the forge opens the crafting panel ---- */
function forgeOpen(s){shopOpen=true;shopTab='craft';shopFrom='forge';shopPos=s;fgAsk=false;sfx('pick')}
/* ---- Tamsin: runes ---- */
function runesMenu(s){openMenu({title:s.name,col:s.c,spot:s,lines:()=>['"You may carry only ONE rune, on one skill. Inscribing costs '+RUNECOST+' gold, and a new rune erases the old one."',(()=>{const i=(P.runes||[]).findIndex(Boolean),r=i>=0&&RUNES.find(q=>q.id===P.runes[i]);return r?`Current: ${r.n} on ${P.c.skills[i].n}.`:'Current: no rune.'})()],
 rows:()=>P.c.skills.map((sk,i)=>{const r=RUNES.find(q=>q.id===(P.runes||[])[i]);return {l:sk.n,s:r?r.n:'no rune',c:r?'#8fd8ff':null,fn:()=>runePick(i,s)}}).concat([{l:'Leave',fn:closeMenu}])})}
function runePick(i,s){const sk=P.c.skills[i];openMenu({title:'Inscribe: '+sk.n,col:s.c,spot:s,lines:()=>['Choose a rune for this skill. '+RUNECOST+' gold. Any rune you already carry will be erased.'],
 rows:()=>RUNES.map(r=>({l:r.n+((P.runes||[])[i]===r.id?'  (set)':''),s:r.d,c:'#8fd8ff',on:P.gold>=RUNECOST&&(P.runes||[])[i]!==r.id,why:'Not enough gold',fn:()=>{P.gold-=RUNECOST;P.runes=[null,null,null,null];P.runes[i]=r.id;msg(`${r.n} on ${sk.n}`,'#8fd8ff');sfx('pick');runesMenu(s)}}))
  .concat([{l:'Remove rune',on:!!(P.runes||[])[i],why:'Nothing to remove',fn:()=>{P.runes[i]=null;runesMenu(s)}},{l:'Back',fn:()=>runesMenu(s)}])})}
/* ---- Seal Stone: sigils ---- */
function sealMenu(s){openMenu({title:s.name,col:s.c,spot:s,lines:()=>['Each guardian you break leaves a sigil behind. Carry two at a time. Touch a sigil to carry it or set it down.',`Carrying ${(P.sig||[]).length}/2.`],
 rows:()=>SIGS.map((sg,i)=>{const on=(P.sig||[]).includes(i);return {l:(on?'[Carried] ':'')+sg.n,s:acted(i)?sg.d:'not yet claimed',c:acted(i)?sg.c:null,on:acted(i),why:'Defeat that act first',fn:()=>{P.sig=P.sig||[];if(on)P.sig=P.sig.filter(q=>q!==i);else{P.sig.push(i);if(P.sig.length>2)P.sig.shift()}recalc()}}}).concat([{l:'Leave',fn:closeMenu}])})}
/* ---- Star Obelisk: nightmare ---- */
function nmMenu(s){openMenu({title:s.name,col:s.c,spot:s,lines:()=>['The obelisk offers a harder world. In Nightmare, monsters have far more life and hit harder, but they give more experience and gold, and drop gear more often. The Arena is not affected.'],
 rows:()=>[{l:(P.nm?'':'[Active] ')+'Normal',c:'#d8cdb0',fn:()=>{P.nm=false;msg('Normal difficulty','#d8cdb0')}},{l:(P.nm?'[Active] ':'')+'Nightmare',s:'1.8x life, 1.35x damage',c:'#c07aff',fn:()=>{P.nm=true;msg('Nightmare awakens...','#c07aff');sfx('boom')}},{l:'Leave',fn:closeMenu}]})}
/* ---- drawing the six spots ---- */
function npcFig(x,y,robe,hair,fc,tool){g.save();g.translate(x,y);g.scale(fc*1.1,1.1);g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,0,10,4,0,0,7);g.fill();
 g.fillStyle=robe;g.beginPath();g.moveTo(-9,0);g.lineTo(9,0);g.lineTo(6,-26);g.lineTo(-6,-26);g.closePath();g.fill();g.fillStyle='#d8b090';g.beginPath();g.arc(0,-33,6,0,7);g.fill();
 g.fillStyle=hair;g.beginPath();g.arc(0,-35,6.3,Math.PI,0);g.fill();g.fillStyle='#000';g.fillRect(1,-34,1.5,1.5);g.strokeStyle=robe;g.lineWidth=3;g.beginPath();g.moveTo(-6,-24);g.lineTo(-11,-14);g.moveTo(6,-24);g.lineTo(11,-14);g.stroke();
 if(tool==='hammer'){g.strokeStyle='#5a3a20';g.lineWidth=2;g.beginPath();g.moveTo(11,-14);g.lineTo(15,-34);g.stroke();g.fillStyle='#8a8a92';g.fillRect(10,-38,10,6)}g.restore()}
function drawSpots(){g.textAlign='center';for(const s of SPOTS){const o=spotOpen(s),x=s.x,y=s.y,p=.65+.35*Math.sin(time*2.4+x);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+6,44,11,0,0,7);g.fill();
 if(s.id==='alch'){if(o)npcFig(x,y-14,'#4a6a7a','#c8c8d0',1);g.fillStyle=o?'#5a3e22':'#3a2c20';g.fillRect(x-34,y-12,68,12);g.fillRect(x-30,y,6,10);g.fillRect(x+24,y,6,10);
  for(let i=0;i<5;i++){const bx=x-26+i*13;g.fillStyle=o?['#6ad86a','#6ab8ff','#c07aff','#ffd24a','#ff6a6a'][i]:'#5a5448';if(o){g.shadowColor=g.fillStyle;g.shadowBlur=8}g.fillRect(bx-3,y-22,6,10);g.fillRect(bx-1.5,y-26,3,4);g.shadowBlur=0}
  if(!o){g.strokeStyle='rgba(180,180,170,.5)';g.lineWidth=1;g.beginPath();g.moveTo(x-34,y-12);g.lineTo(x-14,y-24);g.moveTo(x-34,y-12);g.lineTo(x-20,y-4);g.stroke()}}
 else if(s.id==='den'){g.fillStyle=o?'#7a6630':'#4a4224';g.beginPath();g.ellipse(x,y,40,17,0,0,7);g.fill();g.strokeStyle=o?'#b89a48':'#6a5e34';g.lineWidth=1.5;for(let i=0;i<12;i++){const a=i*.52;g.beginPath();g.moveTo(x+Math.cos(a)*30,y+Math.sin(a)*12);g.lineTo(x+Math.cos(a+.3)*38,y+Math.sin(a+.3)*15);g.stroke()}
  if(o&&!P.pet){for(let i=0;i<3;i++){g.fillStyle='#e8dcc0';g.shadowColor='#ffd24a';g.shadowBlur=10*p;g.beginPath();g.ellipse(x-14+i*14,y-4,6,8,0,0,7);g.fill();g.shadowBlur=0}}
  else if(o){const pt=PETS[P.pet];g.fillStyle=pt.c;g.globalAlpha=.5*p;g.beginPath();g.ellipse(x,y-2,22,10,0,0,7);g.fill();g.globalAlpha=1}
  else{g.fillStyle='#d8d2bc';g.fillRect(x-12,y-2,6,2);g.fillRect(x+8,y+2,8,2)}}
 else if(s.id==='forge'){if(o)npcFig(x-18,y-8,'#6a3a28','#2a1a10',-1,'hammer');g.fillStyle=o?'#4a4040':'#3a3636';g.fillRect(x+4,y-26,34,28);g.fillStyle=o?'#ff6a20':'#1a1614';if(o){g.shadowColor='#ff6a20';g.shadowBlur=22*p}g.fillRect(x+10,y-18,22,14);g.shadowBlur=0;
  g.fillStyle=o?'#6a6a74':'#4a4a50';g.fillRect(x-16,y-12,26,6);g.fillRect(x-10,y-6,14,8);g.beginPath();g.moveTo(x-16,y-12);g.lineTo(x-26,y-9);g.lineTo(x-16,y-7);g.fill();if(!o){g.fillStyle='#6a4a30';g.fillRect(x-14,y-10,6,2)}}
 else if(s.id==='runes'){if(o)npcFig(x,y-16,'#3a5a8a','#e8f0f8',1);g.fillStyle=o?'#6a7078':'#4a5058';g.fillRect(x-30,y-14,60,14);g.fillRect(x-26,y,6,9);g.fillRect(x+20,y,6,9);
  g.strokeStyle=o?`rgba(143,216,255,${.6+.4*p})`:'rgba(120,140,150,.5)';g.lineWidth=2;if(o){g.shadowColor='#8fd8ff';g.shadowBlur=10}for(let i=0;i<5;i++){const rx=x-22+i*11;g.beginPath();g.moveTo(rx,y-11);g.lineTo(rx+4,y-3);g.lineTo(rx+7,y-11);g.moveTo(rx+2,y-7);g.lineTo(rx+6,y-7);g.stroke()}g.shadowBlur=0}
 else if(s.id==='seal'){g.strokeStyle=o?'#e8c24a':'#5a5248';g.lineWidth=2;g.beginPath();g.ellipse(x,y,36,13,0,0,7);g.stroke();
  for(let i=0;i<5;i++){const a=i*1.2566-1.57,sx=x+Math.cos(a)*36,sy=y+Math.sin(a)*13,lit=acted(i);g.fillStyle='#4a443c';g.fillRect(sx-4,sy-14,8,16);g.fillStyle=lit?SIGS[i].c:'#2a2620';if(lit){g.shadowColor=SIGS[i].c;g.shadowBlur=10}g.fillRect(sx-1.5,sy-10,3,6);g.shadowBlur=0}
  g.fillStyle=o?'#e8c24a':'#2a2620';g.globalAlpha=o?.35+.3*p:1;g.beginPath();g.ellipse(x,y,13,5,0,0,7);g.fill();g.globalAlpha=1}
 else{g.fillStyle=o?'#16121e':'#0e0c12';g.beginPath();g.moveTo(x-12,y+4);g.lineTo(x-8,y-58);g.lineTo(x,y-70);g.lineTo(x+8,y-58);g.lineTo(x+12,y+4);g.closePath();g.fill();
  g.strokeStyle=o?`rgba(192,122,255,${.5+.5*p})`:'rgba(120,100,150,.4)';g.lineWidth=1.5;if(o){g.shadowColor='#c07aff';g.shadowBlur=14}g.beginPath();g.moveTo(x-2,y-66);g.lineTo(x+3,y-44);g.lineTo(x-4,y-28);g.lineTo(x+2,y-8);g.stroke();g.shadowBlur=0;
  g.fillStyle=o?'#fff':'#9a90b0';for(let i=0;i<4;i++){g.globalAlpha=o?.4+.6*Math.abs(Math.sin(time*2+i)):.3;g.fillRect(x-6+i*4,y-56+i*10,1.6,1.6)}g.globalAlpha=1}
 g.font=`600 12px ${FD}`;g.fillStyle=o?s.c:'#6a5e50';g.fillText(o?s.name.replace(/^The /,''):s.empty,x,y+30)}}
