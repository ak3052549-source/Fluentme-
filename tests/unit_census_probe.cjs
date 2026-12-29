// Counts the units the app draws, per level, and names the ones the hand-written
// exam list does not cover. The data is the authority; EXAM_UNITS is the claim.
const { D } = require(process.env.CENSUSBUILD + '/data/indexAll.js');
const { EXAM_UNITS } = require(process.env.CENSUSBUILD + '/examUnits.js');

const levelOf = (id) => (/^U\d+$/.test(id) ? 'A1' : (id.match(/^[A-Z][12]/) || ['?'])[0]);
const counts = {};
const ids = [];
for (const u of D.units || []) {
    const lv = u.level || 'A1';
    counts[lv] = (counts[lv] || 0) + 1;
    ids.push(u.id);
}
const have = new Set(EXAM_UNITS);
const missing = ids.filter((id) => !have.has(id));
const orphans = EXAM_UNITS.filter((id) => ids.indexOf(id) < 0);
process.stdout.write(JSON.stringify({ counts, missing, orphans, levelOf: levelOf(ids[0]) }));
