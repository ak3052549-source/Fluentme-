const assert = require('node:assert/strict');
const Module = require('node:module');
const original = Module._resolveFilename;
Module._resolveFilename = function(request, ...rest) {
    if (/\.(mp3|png|jpg|svg|css)$/.test(request)) return '/tmp/stub.' + request.split('.').pop();
    return original.call(this, request, ...rest);
};
for (const ext of ['.mp3', '.png', '.jpg', '.svg', '.css']) {
    require.extensions[ext] = (m, path) => { m.exports = path; };
}
const {buildItems} = require(process.env.EXAMBUILD + '/UnitExam.js');
const draws = Number(process.env.DRAWS || 60);
const units = [];
for (let n = 1; n <= 25; n += 1) units.push('B2U' + n);
const stored = (n) => {
    const m = require(process.env.EXAMBUILD + '/data/b2u' + n + 'exam.js');
    return m['B2U' + n + '_EXAM'];
};
const positions = [0, 0, 0, 0];
const storedPositions = [0, 0, 0, 0];
let checks = 0;
const lines = [];
const orders = new Map();
for (const unit of units) {
    const n = Number(unit.slice(3));
    const data = stored(n);
    for (const it of data) storedPositions[it.answer] += 1;
    // The deal is seeded by the unit id now, so the same unit deals the same order every time.
    // That is what makes a saved exam position mean a saved question; it also means this probe
    // can no longer ask for every item to reach every position.
    const first = buildItems(unit);
    const again = buildItems(unit);
    for (let k = 0; k < first.length; k += 1) {
        const orig = data[k];
        const shown = first[k];
        assert.equal(shown.options[shown.answer], orig.options[orig.answer],
            unit + ' item ' + (k + 1) + ': the key does not point at the answer');
        assert.deepEqual(shown.options.slice().sort(), orig.options.slice().sort(),
            unit + ' item ' + (k + 1) + ': the option set changed');
        assert.equal(shown.prompt, orig.prompt, unit + ' item ' + (k + 1) + ': prompt changed');
        assert.deepEqual(again[k].options, shown.options,
            unit + ' item ' + (k + 1) + ': the same unit dealt a different order on the second build');
        assert.equal(again[k].answer, shown.answer,
            unit + ' item ' + (k + 1) + ': the same unit dealt a different key position');
        positions[shown.answer] += 1;
        checks += 1;
    }
    orders.set(unit, first.map((it) => it.options.join('|')).join('#'));
    lines.push(unit + ': ' + data.length + ' items, key positions ' + first.map((it) => it.answer).join(''));
}
const distinct = new Set(orders.values());
assert.equal(distinct.size, units.length, 'two units deal the same order: the seed is not the unit');
console.log('units: ' + units.length + ', key checks: ' + checks + ', mismatches: 0');
console.log('every unit deals the same order on every build, and no two units deal the same one.');
console.log('rendered answer positions, all units, 1-4: ' + positions.join(', '));
console.log('stored answer positions in the data files, 1-4: ' + storedPositions.join(', '));

