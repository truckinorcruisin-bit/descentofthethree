'use strict';
/* Feckard's voice. Each line he says is looked up by a short hash of its text; if audio/<hash>.mp3 exists (made by the
   "Generate Feckard voice" GitHub Action) it plays, otherwise you hear soft mumble blips as the text types out.
   vhash() is also used by tools/make-voice.mjs, so the two always agree. */
const vhash=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};
const VOICE={on:true,man:null,au:null,loaded:false};
try{VOICE.on=localStorage.getItem('dot-voice')!=='off'}catch(e){}
function voiceLoad(){if(VOICE.loaded)return;VOICE.loaded=true;try{fetch('audio/manifest.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.h)VOICE.man=new Set(j.h)}).catch(()=>{})}catch(e){}}
function voicePlay(t){voiceStop();voiceLoad();if(!VOICE.on)return false;const h=vhash(t);
 if(VOICE.man&&VOICE.man.has(h)){try{const a=new Audio('audio/'+h+'.mp3');a.volume=.9;a.play().catch(()=>{});VOICE.au=a;return true}catch(e){}}return false}
function voiceStop(){if(VOICE.au){try{VOICE.au.pause()}catch(e){}VOICE.au=null}}
function voiceToggle(){VOICE.on=!VOICE.on;try{localStorage.setItem('dot-voice',VOICE.on?'on':'off')}catch(e){}if(!VOICE.on)voiceStop()}
function blip(){if(!VOICE.on||typeof AC==='undefined'||!AC)return;try{const o=AC.createOscillator(),gn=AC.createGain();o.type='sawtooth';o.frequency.value=80+Math.random()*55;gn.gain.value=.045;gn.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.06);o.connect(gn);gn.connect(AC.destination);o.start();o.stop(AC.currentTime+.07)}catch(e){}}
if(typeof document!=='undefined'&&typeof fetch==='function')voiceLoad();
