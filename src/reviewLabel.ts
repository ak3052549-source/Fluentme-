// What the review row and its screen are allowed to say about where they came from.
//
// The row said «مراجعة من A1» on every unit of every level. It was true only while the
// pool was still all A1: pickPoints draws from the points of every unit at or before the
// one the learner is in, so B2U8's review is B2U3's and B2U4's ground, and the label kept
// naming A1. A walker read that as a point from a later level; the pool was right and the
// label was the lie.
//
// Two callers, two truths:
//   - the row on the unit list is drawn before anything is picked, so it cannot name a
//     level at all. It says «مراجعة» and nothing else.
//   - the screen knows the points it drew, so it names their level and, when they agree
//     on one, their unit.

export function levelOfUnit(unit: string): string {
    const m = /^([ABC][12])/.exec(String(unit || ''));
    return m ? m[1] : 'A1';
}

const ARABIC_NUM = ['', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠',
    '١١', '١٢', '١٣', '١٤', '١٥', '١٦', '١٧', '١٨', '١٩', '٢٠'];

function unitNumber(unit: string): number {
    const m = /U(\d+)$/.exec(String(unit || ''));
    return m ? Number(m[1]) : 0;
}

function num(n: number): string {
    return n > 0 && n < ARABIC_NUM.length ? ARABIC_NUM[n] : String(n);
}

// The units the review actually draws from, as the screen can see them.
//
// `current` is the unit the row sits in. When everything drawn is that unit - the first
// unit of the course, which has nothing before it - the label must not name a unit, because
// «الوحدة ١» under a unit's own rows reads as an earlier unit coming back. It says the
// level and stops.
export function reviewLabel(units: string[], current?: string): string {
    const clean = units.filter(Boolean);
    if (!clean.length) return 'مراجعة';
    const levels = Array.from(new Set(clean.map(levelOfUnit)));
    if (levels.length > 1) return 'مراجعة من ' + levels.join(' و');
    const level = levels[0];
    const allOwn = !!current && clean.every((u) => u === current);
    const sameUnit = !allOwn && new Set(clean).size === 1 && unitNumber(clean[0]) > 0;
    return sameUnit ? 'مراجعة من ' + level + ' · الوحدة ' + num(unitNumber(clean[0]))
                    : 'مراجعة من ' + level;
}
