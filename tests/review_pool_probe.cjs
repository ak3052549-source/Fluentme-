// Asks the review row which points it draws from, over many draws.
//
// The row shuffles its pool, so one draw proves nothing. The rule is the one the row's
// label promises: «مراجعة» brings back older material, so a review must never draw a
// point from the unit it sits in. Until 30 December it did - the pool was every unit at
// or before this one - and the walker met it twice in a row on B2 units 27 and 28, an
// item answered a minute earlier coming back with its options shuffled.
//
// Two complaints sit behind this file and the fallback is what settles both.
//   29 December: unit 7's review could never ask about the point it had just finished,
//                because the pool was only the units before it.
//   30 December: the row re-asked the item just answered, with the options shuffled,
//                because the pool included the unit being walked.
// The rule now: older material whenever there is any, and the unit's own points only when
// there is nothing before it - which is A1's first unit and nothing else. So this asserts
// both halves: no unit with an earlier point draws its own, and a unit with no earlier
// point still draws something.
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
// The other half: a unit with nothing before it must still draw, and only from itself.
for (const unit of emptyPool) {
    const own = new Set((D.grammar || []).filter((x) => x.unit === unit && (x.exercises || []).length).map((x) => x.id));
    let drew = 0;
    let stray = 0;
    for (let i = 0; i < draws; i += 1) {
        const items = g.buildItems(unit);
        if (items.length) drew += 1;
        if (items.some((it) => it.pointUnit !== unit)) stray += 1;
    }
    if (!drew) {
        bad += 1;
        console.log('FALLBACK ' + unit + ' has no earlier point and draws nothing in ' + draws + ' draws');
    }
    if (stray) {
        bad += 1;
        console.log('FALLBACK ' + unit + ' has no earlier point and drew ' + stray + ' point(s) from elsewhere');
    }
    if (own.size) console.log('FALLBACK ' + unit + ' draws its own ' + own.size + ' point(s) in ' + drew + ' of ' + draws + ' draws');
}
// The row is three items by design: two from the first point drawn and one from the
// second (buildItems' plan is [p0, p0, p1]). It can be shorter only when a drawn point
// has no unused question left - a point with one exercise, or two points that share a
// question, since buildItems drops a repeat by its text. The walker saw a two-item row on
// B2 unit 30 on 30 December and this is the check that says whether that can happen.
let shortRows = 0;
const shortWhere = {};
for (const unit of units) {
    for (let i = 0; i < draws; i += 1) {
        const n = g.buildItems(unit).length;
        if (n < 3) { shortRows += 1; shortWhere[unit] = (shortWhere[unit] || 0) + 1; }
    }
}
if (shortRows) {
    bad += 1;
    console.log('SHORT ' + shortRows + ' of ' + (units.length * draws) + ' draws came out under three items: '
        + JSON.stringify(shortWhere).slice(0, 200));
} else {
    console.log('every one of ' + (units.length * draws) + ' draws came out three items');
}
console.log('units with an earlier pool: ' + checked + ', draws each: ' + draws);
console.log('units that draw their own point: ' + bad);
console.log('units with no earlier pool (A1 U1 only): ' + emptyPool.join(', '));
process.exit(bad ? 1 : 0);
