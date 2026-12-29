// Asks the review row which points it draws from, over many draws.
//
// The row shuffles its pool, so one draw proves nothing. The rule is the one the row's
// label promises: «مراجعة» brings back older material, so a review must never draw a
// point from the unit it sits in. Until 30 December it did - the pool was every unit at
// or before this one - and the walker met it twice in a row on B2 units 27 and 28, an
// item answered a minute earlier coming back with its options shuffled.
//
// This file used to assert the opposite, on the opposite complaint: that unit 7's review
// could never ask about the point it had just finished. The parent reversed that on
// 30 December, with the reason that repetition is not review. Do not restore it.
const g = require(process.env.REVIEWBUILD + '/GrammarReturn.js');
const { D } = require(process.env.REVIEWBUILD + '/data/index.js');

const units = (D.units || []).map((u) => u.id);
const draws = Number(process.env.REVIEW_DRAWS || '200');
let bad = 0;
let checked = 0;
let emptyPool = [];
for (const unit of units) {
    const before = new Set(units.slice(0, units.indexOf(unit)));
    const pool = (D.grammar || []).filter((x) => before.has(x.unit) && (x.exercises || []).length);
    if (!pool.length) { emptyPool.push(unit); continue; }
    checked += 1;
    let withOwn = 0;
    for (let i = 0; i < draws; i += 1) {
        const items = g.buildItems(unit);
        if (items.some((it) => it.pointUnit === unit)) withOwn += 1;
    }
    if (withOwn) {
        bad += 1;
        console.log('POOL ' + unit + ' draws its own point in ' + withOwn + ' of ' + draws + ' draws');
    }
}
console.log('units with an earlier pool: ' + checked + ', draws each: ' + draws);
console.log('units that draw their own point: ' + bad);
console.log('units with no earlier pool (A1 U1 only): ' + emptyPool.join(', '));
process.exit(bad ? 1 : 0);
