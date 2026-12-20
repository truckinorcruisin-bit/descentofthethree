// Generates Feckard's voice clips with ElevenLabs. Run by the "Generate Feckard voice" GitHub Action.
// It lists every line Feckard can say (voiceCatalog() in js/talk.js), skips lines that already have a clip,
// and saves new ones to audio/<hash>.mp3. Then it rewrites audio/manifest.json.
// Env: ELEVENLABS_API_KEY, ELEVENLABS_VOICE_ID (required), MODEL, MAX_CHARS, DRY=1, API_BASE (tests only).
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const audio = path.join(root, 'audio');
const KEY = process.env.ELEVENLABS_API_KEY, VOICE_ID = process.env.ELEVENLABS_VOICE_ID;
const MODEL = process.env.MODEL || 'eleven_turbo_v2_5';
const MAX_CHARS = +(process.env.MAX_CHARS || 12000);
const DRY = !!process.env.DRY;
const BASE = process.env.API_BASE || 'https://api.elevenlabs.io';

// Load the game's own line lists (no browser needed: these files only declare data and functions).
const ctx = vm.createContext({console, Math});
for (const f of ['js/voice.js', 'js/data.js', 'js/forge.js', 'js/talk.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, {filename: f});
const {lines, hashes} = vm.runInContext('({lines:voiceCatalog(),hashes:voiceCatalog().map(vhash)})', ctx);

fs.mkdirSync(audio, {recursive: true});
const have = f => fs.existsSync(path.join(audio, f + '.mp3'));
const todo = lines.map((text, i) => ({text, h: hashes[i]})).filter(x => !have(x.h));
const chars = todo.reduce((n, x) => n + x.text.length, 0);
console.log(`Lines Feckard can say: ${lines.length}. Already voiced: ${lines.length - todo.length}. To generate: ${todo.length} (${chars} characters).`);

function writeManifest() {
  const h = fs.readdirSync(audio).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)).sort();
  fs.writeFileSync(path.join(audio, 'manifest.json'), JSON.stringify({h}) + '\n');
  console.log(`Manifest lists ${h.length} clips.`);
}

if (DRY) { for (const x of todo) console.log(`  [${x.h}] ${x.text}`); writeManifest(); process.exit(0); }
if (!todo.length) { writeManifest(); console.log('Nothing to do.'); process.exit(0); }
if (!KEY || !VOICE_ID) { console.error('Missing ELEVENLABS_API_KEY or ELEVENLABS_VOICE_ID. Check the repository secrets.'); process.exit(1); }
if (chars > MAX_CHARS) { console.error(`Refusing to generate ${chars} characters (limit ${MAX_CHARS}). Raise MAX_CHARS if that is intended.`); process.exit(1); }

const sleep = ms => new Promise(r => setTimeout(r, ms));
let made = 0, stopped = false;
for (const x of todo) {
  let ok = false;
  for (let attempt = 1; attempt <= 4 && !ok; attempt++) {
    const res = await fetch(`${BASE}/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_64`, {
      method: 'POST',
      headers: {'xi-api-key': KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg'},
      body: JSON.stringify({text: x.text, model_id: MODEL, voice_settings: {stability: 0.5, similarity_boost: 0.75}})
    });
    if (res.ok) { fs.writeFileSync(path.join(audio, x.h + '.mp3'), Buffer.from(await res.arrayBuffer())); made++; ok = true; console.log(`  made ${x.h} (${x.text.length} chars)`); break; }
    const body = (await res.text()).slice(0, 300);
    if (res.status === 401) { console.error(`ElevenLabs rejected the key (401). ${body}`); writeManifest(); process.exit(1); }
    if (res.status === 402 || /quota/i.test(body)) { console.warn(`::warning::ElevenLabs credits ran out. Made ${made} new clips; run again after your credits renew.`); stopped = true; break; }
    if (res.status === 404 || res.status === 400 || res.status === 422) { console.error(`ElevenLabs refused the request (${res.status}). Check the voice ID and model. ${body}`); writeManifest(); process.exit(1); }
    console.warn(`  attempt ${attempt} failed (${res.status}); retrying...`);
    await sleep(2000 * attempt);
  }
  if (stopped) break;
  if (!ok) { console.error(`Could not generate "${x.text.slice(0, 40)}..." after retries.`); writeManifest(); process.exit(1); }
  await sleep(300);
}
writeManifest();
console.log(`Done. Generated ${made} new clips.`);
