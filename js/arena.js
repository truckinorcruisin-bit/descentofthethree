/* The Endless Arena: unlocked by beating the game. One big room; every round spawns the guardians of one act together.
   Round order: act 1..5, then the loop repeats with one more grunt boss each time (loop 1: 2 bosses, loop 2: 3, loop 3: 4 ...).
   The run ends when you fall or leave by the portal. Score = rounds cleared. */
let arenaOn=false,AR={cleared:0,state:'',t:0,t0:0,g0:0,k0:0};

// One boss, built the same way for dungeons and the arena. f = true for the level-4 (final) guardian.
function spawnBoss(act,f,x,y){const D=DUN[act-1],b=spawn('boss',x,y,false,f?D.b5:D.b3);b.bc=f?D.c5:D.c3;b.art='b'+act+(f?5:3);b.b5=f;b.hp=b.hpMax*=2;b.sm=D.sm;if(act>=3){b.spells=act===3?['chain']:act===4?['frost']:['chain','frost'];b.spCd=rnd(3,6)}
 if(f){b.hp=b.hpMax*=2.3;b.dmg*=1.45;b.r*=1.15;b.spd*=1.1}return b}

function arenaStart(){arenaOn=true;shopOpen=false;AR={cleared:0,state:'intro',t:3.5,t0:P.playT,g0:P.goldEarned,k0:P.kills};genArena();P.hp=P.hpMax;P.mp=P.mpMax}

function genArena(){
 dun=1;lvl=1;depth=5;TH=DUN[0];
 map=new Uint8Array(MW*MH).fill(1);expl=new Uint8Array(MW*MH).fill(1);rooms=[];enemies=[];minions.forEach(m=>m.dead=true);minions=[];projs=[];haz=[];areas=[];parts=[];floats=[];rings=[];bolts=[];items=[];props=[];torches=[];boss=null;pfTile=-1;
 for(let j=14;j<=50;j++)for(let i=13;i<=50;i++)map[j*MW+i]=0;
 for(const [px,py] of [[21,26],[42,26],[21,38],[42,38]])for(let a=0;a<2;a++)for(let b=0;b<2;b++)map[(py+b)*MW+px+a]=1;
 for(let i=14;i<=49;i+=4)torches.push({x:i*T+T/2,y:13*T+T*.6,ph:i});
 // a ring of 15 health and 15 resource potions along the walls: the only healing supply, so save them for the bosses
 for(let k=0;k<30;k++){let s=k*138/30;const w=35,h=34;let x,y;if(s<w){x=14+s;y=15}else if((s-=w)<h){x=49;y=15+s}else if((s-=h)<w){x=49-s;y=49}else{s-=w;x=14;y=49-s}items.push({k:k%2?'mp':'hp',x:x*T+T/2,y:y*T+T/2,ph:k})}
 stairs={x:-9999,y:-9999,active:false};upS={x:15*T,y:48*T};
 P.x=32*T;P.y=46*T;P.sx=P.x;P.sy=P.y;P.moveTo=null;P.target=null;P.inv=1.5;
 banner={t:3.4,txt:'The Endless Arena',sub:'The guardians have returned. Together.'};
 updFlow();cam.x=P.x;cam.y=P.y}

function arenaStage(){
 const s=AR.cleared,act=s%5+1,loop=Math.floor(s/5)+1;dun=act;TH=DUN[act-1];depth=act*5;
 const n=loop+1,gap=Math.min(4*T,30*T/n);let main=null;
 /* Difficulty is set per ROUND, so it only ever goes up. Rounds 1-5 keep their old values; after that each round is 12% tougher in health and 6% in damage than the one before, whichever act it is. */
 const base=a=>{const d0=depth;depth=a*5;const t=spawnBoss(a,true,0,0);depth=d0;enemies.splice(enemies.indexOf(t),1);return t};
 let H,D;if(s<5){const m=base(act);H=m.hpMax*Math.pow(1.05,s);D=m.dmg*Math.pow(1.03,s)}
 else{const m=base(5);H=m.hpMax*Math.pow(1.05,4)*Math.pow(1.12,s-4);D=m.dmg*Math.pow(1.03,4)*Math.pow(1.06,s-4)}
 for(let i=0;i<n;i++){const x=32*T+(i-(n-1)/2)*gap,y=(i%2?21:19)*T;
  const b=spawnBoss(act,i===0,x,y);b.hp=b.hpMax=i===0?H:H*.435;b.dmg=i===0?D:D*.69;b.aggro=true;b.mCd=2+i*.7;if(i===0)main=b}
 boss=main;shake=10;sfx('boom');
 banner={t:3.2,txt:main.name,sub:`Round ${s+1} · Act ${act}${loop>1?' · Loop '+loop:''} · ${n} guardians`}}

function arenaUpdate(dt){
 if(AR.state==='intro'||AR.state==='rest'){AR.t-=dt;if(AR.t<=0){arenaStage();AR.state='fight'}return}
 const live=enemies.find(e=>e.boss&&!e.dead);
 if(live){boss=live;return}
 AR.cleared++;for(const e of enemies)e.dead=true;
 const act=(AR.cleared-1)%5+1,loop=Math.floor((AR.cleared-1)/5)+1,gd=ri(40,70)*(act+loop*2);
 P.gold+=gd;P.goldEarned+=gd;P.hp=Math.min(P.hpMax,P.hp+P.hpMax*.5);P.mp=Math.min(P.mpMax,P.mp+P.mpMax*.5);
 msg(`+${gd} gold. Life and ${P.c.res} restored by half. Potions are only found on the arena walls.`,'#ffd24a');
 banner={t:2.8,txt:`Round ${AR.cleared} cleared`,sub:'Catch your breath. The next guardians stir.'};
 AR.state='rest';AR.t=7}

function arenaEnd(){if(state==='end')return;P.dead=true;state='end';paused=false;entryMode=P.hc?'hca':'arena';
 if(AR.cleared<1){campReturn();return}
 document.getElementById('win').hidden=false;document.getElementById('roll').hidden=true;document.getElementById('skip').hidden=true;showEntry()}

function drawArenaGate(){if(!P.beat)return;const x=ARENA.x,y=ARENA.y,p=.6+.4*Math.sin(time*2);g.save();g.translate(x,y);
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,18,34,9,0,0,7);g.fill();
 g.shadowColor='#c070ff';g.shadowBlur=22;for(let i=0;i<4;i++){g.strokeStyle=`rgba(${i%2?255:190},${i%2?200:110},255,${.5+.3*p})`;g.lineWidth=2.5;g.beginPath();g.ellipse(0,-12,12+i*5,26+i*3,time*(i%2?1:-1)*.8,0,4.6);g.stroke()}
 g.shadowBlur=0;g.textAlign='center';g.font=`700 12px ${FD}`;g.fillStyle='#e0c8ff';g.strokeStyle='#000';g.lineWidth=3;g.strokeText('THE ARENA',0,-58);g.fillText('THE ARENA',0,-58);g.restore()}
