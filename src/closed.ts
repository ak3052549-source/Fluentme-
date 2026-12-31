// What "closed" means, and why it is stored rather than derived.
//
// The design note is docs/progress-record.md. The short of it: the header percentage counted units
// with no steps left, and the unit card's tick came from a passed exam record, so one screen showed
// B1 at 11 per cent with all nine of its cards ticked. Two derivations of one truth drift, and each
// is confident. Closure is recorded once now, and both numbers read the record.
//
// Nothing here imports the course data: the caller passes the unit's row keys in, so this module can
// be compiled and driven on its own, which is what tests/progress_record_test.py does.

export type Closure = { day: string; rows: Record<string, number> };
export type ClosedMap = Record<string, Closure>;

export function isClosed(closed: ClosedMap | undefined, unitId: string): boolean {
    return !!(closed && closed[unitId]);
}

// The rows a unit has today, in the order the path draws them: the words row, each grammar point,
// the review, each listen, then the exam. One order, so the record and the card cannot disagree
// about what a row is called.
export function rowKeys(unitId: string, grammarIds: string[], dialogueIds: string[], exam: boolean): string[] {
    const out: string[] = ['W:' + unitId];
    for (const g of grammarIds) out.push(g);
    out.push('R:' + unitId);
    for (const d of dialogueIds) out.push('D:' + d);
    if (exam) out.push('EXAM');
    return out;
}

// The record for a unit that has none, or null when it already has one. Null is what makes the
// migration idempotent: a second run over the same store writes nothing.
export function closureFor(closed: ClosedMap | undefined, unitId: string, day: string, keys: string[]): Closure | null {
    if (closed && closed[unitId]) return null;
    const rows: Record<string, number> = {};
    for (const k of keys) rows[k] = 1;
    return { day, rows };
}

// Done, read from the record first. A row named in the closure is done whatever the store says about
// it, and that is not tidiness: the walker's stores kept their passed exam records and lost their
// step records, so the unit closed with its rows unwritten. The record is the repair.
export function rowDone(closed: ClosedMap | undefined, unitId: string, key: string, storeDone: boolean): boolean {
    const rec = closed && closed[unitId];
    if (rec && Object.prototype.hasOwnProperty.call(rec.rows, key)) return true;
    return storeDone;
}

// A row the unit did not have the day it closed. Offered, not imposed: it is not outstanding, it
// does not gate the next unit, and the unit does not reopen for it.
export function newRowKeys(closed: ClosedMap | undefined, unitId: string, keys: string[]): string[] {
    const rec = closed && closed[unitId];
    if (!rec) return [];
    return keys.filter((k) => !Object.prototype.hasOwnProperty.call(rec.rows, k));
}

// How many of a unit's rows are still outstanding. A closed unit has none: a row in the record is
// done, and a row outside it is new rather than outstanding. An open unit counts its undone rows.
export function outstandingCount(closed: ClosedMap | undefined, unitId: string, keys: string[], storeDone: (k: string) => boolean): number {
    if (isClosed(closed, unitId)) return 0;
    let n = 0;
    for (const k of keys) if (!storeDone(k)) n++;
    return n;
}
