/* Settings: sound switches, and the mobile audio unlock.
   Phones keep a Web Audio context "suspended" until a real tap, and iPhones mute it entirely while the ringer switch is
   on silent. audioUnlock() wakes the context on every tap, and plays a silent looping clip that moves iOS onto its
   media volume so the ringer switch no longer mutes the game. */
let SFX_ON=true,silentEl=null;
try{SFX_ON=localStorage.getItem('dot-sfx')!=='off'}catch(e){}
function silentWav(){const n=800,b=new Uint8Array(44+n*2),d=new DataView(b.buffer),s=(o,t)=>{for(let i=0;i<t.length;i++)b[o+i]=t.charCodeAt(i)};
 s(0,'RIFF');d.setUint32(4,36+n*2,true);s(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,16000,true);d.setUint16(32,2,true);d.setUint16(34,16,true);s(36,'data');d.setUint32(40,n*2,true);
 let bin='';for(const v of b)bin+=String.fromCharCode(v);return 'data:audio/wav;base64,'+btoa(bin)}
function audioUnlock(){try{
 if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}
 if(AC&&AC.state!=='running'&&AC.resume)AC.resume();
 if(AC){const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0)}
 if(!silentEl){silentEl=new Audio(silentWav());silentEl.loop=true;silentEl.volume=.02;silentEl.setAttribute('playsinline','')}
 if(silentEl.paused){const p=silentEl.play();if(p&&p.catch)p.catch(()=>{})}
}catch(e){}}
['touchstart','touchend','pointerup','click','keydown'].forEach(ev=>document.addEventListener(ev,audioUnlock,{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)audioUnlock()});
function sfxToggle(){SFX_ON=!SFX_ON;try{localStorage.setItem('dot-sfx',SFX_ON?'on':'off')}catch(e){}}
let setFrom='title';
function drawSettings(){$('set-sfx').textContent='Sound effects: '+(SFX_ON?'ON':'OFF');$('set-voice').textContent='Feckard\'s voice: '+(VOICE.on?'ON':'OFF');
 $('set-state').textContent='Audio status: '+(AC?AC.state==='running'?'ready':'waiting for a tap ('+AC.state+')':'not started')}
function openSettings(from){setFrom=from||'title';$('settings').hidden=false;audioUnlock();drawSettings()}
$('settings-btn').onclick=()=>openSettings('title');
$('set-sfx').onclick=()=>{sfxToggle();audioUnlock();drawSettings();if(SFX_ON)sfx('pick')};
$('set-voice').onclick=()=>{voiceToggle();audioUnlock();drawSettings()};
$('set-test').onclick=()=>{audioUnlock();sfx('boom',1);setTimeout(()=>sfx('pick',1),180);setTimeout(()=>sfx('lvl',1),360);try{const u=new Audio(silentWav());u.play().catch(()=>{})}catch(e){}
 setTimeout(drawSettings,400);$('set-note').hidden=false};
$('set-close').onclick=()=>{$('settings').hidden=true};
