'use strict';
/* Talking with Feckard: "Talk about quests" follows where you are in the game, "Talk about life" is flavour.
   Add or edit lines in the lists below. */
const DLORE=[
 ['The mire was a village once. The water rose one night and no one climbed out.','Grubnash was a petty lord who bargained with the bog. The bog kept its half.','Mother Vhelm drowned her own children rather than see them taken. The water remembers.'],
 ['The Sandscour kings buried their servants alive so they would never lack for company.','Khet-Amun was embalmed while still singing. Do not listen if you hear it.','Pharaoh Sethrakar has been dead for a thousand years and has not noticed.'],
 ['The Forge was built to make weapons against the dark. The fires outlived the smiths.','Ignarok was a golem made to guard the forge. Nobody ever told it to stop.','Surtharax came up through the slag one night. We do not talk about that night.'],
 ['The Deep froze in a single hour. Some say the cold is a living thing.','Skadi was a knight who sold her warmth for an unbreakable shield. It was a poor trade.','Hrimnir wears the faces of those he froze. Do not look for a friendly one.'],
 ['The Cathedral was where the stars were meant to be worshipped. Something answered.','The Hollow Cantor sings so that you will stop and listen. Do not stop.','Azmodrael is older than the gates. He is the reason there are gates.']];
const TIPS=['You can carry only ten of each potion, so save them for the guardians.','Leave by the camp portal and your level is kept exactly as you left it.','A guardian will fire a signature attack after a warning circle. Never stand in the circle.','Red rings on the ground mean move. Always move.','Every guardian slays faster when below a third of its life. Finish it, or run.','Rare gear drops are scarce in the early gates. Do not sell your old gear cheap.'];
const LIFE=['I was a hero once. Then I was a coward, which is how I got to be old.','My staff is only for walking. I have never struck anything with it. Mostly.','I came here for the quiet. The quiet had other plans.','Do you hear the wind? That is the gate to the Deep. It sounds like my apprentice.','I like a good stew. Though I have not had one since the mire flooded.','Do not trust a smiling guardian. Do not trust a frowning one either.','I have buried four heroes this year. I would rather not bury a fifth.','You remind me of someone. He was brave, and short-lived.','The fire in the camp has never gone out. I stopped asking why.','Old age is just practice for being a ghost. I am getting very good at it.','When I was young I wanted gold. Now I only want to sell it back to you.','A cup of tea is the only magic that has never failed me.'];
const HINT=['I also suspect the dusty bench on the west side of camp will not stay empty.','The empty nest in the southwest corner of camp has been waiting for something.','The cold forge on the east side of camp has waited a long time for a hand to light it.','And the carved table in the southeast corner has waited for its keeper.'];
let talkTxt='',talkT0=0,talkQ=0,talkLast=-1;
let talkClip=false,talkBl=0;
function talkSay(t){talkTxt=t;talkT0=time;talkBl=0;talkClip=voicePlay(t)}
/* Feckard's quest-and-tip lines are built here from fixed pieces, so every line he can say is listed by voiceCatalog()
   (that list is what the voice generator turns into audio). Lines must not contain the hero's name or item names. */
const GREETING='Stay awhile! And listen!';
const BEATLINE='You have broken all five gates. The purple portal in the middle of camp opens into the Endless Arena. Clear as many rounds as you can and carve your name into the Hall of Heroes. The Star Obelisk in the south of camp offers a harder world, if you dare.';
const CT={locked:'A smith of rare skill is chained somewhere in the Cinder Forge. Free her, and she will forge for you what I never could.',ready:'Brunna can craft powerful items for heroes, in exchange for gold. Find her at the forge on the east side of camp.',
 room:'Your crafted piece still has room for powers. Brunna would be glad of the gold.',reroll:"Rerolling a power is gambling. I recommend gambling with someone else's gold.",
 price:()=>'Brunna forges a Unique for '+fgNum(CRAFT.base)+' gold. Bring her coin and she will bring you power.',special:()=>'A special spell costs '+fgNum(CRAFT.special)+' gold. Beat the last gate and you will have the gold for it.',
 under:d=>`You look under-levelled for the ${DUN[d-1].n}. A few more levels in the earlier gates would not hurt.`};
function qObj(d,lv,beat){const D=DUN[d-1],nl=[...new Set(D.pool.map(k=>ET[k].n.toLowerCase()))],names=nl.slice(0,-1).join(', ')+' and '+nl[nl.length-1],o=[];
 if(beat)o.push(BEATLINE);
 else if(lv<=1)o.push(`Venture into the ${D.n}, ${D.sub.toLowerCase()}. Cut through the ${names} and slay ${D.b3} on level 2.`);
 else if(lv<LV)o.push(`You are on level ${lv} of the ${D.n}. Slay ${D.b3} if you have not already, then go down to level ${LV} and end ${D.b5}.`);
 else o.push(`Only ${D.b5} stands between you and the next gate. Go back to level ${LV} of the ${D.n} and finish it.`);
 if(!beat&&d<5)o.push(`When ${D.b5.split(',')[0]} falls, the gate to the ${DUN[d].n} will unseal. ${HINT[d-1]}`);
 return o}
/* What Feckard murmurs when you investigate an abandoned corner of camp (also spoken aloud). */
const FORE={alch:['Dusty bottles line a warped bench. Something dark has dried at the bottom of a cracked flask. Whoever worked here left in a hurry... or was taken.','Every bottle is labelled in a neat, patient hand. The last label reads only: "For the water."'],
 den:['A nest of old straw and a few gnawed bones. The straw is pressed into the shape of something large that slept here once. It is not warm.','Three shallow hollows in the straw, each about the size of an egg. Sand sifts from nowhere and fills them in.'],
 forge:['A cold anvil sits beneath a rusted bellows. The hammer lies where it was dropped. Cinders drift in a draught that comes from nowhere.','The anvil bears a maker\'s mark you do not recognise, scratched over again and again. As if someone wanted the world to remember her name.'],
 runes:['A stone table carved with strange runes that no longer glow. Frost clings to its legs even beside the fire. It has not been used in a very long time.','Two stools, one worn smooth and one barely touched. Whoever sat on the second one never finished learning.'],
 seal:['A ring of old stones around a hollow socket. Five notches cut into its face, all dull. The fire\'s glow seems to bend toward it.','The stone is faintly warm, as if something beneath it is breathing very slowly.'],
 obelisk:['A tall black obelisk, split by a long crack and threaded with the ghost of starlight. It hums when no one is listening.','You feel, very faintly, that the sky above it is looking back.']};
function voiceCatalog(){const s=new Set(),add=t=>s.add(t);Object.values(FORE).forEach(a=>a.forEach(add));DLORE.forEach(a=>a.forEach(add));TIPS.forEach(add);LIFE.forEach(add);add(GREETING);
 for(let d=1;d<=5;d++){for(const lv of [1,2,3])qObj(d,lv,false).forEach(add);add(CT.under(d))}
 qObj(1,1,true).forEach(add);[CT.locked,CT.ready,CT.room,CT.reroll,CT.price(),CT.special()].forEach(add);return [...s]}
function questLines(){const d=Math.min(P.unlocked||1,5),lv=P.prog[d]||1,o=qObj(d,lv,P.beat);
 const cr=Object.values(P.gear).filter(Boolean).find(i=>i.crafted),tips=[pick(TIPS)];
 tips.push(!acted(2)?CT.locked:!cr&&P.gold>=CRAFT.base?CT.ready:cr&&cr.cr.attrs.length<CRAFT.max?CT.room:P.gold<CRAFT.base?CT.price():CT.reroll);
 if(!P.beat&&d>=5)tips.push(CT.special());
 if(P.lvl<d*4)tips.push(CT.under(d));
 return {obj:o,lore:DLORE[d-1].concat(DLORE[Math.max(0,d-2)]),tips}}
function talkQuest(){const q=questLines();talkQ=(talkQ+1)%4;
 const t=talkQ===1?q.obj[0]:talkQ===2?pick(q.lore):talkQ===3?pick(q.tips):(q.obj[1]||pick(q.lore));talkSay(t)}
function talkLife(){let i;do{i=ri(0,LIFE.length-1)}while(i===talkLast&&LIFE.length>1);talkLast=i;talkSay(LIFE[i])}
function talkOpen(){shopTab='talk';talkQ=0;talkSay(GREETING)}
function wrapLines(t,mw,font){g.font=font;const out=[];let cur='';for(const w of t.split(' ')){const nx=cur?cur+' '+w:w;if(g.measureText(nx).width>mw&&cur){out.push(cur);cur=w}else cur=nx}if(cur)out.push(cur);return out}
function talkHUD(){
 const w=Math.min(470,VW-16),h=Math.min(VH-12,270),x=(VW-w)/2,y=Math.max(6,(VH-h-(touchMode?0:70))/2);
 g.fillStyle='rgba(14,9,7,.96)';g.fillRect(x,y,w,h);g.strokeStyle='#8a6a44';g.lineWidth=2;g.strokeRect(x,y,w,h);
 shadowText('Feckard Dain',x+14,y+26,`700 17px ${FD}`,'#ffd24a');shadowText(`${fgNum(P.gold)} gold`,x+w-44,y+26,`600 14px ${FD}`,'#e8c24a','right');
 buttons.push({id:'shopx',x:x+w-18,y:y+18,r:13});g.strokeStyle='#8a6a44';g.lineWidth=1.5;g.beginPath();g.arc(x+w-18,y+18,13,0,7);g.stroke();shadowText('X',x+w-18,y+23,`600 13px ${FD}`,'#e9dcc0','center');
 fgBtn('fg:back',x+166,y+20,52,24,'Shop','#8a6a44',true);fgBtn('fg:voice',x+224,y+20,64,24,VOICE.on?'Voice on':'Voice off','#8a6a44',true);
 g.fillStyle='#1a120d';g.fillRect(x+10,y+42,w-20,h-112);g.strokeStyle='#3a2a20';g.lineWidth=1;g.strokeRect(x+10.5,y+42.5,w-21,h-113);
 const nch=Math.floor((time-talkT0)*(talkClip?32:70));if(!talkClip&&nch<talkTxt.length&&nch-talkBl>=3){talkBl=nch;blip()}const shown=talkTxt.slice(0,nch),lines=wrapLines(talkTxt,w-48,`italic 400 14px ${FB}`),full=talkTxt.length;let used=0;
 lines.forEach((ln,i)=>{const part=shown.slice(used,used+ln.length+1).trimEnd();used+=ln.length+1;if(part)shadowText((i===0?'"':'')+part+(part.length>=ln.length&&i===lines.length-1?'"':''),x+22,y+68+i*20,`italic 400 14px ${FB}`,'#e9dcc0')});
 const bw=(w-36)/2,by=y+h-36;fgBtn('fg:q',x+12+bw/2,by,bw,40,'Talk about quests','#ffd24a',true);fgBtn('fg:l',x+w-12-bw/2,by,bw,40,'Talk about life','#ffd24a',true)}
