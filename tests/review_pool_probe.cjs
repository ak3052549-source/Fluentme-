// Asks the review row which points it draws from, over many draws.
//
// The row shuffles its pool, so one draw proves nothing: the question is whether
// the unit's own points can be drawn at all. Before 29 December they could not -
// the pool was the units before this one - and unit 7's review was a review of
// units 1 to 6 on every draw.
const g = require(process.env.REVIEWBUILD + '/GrammarReturn.js');
const { D } = require(process.env.REVIEWBUILD + '/data/index.js');

const units = (D.units || []).map((u) => u.id);
const draws = Number(process.env.REVIEW_DRAWS || '200');
let bad = 0;
let checked = 0;
for (const unit of units) {
    const own = (D.grammar || []).filter((x) => x.unit === unit && (x.exercises || []).length);
    if (!own.length) continue;              // a unit that teaches no point cannot review one
    checked += 1;
    let withOwn = 0;
    for (let i = 0; i < draws; i += 1) {
        const items = g.buildItems(unit);
        if (items.some((it) => it.pointUnit === unit)) withOwn += 1;
    }
    if (!withOwn) {
        bad += 1;
        console.log('POOL ' + unit + ' never draws its own point in ' + draws + ' draws');
    }
}
console.log('units with a point of their own: ' + checked + ', draws each: ' + draws);
console.log('units that can never draw their own point: ' + bad);
process.exit(bad ? 1 : 0);
