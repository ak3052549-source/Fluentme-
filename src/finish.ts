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
import { D, ALIAS } from './data';
import { buildLessons } from './Lesson';
import { authoredLessonCount, unitsWithWords } from './chunk';
import { UNIT_DIALOGUE, UNIT_TEXTS } from './pathmap';
import { hasExam } from './examUnits';
import { paperPassed } from './progress';
import { levelIsBehind } from './levelRule';
import { closureFor, rowKeys } from './closed';

export function unitFinished(p: any, unitId: string, lessons?: any[]): boolean {
    // A unit whose record says passed is finished, whatever its rows now read. The record is written
    // by the unit exam, and the exam does not open until the rows are done, so it is a promise the app
    // made honestly; for records written before the merge wipe took their step records, it is a
    // promise the app already made and cannot unmake. Without this a learner who sat unit 22's exam
    // at ten of ten is told to redo its words drill, review and listens before unit 23 opens.
    if ((((p || {}).units || {})[unitId] || {}).passed) return true;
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
    const examOk = !hasExam(unitId) || !!((p.units || {})[unitId] || {}).passed || levelRecordPassed(p, level);
    // lessonsOk was computed here from 28 December to 30 December and never used: 3f634c7d replaced
    // `return lessonsOk && grammarOk && convOk` with the line below and left the variable behind,
    // reading like part of the rule. A unit therefore closed on words, grammar, conversations and
    // exam whatever its lessons said - C1 U1 to U5 in the walker's store read «تم» with no lesson
    // record at all - and the «ابدأ» marker, which reads lesson records only, stayed on the first
    // unplayed lesson of a unit the app had already called finished.
    return lessonsOk && wordsOk && grammarOk && convOk && examOk;
}

// The closure record, written once, by the only path that can close a unit. See
// docs/progress-record.md: a unit that is finished under the current rule and has no record gets one,
// holding the day and the row keys it closed with. Idempotent (a unit with a record is skipped) and
// conservative (only a unit unitFinished already calls finished is closed here, so the repair can
// never close a unit the learner has not finished).
export function recordClosures<T extends { closed?: any; lastDay?: string }>(p: T): T {
    const rec: any = (p as any).closed || {};
    const loaded = unitsWithWords();
    let closed: any = null;
    const ls = buildLessons();
    for (const u of ((D.units || []) as any[])) {
        // A record is the rows the unit had the day it closed, so it may only be written when the
        // unit's own rows can be seen. A level's bank is fetched on demand, and before it lands
        // D.grammar has no points for that level - so a record written then freezes a row list with
        // the grammar rows missing, and every one of them reads as new work the next time the bank
        // is there. That is exactly what the walker's store showed on 31 December: twelve units
        // closed with «عمل جديد: ١» on each, every one of them a grammar row that had been in the
        // unit all along. A unit whose words are not here waits for its record.
        if (!loaded.has(u.id)) continue;
        const old = rec[u.id];
        if (old && old.loaded) continue;
        if (old && !old.loaded) {
            // A record written by the build that shipped before this guard: it may be missing rows
            // the unit already had. Rewritten once, with the day it already carries, because the day
            // is the fact that mattered. Nothing in the tree adds a row at run time yet, so there is
            // no genuine new row for this to swallow.
            const grammar = ((D.grammar || []) as any[]).filter((g: any) => g.unit === u.id).map((g: any) => g.id);
            const texts = UNIT_TEXTS[u.id] || (UNIT_DIALOGUE[u.id] ? [UNIT_DIALOGUE[u.id]] : []);
            const keys = rowKeys(u.id, grammar, texts, hasExam(u.id));
            const rows: Record<string, number> = {};
            for (const k of keys) rows[k] = 1;
            if (!closed) closed = { ...rec };
            closed[u.id] = { day: old.day || dayOf(p as any, u.id), rows, loaded: true };
            continue;
        }
        if (!unitFinished(p as any, u.id, ls)) continue;
        const grammar = ((D.grammar || []) as any[]).filter((g: any) => g.unit === u.id).map((g: any) => g.id);
        const texts = UNIT_TEXTS[u.id] || (UNIT_DIALOGUE[u.id] ? [UNIT_DIALOGUE[u.id]] : []);
        const keys = rowKeys(u.id, grammar, texts, hasExam(u.id));
        if (!closed) closed = { ...rec };
        const one = closureFor(closed, u.id, dayOf(p as any, u.id), keys);
        if (one) closed[u.id] = { ...one, loaded: true };
    }
    if (!closed) return p;
    return { ...p, closed } as T;
}

// The day a unit is recorded as closed. The passed record's own day first, because that is when the
// learner actually finished it: a unit repaired from a surviving passed record is dated the day the exam
// was passed, not the day the store was repaired, and a row added tomorrow is new against a closure that
// really happened on that day. Ahmed asked for this on 31 December, and he is right - a record that says
// "closed on the 29th" is worth more than one that says "closed when we repaired the store".
function dayOf(p: any, unitId: string): string {
    const passed: any = ((p || {}).units || {})[unitId] || {};
    if (typeof passed.day === 'string' && passed.day) return passed.day;
    if (p && typeof p.lastDay === 'string' && p.lastDay) return p.lastDay;
    const d = new Date();
    const two = (n: number) => (n < 10 ? '0' + n : String(n));
    return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
}

// The rule as it stood while lessonsOk was dropped, kept only so a learner who was already told a
// unit was finished is not told otherwise. Nothing new is ever closed by this.
export function unitFinishedLoose(p: any, unitId: string): boolean {
    const unit: any = ((D.units || []) as any[]).find((x: any) => x.id === unitId) || {};
    const heard: any = (p.heard || {});
    const ids: string[] = (unit.vocab_ids || []);
    const wordsOk = ids.length === 0 || ids.every((id: string) => !!heard[id]);
    const grammar = ((D.grammar || []) as any[]).filter((g: any) => g.unit === unitId);
    const grammarOk = grammar.every((g: any) => !!(p.steps || {})[g.id]);
    const texts = UNIT_TEXTS[unitId] || (UNIT_DIALOGUE[unitId] ? [UNIT_DIALOGUE[unitId]] : []);
    const convOk = texts.length > 0 && texts.every((d: string) => !!(p.steps || {})['D:' + d]);
    const level = String((((D.units || []) as any[]).find((x: any) => x.id === unitId) || {}).level || 'A1');
    const examOk = !hasExam(unitId) || !!((p.units || {})[unitId] || {}).passed || levelRecordPassed(p, level);
    return wordsOk && grammarOk && convOk && examOk;
}

// What a level exam pass writes. The record means "this level is behind the learner": its units
// finished and its paper passed. A paper passed over untouched units writes nothing at all, so no
// reader can be handed a pass the work did not earn - Ahmed's 27 December rule, decided here once.
// Returns null when nothing should be written.
export function examPassLevels(p: any, level: string, day: string,
                               paper?: { score: number; total: number }): Record<string, any> | null {
    const levels = { ...(p.levels || {}) };
    if (!levelUnitsFinished(p, level)) {
        // The paper was passed and the level's work is not done. Until 1 January this wrote
        // nothing at all, so a genuine forty-item pass disappeared on the screen that had just
        // told the learner they had passed - and the button is offered with no check on the
        // units, so that was reachable. The pass is kept as the paper's own record: it does not
        // open the next level (levelPassed reads `passed`, and this is not it), and it is
        // promoted the moment the last unit closes.
        if (!paper) return null;
        levels[level] = { ...(levels[level] || {}), paper: { passed: true, day, score: paper.score, total: paper.total } };
        return levels;
    }
    return { ...levels, [level]: { passed: true, day, route: 'exam' } };
}

// How many of a level's units are still open. The paper's result screen says this rather than
// promising a next level the pass does not open.
export function levelUnitsMissing(p: any, level: string): number {
    const f = finishedMap(p);
    const mine = ((D.units || []) as any[]).filter((u: any) => (u.level || 'A1') === level);
    return mine.filter((u: any) => !f[u.id]).length;
}

// The migration that keeps the promise the old rule made. A unit closed under it gets its lesson
// records written once, marked `carried` the way migrateLessons marks a carried lesson, so the learner
// keeps the unit they were told they had and the new rule has something to read. Writing the records
// is the only honest way to do this: the alternative, re-opening the unit, takes back a completion the
// app already announced.
export function migrateClosedUnits<T extends { lessons: Record<string, any> }>(p: T): T {
    const ls = buildLessons();
    const add: Record<string, any> = {};
    for (const u of ((D.units || []) as any[])) {
        const mine = ls.filter((l: any) => l.unitId === u.id);
        if (!mine.length) continue;
        // A unit whose words are not all here builds a different set of lessons than the catalogue
        // has - fewer of them, or the same count split differently - so a record written from it is an
        // id nothing else knows. Writing nothing is honest; writing a wrong id is a record the rest of
        // the app trusts, and it is how a store of 170 lessons grew 366 records.
        //
        // The count alone does not catch it: removing three words from a unit of thirty-five left the
        // count at five and only moved a word between stretches, and the ids it wrote were still the
        // catalogue's. What decides is whether every word the unit names is in the bank, so that is
        // what is asked.
        const exists = new Set(((D.vocab || []) as any[]).map((w: any) => w.id));
        if (((u.vocab_ids || []) as string[]).some((id: string) => !exists.has(id) && !(ALIAS as any)[id])) continue;
        if (mine.length !== authoredLessonCount(u.id)) continue;
        if (mine.every((l: any) => !!(p.lessons || {})[l.id])) continue;
        // A unit the old rule closed, or any unit inside a level whose record says passed. The
        // second clause is not tidiness: the level bar counts a level done only when its record says
        // passed AND every unit of it is finished, so a passed level whose units have no lesson
        // records collapsed the whole bar onto A1 with every other level locked - the walker hit it
        // within minutes of the rule changing, on a store where A1..B2 were passed and A1's lessons
        // were only partly recorded. A passed level is a promise the app already made.
        if (!unitFinishedLoose(p, u.id) && !levelRecordPassed(p, String(u.level || 'A1'))) continue;
        for (const l of mine) {
            if (!(p.lessons || {})[l.id]) {
                add[l.id] = { score: 8, total: 8, day: (p as any).lastDay || '', carried: true };
            }
        }
    }
    if (Object.keys(add).length === 0) return p;
    return { ...p, lessons: { ...(p.lessons || {}), ...add } };
}

// Every unit's answer at once, so a path of two hundred units does not rebuild
// the lesson list two hundred times.
export function finishedMap(p: any): Record<string, boolean> {
    const ls = buildLessons();
    const out: Record<string, boolean> = {};
    for (const u of ((D.units || []) as any[])) out[u.id] = unitFinished(p, u.id, ls);
    return out;
}

// The level exam asks this before it writes levels[lv].passed, so the record means "the units are
// finished and the paper is passed" - Ahmed's 27 December rule held at the writer, once, instead of
// re-derived by every reader. A unit whose lessons are not in the loaded bank passes the lesson
// clause vacuously, which is deliberate: the paper is taken on a level whose bank is here.
export function levelUnitsFinished(p: any, level: string, fin?: Record<string, boolean>): boolean {
    const f = fin || finishedMap(p);
    const mine = ((D.units || []) as any[]).filter((u: any) => (u.level || 'A1') === level);
    return mine.length > 0 && mine.every((u: any) => f[u.id]);
}

// What the record itself says, with nothing derived: the stored pass, a held paper, or a
// placement. This is the answer the unit check is allowed to ask for, and it is separate from
// levelPassed for one reason: levelPassed derives through the units, and the unit check is inside
// that derivation. Asking levelPassed from inside unitFinished made it call itself -
// levelPassed -> levelUnitsFinished -> finishedMap -> unitFinished -> levelPassed - and the built
// app died on the first render with "Maximum call stack size exceeded", caught by ScreenBoundary.
// Five cold loads out of five on 1 January, while the deployed build was clean because the derived
// rule was not in it yet. The clause's meaning has not changed: "once a level's record says passed,
// the record is the authority for the exams inside it" is about the record, not the derivation.
export function levelRecordPassed(p: any, level: string): boolean {
    const rec = ((p && p.levels) || {})[level] || {};
    return !!(rec.passed || (rec.paper && rec.paper.passed)) || rec.route === 'placement';
}

// Is this level behind the learner? The one question the app asks, answered in one place: the
// paper was passed (or the learner was placed past it) and its units are finished. It is derived
// rather than stored, because a stored promotion has to be written on every path that can close a
// unit and one of them will be forgotten - which is what happened on 1 January.
export function levelPassed(p: any, level: string): boolean {
    const rec = ((p && p.levels) || {})[level] || {};
    return levelIsBehind(!!rec.passed, !!(rec.paper && rec.paper.passed),
                         levelUnitsFinished(p, level), rec.route === 'placement');
}
