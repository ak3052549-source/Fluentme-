// Reports where the level bar puts the learner when a unit gains an exam after
// the level was passed.
//
// The fault this exists for, 29 December: B1 unit 9 was authored with no paper
// and gained one that morning. The learner had already passed B1 (route 'exam')
// and finished four units of B2. Adding the paper made unit 9 unfinished -
// examOk demanded a pass that could not exist - which made B1 unfinished, which
// put the bar back on B1 and locked B2 with all that work still in the store.
//
// The rule the fix states: once a level's record says passed, the record is the
// authority for the exams inside it. The unit's own work still has to be there,
// so passing a paper over untouched units does not finish a level - that is the
// loophole Ahmed closed on 27 December and these cases keep it closed.
import { levelState } from '../src/LevelBar';
import { D } from '../src/data';
import { buildLessons } from '../src/Lesson';
import { UNIT_TEXTS, UNIT_DIALOGUE } from '../src/pathmap';
import { hasExam } from '../src/examUnits';

const LEVEL = 'B1';

function finishedLevel(level: string) {
    const p: any = { levels: {}, units: {}, lessons: {}, steps: {}, heard: {} };
    const lessons = buildLessons();
    for (const u of ((D.units || []) as any[])) {
        if ((u.level || 'A1') !== level) continue;
        for (const id of ((u as any).vocab_ids || [])) p.heard[id] = 1;
        if (hasExam(u.id)) p.units[u.id] = { passed: true, day: '' };
        lessons.filter((l: any) => l.unitId === u.id).forEach((l: any) => { p.lessons[l.id] = { score: 8, total: 8, day: '' }; });
        ((D.grammar || []) as any[]).filter((g: any) => g.unit === u.id).forEach((g: any) => { p.steps[g.id] = 1; });
        const t = (UNIT_TEXTS as any)[u.id] || ((UNIT_DIALOGUE as any)[u.id] ? [(UNIT_DIALOGUE as any)[u.id]] : []);
        t.forEach((d: string) => { p.steps['D:' + d] = 1; });
    }
    return p;
}

function merge(a: any, b: any) {
    const out: any = {};
    for (const k of ['levels', 'units', 'lessons', 'steps', 'heard']) out[k] = { ...(a[k] || {}), ...(b[k] || {}) };
    return out;
}

// A1 and A2 are behind him: the bar starts where he actually is, so a case that
// is about B1 cannot be decided by A1 standing unfinished.
const before = merge(merge(finishedLevel('A1'), finishedLevel('A2')), {
    levels: { A1: { passed: true, day: '', route: 'units' }, A2: { passed: true, day: '', route: 'units' } },
});
const done = merge(before, finishedLevel(LEVEL));
const passed = { [LEVEL]: { passed: true, day: '', route: 'exam' } };
// The new paper: the unit is finished in every other way, its exam pass is gone.
const noNewExamPass = { ...done, units: { ...done.units } };
delete (noNewExamPass.units as any)['B1U9'];

const cases: { name: string; progress: any }[] = [
    { name: 'finished-and-passed', progress: { ...done, levels: { ...done.levels, ...passed } } },
    { name: 'unit-gained-an-exam', progress: { ...noNewExamPass, levels: { ...done.levels, ...passed } } },
    { name: 'paper-only-untouched-units', progress: merge(before, { levels: passed }) },
    { name: 'units-only-no-record', progress: { ...done, levels: { ...before.levels } } },
    { name: 'unit-exam-missing-level-not-passed', progress: { ...noNewExamPass, levels: { ...before.levels } } },
];

console.log(JSON.stringify(cases.map((c) => {
    const s = levelState(c.progress as any);
    return { name: c.name, current: s.current, doneB1: !!(s.done as any)[LEVEL], doneB2: !!(s.done as any)['B2'] };
})));
