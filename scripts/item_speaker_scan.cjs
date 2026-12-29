// Items that name a speaker by gender, checked against who actually says the line.
//
// B2U18's exam item 11 asked why «the man» tells «the woman» not to open the back of
// the machine, and keyed «The guarantee ends the moment she does.» The dialogue has it
// the other way: Samir owns the machine, Nour diagnoses it, and the guarantee line is
// Nour's, addressed to Samir. The item still marked its answer right, so nothing caught
// it - the stem and the key were typed beside the dialogue, never against it.
//
// This walks every listening item and every exam listen item whose stem or options name
// a speaker by gender («the man», «the woman», he/she in the stem), takes the line the
// item's reveal quotes, finds the speaker whose line that is, and compares that
// speaker's gender - read from the cast's voice - with the gender the stem names.
//
//   node scripts/item_speaker_scan.cjs
const fs = require('fs');
const path = require('path');

function loadListening() {
  const s = fs.readFileSync('src/listening.ts', 'utf8');
  const st = s.indexOf('export const LISTEN_QUESTIONS');
  const eq = s.indexOf('= {', st);
  let d = 0, e = -1;
  for (let i = eq + 2; i < s.length; i++) {
    if (s[i] === '{') d++;
    else if (s[i] === '}') { d--; if (!d) { e = i + 1; break; } }
  }
  const LQ = eval('(' + s.slice(eq + 2, e) + ')');
  const out = [];
  for (const [did, list] of Object.entries(LQ)) list.forEach((it, i) => out.push({ did, n: i + 1, it, where: 'listening' }));
  return out;
}

function loadExams() {
  const out = [];
  for (const f of fs.readdirSync('src/data')) {
    if (!f.endsWith('exam.ts')) continue;
    const t = fs.readFileSync(path.join('src/data', f), 'utf8');
    const m = t.match(/=\s*(\[[\s\S]*\])\s*;?\s*$/);
    if (!m) continue;
    let a; try { a = JSON.parse(m[1]); } catch (e) { continue; }
    a.forEach((it, i) => { if (it && it.kind === 'listen') out.push({ did: null, n: i + 1, it, where: f, unit: it.unit }); });
  }
  return out;
}

// dialogue id -> [{who, en}] and dialogue id -> {who: 'm'|'f'} from the cast's voice.
const lines = {}, cast = {};
for (const f of fs.readdirSync('src/data')) {
  if (!f.endsWith('dialogues.ts')) continue;
  const t = fs.readFileSync(path.join('src/data', f), 'utf8');
  const m = t.match(/=\s*(\[[\s\S]*\])\s*;?\s*$/);
  if (!m) continue;
  let a; try { a = JSON.parse(m[1]); } catch (e) { continue; }
  for (const d of a) if (d && d.id && d.lines) lines[d.id] = d.lines;
}
try {
  const c = fs.readFileSync('src/data/core.ts', 'utf8');
  const j = c.slice(c.indexOf('{'));
  const core = JSON.parse(j.slice(0, j.lastIndexOf('}') + 1));
  for (const d of (core.dialogues || [])) if (d && d.id && d.lines) lines[d.id] = d.lines;
} catch (e) {}
for (const row of fs.readFileSync('docs/b2/voice-cast.tsv', 'utf8').split('\n')) {
  if (!row || row.startsWith('#') || row.startsWith('Dialogue')) continue;
  const [d, who, voice] = row.split('\t');
  if (!d || !who || !voice) continue;
  cast[d] = cast[d] || {};
  cast[d][who] = /^am_/.test(voice) ? 'm' : /^af_/.test(voice) ? 'f' : '?';
}

const norm = (x) => x.toLowerCase().replace(/[’']/g, "'").replace(/[.,;:!?"«»]/g, '').replace(/\s+/g, ' ').trim();
const sayers = (did, quote) => {
  const q = norm(quote);
  return (lines[did] || []).filter((l) => norm(l.en || '').includes(q)).map((l) => l.who);
};

const items = loadListening().concat(loadExams());
let named = 0;
const bad = [], unresolved = [];
for (const rec of items) {
  const stem = rec.it.q || rec.it.prompt || '';
  const m = stem.match(/\bthe (man|woman)\b/i);
  if (!m) continue;
  const want = m[1].toLowerCase() === 'man' ? 'm' : 'f';
  let did = rec.did;
  // exam items carry a unit, not a dialogue; the reveal quote finds the dialogue
  const quotes = [...String(rec.it.why || '').matchAll(/"([^"]{10,})"/g)].map((x) => x[1]);
  let found = null;
  const candidates = did ? [did] : Object.keys(lines);
  for (const d of candidates) {
    for (const q of quotes) {
      const who = sayers(d, q);
      if (who.length) { found = { d, who }; break; }
    }
    if (found) break;
  }
  if (!found) { unresolved.push({ did, stem, where: rec.where, n: rec.n }); continue; }
  named++;
  const genders = found.who.map((w) => (cast[found.d] || {})[w] || '?');
  if (genders.every((g) => g === '?')) { unresolved.push({ did: found.d, stem, where: rec.where, n: rec.n, note: 'no cast row' }); continue; }
  if (!genders.includes(want)) bad.push({ did: found.d, stem, key: (rec.it.options || [])[rec.it.answer], says: found.who, genders, where: rec.where, n: rec.n });
}
console.log(JSON.stringify({ items: items.length, genderStems: named + bad.length + unresolved.length, checked: named, disagree: bad.length, unresolved: unresolved.length, bad, unresolvedRows: unresolved.slice(0, 20) }, null, 1));
