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
const {B2U1_EXAM} = require(process.env.EXAMBUILD + '/data/b2u1exam.js');
const draws = 500;
const byItem = B2U1_EXAM.map(()=>[0,0,0,0]);
const total = [0,0,0,0];
for(let i=0;i<draws;i++) {
    const items=buildItems('B2U1');
    assert.equal(items.length,13);
    for(let n=0;n<items.length;n++) {
        const original=B2U1_EXAM[n]; const shown=items[n];
        assert.equal(shown.prompt,original.prompt);
        assert.equal(shown.kind,original.kind);
        assert.equal(shown.options[shown.answer],original.options[original.answer]);
        assert.deepEqual(shown.options.slice().sort(),original.options.slice().sort());
        byItem[n][shown.answer]++; total[shown.answer]++;
    }
}
assert(byItem.every(x=>x.every(k=>k>0)));
console.log(`${draws} attempts, ${13*draws} shuffled answer checks: zero mismatches. Every question's correct answer appeared in all four positions.`);
console.log('Item 1 (an estimate), positions 1–4:', byItem[0].join(', '));
console.log('All items, positions 1–4:', total.join(', '));
