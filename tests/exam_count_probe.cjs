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
// indexAll: since the banks load on demand (27 Dec) ./index holds A1 alone, and an exam
// check that read it would say the higher levels have no items at all.
const Dmod = require(process.env.EXAMBUILD + '/data/indexAll.js');
const D = Dmod.D || Dmod.default || Dmod;
const RUNS = Number(process.env.EXAM_RUNS || 200);
// The shape each unit's own exam file declares. A unit with a stored exam is
// served that file as it stands, so the data is the expectation; a unit the
// builder assembles is checked against the same table, which is what catches a
// stored exam drifting away from its level's shape.
const SHAPES = JSON.parse(process.env.EXAM_SHAPES || '{}');
let bad = 0;
// A unit range, so the sweep can be run in chunks that finish inside one call.
// 1-based over the unit list; unset means every unit.
const SCOPE = process.env.EXAM_UNITS || '';
let units = D.units;
let scope = 'all ' + D.units.length + ' units';
if (SCOPE) {
    const m = /^(\d+)-(\d+)$/.exec(SCOPE);
    if (!m) { console.log('EXAM_UNITS must look like 1-17'); process.exit(2); }
    const a = Number(m[1]), b = Number(m[2]);
    units = D.units.slice(a - 1, b);
    scope = 'units ' + a + '-' + b + ' of ' + D.units.length;
}
for (const u of units) {
    const seen = {};
    for (let i = 0; i < RUNS; i += 1) {
        const it = U.buildItems(u.id);
        const by = {};
        it.forEach(x => { by[x.kind] = (by[x.kind] || 0) + 1; });
        const sig = it.length + ':' + JSON.stringify(by);
        seen[sig] = (seen[sig] || 0) + 1;
    }
    const keys = Object.keys(seen);
    const raw = SHAPES[u.id] || {word:5, grammar:3, pattern:2, listen:3};
    // A kind with no items is absent from what the builder reports, so a zero in the
    // expectation has to be dropped before the two are compared - otherwise a unit that
    // teaches no grammar fails for reporting no grammar key rather than for a wrong shape.
    const expected = {};
    for (const k of Object.keys(raw)) if (raw[k]) expected[k] = raw[k];
    const want = Object.values(expected).reduce((a, b) => a + b, 0) + ':' + JSON.stringify(expected);
    const ok = keys.length === 1 && keys[0] === want;
    if (!ok) { bad += 1; console.log('UNSTABLE ' + u.id + ' want ' + want + ' got ' + JSON.stringify(seen)); }
    // every item must offer at least three options, on every build.
    // The floor is the app's own, not a guess: src/UnitExam.tsx keeps an item only
    // when options.length >= 3 and drops the rest with a warning, which shortens the
    // exam the learner sits. Four is the convention - 1,854 of the tree's 1,916 items
    // have four - but three is right for the A1 sets that are exhaustive at three:
    // am/is/are, on/in/at, a/an/the, this/these/those. Requiring four failed those 61
    // items for being the shape they are meant to be. docs/option-count-backlog.tsv
    // records them and the one two-option item this rule caught.
    for (let i = 0; i < 20; i += 1) {
        for (const it of U.buildItems(u.id)) {
            const n = Array.isArray(it.options) ? it.options.length : -1;
            if (n < 3) { bad += 1; console.log('OPTIONS ' + u.id + ' ' + it.kind + ' "' + it.prompt + '" has ' + n); }
        }
    }
}
console.log('stable shape on ' + RUNS + ' builds: ' + (units.length - bad) + ' of ' + units.length + ' (' + scope + ')');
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
