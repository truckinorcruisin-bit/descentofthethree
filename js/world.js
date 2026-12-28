'use strict';
/* World state, dungeon generation, pathfinding, line of sight and enemy spawning. */
/* ---------- world ---------- */
const MW=64,MH=64,T=32,DX=[1,-1,0,0,1,1,-1,-1],DY=[0,0,1,-1,1,-1,1,-1];
let map,expl,rooms,torches,stairs,depth=1,dun=0,lvl=1,TH=null,goFn=null,upS=null,state='title',paused=false,time=0,shake=0,fade=0,fadeDir=0,banner={t:0,txt:''};
let enemies=[],minions=[],projs=[],areas=[],parts=[],floats=[],rings=[],bolts=[],items=[],props=[],msgs=[],pf=null,pfTile=-1,boss=null;
const cam={x:0,y:0},P={};

const msg=(t,c)=>{msgs.unshift({t,c:c||'#e9dcc0',life:6});if(msgs.length>5)msgs.pop()};
const solid=(px,py)=>{const i=Math.floor(px/T),j=Math.floor(py/T);return i<0||j<0||i>=MW||j>=MH||map[j*MW+i]===1};
const free=(x,y,r)=>!solid(x-r,y-r)&&!solid(x+r,y-r)&&!solid(x-r,y+r)&&!solid(x+r,y+r);
function moveEnt(e,dx,dy){const r=e.r*.75;if(dx&&free(e.x+dx,e.y,r))e.x+=dx;if(dy&&free(e.x,e.y+dy,r))e.y+=dy}
function los(a,b){const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/10);for(let i=1;i<n;i++){if(solid(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false}return true}
function bfs(tx,ty){const f=new Int16Array(MW*MH).fill(-1),q=new Int32Array(MW*MH);let h=0,t=0;if(tx<0||ty<0||tx>=MW||ty>=MH||map[ty*MW+tx]===1)return f;f[ty*MW+tx]=0;q[t++]=ty*MW+tx;
 while(h<t){const c=q[h++],cx=c%MW,cy=(c/MW)|0,d=f[c];for(let k=0;k<8;k++){const nx=cx+DX[k],ny=cy+DY[k];if(nx<0||ny<0||nx>=MW||ny>=MH)continue;const n=ny*MW+nx;if(f[n]>=0||map[n]===1)continue;if(DX[k]&&DY[k]&&(map[cy*MW+nx]===1||map[ny*MW+cx]===1))continue;f[n]=d+1;q[t++]=n}}return f}
function flowDir(f,x,y){const cx=Math.floor(x/T),cy=Math.floor(y/T);if(cx<0||cy<0||cx>=MW||cy>=MH)return null;let best=f[cy*MW+cx];if(best<0)return null;let bx=-1,by=-1;
 for(let k=0;k<8;k++){const nx=cx+DX[k],ny=cy+DY[k];if(nx<0||ny<0||nx>=MW||ny>=MH)continue;if(DX[k]&&DY[k]&&(map[cy*MW+nx]===1||map[ny*MW+cx]===1))continue;const v=f[ny*MW+nx];if(v>=0&&v<best){best=v;bx=nx;by=ny}}
 return bx<0?null:{x:bx*T+T/2,y:by*T+T/2}}
function nearFloor(tx,ty){for(let r=0;r<4;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const x=tx+i,y=ty+j;if(x>0&&y>0&&x<MW&&y<MH&&map[y*MW+x]===0)return{x,y}}return null}
function updFlow(){const t=Math.floor(P.y/T)*MW+Math.floor(P.x/T);if(t!==pfTile){pfTile=t;pf=bfs(Math.floor(P.x/T),Math.floor(P.y/T))}}

function genLevel(){
 map=new Uint8Array(MW*MH).fill(1);expl=new Uint8Array(MW*MH);rooms=[];enemies=[];minions.forEach(m=>m.dead=true);minions=[];projs=[];haz=[];areas=[];parts=[];floats=[];rings=[];bolts=[];items=[];props=[];torches=[];boss=null;pfTile=-1;TH=dun?DUN[dun-1]:CAMP;upS=null;if(!dun)return genCamp();
 const open=(x,y)=>{if(x>0&&y>0&&x<MW-1&&y<MH-1)map[y*MW+x]=0};
 for(let tr=0,want=11+Math.min(7,depth);rooms.length<want&&tr<500;tr++){
  const w=ri(6,12),h=ri(6,11),x=ri(2,MW-w-3),y=ri(2,MH-h-3);
  if(rooms.some(o=>x<o.x+o.w+2&&x+w+2>o.x&&y<o.y+o.h+2&&y+h+2>o.y))continue;
  rooms.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)});for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)map[j*MW+i]=0}
 const link=(a,b)=>{let x=a.cx,y=a.cy;while(x!==b.cx){open(x,y);open(x,y+1);x+=Math.sign(b.cx-x)}while(y!==b.cy){open(x,y);open(x+1,y);y+=Math.sign(b.cy-y)}};
 for(let i=1;i<rooms.length;i++){let bj=0,bd=1e9;for(let j=0;j<i;j++){const d=Math.hypot(rooms[i].cx-rooms[j].cx,rooms[i].cy-rooms[j].cy);if(d<bd){bd=d;bj=j}}link(rooms[i],rooms[bj])}
 for(let k=0;k<3;k++)link(pick(rooms),pick(rooms));
 const st=rooms[0];P.x=st.cx*T+T/2;P.y=st.cy*T+T/2;P.sx=P.x;P.sy=P.y;P.moveTo=null;P.target=null;
 let far=rooms[1],fd=0;for(const r of rooms){const d=Math.hypot(r.cx-st.cx,r.cy-st.cy);if(d>fd){fd=d;far=r}}
 const isBoss=lvl===2||lvl===LV;stairs={x:far.cx*T+T/2,y:far.cy*T+T/2,active:!isBoss};upS={x:st.cx*T+T/2-T*2,y:st.cy*T+T/2};
 for(const r of rooms){for(let k=ri(2,3);k>0;k--){const tx=r.x+ri(0,r.w-1);torches.push({x:tx*T+T/2,y:(r.y-1)*T+T*.6,ph:rnd(0,6)})}
  if(r!==st&&r!==far){for(let k=ri(0,3);k>0;k--)props.push({x:(r.x+ri(1,r.w-2))*T+T/2,y:(r.y+ri(1,r.h-2))*T+T/2,r:10})}}
 const pool=TH.pool.slice();if(lvl>=2)pool.push(...TH.pool2);if(lvl===LV)pool.push(...TH.pool2);
 for(const r of rooms){if(r===st)continue;
  const n=r===far&&isBoss?2:Math.min(8,ri(2,4)+(depth>2?1:0)+Math.floor(depth/4));
  for(let k=0;k<n;k++)spawn(pick(pool),(r.x+ri(1,r.w-2))*T+T/2,(r.y+ri(1,r.h-2))*T+T/2,k===0&&chance(.14+depth*.01))}
 if(isBoss)boss=spawnBoss(dun,lvl===LV,stairs.x,stairs.y-T);
 banner={t:3.2,txt:TH.n+' - Level '+lvl,sub:isBoss?(lvl===LV?'The guardian awaits':'A powerful foe lurks here'):TH.sub};
 updFlow();cam.x=P.x;cam.y=P.y;
}

function spawn(k,x,y,elite,name){
 const nmf=P.nm&&!arenaOn,t=ET[k],hm=(1+.45*(depth-1))*(k==='boss'?1:[1,1,1.5,2,2.6][(dun||1)-1])*(nmf?(k==='boss'?1.5:1.8):1),dm=(1+.28*(depth-1))*(nmf?1.35:1);/* acts 3-5: regular monsters have 1.5x / 2x / 2.6x life */
 const e={k,t,x,y,r:t.r,hp:t.hp*hm,dmg:t.dmg*dm,spd:t.spd,cd:rnd(.2,1),aggro:false,slow:0,stun:0,flash:0,face:0,kx:0,ky:0,elite:!!elite,boss:k==='boss',name:name||t.n,ph:rnd(0,6),atk:0,wind:0,charge:0,chCd:4,slCd:5,summ:false};
 if(elite){e.hp*=3;e.dmg*=1.4;e.r*=1.2;e.name=pick(['Gnarl','Vex','Mord','Skorn','Brakk','Ilth'])+' the '+t.n}
 
 e.hpMax=e.hp;if(t.spells)e.spells=t.spells;if(elite&&((dun||0)>=2||arenaOn))e.spells=[pick(['chain','frost'])];if(e.spells)e.spCd=rnd(2,5);enemies.push(e);return e}
