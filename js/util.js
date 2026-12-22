'use strict';
/* Shared helpers: canvas sizing, random/math helpers, sound effects. */
'use strict';
const cv=document.getElementById('game'),g=cv.getContext('2d');
const dk=document.createElement('canvas'),dg=dk.getContext('2d');
let VW=800,VH=600,DPR=1,ZOOM=1;
const FD="'Cinzel',Georgia,serif",FB="'Spectral',Georgia,serif";
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)],chance=p=>Math.random()<p;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d};
function resize(){DPR=Math.min(window.devicePixelRatio||1,2);const r=cv.getBoundingClientRect();VW=r.width||innerWidth;VH=r.height||innerHeight;cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR);dk.width=cv.width;dk.height=cv.height;ZOOM=clamp(Math.min(VW,VH)/620,.75,1.35)}
let AC=null;
function sfx(t,force){if(!AC||(!force&&typeof SFX_ON!=='undefined'&&!SFX_ON))return;if(typeof sfxQuiet!=='undefined'&&sfxQuiet>0)return;if(typeof sfxFile==='function'&&sfxFile('fx_'+t))return;try{const c={hit:[170,.06,'square',.04],cast:[480,.12,'sawtooth',.035],hurt:[110,.14,'sawtooth',.06],pick:[760,.09,'triangle',.05],lvl:[620,.4,'triangle',.07],boom:[70,.25,'square',.07]}[t];const o=AC.createOscillator(),v=AC.createGain();o.type=c[2];o.frequency.value=c[0];o.frequency.exponentialRampToValueAtTime(c[0]*(t==='lvl'||t==='pick'?1.6:.5),AC.currentTime+c[1]);v.gain.value=c[3];v.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+c[1]);o.connect(v);v.connect(AC.destination);o.start();o.stop(AC.currentTime+c[1])}catch(e){}}
