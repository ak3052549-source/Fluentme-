// Units whose exam is authored, by unit id. One list, so the button that
// opens an exam, the screen that commits its result and the map of exam data
// cannot disagree about which units have one. C1 and C2 were missing from
// that map until this list existed: their exams were written and never read.
export const EXAM_UNITS: string[] = [
    'U1', 'U2', 'U3', 'U4', 'U5', 'U6', 'U7', 'U8', 'U9',
    'A2U1', 'A2U2', 'A2U3', 'A2U4', 'A2U5', 'A2U6', 'A2U7', 'A2U8',
    'B1U1', 'B1U2', 'B1U3', 'B1U4', 'B1U5', 'B1U6', 'B1U7', 'B1U8', 'B1U9',
    'B2U1', 'B2U2', 'B2U3', 'B2U4', 'B2U5', 'B2U6', 'B2U7', 'B2U8', 'B2U9', 'B2U10', 'B2U11',
    'B2U12', 'B2U13', 'B2U14', 'B2U15', 'B2U16', 'B2U17', 'B2U18', 'B2U19', 'B2U20', 'B2U21',
    'B2U22', 'B2U23', 'B2U24', 'B2U25', 'B2U26', 'B2U27', 'B2U28', 'B2U29', 'B2U30', 'B2U31',
    'B2U32', 'B2U33', 'B2U34', 'B2U35', 'B2U36', 'B2U37', 'B2U38', 'B2U39', 'B2U40', 'C1U1',
    'C1U2', 'C1U3', 'C1U4', 'C1U5', 'C1U6', 'C1U7', 'C1U8', 'C1U9', 'C1U10', 'C1U11', 'C1U12',
    'C1U13', 'C1U14', 'C1U15', 'C1U16', 'C1U17', 'C1U18', 'C1U19', 'C1U20', 'C1U21', 'C1U22',
    'C1U23', 'C1U24', 'C1U25', 'C1U26', 'C1U27', 'C1U28', 'C1U29', 'C1U30', 'C1U31', 'C1U32',
    'C1U33', 'C1U34', 'C2U1', 'C2U2', 'C2U3', 'C2U4', 'C2U5', 'C2U6', 'C2U7', 'C2U8', 'C2U9',
    'C2U10', 'C2U11', 'C2U12', 'C2U13', 'C2U14', 'C2U15', 'C2U16', 'C2U17', 'C2U18', 'C2U19',
    'C2U20', 'C2U21', 'C2U22', 'C2U23', 'C2U24',
];

export function hasExam(unitId: string): boolean {
    return EXAM_UNITS.indexOf(unitId) >= 0;
}

// The levels that have any authored exam at all. A level with none cannot offer
// a level exam: the button would open a paper the app cannot build. A1, A2 and
// B1 are in that position until their content is written.
// Levels whose paper is authored as one paper rather than assembled from unit
// exams. A1 is the first; A2 and B1 follow.
export const LEVEL_PAPERS: string[] = ['A1', 'A2', 'B1'];

export const LEVELS_WITH_EXAMS: string[] = LEVEL_PAPERS.concat(
    EXAM_UNITS
        .map((u) => (u.match(/^[A-C][12]/) || [''])[0])
        .filter((lv, i, all) => !!lv && all.indexOf(lv) === i)
);

// Passages whose text is written but whose clip is not generated yet. A level
// with any of these is not offered: ten listening items a learner cannot hear
// is worse than no exam. The audio batch generates them with their timing JSONs,
// and the exam appears the moment the list is empty.
export const PENDING_AUDIO: Record<string, string[]> = {
    // Every level exam's passages are recorded: A1P1-A1P5, A2P1-A2P5 and
    // B1P1-B1P5 are in src/assets/listen with their timing JSONs and their
    // voices, so all six levels are offered.
};

export function levelHasExam(level: string): boolean {
    if (LEVELS_WITH_EXAMS.indexOf(level) < 0) return false;
    return (PENDING_AUDIO[level] || []).length === 0;
}
