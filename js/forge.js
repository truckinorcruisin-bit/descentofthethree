'use strict';
/* Feckard's Forge: forge a Unique item of a chosen type, then pay gold to add powers of your choice.
   Every price and number is in CRAFT / CAFF below. The item is edited in place while you wear it. */
const CRAFT={base:1000,attr:5000,reroll:5000,special:20000,respecial:10000,max:5,odds:[.6,.3,.1]};
const CAFF=[
 {k:'hp',n:'Life',v:[40,90,160],f:v=>`+${v} life`},
 {k:'mp',n:'Resource',v:[30,60,110],f:v=>`+${v} ${P.c.res.toLowerCase()}`},
 {k:'dmgPct',n:'Damage %',v:[8,15,25],f:v=>`+${v}% damage`},
 {k:'dmg',n:'Flat damage',v:[6,12,22],f:v=>`+${v} damage`},
 {k:'armor',n:'Armor',v:[15,30,55],f:v=>`+${v} armor`},
 {k:'crit',n:'Crit chance',v:[3,6,10],f:v=>`+${v}% crit`},
 {k:'move',n:'Move speed',v:[5,10,15],f:v=>`+${v}% move speed`},
 {k:'leech',n:'Life leech',v:[1,2,4],f:v=>`${v}% life leech`}];
const TIER=[{n:'Good',c:'#a8d88a'},{n:'Better',c:'#6fb8ff'},{n:'Best',c:'#ffb02a'}];
let fgSlot='weapon',fgAsk=false;
const fgNum=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const rollTier=()=>{const x=Math.random();return x<CRAFT.odds[0]?0:x<CRAFT.odds[0]+CRAFT.odds[1]?1:2};
const fgItem=()=>{const it=P.gear[fgSlot];return it&&it.crafted?it:null};
const CNAME={hp:'vitality',mp:'the arcane',dmgPct:'destruction',dmg:'carnage',armor:'warding',crit:'precision',move:'swiftness',leech:'thirst'};
function craftRebuild(it){const c=it.cr,s={},lines=[];let top=null;for(const a of c.attrs)if(!top||a.t>top.t)top=a;it.name=`${P.c.name}'s ${it.base.toLowerCase()} of ${top?CNAME[top.k]:'potential'}`;if(c.bk)s[c.bk]=c.bv;
 for(const a of c.attrs){const d=CAFF.find(x=>x.k===a.k),v=d.v[a.t];s[a.k]=(s[a.k]||0)+v;lines.push(d.f(v)+' ('+TIER[a.t].n+')')}
 if(c.sp)lines.push('On attack: '+SPELLS[c.sp].n);it.s=s;it.lines=lines;it.sp=c.sp||null;recalc()}
/* Crafted items you swap out are kept in the vault so you can reclaim them and keep adding powers. */
function vaultPut(it){(P.vault=P.vault||[]).push(it)}
const vaultFor=slot=>(P.vault||[]).filter(i=>i.slot===slot);
function vaultTake(i){const v=P.vault||[],it=v[i];if(!it)return;const old=P.gear[it.slot];v.splice(i,1);if(old){if(old.crafted)vaultPut(old);else P.gold+=Math.round(5+score(old)*.8)}P.gear[it.slot]=it;recalc();msg(`Reclaimed ${it.name}`,'#5fe05f');sfx('pick')}
function pay(n){if(P.gold<n){msg('Not enough gold','#ff9a6a');return false}P.gold-=n;return true}
function forgeNew(){const slot=fgSlot;if(!pay(CRAFT.base))return;const d=(P.maxD||1)+1,m=RAR[3].m,f={weapon:1,armor:1,helm:.5,boots:.4,ring:0}[slot];
 let bk=null,bv=0,base;if(slot==='weapon'){base=pick(P.c.weapons);bk='dmg';bv=Math.round((3+d*2.4)*m)}else{base=pick(BASES[slot]);if(f){bk='armor';bv=Math.round((4+d*2.2)*m*f)}}
 const it={slot,name:'',rar:3,s:{},lines:[],base,crafted:true,cr:{bk,bv,attrs:[],sp:null}},old=P.gear[slot];if(old&&old.crafted)vaultPut(old);else if(old)P.gold+=Math.round(5+score(old)*.8);
 P.gear[slot]=it;craftRebuild(it);msg(`Forged ${it.name}`,'#5fe05f');sfx('pick')}
function forgeClick(id){const p=id.split(':'),it=fgItem();
 if(p[1]==='blk')return;
 if(p[1]==='tab'){fgSlot=p[2];fgAsk=false;return}
 if(p[1]==='open'){shopTab='craft';return}
 if(p[1]==='talk'){talkOpen();return}
 if(p[1]==='voice'){voiceToggle();return}
 if(p[1]==='q'){talkQuest();return}
 if(p[1]==='l'){talkLife();return}
 if(p[1]==='back'){shopTab='buy';fgAsk=false;return}
 if(p[1]==='forge'){if(P.gold<CRAFT.base){msg('Not enough gold','#ff9a6a');return}if(P.gear[fgSlot])fgAsk=true;else forgeNew();return}
 if(p[1]==='vault'){vaultTake(+p[2]);return}
 if(p[1]==='no'){fgAsk=false;return}
 if(p[1]==='yes'){fgAsk=false;forgeNew();return}
 if(!it)return;
 if(p[1]==='add'){if(it.cr.attrs.length>=CRAFT.max||it.cr.attrs.some(a=>a.k===p[2]))return;if(!pay(CRAFT.attr))return;
  const t=rollTier(),d=CAFF.find(x=>x.k===p[2]);it.cr.attrs.push({k:p[2],t});craftRebuild(it);msg(`${TIER[t].n}! ${d.f(d.v[t])}`,TIER[t].c);sfx('pick')}
 else if(p[1]==='re'){const a=it.cr.attrs[+p[2]];if(!a||!pay(CRAFT.reroll))return;const d=CAFF.find(x=>x.k===a.k);a.t=rollTier();craftRebuild(it);msg(`Rerolled: ${TIER[a.t].n}! ${d.f(d.v[a.t])}`,TIER[a.t].c);sfx('pick')}
 else if(p[1]==='sp'){const had=it.cr.sp;if(!pay(had?CRAFT.respecial:CRAFT.special))return;let k;do{k=pick(SPELLKEYS)}while(k===had);it.cr.sp=k;craftRebuild(it);msg(`${SPELLS[k].n} on attack!`,SPELLS[k].c);sfx('pick')}}
function fgBtn(id,cx,cy,bw,bh,label,col,on){buttons.push({id,x:cx,y:cy,w:bw,h:bh});g.fillStyle=on?'#2a1d14':'#17110e';g.fillRect(cx-bw/2,cy-bh/2,bw,bh);g.strokeStyle=on?col:'#3a2a20';g.lineWidth=1.5;g.strokeRect(cx-bw/2+.5,cy-bh/2+.5,bw-1,bh-1);shadowText(label,cx,cy+4,`600 12px ${FB}`,on?'#e9dcc0':'#7a6a5a','center')}
function forgeHUD(){
 const two=VW>=640,w=Math.min(two?600:470,VW-12),x=(VW-w)/2,it=fgItem(),n=it?it.cr.attrs.length:0,free2=CAFF.filter(a=>!(it&&it.cr.attrs.some(b=>b.k===a.k)));
 const rows=two?Math.max(n+1,free2.length+1):n+1+free2.length+1,h=Math.min(VH-12,Math.max(250,84+(it?64:0)+rows*30+(it?0:150+vaultFor(fgSlot).length*34)+30)),y=Math.max(6,(VH-h-(touchMode?0:70))/2);
 g.fillStyle='rgba(14,9,7,.97)';g.fillRect(x,y,w,h);g.strokeStyle='#8a6a44';g.lineWidth=2;g.strokeRect(x,y,w,h);
 shadowText("Brunna's Forge",x+14,y+26,`700 17px ${FD}`,'#ff8a2a');shadowText(`${fgNum(P.gold)} gold`,x+w-44,y+26,`600 14px ${FD}`,'#e8c24a','right');
 buttons.push({id:'shopx',x:x+w-18,y:y+18,r:13});g.strokeStyle='#8a6a44';g.lineWidth=1.5;g.beginPath();g.arc(x+w-18,y+18,13,0,7);g.stroke();shadowText('X',x+w-18,y+23,`600 13px ${FD}`,'#e9dcc0','center');

 const tw=(w-16)/5;SLOTS.forEach((s,i)=>{const cx=x+8+tw*(i+.5),sel=s===fgSlot;buttons.push({id:'fg:tab:'+s,x:cx,y:y+52,w:tw-4,h:28});g.fillStyle=sel?'#3a2616':'#1c140f';g.fillRect(cx-tw/2+2,y+38,tw-4,28);g.strokeStyle=sel?'#ff8a2a':'#3a2a20';g.lineWidth=1.5;g.strokeRect(cx-tw/2+2.5,y+38.5,tw-5,27);
  shadowText(s[0].toUpperCase()+s.slice(1),cx,y+57,`600 12px ${FD}`,sel?'#ffd24a':P.gear[s]&&P.gear[s].crafted?'#5fe05f':'#9b8a6e','center')});
 let by=y+82;
 if(!it){const cur=P.gear[fgSlot];
  shadowText(`Forge a crafted ${fgSlot}`,x+w/2,by+18,`700 15px ${FD}`,'#ff8a2a','center');
  shadowText('You choose its powers, one at a time, and pay for each.',x+w/2,by+40,`italic 400 12px ${FB}`,'#bfae8a','center');
  shadowText(`Each power ${fgNum(CRAFT.attr)}g (rolls Good / Better / Best)  -  reroll ${fgNum(CRAFT.reroll)}g`,x+w/2,by+58,`400 12px ${FB}`,'#9b8a6e','center');
  shadowText(`Up to ${CRAFT.max} powers, plus one special on-attack spell for ${fgNum(CRAFT.special)}g`,x+w/2,by+74,`400 12px ${FB}`,'#9b8a6e','center');
  shadowText(cur?'You wear:':`Your ${fgSlot} slot is empty.`,x+w/2,by+102,`italic 400 12px ${FB}`,'#9b8a6e','center');
  if(cur){g.font=`600 14px ${FB}`;shadowText(fit(cur.name+' ('+itRar(cur)+')',w-30),x+w/2,by+120,`600 14px ${FB}`,itCol(cur),'center')}
  fgBtn('fg:forge',x+w/2,by+(cur?154:134),Math.min(300,w-30),36,`Forge new ${fgSlot} - ${fgNum(CRAFT.base)}g`,'#ff8a2a',P.gold>=CRAFT.base);
  const vl=(P.vault||[]).map((v,i)=>[v,i]).filter(([v])=>v.slot===fgSlot);
  if(vl.length){let vy=by+(cur?154:134)+44;shadowText('Your crafted pieces in storage (free to reclaim, keep adding powers):',x+w/2,vy-8,`italic 400 11px ${FB}`,'#9b8a6e','center');
   vl.forEach(([v,i],k)=>fgBtn('fg:vault:'+i,x+w/2,vy+14+k*34,Math.min(w-24,420),28,fit(`Reclaim ${v.name} (${v.cr.attrs.length}/${CRAFT.max} powers${v.cr.sp?' + spell':''})`,Math.min(w-24,420)-16),'#5fe05f',true))}}
 else{const lw=two?w/2-4:w-16;
  shadowText(fit(it.name,w-30),x+14,by+14,`700 16px ${FB}`,'#5fe05f');
  shadowText(`${[it.s.dmg?it.s.dmg+' dmg total':'',it.s.armor?it.s.armor+' armor total':''].filter(Boolean).join(' - ')||'No base stat'}     Powers ${n}/${CRAFT.max}`,x+14,by+32,`400 12px ${FB}`,'#bfae8a');
  by+=44;let cy=by;
  it.cr.attrs.forEach((a,i)=>{const d=CAFF.find(q=>q.k===a.k);cy=by+i*30+14;shadowText(`${d.f(d.v[a.t])}  `,x+14,cy+4,`600 13px ${FB}`,TIER[a.t].c);const tw2=g.measureText(`${d.f(d.v[a.t])}  `).width;shadowText(TIER[a.t].n,x+14+tw2,cy+4,`400 11px ${FB}`,TIER[a.t].c);
   fgBtn('fg:re:'+i,x+8+lw-62,cy,118,24,`Reroll ${fgNum(CRAFT.reroll)}g`,TIER[a.t].c,P.gold>=CRAFT.reroll)});
  cy=by+n*30+14;const sp=it.cr.sp;
  if(sp){shadowText('On attack: '+SPELLS[sp].n,x+14,cy+4,`700 13px ${FB}`,SPELLS[sp].c);fgBtn('fg:sp',x+8+lw-62,cy,118,24,`New spell ${fgNum(CRAFT.respecial)}g`,SPELLS[sp].c,P.gold>=CRAFT.respecial)}
  else fgBtn('fg:sp',x+8+lw/2,cy,lw-4,24,`Special on-attack spell - ${fgNum(CRAFT.special)}g`,'#ff8a2a',P.gold>=CRAFT.special);
  let ay=two?by:cy+34;const bw=two?w/2-14:w-16,bx=two?x+w/2+2:x+8,full=n>=CRAFT.max;
  shadowText(full?'Item is full of powers':`Add a power - ${fgNum(CRAFT.attr)}g each`,bx+4,ay+4,`600 12px ${FD}`,full?'#7a6a5a':'#e8c24a');ay+=12;
  free2.forEach((a,i)=>{const yy=ay+i*30+14,lab=a.k==='mp'?P.c.res:a.n,on=!full&&P.gold>=CRAFT.attr;buttons.push({id:'fg:add:'+a.k,x:bx+bw/2,y:yy,w:bw,h:26});
   g.fillStyle=on?'#2a1d14':'#17110e';g.fillRect(bx,yy-13,bw,26);g.strokeStyle=on?'#8a6a44':'#3a2a20';g.lineWidth=1;g.strokeRect(bx+.5,yy-12.5,bw-1,25);
   shadowText(`+ ${lab}`,bx+8,yy+4,`600 12px ${FB}`,on?'#e9dcc0':'#7a6a5a');shadowText(a.v.join(' / '),bx+bw-8,yy+4,`400 11px ${FB}`,'#9b8a6e','right')})}
 shadowText('Powers are added to the item you wear. Forging a new piece replaces it.',x+w/2,y+h-8,`italic 400 11px ${FB}`,'#7a6a5a','center');
 if(fgAsk)forgeAsk()}
function forgeAsk(){const old=P.gear[fgSlot];if(!old){fgAsk=false;return}
 const w=Math.min(400,VW-24),h=216,x=(VW-w)/2,y=Math.max(10,(VH-h)/2),cx=x+w/2;
 buttons.push({id:'fg:blk',x:VW/2,y:VH/2,w:VW*2,h:VH*2});g.fillStyle='rgba(0,0,0,.62)';g.fillRect(0,0,VW,VH);
 g.fillStyle='rgba(18,12,9,.98)';g.fillRect(x,y,w,h);g.strokeStyle='#8a6a44';g.lineWidth=2;g.strokeRect(x,y,w,h);
 shadowText(`Forge a new ${fgSlot}?`,cx,y+28,`700 17px ${FD}`,'#ff8a2a','center');
 shadowText('Forging will replace your current',cx,y+54,`italic 400 12px ${FB}`,'#9b8a6e','center');
 g.font=`700 16px ${FB}`;shadowText(fit(old.name+' ('+itRar(old)+')',w-24),cx,y+76,`700 16px ${FB}`,itCol(old),'center');
 shadowText(`Costs ${fgNum(CRAFT.base)}g, ${old.crafted?'Your old piece goes to storage.':'Feckard pays '+Math.round(5+score(old)*.8)+'g for yours.'} The new item has no powers yet.`,cx,y+98,`400 11px ${FB}`,'#bfae8a','center');
 if(old.crafted)shadowText('Note: this is a CRAFTED item. It goes to storage, and you can reclaim it later.',cx,y+120,`700 12px ${FB}`,'#5fe05f','center');
 else if(old.rar>=2)shadowText('Warning: you are replacing a '+RAR[old.rar].n+' item.',cx,y+120,`700 12px ${FB}`,'#ff6a5a','center');
 const bw=(w-48)/2,by2=y+h-30;fgBtn('fg:yes',x+16+bw/2,by2,bw,36,'Yes, forge','#ff8a2a',true);fgBtn('fg:no',x+w-16-bw/2,by2,bw,36,'No, cancel','#8a6a44',true)}
