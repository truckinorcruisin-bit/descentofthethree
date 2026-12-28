'use strict';
/* GAME DATA. Heroes and skills, enemy stats, item rarities and affixes, floor and boss names. Most story and balance tweaks start here. */
/* ---------- classes ---------- */
const LV=3; // levels per dungeon; bosses wait on level 2 and level LV
const CL={
sean:{name:'Sean',role:'Sorcerer-Warlock',col:'#6a4fd6',res:'Mana',resCol:['#6fa0ff','#1a3d96'],hp:70,hpL:8,mp:90,mpL:10,dmg:8,dmgL:1.7,speed:165,armor:2,melee:false,range:380,acd:.45,weapons:['Staff','Wand','Orb'],
 desc:'Bends flame, frost and lightning from a safe distance. Hits hard, dies fast.',
 skills:[
 {n:'Firebolt',ic:'fire',lv:1,mana:6,cd:.35,d:'An exploding bolt of flame.'},
 {n:'Frost Nova',ic:'nova',lv:2,mana:16,cd:3,d:'A freezing ring that slows nearby foes.'},
 {n:'Chain Lightning',ic:'chain',lv:4,mana:14,cd:1.1,d:'Arcs through up to five enemies.'},
 {n:'Blink',ic:'blink',lv:6,mana:10,cd:2,d:'Teleport toward the cursor.'}]},
mikey:{name:'Mikey',role:'Barbarian-Warrior',col:'#8a2b22',res:'Fury',resCol:['#ffa04a','#9a3a0a'],hp:130,hpL:16,mp:50,mpL:4,dmg:12,dmgL:2.2,speed:165,armor:8,melee:true,range:64,acd:.55,weapons:['Axe','Sword','Mace'],
 desc:'Wades in swinging. Builds Fury with every hit and spends it on bone-breaking skills.',
 skills:[
 {n:'Bash',ic:'bash',lv:1,mana:5,cd:.8,d:'A crushing blow that stuns and knocks back.'},
 {n:'Leap Attack',ic:'leap',lv:2,mana:14,cd:4,d:'Jump to the cursor and slam the ground.'},
 {n:'War Cry',ic:'cry',lv:4,mana:12,cd:12,d:'Stun nearby foes. +40% damage and armor for 10s.'},
 {n:'Whirlwind',ic:'whirl',lv:6,mana:20,cd:6,d:'Spin through enemies, hitting all around you.'}]},
steve:{name:'Steve',role:'Elf Ranger',col:'#3f9a3a',res:'Focus',resCol:['#9be07a','#2a6a1c'],hp:85,hpL:10,mp:70,mpL:7,dmg:9,dmgL:1.9,speed:182,armor:3,melee:false,range:420,acd:.4,weapons:['Bow','Longbow','Shortbow'],
 desc:'Strikes from the wild with speed and precision. Deadly from afar, agile up close, and guided by the forest.',
 skills:[
 {n:'Fire Arrow',ic:'farrow',lv:1,mana:5,cd:.35,d:'Launch a magical fire arrow that burns enemies.'},
 {n:'Triple Shot',ic:'triple',lv:2,mana:9,cd:1.1,d:'Fire three arrows at once.'},
 {n:'Spinning Blade',ic:'sblade',lv:4,mana:16,cd:5,d:'Unleash a magical spinning sword attack that hits all nearby enemies.'},
 {n:'Pathfinder',ic:'compass',lv:6,mana:8,cd:12,d:'Reveal the direction to your next objective with a mystical compass.'}]},
mark:{name:'Mark',role:'Necromancer-Druid',col:'#2f6a42',res:'Essence',resCol:['#9be07a','#1f5a2a'],hp:90,hpL:10,mp:80,mpL:8,dmg:7,dmgL:1.6,speed:160,armor:3,melee:false,range:340,acd:.42,weapons:['Scythe','Wand','Totem'],
 desc:'Raises the dead, rots the living and wraps himself in bone.',
 skills:[
 {n:'Bone Spear',ic:'spear',lv:1,mana:7,cd:.5,d:'A piercing spear that skewers a line of enemies.'},
 {n:'Raise Skeleton',ic:'raise',lv:2,mana:18,cd:1.5,d:'Summon a skeleton to fight for you.'},
 {n:'Spore Cloud',ic:'cloud',lv:4,mana:15,cd:4,d:'A poison cloud that rots everything inside.'},
 {n:'Bone Armor',ic:'armor',lv:6,mana:14,cd:10,d:'A shield of bone that absorbs damage.'}]}
};

/* ---------- items ---------- */
const RAR=[{n:'Normal',c:'#d9d2bd',m:1},{n:'Magic',c:'#6f9cff',m:1.2},{n:'Rare',c:'#ffd24a',m:1.45},{n:'Unique',c:'#ff8a2a',m:1.8}];
const AFF=[
{k:'dmgPct',p:'Cruel',s:'of Ruin',v:d=>ri(5,9)+d*2,f:v=>`+${v}% damage`},
{k:'hp',p:'Sturdy',s:'of the Bull',v:d=>ri(10,18)+d*5,f:v=>`+${v} life`},
{k:'mp',p:'Arcane',s:'of the Well',v:d=>ri(8,14)+d*3,f:v=>`+${v} resource`},
{k:'armor',p:'Warded',s:'of Bastion',v:d=>ri(4,8)+d*2,f:v=>`+${v} armor`},
{k:'crit',p:'Keen',s:'of Precision',v:d=>ri(2,4)+Math.floor(d/2),f:v=>`+${v}% crit`},
{k:'move',p:'Swift',s:'of the Wind',v:d=>ri(3,6),f:v=>`+${v}% move speed`},
{k:'leech',p:'Vampiric',s:'of Thirst',v:d=>ri(1,2),f:v=>`${v}% life leech`}];
const SLOTS=['weapon','armor','helm','boots','ring'],SLOTW=[.26,.2,.18,.16,.2];
const BASES={armor:['Robe','Mantle','Hauberk','Plate'],helm:['Hood','Helm','Crown','Cap'],boots:['Boots','Greaves','Treads'],ring:['Ring','Band','Signet']};
const RA=['Doom','Grim','Dread','Soul','Ash','Gloom','Plague','Storm','Cinder','Wraith'],RB=['bane','song','wrath','mark','grip','veil','coil','fang','howl','brand'];
const UNI={weapon:['Embercall','Gravewind','Skullsplitter','Oathbreaker'],armor:['Hollow Saint','Last Light','Widow\'s Shroud'],helm:['Crown of Cinders','Thornwatch','The Grinning Vigil'],boots:['Ashwalkers','Silent Descent'],ring:['Eye of the Deep','Bloodknot']};

const DUN=[
{n:'Sunken Mire',sub:'Fetid water and rot',col:'#6fae4a',fl:['#1c2418','#192015','#1f281a','#161d13'],wb:'#1f2a1c',wf:'#3a4a30',wm:'#222e1c',wt:'#2a3826',tc:'#9be07a',tc2:'#d6ffb0',dark:'rgba(3,6,3,.94)',pool:['toad','toad','fallen','bat','zombie'],pool2:['archer','skel','zombie'],sm:'toad',b3:'Grubnash the Bog Tyrant',c3:'#3d5a2a',b5:'Mother Vhelm, the Drowned Queen',c5:'#2a5a4a'},
{n:'Sandscour Tomb',sub:'Sun-bleached halls of the buried',col:'#d9a84a',fl:['#2a2218','#272016','#2c2419','#241d14'],wb:'#3a2e1c',wf:'#6a5535',wm:'#3a2d1a',wt:'#4a3b25',tc:'#ffc860',tc2:'#fff0b0',dark:'rgba(6,4,2,.93)',pool:['scarab','scarab','skel','skel','archer'],pool2:['zombie','mage','scarab'],sm:'scarab',b3:'Khet-Amun the Embalmed',c3:'#a8873a',b5:'Pharaoh Sethrakar, Sand Eternal',c5:'#d0a840'},
{n:'Cinder Forge',sub:'Rivers of slag and old fury',col:'#ff6a2a',fl:['#2a1612','#27140f','#2d1813','#24120e'],wb:'#2e1410',wf:'#5a2a1c',wm:'#2a110c',wt:'#3a1c14',tc:'#ff6a2a',tc2:'#ffd070',dark:'rgba(8,2,1,.93)',pool:['imp','imp','fallen','skel','brute'],pool2:['mage','brute','imp'],sm:'imp',b3:'Ignarok Slagheart',c3:'#8a2a10',b5:'Surtharax, the Cinder Lord',c5:'#c83a10'},
{n:'Frostbound Deep',sub:'Silent ice and hungry wind',col:'#8fd8ff',fl:['#1a2230','#172029','#1c2534','#141c28'],wb:'#1c2838',wf:'#3a5470',wm:'#1a2636',wt:'#2a3e56',tc:'#8fd8ff',tc2:'#e0f6ff',dark:'rgba(2,4,9,.93)',pool:['wraith','skel','archer','zombie','brute'],pool2:['mage','wraith','brute'],sm:'wraith',b3:'Rimewarden Skadi',c3:'#4a7a9a',b5:'Hrimnir, Lord of the Long Winter',c5:'#8fc0e0'},
{n:'Black Cathedral',sub:'Where the stars go to die',col:'#c07aff',fl:['#1a1220','#170f1d','#1c1424','#140d1a'],wb:'#1c1226',wf:'#3a2650',wm:'#1a1024',wt:'#2a1c3a',tc:'#c07aff',tc2:'#f0d8ff',dark:'rgba(4,2,7,.95)',pool:['shade','shade','brute','mage','archer'],pool2:['imp','wraith','brute','shade'],sm:'shade',b3:'The Hollow Cantor',c3:'#4a2a6a',b5:'Azmodrael, Eater of Stars',c5:'#8a1a9a'}];
const CAMP={n:"Feckard's Camp",fl:['#2a2216','#271f14','#2d2518','#231c11'],wb:'#201a12',wf:'#3d3022',wm:'#241b12',wt:'#2c2318',tc:'#ffb04a',tc2:'#fff0b0',dark:'rgba(5,7,14,.78)'};


const ET={
 fallen:{n:'Fallen',hp:22,dmg:5,spd:112,r:10,xp:6,melee:1,cd:.9,aggro:280},
 skel:{n:'Skeleton',hp:34,dmg:7,spd:88,r:11,xp:9,melee:1,cd:1.1,aggro:280},
 bat:{n:'Cave Bat',hp:14,dmg:4,spd:150,r:8,xp:5,melee:1,cd:.7,aggro:300,bat:1},
 zombie:{n:'Zombie',hp:80,dmg:11,spd:56,r:14,xp:14,melee:1,cd:1.3,aggro:240},
 archer:{n:'Skeleton Archer',hp:26,dmg:7,spd:82,r:11,xp:11,ranged:1,range:310,keep:200,cd:1.5,aggro:340,psp:300,pcol:'#e9dcc0'},
 mage:{n:'Cultist',hp:30,dmg:12,spd:72,r:11,xp:16,ranged:1,range:330,keep:230,cd:1.9,aggro:340,psp:230,pcol:'#ff7a3a',spells:['chain']},
 brute:{n:'Brute',hp:140,dmg:16,spd:76,r:17,xp:26,melee:1,cd:1.2,aggro:260},
 toad:{n:'Bog Toad',hp:30,dmg:6,spd:100,r:11,xp:7,melee:1,cd:.9,aggro:260},
 scarab:{n:'Tomb Scarab',hp:20,dmg:6,spd:125,r:9,xp:7,melee:1,cd:.7,aggro:300},
 imp:{n:'Cinder Imp',hp:26,dmg:9,spd:100,r:10,xp:11,ranged:1,range:300,keep:180,cd:1.4,aggro:330,psp:260,pcol:'#ff6a2a'},
 wraith:{n:'Frost Wraith',hp:36,dmg:11,spd:80,r:11,xp:15,ranged:1,range:320,keep:220,cd:1.7,aggro:340,psp:240,pcol:'#9fe0ff',spells:['frost']},
 shade:{n:'Void Shade',hp:44,dmg:14,spd:96,r:11,xp:20,melee:1,cd:1.0,aggro:340},
 boss:{n:'Boss',hp:620,dmg:20,spd:92,r:24,xp:200,melee:1,cd:1.1,aggro:500}};
