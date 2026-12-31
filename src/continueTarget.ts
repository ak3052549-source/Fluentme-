// Where the dashboard's one button goes, and whether a lesson may be opened at all.
//
// On 31 December «تابع التعلّم» opened unit 22 lesson 1 from unit 21, with unit 21 seven rows
// outstanding and unit 22 not shown as available, and the lesson played. Two things were wrong: the
// button read the level's flat lesson list, which knows nothing about units or gating, and the route
// it used did not ask whether the unit was open.
//
// Both are here as pure functions, so the order and the refusal can be asserted without a browser.
// The app passes in what it knows; nothing here reads state.
export type ContinueTarget = { kind: 'row' | 'exam' | 'paper' | 'unit' | 'none'; id: string };

export type ContinueInputs = {
    units: { id: string; level?: string }[];
    pathLevel: string | null;
    openUnit: (id: string) => boolean;
    unitFinished: (id: string) => boolean;
    hasRowLeft: (id: string) => boolean;
    hasExam: (id: string) => boolean;
    examPassed: (id: string) => boolean;
    levelHasExam: (level: string) => boolean;
    levelPassed: (level: string) => boolean;
};

// The order, made explicit:
//   1 the current unit's first outstanding row   2 its unit exam   3 the level paper
//   4 the next unit, only if it is open          5 nothing left
// There is no fallback to the flat next-lesson list: the route refuses a unit that is not open, so
// that path either lands nowhere or does nothing, and a button that does nothing when pressed is
// worse than the bug it replaced.
export function nextContinueTarget(i: ContinueInputs): ContinueTarget {
    const all = i.units || [];
    const inLevel = all.filter((u) => (u.level || 'A1') === (i.pathLevel || 'A1'));
    const list = inLevel.length ? inLevel : all;
    const open = list.filter((u) => i.openUnit(u.id));
    const u = open.find((x) => !i.unitFinished(x.id));
    if (u) {
        if (i.hasRowLeft(u.id)) return { kind: 'row', id: u.id };
        if (i.hasExam(u.id) && !i.examPassed(u.id)) return { kind: 'exam', id: u.id };
    }
    const lv = (u && u.level) || i.pathLevel || (list[0] && list[0].level) || 'A1';
    if (i.levelHasExam(lv) && !i.levelPassed(lv)) return { kind: 'paper', id: lv };
    const from = u ? all.indexOf(u) : -1;
    const after = all.slice(from + 1).find((x) => i.openUnit(x.id) && !i.unitFinished(x.id));
    if (after) return { kind: 'unit', id: after.id };
    return { kind: 'none', id: '' };
}

// The route's own refusal. A lesson in a unit that is not open may not be started, whoever asks.
export function canOpenLesson(unitId: string, openUnit: (id: string) => boolean): boolean {
    if (!unitId) return true;
    return !!openUnit(unitId);
}
