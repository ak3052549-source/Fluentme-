// Builds drills from fixtures and prints what came back, so the rule is measured
// on the builder's behaviour and not on a text pass over its source.
const path = require('path');
const { drillFromExercise } = require(path.join(process.env.DRILLBUILD, 'drill.js'));

const out = {};
const cases = {
    // The defect: a fix item with no was or were in it used to come back as four
    // options, two of them the right sentence.
    fix_no_aux: { kind: 'fix', wrong: 'Walk through the street to the corner.', accept: ['Walk along the street to the corner.'] },
    fix_with_aux: { kind: 'fix', wrong: 'I were tired.', accept: ['I was tired.'] },
    order_with_question: { kind: 'order', tokens: ['Where', 'is', 'the', 'lift'], answer: 'Where is the lift?' },
    order_without_question: { kind: 'order', tokens: ['Go', 'past', 'the', 'roundabout'], answer: 'Go past the roundabout' },
    choice_ok: { kind: 'choice', q: 'x', options: ['a', 'b', 'c', 'd'], answer: 2 },
    choice_duplicate: { kind: 'choice', q: 'x', options: ['a', 'a', 'c', 'd'], answer: 0 },
};
for (const [name, ex] of Object.entries(cases)) {
    const d = drillFromExercise(ex);
    out[name] = d ? { options: d.options, answer: d.answer, distinct: new Set(d.options).size } : null;
}
console.log(JSON.stringify(out));
