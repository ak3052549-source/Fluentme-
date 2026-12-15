// Builds every unit's exam two hundred times and reports any count other than
// thirteen, plus a starved pool that must throw rather than shrink the exam.
// Run through tests/exam_count_test.py, which compiles the app first.
const Module = require('module');
const orig = Module._resolveFilename;
Module._resolveFilename = function (r, p, i, o) {
    if (/\.(mp3|png|jpg|svg|css)$/.test(r)) return '/tmp/stub.' + r.split('.').pop();
    return orig.apply(this, arguments);
};
['.mp3', '.png', '.jpg', '.svg', '.css'].forEach(e => { require.extensions[e] = (m, p) => { m.exports = p; }; });
const U = require(process.env.EXAMBUILD + '/UnitExam.js');
const Dmod = require(process.env.EXAMBUILD + '/data/index.js');
const D = Dmod.D || Dmod.default || Dmod;
const RUNS = 200;
let bad = 0;
for (const u of D.units) {
    const seen = {};
    for (let i = 0; i < RUNS; i += 1) {
        const it = U.buildItems(u.id);
        const by = {};
        it.forEach(x => { by[x.kind] = (by[x.kind] || 0) + 1; });
        const sig = it.length + ':' + JSON.stringify(by);
        seen[sig] = (seen[sig] || 0) + 1;
    }
    const keys = Object.keys(seen);
    const expected = u.id === 'B2U1' ? {word:6, grammar:2, pattern:2, listen:3} : {word:5, grammar:3, pattern:2, listen:3};
    const ok = keys.length === 1 && keys[0] === '13:' + JSON.stringify(expected);
    if (!ok) { bad += 1; console.log('UNSTABLE ' + u.id + ' ' + JSON.stringify(seen)); }
    // every item must offer exactly four options, on every build
    for (let i = 0; i < 20; i += 1) {
        for (const it of U.buildItems(u.id)) {
            const n = Array.isArray(it.options) ? it.options.length : -1;
            if (n !== 4) { bad += 1; console.log('OPTIONS ' + u.id + ' ' + it.kind + ' "' + it.prompt + '" has ' + n); }
        }
    }
}
console.log('stable thirteen on ' + RUNS + ' builds: ' + (D.units.length - bad) + ' of ' + D.units.length);
const L = require(process.env.EXAMBUILD + '/listening.js');
let lq = 0, lbad = 0;
for (const id of Object.keys(L.LISTEN_QUESTIONS || {})) {
    for (const q of L.LISTEN_QUESTIONS[id]) {
        lq += 1;
        if (!Array.isArray(q.options) || q.options.length !== 4) {
            lbad += 1;
            console.log('OPTIONS ' + id + ' listening "' + q.q + '" has ' + (q.options ? q.options.length : 0));
        }
    }
}
console.log('listening questions ' + lq + ', not four options: ' + lbad);
if (lbad) bad += lbad;
const starved = [{ id: 'X-1', unit: 'X', en: 'cat', ar: 'قطة', pos: 'اسم' },
                 { id: 'X-2', unit: 'X', en: 'dog', ar: 'كلب', pos: 'اسم' }];
let threw = false;
try { U.pickWordItems(starved, starved, new Set(), 5); } catch (e) { threw = true; console.log('starved pool throws: ' + e.message); }
if (!threw) { console.log('FIXTURE FAILED: a starved pool did not throw'); }
process.exit(bad === 0 && threw ? 0 : 1);
