// Formula boxes that reject a form their own rule line offers.
//
// B2U31's «slow down» box said in its rule that a noun object may sit either side -
// «slow it down» or «slow down the music» - and then marked «Slow down the music so that
// nobody slips.» wrong, telling the learner «مع المفعول نقول slow the music down». So the
// box taught a correct form and failed the learner for using it, on the same card.
//
// The contradiction is inside one card, which makes it the cheapest class in the course to
// scan: take every box's wrong examples and look for a run of words from the example that
// the box's own rule line also carries. It lists candidates; a person decides, because a
// rule line can quote a wrong form in order to forbid it.
//
//   node scripts/frame_contradiction_scan.cjs
const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('src/data').filter((f) => /^b\d|^c\d|^u\d|^a\d/.test(f) && f.endsWith('.ts'));
const frames = [];
for (const f of files) {
  const t = fs.readFileSync(path.join('src/data', f), 'utf8');
  if (!t.includes('"frame"')) continue;
  for (const m of t.matchAll(/\{\s*"id": "([A-Z0-9-]+)",\s*"unit": "([A-Z0-9]+)",\s*"frame": "([^"]*)",[\s\S]*?"examples": \[([\s\S]*?)\]\s*\}/g)) {
    frames.push({ id: m[1], unit: m[2], frame: m[3], body: m[0], where: f });
  }
}
const norm = (x) => String(x || '').toLowerCase().replace(/[.,;:!?"«»]/g, '').replace(/\s+/g, ' ').trim();
const hits = [];
for (const fr of frames) {
  const rule = norm((fr.body.match(/"when_ar": "([^"]*)"/) || [])[1] || '');
  if (!rule) continue;
  const exBlock = fr.body.slice(fr.body.indexOf('"examples"'));
  for (const em of exBlock.matchAll(/\{\s*"en": "([^"]*)",\s*"ok": false([\s\S]*?)\}/g)) {
    const wrong = norm(em[1]);
    const words = wrong.split(' ').filter((w) => w.length > 2);
    // the longest run of the wrong example's words that the rule also carries
    for (let n = Math.min(6, words.length); n >= 4; n -= 1) {
      for (let i = 0; i + n <= words.length; i += 1) {
        const run = words.slice(i, i + n).join(' ');
        if (rule.includes(run)) { hits.push({ id: fr.id, unit: fr.unit, where: fr.where, run, wrong: em[1], why: (em[2].match(/"why_ar": "([^"]*)"/) || [])[1] }); i = words.length; break; }
      }
      if (hits.length && hits[hits.length - 1].id === fr.id) break;
    }
  }
}
console.log(JSON.stringify({ frames: frames.length, flagged: hits.length, rows: hits }, null, 1));
