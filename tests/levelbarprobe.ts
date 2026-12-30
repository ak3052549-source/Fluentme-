// Reports where the level bar puts the learner for four progress records. The
// rule (Ahmed, 27 December): the next level opens only when every unit of the
// current level is finished AND its paper is passed. Passing the paper alone no
// longer opens it, and neither does finishing the units alone.
//
// The bar's lock is derived (src/LevelBar.tsx levelState), so the probe asks that
// function rather than re-deriving the rule here. "Finished" is the app's own
// definition (src/finish.ts), so the probe fills a record with the app's own
// lessons, grammar points and conversation ids instead of guessing at them.
import { levelState } from '../src/LevelBar';
import { D } from '../src/data';
import { buildLessons } from '../src/Lesson';
import { UNIT_TEXTS, UNIT_DIALOGUE } from '../src/pathmap';
import { hasExam } from '../src/examUnits';
import { examPassLevels } from '../src/finish';

function finishedA1() {
    const p: any = { levels: {}, units: {}, lessons: {}, steps: {}, heard: {} };
    const lessons = buildLessons();
    for (const u of ((D.units || []) as any[])) {
        if ((u.level || 'A1') !== 'A1') continue;
        for (const id of ((u as any).vocab_ids || [])) p.heard[id] = 1;
        if (hasExam(u.id)) p.units[u.id] = { passed: true, day: '' };
        lessons.filter((l: any) => l.unitId === u.id).forEach((l: any) => { p.lessons[l.id] = { score: 8, total: 8, day: '' }; });
        ((D.grammar || []) as any[]).filter((g: any) => g.unit === u.id).forEach((g: any) => { p.steps[g.id] = 1; });
        const t = (UNIT_TEXTS as any)[u.id] || ((UNIT_DIALOGUE as any)[u.id] ? [(UNIT_DIALOGUE as any)[u.id]] : []);
        t.forEach((d: string) => { p.steps['D:' + d] = 1; });
    }
    return p;
}

const done = finishedA1();
// The rule now lives at the writer, so the probe asks what a pass writes and then what the bar does
// with the record it wrote. A record written before the rule existed is the fourth case: honoured by
// the padlock, not by the tick.
const paper = { levels: {}, units: {}, lessons: {}, steps: {}, heard: {} };
const unitsOnly = { ...done, levels: {} };
const both = { ...done, levels: {} };
const legacy = { levels: { A1: { passed: true, route: 'exam' } }, units: {}, lessons: {}, steps: {}, heard: {} };
const cases = [
    { name: 'paper', progress: paper, paperPassed: true },
    { name: 'units', progress: unitsOnly, paperPassed: false },
    { name: 'both', progress: both, paperPassed: true },
    { name: 'legacy', progress: legacy, paperPassed: true },
    { name: 'none', progress: { levels: {}, units: {}, lessons: {}, steps: {}, heard: {} }, paperPassed: false },
];

console.log(JSON.stringify(cases.map((c) => {
    const written = c.paperPassed ? examPassLevels(c.progress as any, 'A1', '2026-12-30') : null;
    const withRecord = written ? { ...(c.progress as any), levels: written } : (c.progress as any);
    const s = levelState(withRecord as any);
    return { name: c.name, wrote: !!written, current: s.current, currentAt: s.currentAt, tick: !!s.done.A1 };
})));
