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
for (const unit of units) {
    const n = Number(unit.slice(3));
    const data = stored(n);
    for (const it of data) storedPositions[it.answer] += 1;
    const seen = data.map(() => [0, 0, 0, 0]);
    for (let d = 0; d < draws; d += 1) {
        const items = buildItems(unit);
        assert.equal(items.length, 13, unit + ': ' + items.length + ' items');
        for (let k = 0; k < items.length; k += 1) {
            const orig = data[k];
            const shown = items[k];
            assert.equal(shown.options[shown.answer], orig.options[orig.answer],
                unit + ' item ' + (k + 1) + ': the key does not point at the answer');
            assert.deepEqual(shown.options.slice().sort(), orig.options.slice().sort(),
                unit + ' item ' + (k + 1) + ': the option set changed');
            assert.equal(shown.prompt, orig.prompt, unit + ' item ' + (k + 1) + ': prompt changed');
            seen[k][shown.answer] += 1;
            positions[shown.answer] += 1;
            checks += 1;
        }
    }
    seen.forEach((counts, k) => {
        assert(counts.every((c) => c > 0),
            unit + ' item ' + (k + 1) + ' never reached every position: ' + counts.join(','));
    });
    const firstShare = seen.reduce((s, c) => s + c[0], 0) / (seen.length * draws);
    lines.push(unit + ': ' + data.length + ' items, first-position share ' + firstShare.toFixed(2));
}
console.log('units: ' + units.length + ', draws per unit: ' + draws + ', key checks: ' + checks + ', mismatches: 0');
console.log('rendered answer positions, all units, 1-4: ' + positions.join(', '));
console.log('stored answer positions in the data files, 1-4: ' + storedPositions.join(', '));
console.log('every item in every unit reached all four positions; the stored order is not what the learner sees.');
