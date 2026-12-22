/* Sound-effect files. Drop an mp3 (or wav) into the audio/sfx/ folder using the exact name from the list in
   audio/sfx/README.txt and the game plays it instead of the built-in beep. A missing file is simply skipped. */
const SFXBUF={},SFXTRY={};
let SFXVOL=.9,sfxQuiet=0;
const sfxSlug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
const skillSfxName=(id,i)=>id+'_'+sfxSlug(CL[id].skills[i].n);
const attackSfxName=id=>id+'_attack';
async function sfxLoad(name){if(SFXTRY[name]||!AC)return;SFXTRY[name]=1;
 for(const ext of ['mp3','wav']){try{const r=await fetch('audio/sfx/'+name+'.'+ext);if(!r.ok)continue;const ab=await r.arrayBuffer();SFXBUF[name]=await new Promise((ok,no)=>AC.decodeAudioData(ab,ok,no));return}catch(e){}}}
/* Names for the generic built-in sounds are fx_hit, fx_boom, fx_cast, fx_pick, fx_lvl and fx_hurt. */
function sfxPreload(id){if(!AC)return;const c=CL[id];sfxLoad(attackSfxName(id));c.skills.forEach((s,i)=>sfxLoad(skillSfxName(id,i)));['hit','boom','cast','pick','lvl','hurt'].forEach(t=>sfxLoad('fx_'+t))}
function sfxFile(name,vol){const b=SFXBUF[name];if(!b||!AC)return false;if(typeof SFX_ON!=='undefined'&&!SFX_ON)return true;
 try{const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=(vol||1)*SFXVOL;s.connect(g);g.connect(AC.destination);s.start(0)}catch(e){return false}return true}
