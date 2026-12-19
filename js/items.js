'use strict';
/* Loot generator: builds random gear and scores it for auto-equip. */
function genItem(d,bonus,minRar){
 const t=Math.max(0,((dun||1)-1)/4),uq=.015*t,ra=(.015+.07*t*t)*(1+(bonus||0)*5),x=Math.random();// act 1 = scarce rares, no unique drops; act 5 = full rates
 let rar=x>=1-uq?3:x>=1-uq-ra?2:x>=.62?1:0;rar=Math.max(rar,minRar||0);
 let rr=Math.random()*SLOTW.reduce((a,b)=>a+b),si=0;for(;si<4&&(rr-=SLOTW[si])>0;si++);
 const slot=SLOTS[si],m=RAR[rar].m,s={};let base;
 if(slot==='weapon'){base=pick(P.c.weapons);s.dmg=Math.round((3+d*2.4)*m*rnd(.9,1.1))}
 else{base=pick(BASES[slot]);const f={armor:1,helm:.5,boots:.4,ring:0}[slot];if(f)s.armor=Math.round((4+d*2.2)*m*f*rnd(.9,1.1))}
 let n=rar===0?0:rar===1?ri(1,2):rar===2?3:4;if(slot==='ring'&&n<1)n=1;
 const pool=AFF.slice().sort(()=>Math.random()-.5).slice(0,n),lines=[];
 for(const a of pool){const v=a.v(d);s[a.k]=(s[a.k]||0)+v}
 for(const a of AFF)if(s[a.k]&&a.k!=='dmg'&&pool.includes(a))lines.push(a.f(s[a.k]));
 let name=base;
 if(rar===1){name=n===1?(chance(.5)?`${pool[0].p} ${base}`:`${base} ${pool[0].s}`):`${pool[0].p} ${base} ${pool[1].s}`}
 if(rar===2)name=`${pick(RA)}${pick(RB)} ${base}`;
 if(rar===3)name=pick(UNI[slot]);
 return {slot,name,rar,s,lines,base};
}
const itCol=it=>it.crafted?'#5fe05f':RAR[it.rar].c,itRar=it=>it.crafted?'Crafted':RAR[it.rar].n;
const score=it=>(it?(it.s.dmg||0)*3+(it.s.armor||0)*1.2+(it.s.dmgPct||0)*2+(it.s.hp||0)*.35+(it.s.mp||0)*.25+(it.s.crit||0)*3+(it.s.move||0)*2+(it.s.leech||0)*5+(it.sp?150:0):0);
