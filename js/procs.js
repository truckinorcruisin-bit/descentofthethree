'use strict';
/* On-attack special spells. A crafted item with a special power has a chance to cast one of these
   whenever you attack (25% on a basic attack, 35% when you use a skill). Add or tune spells here. */
const tgt0=()=>nearestEnemy(P.x,P.y,420,true);
const SPELLS={
 firewall:{n:'Fire Wall',c:'#ff7a2a',f:a=>{const cx=P.x+Math.cos(a)*130,cy=P.y+Math.sin(a)*130,px=-Math.sin(a),py=Math.cos(a);
  for(let j=-3;j<=3;j++){const x=cx+px*j*32,y=cy+py*j*32;if(free(x,y,4)){areas.push({x,y,r:30,life:4.5,t:0,tick:0,dmg:dmgNow()*.55,c:'255,110,40',c2:'255,190,90'});burst(x,y,'#ff8a2a',6,90,.5,3)}}sfx('boom')}},
 swords:{n:'Storm of Swords',c:'#dfe6f2',f:a=>{for(let i=0;i<10;i++)shoot(a+i*.628,{sp:470,range:320,dmg:dmgNow()*1.1,col:'#dfe6f2',pierce:true,r:6,spear:true});ring(P.x,P.y,8,120,'#dfe6f2',.4,3)}},
 chain:{n:'Chain Lightning',c:'#bfe0ff',f:a=>{let f=tgt0();if(!f)return;let cur=f;const hit=[f];bolt(P,f,'#bfe0ff');hurt(f,dmgNow()*1.8,{p:true});
  for(let i=0;i<5;i++){let n=null,bd=190;for(const e of enemies)if(!e.dead&&!hit.includes(e)){const d=dist(e,cur);if(d<bd){bd=d;n=e}}if(!n)break;bolt(cur,n,'#bfe0ff');hurt(n,dmgNow()*(1.7-i*.2),{p:true});hit.push(n);cur=n}}},
 nova:{n:'Frost Nova',c:'#8fd8ff',f:a=>{strike(P.x,P.y,150,dmgNow()*1.4,{slow:3,kb:30});ring(P.x,P.y,10,150,'#8fd8ff',.45,4);burst(P.x,P.y,'#bfe8ff',22,190,.6,3)}},
 meteor:{n:'Meteor',c:'#ff5a2a',f:a=>{const f=tgt0(),x=f?f.x:P.x+Math.cos(a)*200,y=f?f.y:P.y+Math.sin(a)*200;strike(x,y,95,dmgNow()*3.2,{kb:40});ring(x,y,8,95,'#ff5a2a',.5,5);burst(x,y,'#ff9a3a',30,220,.7,4);shake=5;sfx('boom')}},
 poison:{n:'Poison Cloud',c:'#9be07a',f:a=>{const f=tgt0(),x=f?f.x:P.x+Math.cos(a)*150,y=f?f.y:P.y+Math.sin(a)*150;areas.push({x,y,r:105,life:5,t:0,tick:0,dmg:dmgNow()*.5});burst(x,y,'#9be07a',16,100,.7,3)}},
 blood:{n:'Blood Nova',c:'#d83a3a',f:a=>{strike(P.x,P.y,130,dmgNow()*1.5,{kb:25});P.hp=Math.min(P.hpMax,P.hp+P.hpMax*.06);ring(P.x,P.y,10,130,'#d83a3a',.45,4);burst(P.x,P.y,'#d83a3a',20,170,.6,3)}},
 shock:{n:'Shockwave',c:'#e8c24a',f:a=>{strike(P.x,P.y,125,dmgNow()*1.2,{stun:1.2,kb:60});ring(P.x,P.y,10,125,'#e8c24a',.4,5);shake=4;sfx('boom')}},
 missiles:{n:'Arcane Missiles',c:'#c07aff',f:a=>{for(let k=-2;k<=2;k++)shoot(a+k*.17,{sp:580,range:470,dmg:dmgNow()*.95,col:'#c07aff',r:5})}},
 thunder:{n:'Thunderstrike',c:'#e8e0ff',f:a=>{const l=enemies.filter(e=>!e.dead&&dist(e,P)<380).sort((p,q)=>dist(p,P)-dist(q,P)).slice(0,3);
  for(const e of l){bolt({x:e.x+rnd(-30,30),y:e.y-230},e,'#e8e0ff');hurt(e,dmgNow()*2.4,{p:true,stun:.5});ring(e.x,e.y,6,60,'#e8e0ff',.3,3)}if(l.length)shake=3}}};
const SPELLKEYS=Object.keys(SPELLS);
function procOnAttack(a,ch){if(!P.procs||!P.procs.length||P.pcd>0)return;
 for(const k of P.procs)if(Math.random()<ch){const s=SPELLS[k];if(!s)continue;s.f(a);P.pcd=.5;float(P.x,P.y-36,s.n+'!',s.c,true,1.1);sfx('cast');break}}
