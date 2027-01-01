// A unit exam: ten items that draw on what the unit taught. Five word items come
// from the unit's own words, three grammar items from that unit's grammar
// points taken from the point exercises themselves, and two pattern items ask
// which sentence he would say in a given moment. Seven of ten passes the unit.
import { useRef, useState } from 'react';
import { sittingStart } from './examSitting';
import { passCount } from './passmark';
import { sameEnglish, sameGloss } from './meaning';
import { D } from './data';
import { EXAM_UNITS } from './examUnits';
import { A2U1_EXAM } from './data/a2u1exam';
import { A2U2_EXAM } from './data/a2u2exam';
import { A2U3_EXAM } from './data/a2u3exam';
import { A2U4_EXAM } from './data/a2u4exam';
import { A2U5_EXAM } from './data/a2u5exam';
import { A2U6_EXAM } from './data/a2u6exam';
import { A2U7_EXAM } from './data/a2u7exam';
import { A2U8_EXAM } from './data/a2u8exam';
import { B1U1_EXAM } from './data/b1u1exam';
import { B1U2_EXAM } from './data/b1u2exam';
import { B1U3_EXAM } from './data/b1u3exam';
import { B1U4_EXAM } from './data/b1u4exam';
import { B1U5_EXAM } from './data/b1u5exam';
import { B1U6_EXAM } from './data/b1u6exam';
import { B1U7_EXAM } from './data/b1u7exam';
import { B1U8_EXAM } from './data/b1u8exam';
import { B1U9_EXAM } from './data/b1u9exam';
import { B2U1_EXAM } from './data/b2u1exam';
import { B2U2_EXAM } from './data/b2u2exam';
import { B2U3_EXAM } from './data/b2u3exam';
import { B2U4_EXAM } from './data/b2u4exam';
import { B2U5_EXAM } from './data/b2u5exam';
import { B2U6_EXAM } from './data/b2u6exam';
import { B2U7_EXAM } from './data/b2u7exam';
import { B2U8_EXAM } from './data/b2u8exam';
import { B2U9_EXAM } from './data/b2u9exam';
import { B2U10_EXAM } from './data/b2u10exam';
import { U1_EXAM } from './data/u1exam';
import { U2_EXAM } from './data/u2exam';
import { U3_EXAM } from './data/u3exam';
import { U4_EXAM } from './data/u4exam';
import { U5_EXAM } from './data/u5exam';
import { U6_EXAM } from './data/u6exam';
import { U7_EXAM } from './data/u7exam';
import { U8_EXAM } from './data/u8exam';
import { U9_EXAM } from './data/u9exam';
import { B2U11_EXAM } from './data/b2u11exam';
import { B2U12_EXAM } from './data/b2u12exam';
import { B2U13_EXAM } from './data/b2u13exam';
import { B2U14_EXAM } from './data/b2u14exam';
import { B2U15_EXAM } from './data/b2u15exam';
import { B2U16_EXAM } from './data/b2u16exam';
import { B2U17_EXAM } from './data/b2u17exam';
import { B2U18_EXAM } from './data/b2u18exam';
import { B2U19_EXAM } from './data/b2u19exam';
import { B2U20_EXAM } from './data/b2u20exam';
import { B2U21_EXAM } from './data/b2u21exam';
import { B2U22_EXAM } from './data/b2u22exam';
import { B2U23_EXAM } from './data/b2u23exam';
import { B2U24_EXAM } from './data/b2u24exam';
import { B2U25_EXAM } from './data/b2u25exam';
import { B2U26_EXAM } from './data/b2u26exam';
import { B2U27_EXAM } from './data/b2u27exam';
import { B2U28_EXAM } from './data/b2u28exam';
import { B2U29_EXAM } from './data/b2u29exam';
import { B2U30_EXAM } from './data/b2u30exam';
import { B2U31_EXAM } from './data/b2u31exam';
import { B2U32_EXAM } from './data/b2u32exam';
import { B2U33_EXAM } from './data/b2u33exam';
import { B2U34_EXAM } from './data/b2u34exam';
import { B2U35_EXAM } from './data/b2u35exam';
import { B2U36_EXAM } from './data/b2u36exam';
import { B2U37_EXAM } from './data/b2u37exam';
import { B2U38_EXAM } from './data/b2u38exam';
import { B2U39_EXAM } from './data/b2u39exam';
import { B2U40_EXAM } from './data/b2u40exam';
import { C1U1_EXAM } from './data/c1u1exam';
import { C1U2_EXAM } from './data/c1u2exam';
import { C1U3_EXAM } from './data/c1u3exam';
import { C1U4_EXAM } from './data/c1u4exam';
import { C1U5_EXAM } from './data/c1u5exam';
import { C1U6_EXAM } from './data/c1u6exam';
import { C1U7_EXAM } from './data/c1u7exam';
import { C1U8_EXAM } from './data/c1u8exam';
import { C1U9_EXAM } from './data/c1u9exam';
import { C1U10_EXAM } from './data/c1u10exam';
import { C1U11_EXAM } from './data/c1u11exam';
import { C1U12_EXAM } from './data/c1u12exam';
import { C1U13_EXAM } from './data/c1u13exam';
import { C1U14_EXAM } from './data/c1u14exam';
import { C1U15_EXAM } from './data/c1u15exam';
import { C1U16_EXAM } from './data/c1u16exam';
import { C1U17_EXAM } from './data/c1u17exam';
import { C1U18_EXAM } from './data/c1u18exam';
import { C1U19_EXAM } from './data/c1u19exam';
import { C1U20_EXAM } from './data/c1u20exam';
import { C1U21_EXAM } from './data/c1u21exam';
import { C1U22_EXAM } from './data/c1u22exam';
import { C1U23_EXAM } from './data/c1u23exam';
import { C1U24_EXAM } from './data/c1u24exam';
import { C1U25_EXAM } from './data/c1u25exam';
import { C1U26_EXAM } from './data/c1u26exam';
import { C1U27_EXAM } from './data/c1u27exam';
import { C1U28_EXAM } from './data/c1u28exam';
import { C1U29_EXAM } from './data/c1u29exam';
import { C1U30_EXAM } from './data/c1u30exam';
import { C1U31_EXAM } from './data/c1u31exam';
import { C1U32_EXAM } from './data/c1u32exam';
import { C1U33_EXAM } from './data/c1u33exam';
import { C1U34_EXAM } from './data/c1u34exam';
import { C2U1_EXAM } from './data/c2u1exam';
import { C2U2_EXAM } from './data/c2u2exam';
import { C2U3_EXAM } from './data/c2u3exam';
import { C2U4_EXAM } from './data/c2u4exam';
import { C2U5_EXAM } from './data/c2u5exam';
import { C2U6_EXAM } from './data/c2u6exam';
import { C2U7_EXAM } from './data/c2u7exam';
import { C2U8_EXAM } from './data/c2u8exam';
import { C2U9_EXAM } from './data/c2u9exam';
import { C2U10_EXAM } from './data/c2u10exam';
import { C2U11_EXAM } from './data/c2u11exam';
import { C2U12_EXAM } from './data/c2u12exam';
import { C2U13_EXAM } from './data/c2u13exam';
import { C2U14_EXAM } from './data/c2u14exam';
import { C2U15_EXAM } from './data/c2u15exam';
import { C2U16_EXAM } from './data/c2u16exam';
import { C2U17_EXAM } from './data/c2u17exam';
import { C2U18_EXAM } from './data/c2u18exam';
import { C2U19_EXAM } from './data/c2u19exam';
import { C2U20_EXAM } from './data/c2u20exam';
import { C2U21_EXAM } from './data/c2u21exam';
import { C2U22_EXAM } from './data/c2u22exam';
import { C2U23_EXAM } from './data/c2u23exam';
import { C2U24_EXAM } from './data/c2u24exam';
import { Icon } from './icons';
import { fmt } from './ar';
import { Mixed } from './bidi';
import { WORDS, sameShape, metBefore } from './types';
import { UNIT_TEXTS, UNIT_DIALOGUE } from './pathmap';
import { playCue, unlockSound } from './sfx';
import { DLG_AUDIO } from './listenAudio';
import { startClip } from './playclip';
import { LISTEN_QUESTIONS } from './listening';
import { TitleText } from './unitTitle';

type Item = {
    kind: 'word' | 'grammar' | 'pattern' | 'listen';
    // Which grammar point a grammar item came from. Without it a level cannot say which of its
    // points any exam actually examines, and a unit with seven points has four that no exam reaches.
    pointId?: string;
    audioId?: string;
    patternId?: string;
    prompt: string;
    promptAr?: string;
    options: string[];
    answer: number;
    why: string;
    en?: boolean;
    // A word item that carries the word's own frame ("Who leads the department?")
    // asks a question, not for a translation, so it cannot wear the label the
    // plain "choose the meaning" items wear.
    asked?: boolean;
};

// The exam's order is stable per unit. It used to be shuffled with Math.random, so a learner
// who reloaded mid-exam would have been asked a different question at the same position - and
// two learners comparing an exam would not have been sitting the same one. The seed is the unit
// id: the same unit always deals the same order, and different units still differ.
//
// This changes the order every existing learner has seen for every unit. That is intended and
// recorded in docs/known-issues.md so it is not later mistaken for a regression.
function seedFrom(text: string): () => number {
    let h = 2166136261;
    for (let i = 0; i < text.length; i += 1) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return () => {
        h += 0x6d2b79f5;
        let t = h;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// The source buildItems deals from. Set once per build; buildItems is synchronous, so no two
// exams can be mid-deal at the same time.
let deal: () => number = Math.random;

function shuffle<T>(a: T[]): T[] {
    const out = a.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
        const j = Math.floor(deal() * (i + 1));
        const t = out[i];
        out[i] = out[j];
        out[j] = t;
    }
    return out;
}

// Exported so a test can count an exam's items without rendering it.
// The five word items, chosen so that five is what comes out. The old way took
// five candidates and then dropped any whose three distractors did not survive
// the repeated-gloss filter, so a thin pool silently produced a four-item exam
// and a twelve-item exam, and which one the learner got depended on the draw.
// Here every candidate is qualified by its own distractors first, the pool is
// taken from until the count is met, and a pool that cannot fill the five
// throws instead of shrinking the exam.
export function pickWordItems(pool: any[], metWords: any[], askedIds: Set<string>, need: number): Item[] {
    if (need <= 0) return [];
    const candidates: { w: any; wrong: string[] }[] = [];
    for (const w of shuffle(pool.filter((x: any) => !askedIds.has(x.id)))) {
        // The distractors are filtered against the key and against each other.
        // Against the key alone was not enough once a level began declaring
        // shared glosses: cut back and scale back both gloss يقلّص, and a pool
        // holding both put the same meaning in two options, so two of the four
        // were right.
        const wrong: string[] = [];
        for (const x of shuffle(sameShape(pool, w, 8, metWords))) {
            if (sameGloss(x.ar, w.ar) || sameEnglish(x.en, w.en)) continue;
            if (wrong.some((g: string) => sameGloss(g, x.ar))) continue;
            wrong.push(x.ar);
            if (wrong.length === 3) break;
        }
        if (wrong.length >= 3) candidates.push({ w, wrong });
    }
    if (candidates.length < need) {
        throw new Error('exam: word pool holds ' + candidates.length
            + ' words that can be asked fairly, and the exam needs ' + need);
    }
    const out: Item[] = [];
    for (const { w, wrong } of candidates.slice(0, need)) {
        const options = shuffle([w.ar, ...wrong]);
        out.push({
            kind: 'word',
            prompt: w.en,
            en: true,
            options,
            answer: options.indexOf(w.ar),
            why: w.en + ' = ' + w.ar + '.',
        });
    }
    return out;
}

// Every unit whose exam is authored, by unit id. This used to be a chain of
// 40 if-statements naming only B2, so C1's 34 exam files and C2's 24 were never
// read by the app: a C1 or C2 learner sat an exam generated from the unit's own
// words instead of the exam the course had written, and the pass was recorded
// either way. A map cannot be short by accident.
export const STORED_EXAMS: Record<string, any[]> = {
    A2U1: A2U1_EXAM,
    A2U2: A2U2_EXAM,
    A2U3: A2U3_EXAM,
    A2U4: A2U4_EXAM,
    A2U5: A2U5_EXAM,
    A2U6: A2U6_EXAM,
    A2U7: A2U7_EXAM,
    A2U8: A2U8_EXAM,
    B1U1: B1U1_EXAM,
    B1U2: B1U2_EXAM,
    B1U3: B1U3_EXAM,
    B1U4: B1U4_EXAM,
    B1U5: B1U5_EXAM,
    B1U6: B1U6_EXAM,
    B1U7: B1U7_EXAM,
    B1U8: B1U8_EXAM,
    B1U9: B1U9_EXAM,
    B2U1: B2U1_EXAM,
    B2U2: B2U2_EXAM,
    B2U3: B2U3_EXAM,
    B2U4: B2U4_EXAM,
    B2U5: B2U5_EXAM,
    B2U6: B2U6_EXAM,
    B2U7: B2U7_EXAM,
    B2U8: B2U8_EXAM,
    B2U9: B2U9_EXAM,
    U1: U1_EXAM,
    U2: U2_EXAM,
    U3: U3_EXAM,
    U4: U4_EXAM,
    U5: U5_EXAM,
    U6: U6_EXAM,
    U7: U7_EXAM,
    U8: U8_EXAM,
    U9: U9_EXAM,
    B2U10: B2U10_EXAM,
    B2U11: B2U11_EXAM,
    B2U12: B2U12_EXAM,
    B2U13: B2U13_EXAM,
    B2U14: B2U14_EXAM,
    B2U15: B2U15_EXAM,
    B2U16: B2U16_EXAM,
    B2U17: B2U17_EXAM,
    B2U18: B2U18_EXAM,
    B2U19: B2U19_EXAM,
    B2U20: B2U20_EXAM,
    B2U21: B2U21_EXAM,
    B2U22: B2U22_EXAM,
    B2U23: B2U23_EXAM,
    B2U24: B2U24_EXAM,
    B2U25: B2U25_EXAM,
    B2U26: B2U26_EXAM,
    B2U27: B2U27_EXAM,
    B2U28: B2U28_EXAM,
    B2U29: B2U29_EXAM,
    B2U30: B2U30_EXAM,
    B2U31: B2U31_EXAM,
    B2U32: B2U32_EXAM,
    B2U33: B2U33_EXAM,
    B2U34: B2U34_EXAM,
    B2U35: B2U35_EXAM,
    B2U36: B2U36_EXAM,
    B2U37: B2U37_EXAM,
    B2U38: B2U38_EXAM,
    B2U39: B2U39_EXAM,
    B2U40: B2U40_EXAM,
    C1U1: C1U1_EXAM,
    C1U2: C1U2_EXAM,
    C1U3: C1U3_EXAM,
    C1U4: C1U4_EXAM,
    C1U5: C1U5_EXAM,
    C1U6: C1U6_EXAM,
    C1U7: C1U7_EXAM,
    C1U8: C1U8_EXAM,
    C1U9: C1U9_EXAM,
    C1U10: C1U10_EXAM,
    C1U11: C1U11_EXAM,
    C1U12: C1U12_EXAM,
    C1U13: C1U13_EXAM,
    C1U14: C1U14_EXAM,
    C1U15: C1U15_EXAM,
    C1U16: C1U16_EXAM,
    C1U17: C1U17_EXAM,
    C1U18: C1U18_EXAM,
    C1U19: C1U19_EXAM,
    C1U20: C1U20_EXAM,
    C1U21: C1U21_EXAM,
    C1U22: C1U22_EXAM,
    C1U23: C1U23_EXAM,
    C1U24: C1U24_EXAM,
    C1U25: C1U25_EXAM,
    C1U26: C1U26_EXAM,
    C1U27: C1U27_EXAM,
    C1U28: C1U28_EXAM,
    C1U29: C1U29_EXAM,
    C1U30: C1U30_EXAM,
    C1U31: C1U31_EXAM,
    C1U32: C1U32_EXAM,
    C1U33: C1U33_EXAM,
    C1U34: C1U34_EXAM,
    C2U1: C2U1_EXAM,
    C2U2: C2U2_EXAM,
    C2U3: C2U3_EXAM,
    C2U4: C2U4_EXAM,
    C2U5: C2U5_EXAM,
    C2U6: C2U6_EXAM,
    C2U7: C2U7_EXAM,
    C2U8: C2U8_EXAM,
    C2U9: C2U9_EXAM,
    C2U10: C2U10_EXAM,
    C2U11: C2U11_EXAM,
    C2U12: C2U12_EXAM,
    C2U13: C2U13_EXAM,
    C2U14: C2U14_EXAM,
    C2U15: C2U15_EXAM,
    C2U16: C2U16_EXAM,
    C2U17: C2U17_EXAM,
    C2U18: C2U18_EXAM,
    C2U19: C2U19_EXAM,
    C2U20: C2U20_EXAM,
    C2U21: C2U21_EXAM,
    C2U22: C2U22_EXAM,
    C2U23: C2U23_EXAM,
    C2U24: C2U24_EXAM,
};

// A unit with an authored exam but no entry in the map above would open an
// exam generated from its words instead, which is how C1 and C2 were lost.
EXAM_UNITS.forEach((u) => {
    if (!Object.prototype.hasOwnProperty.call(STORED_EXAMS, u) && typeof console !== 'undefined') {
        console.error('exam: ' + u + ' has an authored exam but no entry in STORED_EXAMS');
    }
});

// Which of a unit's grammar points its own exam actually takes. The exam samples three items
// round-robin over the unit's points, so a unit with seven points leaves four untested - and the
// level paper is what closes that gap. This is the same loop the builder runs, in the same order,
// so the level paper and the unit exam cannot disagree about what has been examined.
export function pickedGrammarPointIds(unitId: string): string[] {
    const points = (D.grammar || []).filter((g: any) => g.unit === unitId && g.exercises);
    const usable = (ex: any) => ex.kind === 'choice' || ex.kind === 'answer' || ex.kind === 'say';
    const got: string[] = [];
    for (let round = 0; round < 6; round += 1) {
        for (const g of points) {
            const ex = (g.exercises || []).filter(usable)[round];
            if (ex) got.push(g.id);
            if (got.length >= 3) return got;
        }
    }
    return got;
}

// A unit exam must not spend two grammar items on one point while another of the unit's points
// goes untested. C1 unit 3's three grammar items were all reported passive with a verb of saying
// and the unit's second point - reported passive with get and the causative chain - was never
// asked; C1 unit 4 did the same with the it-cleft, and unit 2 with might well. Stored exams are
// authored lists and nothing recomputed them, so the rule lives here: the first grammar item
// stands, and any further grammar item that repeats a point already covered is replaced by one
// drawn from an uncovered point of the same unit.
//
// What it cannot do: it needs each stored grammar item to name its point, and it cannot tell
// whether the replacement is a good question - the point's own exercises are the source, so a
// point whose exercises are weak contributes a weak item. It leaves a unit with one usable point
// alone, because there is nothing to spread across.
function balanceGrammar(unitId: string, items: Item[]): Item[] {
    const points = (D.grammar || []).filter((g: any) => g.unit === unitId && g.exercises);
    const usable = (ex: any) => ex.kind === 'choice' || ex.kind === 'answer' || ex.kind === 'say';
    const live = points.filter((g: any) => (g.exercises || []).some(usable));
    if (live.length < 2) return items;
    const covered = new Set<string>();
    for (const g of live) {
        if ((items as any[]).some((it) => it.kind === 'grammar' && it.pointId === g.id)) covered.add(g.id);
    }
    if (covered.size >= 2) return items;
    // Every grammar item names the same point. Keep the first, and replace each further one in
    // place with an item from a point this exam never asks: in place, because the exam's order is
    // the exam (words, grammar, patterns, listens), and a substituted item appended at the end
    // would be asked after the listening.
    const open = live.filter((g: any) => !covered.has(g.id));
    const out: Item[] = [];
    let keptFirst = false;
    for (const it of items) {
        if (it.kind !== 'grammar') { out.push(it); continue; }
        if (!keptFirst) { keptFirst = true; covered.add((it as any).pointId); out.push(it); continue; }
        const g: any = open.shift();
        const ex = g ? (g.exercises || []).filter(usable)[0] : null;
        if (!g || !ex) { out.push(it); continue; }
        const opts = Array.isArray(ex.options) ? (shuffle(ex.options.slice()) as string[]) : ex.options;
        const ans = Array.isArray(ex.options) && typeof ex.answer === 'number'
            ? opts.indexOf(ex.options[ex.answer])
            : ex.answer;
        out.push({
            kind: 'grammar',
            pointId: g.id,
            prompt: ex.kind === 'say' ? ex.prompt_ar : ex.q,
            promptAr: g.title_ar,
            en: ex.kind !== 'say',
            options: opts,
            answer: ans,
            why: ex.why,
        } as Item);
    }
    return out;
}

export function buildItems(unitId: string): Item[] {
    deal = seedFrom(unitId);
    // A stored exam names its listening item by position in the unit's own
    // dialogue list, never by id: an id copied from another unit's file is a
    // wrong recording that no count would notice, and a position cannot be
    // copied wrong without landing on a recording this unit does not have.
    const resolveStored = (item: any) => {
        const options = shuffle(item.options);
        const texts = UNIT_TEXTS[unitId] || [];
        const audioId = item.audioId || (item.listenIndex ? texts[item.listenIndex - 1] : undefined);
        // C1 and C2 author their grammar and pattern items with a "q" key where
        // B2 uses "prompt". The screen renders prompt, so without this the item
        // showed a blank line and the learner had nothing to answer.
        return { ...item, prompt: item.prompt || item.q, audioId, kind: item.kind as Item['kind'], options,
                 answer: options.indexOf(item.options[item.answer]) };
    };
    // A stored exam keeps the authored questions and exact mix: shuffle only
    // the options, then move the answer index with its option.
    const stored = STORED_EXAMS[unitId];
    if (stored) {
        return balanceGrammar(unitId, stored.map(resolveStored));
    }
    const unitWords = WORDS.filter((w: any) => w.unit === unitId);
    const pool = unitWords.filter((w: any) => w.en && w.ar);
    const wordItems: Item[] = [];
    // A word whose unit and earlier units cannot supply three same-shape
    // distractors is a word this exam cannot ask fairly, so the five come from
    // the words that can. U1 has no earlier unit, so it keeps the old fallback.
    const metWords = metBefore(unitId);
    // A word may carry its own question (`ask`). Some differences cannot be
    // asked as "choose the meaning" - the subject against the topic, the
    // professor against the lecturer - because both answers are defensible in
    // a bare prompt. Those words bring a frame that only one of them fits, and
    // they are asked first so the item cannot fall outside the five.
    const asked = shuffle(pool.filter((w: any) => w.ask && Array.isArray(w.ask.options)));
    for (const w of asked) {
        if (wordItems.length >= 5) break;
        const a = w.ask as { prompt: string; options: string[]; answer: number; why?: string };
        const opts = shuffle(a.options.slice()) as string[];
        wordItems.push({
            kind: 'word',
            prompt: a.prompt,
            en: true,
            asked: true,
            options: opts,
            answer: opts.indexOf(a.options[a.answer]),
            why: a.why || (w.en + ' = ' + w.ar + '.'),
        });
    }
    const askedIds = new Set(asked.map((w: any) => w.id));
    wordItems.push(...pickWordItems(pool, metWords, askedIds, Math.max(0, 5 - wordItems.length)));
    const points = (D.grammar || []).filter((g: any) => g.unit === unitId && g.exercises);
    const grammarItems: Item[] = [];
    const usable = (ex: any) => ex.kind === 'choice' || ex.kind === 'answer' || ex.kind === 'say';
    let round = 0;
    while (grammarItems.length < 3 && round < 6) {
        for (const g of points) {
            const ex = (g.exercises || []).filter(usable)[round];
            if (ex) {
                // The bank's exercises all carry their answer at index 0, so an
                // exam that shows the options in stored order has the right one
                // first every time. Shuffle, and move the answer with them.
                const opts = Array.isArray(ex.options) ? (shuffle(ex.options.slice()) as string[]) : ex.options;
                const ans = Array.isArray(ex.options) && typeof ex.answer === 'number'
                    ? opts.indexOf(ex.options[ex.answer])
                    : ex.answer;
                grammarItems.push({
                    kind: 'grammar',
                    pointId: g.id,
                    prompt: ex.kind === 'say' ? ex.prompt_ar : ex.q,
                    promptAr: g.title_ar,
                    en: ex.kind !== 'say',
                    options: opts,
                    answer: ans,
                    why: ex.why,
                });
            }
            if (grammarItems.length >= 3) break;
        }
        round += 1;
    }
    // Two pattern items: the Arabic tells him the moment, and he picks the
    // sentence he would say. A pattern that is only read is a phrasebook page.
    // A unit's own phrases first. A unit with fewer than two of its own takes the
    // rest from phrases of units the learner has already finished, never from a
    // unit ahead of him: a phrase he has never met is not a phrase he has met,
    // and an item about it tests the library, not the unit.
    const unitIds: string[] = (D.units || []).map((u: any) => u.id);
    const at = unitIds.indexOf(unitId);
    const met = new Set(unitIds.slice(0, at + 1));
    const keyOf = (p: any) => p.id || p.en;
    const own = (D.phrases || []).filter((x: any) => x.unit === unitId);
    const earlier = (D.phrases || []).filter((x: any) => x.unit && x.unit !== unitId && met.has(x.unit));
    // A phrase with no English sentence cannot be an item: its key would be
    // undefined and the item would be dropped later as unanswerable, which is
    // how six B2 units quietly ended up with one pattern item instead of two.
    const patterns: any[] = (shuffle(own) as any[])
        .concat(shuffle(earlier) as any[])
        .filter((x: any) => x && typeof x.en === 'string' && x.en.trim());
    const patternItems: Item[] = [];
    if (patterns.length >= 4) {
        for (const pt of patterns.slice(0, 2)) {
            // A distractor that says the same sentence as the key is the key.
            // Two phrases can carry one sentence (A1's "Nice to meet you" and a
            // later unit's), so compare the words, not the id.
            const say = (x: any) => String(x.en || '').toLowerCase().replace(/[^a-z ]+/g, '').replace(/\s+/g, ' ').trim();
            const wrong = shuffle(patterns
                .filter((x: any) => keyOf(x) !== keyOf(pt))
                .filter((x: any) => say(x) !== say(pt)))
                .slice(0, 3)
                .map((x: any) => x.en);
            const options = shuffle([pt.en, ...wrong]);
            patternItems.push({
                kind: 'pattern',
                prompt: pt.when_ar,
                promptAr: 'ماذا تقول؟',
                en: true,
                options,
                answer: options.indexOf(pt.en),
                why: pt.en + ' = ' + pt.ar,
            });
        }
    }
    // Three items the learner can only answer by ear, taken from the unit's own
    // recordings. A ten-item exam with no audio tests reading and nothing else.
    const audioItems: Item[] = [];
    const texts = UNIT_TEXTS[unitId] || (UNIT_DIALOGUE[unitId] ? [UNIT_DIALOGUE[unitId]] : []);
    // One item from each of the unit's three recordings, not three from the
    // first one: the pass structure is the point, and an exam that only tests
    // T1 rewards the learner who stopped listening after the first pass.
    const addAudio = (dId: string, q: any) => {
        if (!q || !DLG_AUDIO[dId] || audioItems.length >= 3) return;
        if (audioItems.some((it) => it.audioId === dId && it.prompt === q.q)) return;
        // Same as the grammar items: the stored answer is always the first
        // option, so it is shuffled and the answer index moved with it.
        const opts = shuffle(q.options.slice()) as string[];
        audioItems.push({
            kind: 'listen',
            prompt: q.q,
            en: true,
            options: opts,
            answer: opts.indexOf(q.options[q.answer]),
            why: q.why,
            audioId: dId,
        });
    };
    texts.slice(0, 3).forEach((dId) => addAudio(dId, (LISTEN_QUESTIONS[dId] || [])[0]));
    // A unit with one recording cannot give one question per text, so the rest
    // come from that recording's other questions rather than being dropped.
    texts.slice(0, 3).forEach((dId) => {
        const qs = LISTEN_QUESTIONS[dId] || [];
        for (let k = 1; k < qs.length; k += 1) addAudio(dId, qs[k]);
    });
    // The mix is a property of the builder, not of whatever the pools happen to
    // hold. Grammar, pattern and audio take their slots first and the word items
    // get what is left, so a unit with more ask-cards than the word budget cannot
    // push the second pattern item out of the thirteen. Before this, six B2 units
    // shipped seven word items and one pattern item for exactly that reason.
    const reserved = grammarItems.length + patternItems.length + Math.min(3, audioItems.length);
    const wordBudget = Math.max(0, 13 - reserved);
    const all = wordItems.slice(0, wordBudget)
        .concat(grammarItems, patternItems, audioItems.slice(0, 3))
        .slice(0, 13);
    // An item whose options do not contain its own answer cannot be answered at
    // all, which is worse than a weak distractor. Nothing ships without this.
    const sound = all.filter((it) => it.options && it.options[it.answer] !== undefined && it.options.length >= 3);
    if (sound.length !== all.length && typeof console !== 'undefined') {
        console.warn('exam: dropped ' + (all.length - sound.length) + ' item(s) with no answer among the options');
    }
    return sound;
}

// What the line above an item says. One function for every level's unit exam,
// because the label is the learner's only clue to what kind of task this is.
// Ahmed's rule, 27 December: a gap-fill says fill the gap, a grammar item never
// says "what do you say" - that is a speaking label and a grammar item is not a
// speaking task - and a pattern item says "choose the correct sentence" only when
// it carries a patternId, which is what that label means.
export function examKicker(it: any): string {
    const stem = String((it && (it.prompt || it.q)) || '');
    const blank = /_{2,}/.test(stem);
    const asks = /\?/.test(stem);
    if (it.kind === 'word') {
        if (blank) return 'أكمل';
        // A word item whose stem asks something and expects a word is not
        // "choose the meaning"; that label was missing from the mapping on
        // 27 December and the items it belongs to were counted then.
        return asks ? 'أجب عن السؤال' : 'اختر المعنى';
    }
    if (it.kind === 'listen') return 'اسمع ثم أجب';
    if (it.kind === 'pattern') return it.patternId ? 'اختر الجملة الصحيحة' : 'ماذا تقول؟';
    // grammar, and anything else the exams grow later
    if (blank) return 'أكمل';
    return asks ? 'اختر الصحيح' : 'أكمل';
}

export function UnitExam({
    unitId,
    onExit,
    onDone,
    onScored,
    resume,
    onStep,
    practice,
    resultSeed,
}: {
    unitId: string;
    // A unit this learner has already passed. The row stays open - a done row that refuses to open
    // reads as a broken list - so the second sitting is practice, it says so, and it cannot touch the
    // record that closed the unit. Ahmed, 31 December, asked which of the two it is: this is the
    // answer, and it is on the screen.
    practice?: boolean;
    // The dev seed's hook: open straight on the result screen at this score, so a first sitting's result
    // can be photographed without thirteen clicks. Absent in production, where src/devseed is replaced by
    // a stub and nothing ever passes it.
    resultSeed?: number;
    onExit: () => void;
    // Where the learner left off, if he left off anywhere. The item order is stable per unit,
    // so a saved position is a saved question; without this a reload mid-exam sent him back to
    // the home screen with the work gone - a nuisance at thirteen items, half an hour at forty.
    resume?: { i: number; score: number };
    onStep?: (i: number, score: number) => void;
    onDone: (passed: boolean, score: number, total: number) => void;
    // The pass is written the moment the last item's score is final, not when the
    // end screen's تم is pressed. A learner who reloads or whose phone kills the
    // tab on the end screen used to lose the pass, the unit and every row it
    // unlocks, after doing the whole exam. The end screen reports a result that
    // is already saved.
    onScored?: (passed: boolean, score: number, total: number) => void;
}) {
    const unit = (D.units || []).find((u: any) => u.id === unitId);
    const [items] = useState<Item[]>(() => buildItems(unitId));
    // A sitting starts a fresh paper. A saved position is resumed only when it could belong to this
    // paper: the score cannot be larger than the paper's own total, and the position cannot be past
    // its last item. 31 December: a passed unit's exam resumed at «١٣ / ١٣» and a re-sit's result read
    // «١٤ من ١٣», because the last item's position was written on the click that also scored the paper,
    // and the save's union put the record back after the scoring deleted it. A position that cannot
    // belong to this paper is not a position; it is dropped and the sitting starts at item one.
    // A position that cannot belong to this paper is not a position. src/examSitting.ts decides, so the
    // rule has one home and a test can drive it.
    // Every answered item is checkpointed, the last one included. Named so that the behaviour -
    // "the position is written with the score on every checked item" - is what a test asserts,
    // rather than the shape of the call.
    function checkpointItem(at: number, score: number) {
        if (onStep) onStep(at, score);
    }

    const start = sittingStart(resume, items.length);
    const [i, setI] = useState(() => start.i);
    const [pick, setPick] = useState<number | null>(null);
    const [checked, setChecked] = useState(false);
    const [score, setScore] = useState(() => (typeof resultSeed === 'number' ? resultSeed : start.score));
    const [done, setDone] = useState(typeof resultSeed === 'number');
    // A pressed استمع that produces no sound has to say so. The button used to
    // do nothing at all when an item had no source, and swallowed a failed load,
    // so the learner could not tell a broken clip from a muted phone.
    const [clipErr, setClipErr] = useState<{ at: number; msg: string } | null>(null);
    // Whether the clip is running, and whether it has run to the end. A 40-second
    // listen with no stop leaves a learner who pressed by accident stuck in it,
    // so the button is a play/pause toggle while the clip runs and only offers
    // "listen again" once it has actually finished.
    const [clipPlaying, setClipPlaying] = useState(false);
    const [clipEnded, setClipEnded] = useState(false);
    // Same two tells as the talk row: a bar that moves with the element's clock
    // and a label that says the clip is still arriving. Without them a learner
    // cannot tell a playing clip from a loading one from a silent one.
    const [clipProg, setClipProg] = useState(0);
    const [clipLoading, setClipLoading] = useState(false);
    const total = items.length;
    // One kept player for the exam's listen button. The old handler built an
    // Audio inline and dropped it: nothing referenced the element, so the clip
    // was fetched and the element reported paused with the clock at zero - the
    // learner pressed استمع and heard nothing. The element is held here and the
    // source is set before play, with one retry after load.
    const player = useRef<HTMLAudioElement | null>(null);
    const playClip = (url?: string) => {
        if (!url) {
            setClipErr({ at: i, msg: 'لا يوجد تسجيل لهذا السؤال.' });
            return;
        }
        setClipErr(null);
        try {
            if (!player.current) {
                player.current = new Audio();
                player.current.preload = 'auto';
                const held = player.current;
                held.onplay = () => { setClipPlaying(true); setClipEnded(false); setClipLoading(false); };
                held.onplaying = () => setClipLoading(false);
                held.oncanplay = () => setClipLoading(false);
                held.onwaiting = () => setClipLoading(true);
                held.ontimeupdate = () => {
                    const dur = held.duration;
                    if (dur && isFinite(dur) && dur > 0) setClipProg(Math.min(1, held.currentTime / dur));
                };
                held.onpause = () => setClipPlaying(false);
                held.onended = () => { setClipPlaying(false); setClipEnded(true); setClipLoading(false); setClipProg(1); };
            }
            const a = player.current;
            // A press while the clip is running is a stop, not a restart.
            if (!a.paused) {
                a.pause();
                return;
            }
            a.onerror = () => {
                // Drop the source so the next press loads again instead of
                // resuming a clip that never arrived.
                a.removeAttribute('src');
                setClipPlaying(false);
                setClipLoading(false);
                setClipProg(0);
                setClipErr({ at: i, msg: 'تعذّر تحميل التسجيل. تحقّق من الاتصال ثم أعد المحاولة.' });
            };
            // Only a finished clip starts over; a paused one resumes where it
            // was. A different item's clip is a different source, so it loads
            // even though the element already held the previous one.
            if (clipEnded || a.getAttribute('src') !== url) setClipProg(0);
            setClipLoading(true);
            // The load starts on the press and the play waits for the element to
            // be able to play. Calling play() straight after setting src rejected
            // while the clip was still fetching, and the first press was silent.
            startClip(a, url, (msg) => {
                setClipLoading(false);
                setClipErr({ at: i, msg });
            });
        } catch {
            setClipLoading(false);
            setClipErr({ at: i, msg: 'تعذّر تشغيل التسجيل على هذا الجهاز.' });
        }
        // Same four-second floor as the talk row: a clip that never starts must
        // not leave the button saying loading.
        window.setTimeout(() => {
            const el = player.current;
            if (el && el.paused) setClipLoading(false);
        }, 4000);
    };

    const head = (
        <div className="fm-screentop">
            <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
            {/* The prefix sits above the name, as on the drill: a unit name is
                already the longest header in the app, and "امتحان" in front of it
                pushed the name past the edge on a narrow phone. */}
            <div className="fm-screentop-txt">
                <p className="fm-kicker">{practice ? 'تدريب على امتحان الوحدة' : 'امتحان الوحدة'}</p>
                <h2 className="fm-screenh"><TitleText text={unit ? unit.title_ar : ''} /></h2>
            </div>
        </div>
    );

    if (done) {
        const passed = score >= passCount(total);
        return (
            <div className="fm-screen fm-fill">
                {head}
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <div className="fm-big" style={{ color: passed ? 'var(--sage)' : 'var(--clay)' }}><Icon name={passed ? 'star' : 'compass'} /></div>
                        <h2 className="fm-bigh">{fmt(score)} من {fmt(total)}</h2>
                        {/* A learner practising is asking one question - am I ready - and the screen used
                            to refuse it, reporting only that the unit stays complete. The rule is about what
                            closes a unit, not about what he is allowed to know. Ahmed, 31 December. */}
                        <p className="fm-dim">{practice
                            ? (passed
                                ? 'هذه الجولة بلغت حد النجاح. الوحدة تبقى مكتملة.'
                                : 'هذه الجولة لم تبلغ ' + fmt(passCount(total)) + ' من ' + fmt(total) + '. الوحدة تبقى مكتملة.')
                            : (passed ? 'أتممت الوحدة.' : 'الوحدة تحتاج جولة أخرى. راجع كلماتها وقواعدها ثم أعد الامتحان.')}</p>
                        <button type="button" className="fm-cta" onClick={() => onDone(passed, score, total)}>تم</button>
                    </div>
                </div>
            </div>
        );
    }

    if (!total) {
        return (
            <div className="fm-screen fm-fill">
                {head}
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <p className="fm-dim">لا توجد أسئلة لهذه الوحدة بعد.</p>
                        <button type="button" className="fm-cta" onClick={onExit}>حسنًا</button>
                    </div>
                </div>
            </div>
        );
    }

    const it = items[i];
    const kicker = examKicker(it);
    return (
        <div className="fm-screen fm-fill fm-exam">
            {head}
            <div className="fm-body">
                <p className="fm-ask fm-dim">{fmt(i + 1)} / {fmt(total)}</p>
                <div className="fm-prompt">
                    <p className="fm-kicker">{kicker}</p>
                    {it.audioId && (
                        <button
                            type="button"
                            className="fm-cta fm-cta-sm fm-examaudio"
                            onClick={() => playClip(DLG_AUDIO[it.audioId as string])}
                        >
                            {clipLoading && !clipPlaying ? 'تحميل…' : clipPlaying ? 'إيقاف مؤقت' : clipEnded ? 'استمع مرة أخرى' : 'استمع'}
                        </button>
                    )}
                    {it.audioId && (clipLoading || clipProg > 0) && (
                        <div
                            role="progressbar"
                            aria-label="تقدّم التسجيل"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(clipProg * 100)}
                            style={{ height: 3, borderRadius: 2, background: 'rgba(42,79,203,.16)', margin: '6px 0 2px', overflow: 'hidden' }}
                        >
                            <div style={{ height: '100%', width: Math.round(clipProg * 100) + '%', background: 'var(--clay)', transition: 'width .25s linear' }} />
                        </div>
                    )}
                    {clipErr && clipErr.at === i && <p className="fm-clipwarn"><Icon name="mute" /><span>{clipErr.msg}</span></p>}
                    <p className={'fm-ptext' + (it.en ? ' fm-pillword' : '')} dir={it.en ? 'ltr' : undefined}><Mixed text={it.prompt} /></p>
                </div>
                <div className={'fm-answers' + (checked ? ' fm-answers-checked' : '')}>
                {it.options.map((o, n) => (
                    <button
                        type="button"
                        key={n}
                        disabled={checked}
                        className={'fm-choice' + (it.en ? ' fm-en' : ' fm-ar') + (checked && n === it.answer ? ' fm-ok' : '') + (checked && n === pick && n !== it.answer ? ' fm-no' : '') + (pick === n && !checked ? ' fm-sel' : '')}
                        onClick={() => setPick(n)}
                    >
                        <Mixed text={o} />
                        {checked && n === it.answer && <span className="fm-mark"><Icon name="check" /></span>}
                        {checked && n === pick && n !== it.answer && <span className="fm-mark"><Icon name="cross" /></span>}
                    </button>
                ))}
                </div>
                {checked && (
                    <div className="fm-bigcard">
                        <b>{pick === it.answer ? <>صحيح <Icon name="check" /></> : 'غير صحيح'}</b>
                        <p className="fm-why"><Mixed text={it.why} /></p>
                    </div>
                )}
            </div>
            {checked ? (
                <button
                    type="button"
                    className="fm-cta"
                    onClick={() => {
                        if (i + 1 >= total) { setDone(true); return; }
                        setI(i + 1); setPick(null); setChecked(false); setClipErr(null);
                        setClipPlaying(false); setClipEnded(false);
                        if (player.current && !player.current.paused) player.current.pause();
                    }}
                >
                    {i + 1 >= total ? 'أنهِ الامتحان' : 'التالي'}
                </button>
            ) : (
                <button
                    type="button"
                    className={'fm-cta' + (pick === null ? ' fm-cta-off' : '')}
                    disabled={pick === null}
                    onClick={() => {
                        // The same two tones as the lesson: a learner should
                        // not have to learn four different ways of being told
                        // they were right.
                        unlockSound();
                        playCue(pick === it.answer ? 'correct' : 'wrong');
                        setChecked(true);
                        const finalScore = pick === it.answer ? score + 1 : score;
                        if (pick === it.answer) setScore(finalScore);
                        // The position is written with the score, so a reload between two items
                        // resumes at the next unanswered one rather than re-asking this one.
                        // Not on the last item: there is nothing left to resume, and a position
                        // written there is one the save's union keeps even after the scoring deletes
                        // it - which is how a re-sit came back at the last item with a score carried
                        // over from the sitting before.
                        // Every answered item is checkpointed, the last one included. It used to stop
                        // at the last-but-one, so a sitting that finished left a position one answer
                        // behind: the walker's C2U21 record said twelve and nine while the screen said
                        // ten of thirteen. The record written here is refused on open anyway, because
                        // its position is the paper's total - and the scoring below replaces it with a
                        // zeroed one.
                        checkpointItem(i + 1, finalScore);
                        // Last item: the score cannot change after this, so the
                        // result is persisted here and the end screen only shows it.
                        if (i + 1 >= total && onScored) {
                            onScored(finalScore >= passCount(total), finalScore, total);
                        }
                    }}
                >
                    تحقّق
                </button>
            )}
        </div>
    );
}
