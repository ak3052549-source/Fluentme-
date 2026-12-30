// Items whose keyed option has nothing to do with the line that explains it.
//
// B2U31's D188 item 2 keyed «A Tuesday.» and explained it with «Two is not a failure» -
// the option that belonged there was something like «Not a failure.», and it had been
// replaced without the answer index moving. A learner who listened and answered «A failure.»
// was marked wrong, and no option said what the clip says.
//
// The reveal quotes the line that justifies the key, so the key and the reveal are two
// records of one fact. This compares them: a keyed option that shares no content word with
// its own reveal is listed. It lists; a person decides, because a paraphrase is allowed.
//
//   node scripts/key_reveal_scan.cjs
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
    a.forEach((it, i) => { if (it && it.kind === 'listen') out.push({ did: null, n: i + 1, it, where: f }); });
  }
  return out;
}

const STOP = new Set(('a an the and or but if of to in on at for with from by as is are was were be been being ' +
  'it its this that these those he she they them his her their you your i we our not no so than then ' +
  'do does did done has have had will would can could should may might must there here what which who whom ' +
  'when where why how all any some more most much many one two three four five six seven eight nine ten ' +
  'about into over under again also just only very same other another such own out up down off').split(/\s+/));
// A crude stem, so «keeping» matches «keep» and «upheld» matches «uphold». A paraphrase
// still shares a stem often enough that this list stays short enough to read.
const stem = (w) => w.replace(/ing$/, '').replace(/ed$/, '').replace(/es$/, '').replace(/s$/, '')
  .replace(/ied$/, 'y').replace(/(.)\1$/, '$1');
const words = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9\s']/g, ' ').split(/\s+/)
  .filter((w) => w && !STOP.has(w) && w.length > 2).map(stem);

const items = loadListening().concat(loadExams());
const flagged = [];
let checked = 0;
for (const rec of items) {
  const opts = rec.it.options || [];
  const ans = rec.it.answer;
  if (!opts.length || typeof ans !== 'number' || !opts[ans]) continue;
  const why = String(rec.it.why || rec.it.explain || '');
  const quotes = [...why.matchAll(/"([^"]{8,})"/g)].map((m) => m[1]);
  if (!quotes.length) continue;
  checked += 1;
  const key = words(opts[ans]);
  const reveal = new Set(words(quotes.join(' ')));
  if (!key.length) continue;
  const shared = key.filter((w) => reveal.has(w));
  if (!shared.length) flagged.push({ did: rec.did, where: rec.where, n: rec.n, q: rec.it.q || rec.it.prompt, key: opts[ans], why: quotes.join(' / ') });
}
console.log(JSON.stringify({ items: items.length, checked, flagged: flagged.length, rows: flagged }, null, 1));
