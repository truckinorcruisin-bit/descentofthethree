'use strict';
/* Keyboard, mouse and touch controls. */
/* ---------- input state ---------- */
const keys={},mouse={sx:0,sy:0,down:false,shift:false,lock:false},joy={id:null,ox:0,oy:0,dx:0,dy:0},held={atk:false,s:[false,false,false,false]};
let touchMode=false,showChar=false,buttons=[];const btnPtr=new Map();
const toWorld=(sx,sy)=>({x:(sx-VW/2)/ZOOM+cam.x,y:(sy-VH/2)/ZOOM+cam.y});
function aimPoint(){if(touchMode){const e=nearestEnemy(P.x,P.y,460,true);return e?{x:e.x,y:e.y}:{x:P.x+Math.cos(P.face)*220,y:P.y+Math.sin(P.face)*220}}return toWorld(mouse.sx,mouse.sy)}
const uiHit=(sx,sy)=>[...buttons].reverse().find(b=>b.w?Math.abs(sx-b.x)<=b.w/2&&Math.abs(sy-b.y)<=b.h/2:Math.hypot(b.x-sx,b.y-sy)<=b.r+4);
function press(b,pid){
 if(b.id[0]==='s'&&b.id.length===2){const i=+b.id[1];held.s[i]=true;btnPtr.set(pid,b.id);tryCast(i)}
 else if(b.id==='atk'){held.atk=true;btnPtr.set(pid,'atk')}
 else if(b.id==='hp')drink('hp');else if(b.id==='mp')drink('mp');else if(b.id==='psn')throwPoison();else if(b.id.slice(0,3)==='mn:')menuClick(b.id);
 else if(b.id.slice(0,3)==='fg:')forgeClick(b.id);else if(b.id.slice(0,4)==='shop')shopClick(b.id);else if(b.id==='char')showChar=!showChar;else if(b.id==='pause')paused=true}
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{
 if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(x){}}
 const r=cv.getBoundingClientRect(),sx=e.clientX-r.left,sy=e.clientY-r.top;mouse.sx=sx;mouse.sy=sy;
 if(e.pointerType==='touch')touchMode=true;
 if(paused){const pb=uiHit(sx,sy);if(pb&&pb.id==='setg'){openSettings('pause');return}paused=false;return}if(state!=='play')return;
 try{cv.setPointerCapture(e.pointerId)}catch(x){}
 const b=uiHit(sx,sy);if(b){press(b,e.pointerId);return}
 if(!dun&&(shopOpen||menu||npcTap(sx,sy)))return;
 if(e.pointerType==='touch'){if(sx<VW*.6&&joy.id===null){joy.id=e.pointerId;joy.ox=sx;joy.oy=sy;joy.dx=joy.dy=0}return}
 if(e.button===2){tryCast(0);return}
 mouse.down=true;mouse.shift=e.shiftKey;const w=toWorld(sx,sy);const t=enemies.find(en=>!en.dead&&Math.hypot(en.x-w.x,en.y-w.y)<en.r+10);
 if(t&&!e.shiftKey){P.target=t;P.moveTo=null;mouse.lock=true}else{mouse.lock=false;P.target=null;if(!e.shiftKey)setMove(w.x,w.y)}});
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),sx=e.clientX-r.left,sy=e.clientY-r.top;
 if(e.pointerType!=='touch'){mouse.sx=sx;mouse.sy=sy;mouse.shift=e.shiftKey}
 if(e.pointerId===joy.id){let dx=(sx-joy.ox)/48,dy=(sy-joy.oy)/48;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l;joy.ox=sx-dx*48;joy.oy=sy-dy*48}joy.dx=dx;joy.dy=dy;joy.cx=sx;joy.cy=sy}});
const up=e=>{if(e.pointerId===joy.id){joy.id=null;joy.dx=joy.dy=0}
 const b=btnPtr.get(e.pointerId);if(b){btnPtr.delete(e.pointerId);if(b==='atk')held.atk=false;else held.s[+b[1]]=false}
 if(e.pointerType!=='touch'){mouse.down=false;mouse.lock=false}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();
 if(keys[k]&&k!==' ')return;keys[k]=true;if(state!=='play')return;
 if(k>='1'&&k<='4')tryCast(+k-1);else if(k==='q')drink('hp');else if(k==='r')throwPoison();else if(k==='e')drink('mp');else if(k==='c')showChar=!showChar;else if(k==='f')campTalk();else if(k==='escape'||k==='p'){if(menu)menu=null;else if(fgAsk)fgAsk=false;else if(shopAsk!==null)shopAsk=null;else if(shopTab!=='buy'&&shopFrom!=='forge')shopTab='buy';else if(shopOpen)shopOpen=false;else paused=!paused}});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;mouse.down=false});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play')paused=true});
addEventListener('resize',resize);
