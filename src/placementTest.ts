// The placement test's two pieces of machinery, kept away from the screen so a
// test can prove them without a browser: building a run of items with shuffled
// options, and scoring four skills into one start level.

import { allItems, BANDS, PlacementItem, Skill, SKILLS } from './data/placementItems';

export type Built = { item: PlacementItem; options: string[]; answer: number };

export function shuffle<T>(list: T[], rand: () => number): T[] {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const t = a[i];
        a[i] = a[j];
        a[j] = t;
    }
    return a;
}

// The key travels with the text, not with the position. The options are shuffled
// and the answer is looked up by the text that was correct before the shuffle, so
// a shuffled item cannot mark a right answer wrong. A stored index carried across
// a shuffle is exactly how that happens.
export function placeItem(item: PlacementItem, rand: () => number): Built {
    const correct = item.options[item.answer];
    const options = shuffle(item.options, rand);
    return { item, options, answer: options.indexOf(correct) };
}

// Sections run in skill order, and inside a skill from the lowest band up, so the
// test starts easy. Within one band the items are shuffled, so two learners do not
// meet the same order.
export function buildTest(
    rand: () => number = Math.random,
    items: PlacementItem[] = allItems(),
    bands: string[] = BANDS
): Built[] {
    const out: Built[] = [];
    for (const skill of SKILLS) {
        for (const band of bands) {
            const inBand = items.filter((x) => x.skill === skill && x.band === band);
            for (const it of shuffle(inBand, rand)) out.push(placeItem(it, rand));
        }
    }
    return out;
}

export type Answer = { item: PlacementItem; correct: boolean };

export type BandScore = { band: string; right: number; total: number; passed: boolean };
export type SkillScore = { skill: Skill; level: string; passed: boolean; bands: BandScore[] };
export type Report = { skills: SkillScore[]; start: string; drivers: Skill[]; passed: boolean };

// A band passes at `need` of its items. A skill's result is the highest band
// reached by consecutive passes, so a learner who fails A1 is reported at A1 with
// A1 not passed, and the start level is the lowest of the four skill results.
export function scoreTest(answers: Answer[], bands: string[] = BANDS, need = 3): Report {
    const skills: SkillScore[] = SKILLS.map((skill) => {
        const rows: BandScore[] = bands.map((band) => {
            const inBand = answers.filter((a) => a.item.skill === skill && a.item.band === band);
            const right = inBand.filter((a) => a.correct).length;
            return { band, right, total: inBand.length, passed: inBand.length > 0 && right >= need };
        });
        let level = bands[0];
        let passed = false;
        for (const r of rows) {
            if (!r.passed) break;
            level = r.band;
            passed = true;
        }
        return { skill, level, passed, bands: rows };
    });
    let startIdx = -1;
    let start = bands[0];
    for (const s of skills) {
        const idx = bands.indexOf(s.level);
        if (startIdx < 0 || idx < startIdx) {
            startIdx = idx;
            start = s.level;
        }
    }
    // The driving skill is the one that set the start level. When every skill
    // reached the top band, nothing is holding the learner back and no skill is
    // named; naming all four there would read as four problems.
    const top = startIdx === bands.length - 1;
    const drivers = top && skills.every((s) => s.passed)
        ? []
        : skills.filter((s) => bands.indexOf(s.level) === startIdx).map((s) => s.skill);
    return { skills, start, drivers, passed: skills.every((s) => s.passed) };
}
