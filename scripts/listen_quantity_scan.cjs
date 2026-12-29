// Which listening items carry a number their clip does not say.
//
// Found on B2U17, استماع ٣ «القيود», item 3: the key said «It pays for itself in two
// seasons» and the clip says «in one season». A learner hears one number and is told
// another, and there is no way for him to argue with it. The keyed option is typed in
// src/listening.ts next to the dialogue, so it can drift from the dialogue it is keyed
// to; nothing compared the two until this scan.
//
// It reads every LISTEN_QUESTIONS item whose keyed option carries a number or a
// quantity word, and checks that number against the dialogue's own English script -
// the text the clip was rendered from. Digits, words, compounds (twenty-two), once,
// twice and fractions are normalised to one signature.
//
//   node scripts/listen_quantity_scan.cjs
//
// 29 December: 389 dialogues, 885 items, 234 keyed options with a quantity, 3 that
// disagree - D146.3 (fixed), D243.2, D327.1.
const fs = require('fs');
const path = require('path');

// LISTEN_QUESTIONS is a plain object literal; strip the TS type lines and load it.
let s = fs.readFileSync('src/listening.ts', 'utf8');
const start = s.indexOf('export const LISTEN_QUESTIONS');
const eq = s.indexOf('= {', start);
let depth = 0, end = -1;
for (let i = eq + 2; i < s.length; i++) {
  if (s[i] === '{') depth++;
  else if (s[i] === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
}
s = 'module.exports = ' + s.slice(eq + 2, end);
fs.writeFileSync('/tmp/lq.js', s);
const LQ = require('/tmp/lq.js');

// Every dialogue file, keyed by dialogue id, English lines in order.
const texts = {};
for (const f of fs.readdirSync('src/data')) {
  if (!f.endsWith('dialogues.ts') && f !== 'dialogues.ts') continue;
  let t = fs.readFileSync(path.join('src/data', f), 'utf8');
  const m = t.match(/=\s*(\[[\s\S]*\])\s*;?\s*$/);
  if (!m) continue;
  let arr;
  try { arr = JSON.parse(m[1]); } catch (e) { continue; }
  for (const d of arr) {
    if (!d || !d.id || !d.lines) continue;
    texts[d.id] = d.lines.map((l) => l.en || '').join(' ');
  }
}

// A1's dialogues live in core.ts, not in a *dialogues.ts file.
try {
  const c = fs.readFileSync('src/data/core.ts', 'utf8');
  const j = c.slice(c.indexOf('{'));
  const core = JSON.parse(j.slice(0, j.lastIndexOf('}') + 1));
  for (const d of (core.dialogues || [])) {
    if (d && d.id && d.lines) texts[d.id] = d.lines.map((l) => l.en || '').join(' ');
  }
} catch (e) { console.error('core: ' + e.message); }

const NUM = {one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,
  eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,
  eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,
  eighty:80,ninety:90,hundred:100,thousand:1000};
const FRAC = {half:1,'a half':1,third:1,'a third':1,quarter:1,'a quarter':1,fifth:1,
  'a fifth':1,tenth:1,'a tenth':1,dozen:1,pair:1};

function sig(str) {
  const out = new Set();
  let t = ' ' + String(str).toLowerCase() + ' ';
  t = t.replace(/([a-z]+)-([a-z]+)/g, '$1 $2');   // twenty-two -> twenty two
  for (const [w, n] of Object.entries(NUM)) {
    if (new RegExp('\\b' + w + '\\b').test(t)) out.add('n:' + n);
  }
  if (/\btwice\b/.test(t)) out.add('n:2');
  if (/\bonce\b/.test(t)) out.add('n:1');
  if (/\bthrice\b/.test(t)) out.add('n:3');
  for (const w of Object.keys(FRAC)) if (new RegExp('\\b' + w + '\\b').test(t)) out.add('f:' + w.replace(/^a /, ''));
  if (/per ?cent|%/.test(t)) out.add('pct');
  for (const d of (t.match(/\d+/g) || [])) out.add('n:' + Number(d));
  // twenty two -> 22 only when they are adjacent as a compound
  const comp = t.match(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety) (one|two|three|four|five|six|seven|eight|nine)\b/g) || [];
  for (const c of comp) {
    const [a, b] = c.split(' ');
    out.add('n:' + (NUM[a] + NUM[b]));
  }
  return out;
}

const rows = [];
let items = 0, withQty = 0;
for (const [did, list] of Object.entries(LQ)) {
  const text = texts[did];
  for (let i = 0; i < list.length; i++) {
    items++;
    const it = list[i];
    const key = it.options[it.answer];
    const qs = sig(key);
    if (!qs.size) continue;
    withQty++;
    if (!text) { rows.push({did, i, key, q: it.q, why: 'no dialogue text found for ' + did}); continue; }
    const ts = sig(text);
    const missing = [...qs].filter((x) => !ts.has(x));
    if (missing.length) rows.push({did, i, key, q: it.q, missing, text: text.slice(0, 0)});
  }
}
console.log(JSON.stringify({dialogues: Object.keys(LQ).length, items, withQty, mismatches: rows.length, rows}, null, 1));
