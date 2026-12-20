'use strict';
/* Story progress: what each act unlocks, the end-of-act cutscenes, sigils, skill runes, poison flasks, nightmare mode.
   P.done[i] is 1 once act i+1's final guardian has fallen. Everything below is locked until then
   (the Test menu's "Unseal all" turns it all on). Edit the text freely. */
const potMax=()=>P.done&&P.done[0]?6:4;      // 4 potions at first, 6 once the Alchemist joins you
const acted=i=>!!(P.done&&P.done[i]);
const CINE=[
 {c:'#6fae4a',t:'The Mire Falls Quiet',l:['The black water stills. Mother Vhelm\'s crown sinks, and the little doll sinks after it.','Beneath the lily pads something pale stirs: a villager, drowned for a hundred years, blinking at the light.','Her name is Marlow. She was an alchemist before the water came, and she remembers every bottle she ever filled.','Far behind you, in the camp, the old Seal Stone breathes once, like a sleeper turning over.'],
  u:'Marlow the Alchemist joins the camp. Your potion belt grows from 4 to 6, and Poison Flasks can now drop. The Seal Stone awakens: Sigil of the Tide.'},
 {c:'#d9a84a',t:'The Sand Forgets Its King',l:['Sethrakar\'s golden mask splits down the middle, and the sandstorm sighs itself to sleep.','Behind his throne, in a hollow of old straw, lie three eggs, still warm after a thousand years.','One is already cracking. It looks at you the way a lost thing looks at the first light it has ever seen.'],
  u:'Choose your companion at the Den in camp: a Bear, an Eagle or a Dragon. This choice is forever. Sigil of the Sand claimed.'},
 {c:'#ff7a2a',t:'The Forge Burns Down to Embers',l:['Surtharax roars once and gutters out like a snuffed coal. The forge falls silent for the first time in an age.','Chained to the great anvil, soot-black and furious, a woman lifts her head. Brunna Ashhand, last Forge Master of the Cinder gate, bound to make weapons for a demon.','"Took your time," she says, and snaps the last chain with her bare hands.'],
  u:'Brunna the Forge Master takes the forge in camp. Feckard no longer crafts; she does. Sigil of Cinder claimed.'},
 {c:'#8fd8ff',t:'The Winter Lets Go',l:['Hrimnir\'s crown shatters. The faces in his cloak thaw one by one, and sigh.','One of them opens its eyes: a young man with frost on his lashes, who has waited a very long time to be found.','"I am Tamsin," he says. "Feckard\'s apprentice. I opened the door a little, only to look. I did not know what was behind it."','He presses a rune-carved stone into your hand. "Take me to the camp. I can teach you what the Deep taught me."'],
  u:'Tamsin takes the Rune Table in camp: inscribe a single rune on one of your skills. Your pet grows into an adult. Sigil of Frost claimed.'}];
function showCine(n){const c=CINE[n-1];state='end';paused=false;const el=$('cine');$('cinet').textContent=c.t;$('cinet').style.color=c.c;el.style.setProperty('--cc',c.c);
 $('cinel').innerHTML=c.l.map((t,i)=>`<p class="cl" style="animation-delay:${i*2.4}s">${t}</p>`).join('');
 $('cineu').innerHTML=`<b>Unlocked</b><br>${c.u}`;$('cineu').style.animationDelay=(c.l.length*2.4+.4)+'s';el.hidden=false;sfx('boom');
 $('cinego').onclick=()=>{el.hidden=true;state='play';paused=false;fade=0;fadeDir=0;msg(`Unlocked: ${c.u.split('.')[0]}`,c.c)}}
const SIGS=[{n:'Sigil of the Tide',c:'#6fae4a',s:{hp:80},d:'+80 life'},{n:'Sigil of the Sand',c:'#d9a84a',s:{move:12,crit:5},d:'+12% move speed, +5% crit'},
 {n:'Sigil of Cinder',c:'#ff7a2a',s:{dmgPct:15},d:'+15% damage'},{n:'Sigil of Frost',c:'#8fd8ff',s:{armor:40},d:'+40 armor'},{n:'Sigil of the Star',c:'#c07aff',s:{leech:3,mp:60},d:'3% life leech, +60 resource'}];
const RUNES=[{id:'fury',n:'Rune of Fury',d:'+40% skill damage, costs 25% more'},{id:'swift',n:'Rune of Haste',d:'35% shorter cooldown'},{id:'thrift',n:'Rune of Thrift',d:'45% cheaper to cast'},
 {id:'echo',n:'Rune of Echo',d:'35% chance to cast again at 60% power'},{id:'siphon',n:'Rune of Siphon',d:'Heals 4% of your life each cast'}];
const RUNECOST=500;
/* poison flask: thrown with R (or the green button). Unlocked by act 1. */
function throwPoison(){if(!acted(0)||P.dead||!dun||paused||state!=='play'||(P.psnCd||0)>0)return;
 if((P.psnPot||0)<=0){msg('No poison flasks','#9b8a6e');return}
 let tx,ty;if(touchMode){const e=nearestEnemy(P.x,P.y,380,true);if(e){tx=e.x;ty=e.y}else{tx=P.x+Math.cos(P.face)*160;ty=P.y+Math.sin(P.face)*160}}else{const a=aimPoint();tx=a.x;ty=a.y}
 const d=Math.hypot(tx-P.x,ty-P.y);if(d>380){tx=P.x+(tx-P.x)/d*380;ty=P.y+(ty-P.y)/d*380}
 P.psnPot--;P.psnCd=1;areas.push({x:tx,y:ty,r:95,life:6,t:0,tick:0,dmg:dmgNow()*.6});strike(tx,ty,95,dmgNow()*.9,{slow:2});ring(tx,ty,6,95,'#9be07a',.5,4);burst(tx,ty,'#9be07a',22,130,.7,3);sfx('cast')}
function echoTick(dt){if(!P.echo||!P.echo.length)return;for(const q of P.echo){q.t-=dt;if(q.t<=0){q.done=1;P.rm=.6;try{FN[P.id][q.i](q.a,q.aim)}catch(e){}P.rm=1}}P.echo=P.echo.filter(q=>!q.done)}
