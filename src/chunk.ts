import { D, ALIAS } from './data';

export type Lesson = { id: string; unitId: string; title: string; words: string[]; n: number };

// A lesson is one stretch of a unit, and a unit's sections are the stretches a
// text covers. Chunking inside a section keeps a lesson from cutting across two
// listening texts: a section of up to 15 words becomes one lesson, and a longer
// section is split in tens.
const SECTION_CAP = 15;

function chunks(ids: string[]): string[][] {
    const out: string[][] = [];
    for (let i = 0; i < ids.length; i += 10) out.push(ids.slice(i, i + 10));
    return out;
}

// Which units' words are actually in the bank right now. A level's vocabulary is fetched on
// demand, so at boot only the learner's own level is loaded and every other unit has no words.
// Anything that decides a record is stale has to ask this first: a reload before a level's bank
// arrives made buildLessons() produce no lessons for that level, migrateLessons() called every
// stored record for it stale, and the count fell by the five nodes the learner had just finished.
export function unitsWithWords(): Set<string> {
    const exists = new Set(((D.vocab || []) as any[]).map((w: any) => w.id));
    const out = new Set<string>();
    D.units.forEach((u: any) => {
        if ((u.vocab_ids || []).some((id: string) => exists.has(id) || (ALIAS as any)[id])) out.add(u.id);
    });
    return out;
}

// A lesson's number is a function of the lesson, never of what has loaded.
//
// It used to be a running counter over the units whose words were in the bank, so the number a
// lesson carried changed the moment another level's bank landed: unit 23 of C1 read «درس ٣٩٢»
// because three levels had arrived since the first render, and the same lesson read ١٣٣ on a
// device where they had not. The number is now the level's fixed position, plus the unit's index
// within its own level, plus the lesson's index within its unit - all of which are in the unit
// lists, which are eager, so no bank has to be loaded to know them.
// The number a lesson carries is fixed by the book, not by what has loaded. It used to be a running
// counter over the units whose words were in the bank, so it changed the moment another level's bank
// landed: C1 unit 23 read «درس ٣٩٢» on a device where three levels had arrived and ١٣٣ on one where
// they had not, for the same lesson. The starts below are counted from the units' own authored word
// lists - which are in the eager unit lists, so no bank has to be loaded to know them - and each
// lesson takes start + its index in its unit.
const LESSON_COUNT: Map<string, number> = new Map();
const LESSON_START: Map<string, number> = (() => {
    const out = new Map<string, number>();
    let at = 0;
    for (const u of ((D.units || []) as any[])) {
        out.set(u.id, at + 1);
        const ids: string[] = u.vocab_ids || [];
        const sections: any[] = (u.sections || []).map((sec: any) => ({ vocab_ids: sec.vocab_ids || [] }))
            .filter((sec: any) => sec.vocab_ids.length >= 4);
        let count = 0;
        if (sections.length > 0 && sections.reduce((a: number, sec: any) => a + sec.vocab_ids.length, 0) === ids.length) {
            sections.forEach((sec: any) => { count += sec.vocab_ids.length <= SECTION_CAP ? 1 : chunks(sec.vocab_ids).length; });
        } else {
            count = chunks(ids).length;
        }
        // a stretch under four words is not a lesson, the same rule buildLessons applies
        const parts = sections.length > 0 && sections.reduce((a: number, sec: any) => a + sec.vocab_ids.length, 0) === ids.length
            ? sections.flatMap((sec: any) => (sec.vocab_ids.length <= SECTION_CAP ? [sec.vocab_ids] : chunks(sec.vocab_ids)))
            : chunks(ids);
        count = parts.filter((x: any) => x.length >= 4).length;
        LESSON_COUNT.set(u.id, count);
        at += count;
    }
    return out;
})();

// How many lessons a unit has when its whole word list is here. A unit whose bank has not landed
// builds fewer - or, through the fallback chunking, differently shaped - lessons, and a record written
// for one of those is an id the catalogue does not have. The carry asks this before it writes.
export function authoredLessonCount(unitId: string): number {
    return LESSON_COUNT.get(unitId) || 0;
}

function lessonNumber(unitId: string, k: number): number {
    return (LESSON_START.get(unitId) || 1) + k;
}

export function buildLessons(): Lesson[] {
    const out: Lesson[] = [];
    let n = 0;
    // An id a unit names but the bank does not hold used to reach the exercise
    // builder as undefined and throw there, so the lesson broke in front of the
    // learner instead of teaching. Resolve the ids first and keep only the ones
    // that exist: a missing word is a word to fix in the data, not a screen to
    // crash on.
    const exists = new Set(((D.vocab || []) as any[]).map((w: any) => w.id));
    // A unit may name an id the bank dropped as a repeat; ALIAS points it at the
    // word the bank kept, and the lesson wants the kept word.
    const resolve = (id: string) => (exists.has(id) ? id : (ALIAS as any)[id]);
    D.units.forEach((u: any) => {
        const ids: string[] = (u.vocab_ids || []).map(resolve).filter((id: string) => id && exists.has(id));
        const sections: any[] = (u.sections || [])
            .map((sec: any) => ({ ...sec, vocab_ids: (sec.vocab_ids || []).map(resolve).filter((id: string) => id && exists.has(id)) }))
            .filter((sec: any) => (sec.vocab_ids || []).length >= 4);
        const parts: string[][] = [];
        if (sections.length > 0 && sections.reduce((a: number, sec: any) => a + sec.vocab_ids.length, 0) === ids.length) {
            sections.forEach((sec: any) => {
                if (sec.vocab_ids.length <= SECTION_CAP) parts.push(sec.vocab_ids.slice());
                else chunks(sec.vocab_ids).forEach((c) => parts.push(c));
            });
        } else {
            chunks(ids).forEach((c) => parts.push(c));
        }
        parts.forEach((slice, k) => {
            if (slice.length < 4) return;
            n += 1;
            out.push({ id: u.id + '-L' + (k + 1), unitId: u.id, title: u.title_ar, words: slice, n: 0 });
        });
    });
    // Numbered last, over the list in book order: a unit that builds one more lesson than its authored
    // word list promised - an aliased word resolving into an extra stretch - must not be handed a
    // number its neighbour already has, so each number is at least one past the one before it.
    const seen = new Map<string, number>();
    let prev = 0;
    for (const l of out) {
        const k = seen.get(l.unitId) || 0;
        seen.set(l.unitId, k + 1);
        l.n = Math.max((LESSON_START.get(l.unitId) || 1) + k, prev + 1);
        prev = l.n;
    }
    return out;
}

// The chunking before sections were honoured: ten words at a time over the
// unit's whole list. Kept so a save written under the old rule can be read.
export function legacyLessons(): Lesson[] {
    const out: Lesson[] = [];
    let n = 0;
    D.units.forEach((u: any) => {
        const ids: string[] = u.vocab_ids;
        chunks(ids).forEach((slice, k) => {
            if (slice.length < 4) return;
            n += 1;
            out.push({ id: u.id + '-L' + (k + 1), unitId: u.id, title: u.title_ar, words: slice, n });
        });
    });
    return out;
}

// A lesson that no longer exists can only be carried across by the words it
// held. A new lesson counts as done only when every one of its words sat in a
// lesson the learner had already finished: losing a star is recoverable,
// granting one he did not earn corrupts the only signal we have.
export function migrateLessons<T extends { lessons: Record<string, any> }>(p: T): T {
    const now = buildLessons();
    const live = new Set(now.map((l) => l.id));
    // A record for a unit whose words have not loaded yet is not stale, it is unreadable: keep it
    // and leave the question for a session that has the bank.
    const loaded = unitsWithWords();
    const unitOf = (id: string) => String(id).split('-L')[0];
    const stale = Object.keys(p.lessons || {}).filter((id) => !live.has(id) && loaded.has(unitOf(id)));
    if (stale.length === 0) return p;
    const old = legacyLessons();
    const done = new Set<string>();
    old.forEach((l) => {
        if (p.lessons[l.id]) l.words.forEach((w) => done.add(w));
    });
    const lessons: Record<string, any> = {};
    Object.keys(p.lessons).forEach((id) => {
        if (live.has(id) || !loaded.has(unitOf(id))) lessons[id] = p.lessons[id];
    });
    now.forEach((l) => {
        if (!lessons[l.id] && l.words.length > 0 && l.words.every((w) => done.has(w))) {
            lessons[l.id] = { score: 8, total: 8, day: p.lessons[l.id]?.day || '' , carried: true };
        }
    });
    return { ...p, lessons };
}

// The catalogue, not the record count: a record whose id is not a lesson in the book is not a lesson
// done. The store can hold ids from an older chunking and from a bank that was only half loaded when
// they were written, and counting them inflated this figure - one store held 366 records against a
// course of 170 lessons, and the screen read «٣٦٦ من ١٧٠».
export function lessonsDone(p: any, lessons: any[]): number {
    const live = new Set((lessons || []).map((l: any) => l.id));
    return Object.keys((p && p.lessons) || {}).filter((id) => live.has(id)).length;
}

