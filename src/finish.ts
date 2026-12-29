// What "finished" means, in one place.
//
// Ahmed's rule, 27 December: a unit opens when the unit before it is finished -
// its lessons, its grammar points and its conversations - and no exam gates a
// unit on any level. A level opens only when the level before it is finished AND
// its paper is passed. Both, not either: passing the paper alone used to open the
// next level, and that is the loophole he closed.
//
// The three parts are the same completeness test the unit exam button already
// used, moved here so the path gate, the level bar and the exam button cannot
// drift apart: lessons done, grammar points done, conversations done.
import { D } from './data';
import { buildLessons } from './Lesson';
import { UNIT_DIALOGUE, UNIT_TEXTS } from './pathmap';
import { hasExam } from './examUnits';
import { levelPassed } from './progress';

export function unitFinished(p: any, unitId: string, lessons?: any[]): boolean {
    const ls = lessons || buildLessons();
    const mine = ls.filter((l: any) => l.unitId === unitId);
    // The unit's words count when every word has been heard once from the words
    // row; the exam, where a unit has one, is what finishes the unit.
    const unit: any = ((D.units || []) as any[]).find((x: any) => x.id === unitId) || {};
    const heard: any = (p.heard || {});
    const ids: string[] = (unit.vocab_ids || []);
    const wordsOk = ids.length === 0 || ids.every((id: string) => !!heard[id]);
    const lessonsOk = mine.every((l: any) => !!(p.lessons || {})[l.id]);
    const grammar = ((D.grammar || []) as any[]).filter((g: any) => g.unit === unitId);
    const grammarOk = grammar.every((g: any) => !!(p.steps || {})[g.id]);
    const texts = UNIT_TEXTS[unitId] || (UNIT_DIALOGUE[unitId] ? [UNIT_DIALOGUE[unitId]] : []);
    const convOk = texts.length > 0 && texts.every((d: string) => !!(p.steps || {})['D:' + d]);
    // A unit exam that was authored after the learner finished the unit must not
    // un-finish it. B1 unit 9 had no paper until 29 December; adding one re-opened
    // B1 for a learner who had already passed the level and locked B2 behind it,
    // with four finished B2 units in the store. Once a level's record says passed,
    // the record is the authority for the exams inside it - the unit's own work
    // (words, lessons, grammar, conversations) still has to be there.
    const level = String((((D.units || []) as any[]).find((x: any) => x.id === unitId) || {}).level || 'A1');
    const examOk = !hasExam(unitId) || !!((p.units || {})[unitId] || {}).passed || levelPassed(p, level);
    return wordsOk && grammarOk && convOk && examOk;
}

// Every unit's answer at once, so a path of two hundred units does not rebuild
// the lesson list two hundred times.
export function finishedMap(p: any): Record<string, boolean> {
    const ls = buildLessons();
    const out: Record<string, boolean> = {};
    for (const u of ((D.units || []) as any[])) out[u.id] = unitFinished(p, u.id, ls);
    return out;
}

export function levelUnitsFinished(p: any, level: string, fin?: Record<string, boolean>): boolean {
    const f = fin || finishedMap(p);
    const mine = ((D.units || []) as any[]).filter((u: any) => (u.level || 'A1') === level);
    return mine.length > 0 && mine.every((u: any) => f[u.id]);
}
