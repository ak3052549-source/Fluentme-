// Probe for tests/placement_test.py: the placement test's shuffle and its scoring.
// Run through the Python wrapper, which compiles the app first.
const assert = require('node:assert/strict');
const Module = require('node:module');
const original = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
    if (/\.(mp3|png|jpg|svg|css)$/.test(request)) return '/tmp/stub.' + request.split('.').pop();
    return original.call(this, request, ...rest);
};
for (const ext of ['.mp3', '.png', '.jpg', '.svg', '.css']) {
    require.extensions[ext] = (m, p) => {
        m.exports = p;
    };
}

const BUILD = process.env.PLBUILD;
const { buildTest, scoreTest, placeItem } = require(BUILD + '/placementTest.js');
const { allItems, BANDS, ITEMS, SKILLS } = require(BUILD + '/data/placementItems.js');

function mulberry32(a) {
    return function () {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const items = allItems();
console.log('items: %d (%s)', items.length, SKILLS.map((s) => s + ' ' + items.filter((x) => x.skill === s).length).join(', '));
assert.equal(items.length, 48, 'expected 48 items, found ' + items.length);
for (const s of SKILLS) {
    for (const b of BANDS) {
        const n = items.filter((x) => x.skill === s && x.band === b).length;
        assert.equal(n, 4, s + ' ' + b + ' has ' + n + ' items, expected 4');
    }
}

// ---- the shuffle, proven over 500 builds
const rand = mulberry32(20261215);
const draws = 500;
const pos = new Map();
let sameAsStatic = 0;
let checks = 0;
for (let d = 0; d < draws; d++) {
    const built = buildTest(rand);
    assert.equal(built.length, 48, 'a draw built ' + built.length + ' items');
    const seen = new Set();
    for (const b of built) {
        assert(!seen.has(b.item.id), 'item shown twice in one test: ' + b.item.id);
        seen.add(b.item.id);
        const correct = b.item.options[b.item.answer];
        assert.equal(b.options.length, 4, b.item.id + ': ' + b.options.length + ' options');
        assert.deepEqual(
            b.options.slice().sort(),
            b.item.options.slice().sort(),
            b.item.id + ': the option set changed'
        );
        assert.equal(b.options[b.answer], correct, b.item.id + ': the key does not point at the correct text');
        assert.equal(
            b.options.filter((o) => o === correct).length,
            1,
            b.item.id + ': the correct text appears more than once'
        );
        if (!pos.has(b.item.id)) pos.set(b.item.id, [0, 0, 0, 0]);
        pos.get(b.item.id)[b.answer]++;
        checks++;
        if (b.answer === b.item.answer) sameAsStatic++;
    }
    assert.equal(seen.size, 48, 'a draw covered ' + seen.size + ' distinct items');
}
const never = [...pos.entries()].filter(([, c]) => c.some((n) => n === 0));
assert.equal(never.length, 0, 'items never keyed in some position: ' + JSON.stringify(never.slice(0, 4)));
const share = (sameAsStatic / checks) * 100;
assert.ok(share < 40, 'the key stayed in its static position ' + share.toFixed(1) + '% of the time');
console.log(
    '%d builds, %d shuffled items checked: every key resolved by option text, zero mismatches.',
    draws,
    checks
);
console.log('key in its static position %s%% of the time; every item keyed in all four positions.', share.toFixed(1));

// ---- the scoring
function answersFor(plan, bandList = BANDS, itemList = items) {
    const out = [];
    for (const s of SKILLS) {
        const per = plan[s] || [];
        bandList.forEach((band, bi) => {
            const inBand = itemList.filter((x) => x.skill === s && x.band === band);
            const right = per[bi] === undefined ? 4 : per[bi];
            inBand.forEach((it, n) => out.push({ item: it, correct: n < right }));
        });
    }
    return out;
}
const all = { vocabulary: [4, 4, 4], grammar: [4, 4, 4], listening: [4, 4, 4], reading: [4, 4, 4] };

let r = scoreTest(answersFor(all));
assert.equal(r.start, 'B1', 'all correct: start ' + r.start);
assert.equal(r.passed, true);
assert.equal(r.drivers.length, 0);

// three of four passes a band, two does not
r = scoreTest(answersFor({ ...all, vocabulary: [3, 3, 3] }));
assert.equal(r.skills.find((s) => s.skill === 'vocabulary').level, 'B1', '3 of 4 should pass B1');
r = scoreTest(answersFor({ ...all, vocabulary: [3, 3, 2] }));
const v = r.skills.find((s) => s.skill === 'vocabulary');
assert.equal(v.level, 'A2', '2 of 4 at B1 should stop at A2, got ' + v.level);
assert.equal(r.start, 'A2');
assert.deepEqual(r.drivers, ['vocabulary']);

// a learner who fails A1 starts at A1 and A1 is not shown as passed
r = scoreTest(answersFor({ ...all, reading: [2, 4, 4] }));
const rd = r.skills.find((s) => s.skill === 'reading');
assert.equal(rd.level, 'A1', 'failing A1 gives level ' + rd.level);
assert.equal(rd.passed, false, 'A1 must not be reported as passed');
assert.equal(rd.bands[0].passed, false);
assert.equal(r.start, 'A1');
assert.deepEqual(r.drivers, ['reading']);
assert.equal(r.passed, false);

// the start level is the lowest skill, and every skill at that level is named
r = scoreTest(answersFor({ ...all, reading: [4, 2, 4], grammar: [4, 2, 4] }));
assert.equal(r.start, 'A1');
assert.deepEqual(r.drivers.sort(), ['grammar', 'reading'], 'drivers: ' + r.drivers.join(','));

// ---- extensibility: a fourth band is data, not code
const BANDS4 = ['A1', 'A2', 'B1', 'B2'];
const extra = [];
for (const s of SKILLS) {
    for (let n = 0; n < 4; n++) {
        extra.push({ id: 'X' + s + n, skill: s, band: 'B2', prompt: 'x', options: ['a', 'b', 'c', 'd'], answer: 0 });
    }
}
const items4 = items.concat(extra);
r = scoreTest(answersFor(all, BANDS4, items4), BANDS4);
assert.equal(r.start, 'B2', 'with a B2 band fully passed the start should be B2, got ' + r.start);
assert.equal(r.passed, true);
r = scoreTest(answersFor({ ...all, listening: [4, 4, 4, 2] }, BANDS4, items4), BANDS4);
assert.equal(r.start, 'B1', 'failing B2 listening should start B1, got ' + r.start);
assert.deepEqual(r.drivers, ['listening']);
console.log('scoring: 6 cases passed, including a fourth band added as data (%d items).', items4.length);
console.log('PASS');
