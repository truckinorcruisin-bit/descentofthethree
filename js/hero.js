'use strict';
/* The player: creation, stats, levelling, gear pickup and potions. */
/* ---------- hero ---------- */
const xpFor=l=>Math.floor(30*Math.pow(l,1.55));
function newHero(id){const c=CL[id];
 Object.assign(P,{id,c,lvl:1,xp:0,xpNext:xpFor(1),gold:0,kills:0,r:11,dead:false,cd:[0,0,0,0],atkCd:0,face:0,gear:{weapon:{slot:'weapon',name:'Worn '+c.weapons[0],rar:0,s:{dmg:3},lines:[]}},hpPot:3,mpPot:2,potCd:0,war:0,shield:0,shieldT:0,spin:0,spinTick:0,spinA:0,leap:null,swing:null,walk:0,inv:0,moveTo:null,target:null,field:null,fieldT:0,tTile:-1});
 recalc();P.hp=P.hpMax;P.mp=id==='mikey'?P.mpMax*.5:P.mpMax;P.unlocked=1;P.beat=false;P.cheat=false;P.testOnline=false;P.prog={};SAVED={};P.playT=0;P.goldEarned=0;P.maxD=1;P.done=[0,0,0,0,0];P.pet=null;P.petCd=0;P.lastPet=null;P.runes=[null,null,null,null];P.sig=[];P.nm=false;P.psnPot=0;P.psnCd=0;P.echo=[];P.rm=1;shopStock=null;enemies=[];msgs=[];enter(0,1);
 msg('Speak to Feckard Dain (click him or press F) before you descend.','#9b8a6e')}
function recalc(){const g2={dmg:0,armor:0,dmgPct:0,hp:0,mp:0,crit:0,move:0,leech:0};
 P.procs=[];for(const k in P.gear){const s=P.gear[k].s;for(const a in s)g2[a]+=s[a];if(P.gear[k].sp)P.procs.push(P.gear[k].sp)}for(const id of P.sig||[])if(acted(id)){const s=SIGS[id].s;for(const a in s)g2[a]+=s[a]}P.g=g2;const c=P.c,L=P.lvl-1;
 P.hpMax=Math.round(c.hp+c.hpL*L+g2.hp);P.mpMax=Math.round(c.mp+c.mpL*L+g2.mp);P.baseDmg=c.dmg+c.dmgL*L+g2.dmg;
 P.hp=Math.min(P.hp||P.hpMax,P.hpMax);P.mp=Math.min(P.mp||P.mpMax,P.mpMax)}
const dmgNow=()=>P.baseDmg*(1+P.g.dmgPct/100+(P.war>0?.4:0))*(P.rm||1);
const armorNow=()=>(P.c.armor+P.lvl*1.5+P.g.armor)*(P.war>0?1.5:1);
const critNow=()=>.05+P.g.crit/100;
const speedNow=()=>P.c.speed*(1+P.g.move/100)*(P.spin>0?1.25:1)*(P.slowT>0?.6:1);
function gainXp(n){P.xp+=n;while(P.xp>=P.xpNext){P.xp-=P.xpNext;P.lvl++;P.xpNext=xpFor(P.lvl);recalc();P.hp=P.hpMax;P.mp=P.mpMax;ring(P.x,P.y,10,120,'#ffd24a',.6,3);sfx('lvl');msg(`Level ${P.lvl}!`,'#ffd24a');
 for(const s of P.c.skills)if(s.lv===P.lvl)msg(`${s.n} unlocked`,'#ffd24a')}}
function takeItem(it){const cur=P.gear[it.slot],col=itCol(it);
 if(cur&&cur.crafted&&!cur.vaulted&&score(it)>score(cur)+.01){const gd=Math.round(5+score(it)*.8);P.gold+=gd;P.goldEarned+=gd;float(P.x,P.y-24,`+${gd}g (kept your crafted gear)`,'#5fe05f');if(it.rar>=2)msg(`${it.name} sold for ${gd}g - you keep ${cur.name}`,'#9b8a6e')}
 else if(!cur||score(it)>score(cur)+.01){P.gear[it.slot]=it;recalc();msg(`Equipped ${it.name}`,col);float(P.x,P.y-30,it.name,col,false,1.6)}
 else{const gd=Math.round(5+score(it)*.8);P.gold+=gd;P.goldEarned+=gd;float(P.x,P.y-24,`+${gd}g`,'#d9b44a');if(it.rar>=2)msg(`${it.name} sold for ${gd}g`,'#9b8a6e')}
 sfx('pick')}
function drink(kind){if(P.potCd>0||P.dead)return;const hp=kind==='hp';
 if((hp?P.hpPot:P.mpPot)<=0){if(P.gold>=40){P.gold-=40;if(hp)P.hpPot++;else P.mpPot++;msg('Bought a potion for 40g','#d9b44a')}else{msg('No potions left','#9b8a6e');return}}
 if(hp){P.hpPot--;P.hp=Math.min(P.hpMax,P.hp+P.hpMax*.45+20);burst(P.x,P.y,'#e04040',14,90,.6,3)}else{P.mpPot--;P.mp=Math.min(P.mpMax,P.mp+P.mpMax*.5);burst(P.x,P.y,'#4a80ff',14,90,.6,3)}
 P.potCd=1.2;sfx('pick')}
