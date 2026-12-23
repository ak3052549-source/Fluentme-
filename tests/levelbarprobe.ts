// Reports where the level bar puts the learner for three progress records, so a
// check can assert that an exam pass opens the next level the same way a closed
// last unit does. The bar's lock is derived (src/LevelBar.tsx levelState), so the
// probe asks that function rather than re-deriving the rule here.
import { levelState } from '../src/LevelBar';

const cases = [
    { name: 'exam', progress: { levels: { A1: { passed: true, route: 'exam' } }, units: {} } },
    { name: 'units', progress: { levels: { A1: { passed: true, route: 'units' } }, units: {} } },
    { name: 'none', progress: { levels: {}, units: {} } },
];

console.log(JSON.stringify(cases.map((c) => {
    const s = levelState(c.progress as any);
    return { name: c.name, current: s.current, currentAt: s.currentAt };
})));
