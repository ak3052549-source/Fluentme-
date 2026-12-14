// Which levels a unit's returning list draws on, as a label.
//
// The list is built from the words a unit's own texts say again, and those
// words can come from any earlier level. The label has to name the levels that
// are actually there, because a learner reading "words from A1" and meeting an
// A2 word has been told something untrue about his own review.
//
// The level comes from the word's own `unit`, never from the shape of its id:
// an A2 word can carry a topic id, because the bank keeps one entry per
// headword and points the dropped id at the survivor.
export function returningLevels(rows: { id: string; unit?: string }[]): string[] {
    const levels = new Set<string>();
    for (const r of rows) {
        const unit = String(r.unit || '');
        if (unit.indexOf('A2U') === 0) levels.add('A2');
        else if (unit.indexOf('B1U') === 0) levels.add('B1');
        else levels.add('A1');
    }
    const order = ['A1', 'A2', 'B1'];
    return order.filter((l) => levels.has(l));
}

export function returningLabel(rows: { id: string; unit?: string }[]): string {
    const levels = returningLevels(rows);
    return levels.length ? levels.join(' و ') : 'A1';
}
