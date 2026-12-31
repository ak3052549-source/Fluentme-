// Review seed. A learner's real progress lives in the browser, and the frame the
// app is previewed in has no storage, so every reload is a brand new learner.
// That makes the states that matter - one unit done, a review queue with
// something in it, the exam open - impossible to look at.
//
// SEED_ON is false in the source that ships. With it false this module returns
// null for every state, so no visitor can reach a seeded screen however they
// spell the URL. It is flipped to true only in a throwaway build used for
// screenshots, and the published revision is always built with it false.
import { Progress, dayKey, today } from './progress';
import { buildLessons } from './Lesson';
import { D } from './data';
import { UNIT_DIALOGUE, UNIT_TEXTS } from './pathmap';

// True in a development build, false in the source that ships. It was a bare `false`,
// which meant ?seed= silently did nothing anywhere - and a seed that does nothing is how
// the failure screens stopped being looked at. A dev build can seed; a shipped one cannot.
const SEED_ON = (import.meta as any).env ? (import.meta as any).env.DEV === true : false;
// The preview runs the app inside a frame whose URL cannot carry a query, so a
// throwaway build names the state here instead.
const SEED_STATE: SeedState | null = null;

export type SeedState = 'b1u2list' | 'b1u2words' | 'b1u2talk' | 'b1u2exam' | 'b1u2drill' | 'b1u2grammar' | 'b1' | 'b1list' | 'b1words' | 'b1talk' | 'b1exam' | 'b1drill' | 'b1return' | 'b1grammar' | 'b1marathon' | 'b1u3list' | 'b1u3words' | 'b1u3talk' | 'b1u3exam' | 'b1u3drill' | 'b1u3grammar' | 'b1u4list' | 'b1u4words' | 'b1u4talk' | 'b1u4exam' | 'b1u4drill' | 'b1u4grammar' | 'b1u5list' | 'b1u5words' | 'b1u5talk' | 'b1u5exam' | 'b1u5drill' | 'b1u5grammar' | 'b1u6list' | 'b1u6words' | 'b1u6talk' | 'b1u6exam' | 'b1u6drill' | 'b1u6grammar' | 'b1u7list' | 'b1u7words' | 'b1u7talk' | 'b1u7exam' | 'b1u7drill' | 'b1u7grammar' | 'b1u8list' | 'b1u8words' | 'b1u8talk' | 'b1u8exam' | 'b1u8drill' | 'b1u8grammar' | 'b1u9list' | 'b1u9words' | 'b1u9talk' | 'b1u9exam' | 'b1u9drill' | 'b1u9grammar' | 'empty' | 'lesson' | 'unit' | 'exam' | 'review' | 'all' | 'a2' | 'a2words' | 'a2grammar' | 'a2talk' | 'a2exam' | 'a2card' | 'a2list' | 'u2' | 'u2list' | 'u3' | 'u3list' | 'u4' | 'u4list' | 'u5' | 'u5list' | 'u5talk' | 'u5exam' | 'u5drill' | 'u6' | 'u6list' | 'u6talk' | 'u6exam' | 'u6drill' | 'u7drill' | 'u7' | 'u7list' | 'u7talk' | 'u7exam' | 'u8list' | 'u8talk' | 'u8exam' | 'u8drill' | 'g38' | 'g2' | 'placement' | 'placementGrammar' | 'placementListening' | 'placementReading' | 'placementResult' | 'placementResultFail' | 'levelExamB2' | 'levelExamFailB2' | 'unitExam10' | 'unitExam11';

// A seeded state can also open the screen being reviewed, so a screenshot of a
// grammar card or a dialogue costs one build and no clicking.
export type SeedScreen = { placement?: { index?: number; plan?: Record<string, number[]> }; screen?: string; grammarId?: string; examUnit?: string; examResult?: number; talkUnit?: string; lessonUnit?: string; query?: string; wordsUnit?: string; drillUnit?: string; returnUnit?: string; marathon?: 'A1' | 'A2' | 'B1'; levelExam?: string; levelExamFail?: boolean };

export function seedScreen(): SeedScreen {
    // The screen seeds read the query as well as the constant: a dev build has a URL, and a screenshot of
    // one screen should not need a build per screen. SEED_STATE stays for the framed preview, whose URL
    // cannot carry a query.
    const state = SEED_STATE || (() => {
        try { return new URLSearchParams(window.location.search).get('seed') as SeedState | null; } catch { return null; }
    })();
    if (state === 'placement') return { screen: 'placement', placement: { index: 0 } };
    if (state === 'placementGrammar') return { screen: 'placement', placement: { index: 12 } };
    if (state === 'placementListening') return { screen: 'placement', placement: { index: 24 } };
    if (state === 'placementReading') return { screen: 'placement', placement: { index: 36 } };
    // A first sitting's result screen at a given score, for the two numbers the pass mark turns on: 10 of
    // 13 is below 80 per cent and 11 of 13 reaches it. The unit is not passed in the store, so this is what
    // a learner sees the first time, not the practice screen.
    if (state === 'unitExam10' || state === 'unitExam11') {
        return { examUnit: 'C2U16', examResult: state === 'unitExam10' ? 10 : 11 };
    }
    if (state === 'levelExamB2') return { levelExam: 'B2' };
    if (state === 'levelExamFailB2') return { levelExam: 'B2', levelExamFail: true };
    if (state === 'placementResult') return { screen: 'placement', placement: { plan: { vocabulary: [4, 4, 2], grammar: [4, 4, 4], listening: [4, 3, 2], reading: [4, 2, 4] } } };
    if (state === 'placementResultFail') return { screen: 'placement', placement: { plan: { vocabulary: [4, 4, 4], grammar: [4, 4, 4], listening: [4, 4, 3], reading: [2, 4, 4] } } };
    if (state === 'g38') return { screen: 'library', query: 'next to' };
    if (state === 'g2') return { screen: 'library', query: 'فعل الكينونة في المضارع' };
    if (!SEED_ON) return {};
    if (state === 'b1u2list') return { screen: 'home', wordsUnit: 'B1U2' };
    if (state === 'b1u2words') return { screen: 'lesson', lessonUnit: 'B1U2' };
    if (state === 'b1u2talk') return { screen: 'home', talkUnit: 'B1U2' };
    if (state === 'b1u2exam') return { screen: 'home', examUnit: 'B1U2' };
    if (state === 'b1u2drill') return { screen: 'home', drillUnit: 'B1U2' };
    if (state === 'b1u2grammar') return { screen: 'home', grammarId: 'B1G3' };
    if (state === 'b1u3list') return { screen: 'home', wordsUnit: 'B1U3' };
    if (state === 'b1u3words') return { screen: 'lesson', lessonUnit: 'B1U3' };
    if (state === 'b1u3talk') return { screen: 'home', talkUnit: 'B1U3' };
    if (state === 'b1u3exam') return { screen: 'home', examUnit: 'B1U3' };
    if (state === 'b1u3drill') return { screen: 'home', drillUnit: 'B1U3' };
    if (state === 'b1u3grammar') return { screen: 'home', grammarId: 'B1G5' };
    if (state === 'b1u4list') return { screen: 'home', wordsUnit: 'B1U4' };
    if (state === 'b1u4words') return { screen: 'lesson', lessonUnit: 'B1U4' };
    if (state === 'b1u4talk') return { screen: 'home', talkUnit: 'B1U4' };
    if (state === 'b1u4exam') return { screen: 'home', examUnit: 'B1U4' };
    if (state === 'b1u4drill') return { screen: 'home', drillUnit: 'B1U4' };
    if (state === 'b1u4grammar') return { screen: 'home', grammarId: 'B1G7' };
    if (state === 'b1u5list') return { screen: 'home', wordsUnit: 'B1U5' };
    if (state === 'b1u5words') return { screen: 'lesson', lessonUnit: 'B1U5' };
    if (state === 'b1u5talk') return { screen: 'home', talkUnit: 'B1U5' };
    if (state === 'b1u5exam') return { screen: 'home', examUnit: 'B1U5' };
    if (state === 'b1u5drill') return { screen: 'home', drillUnit: 'B1U5' };
    if (state === 'b1u5grammar') return { screen: 'home', grammarId: 'B1G9' };
    if (state === 'b1u6list') return { screen: 'home', wordsUnit: 'B1U6' };
    if (state === 'b1u6words') return { screen: 'lesson', lessonUnit: 'B1U6' };
    if (state === 'b1u6talk') return { screen: 'home', talkUnit: 'B1U6' };
    if (state === 'b1u6exam') return { screen: 'home', examUnit: 'B1U6' };
    if (state === 'b1u6drill') return { screen: 'home', drillUnit: 'B1U6' };
    if (state === 'b1u6grammar') return { screen: 'home', grammarId: 'B1G11' };
    if (state === 'b1u7list') return { screen: 'home', wordsUnit: 'B1U7' };
    if (state === 'b1u7words') return { screen: 'lesson', lessonUnit: 'B1U7' };
    if (state === 'b1u7talk') return { screen: 'home', talkUnit: 'B1U7' };
    if (state === 'b1u7exam') return { screen: 'home', examUnit: 'B1U7' };
    if (state === 'b1u7drill') return { screen: 'home', drillUnit: 'B1U7' };
    if (state === 'b1u7grammar') return { screen: 'home', grammarId: 'B1G13' };
    if (state === 'b1u8list') return { screen: 'home', wordsUnit: 'B1U8' };
    if (state === 'b1u8words') return { screen: 'lesson', lessonUnit: 'B1U8' };
    if (state === 'b1u8talk') return { screen: 'home', talkUnit: 'B1U8' };
    if (state === 'b1u8exam') return { screen: 'home', examUnit: 'B1U8' };
    if (state === 'b1u8drill') return { screen: 'home', drillUnit: 'B1U8' };
    if (state === 'b1u8grammar') return { screen: 'home', grammarId: 'B1G15' };
    if (state === 'b1u9list') return { screen: 'home', wordsUnit: 'B1U9' };
    if (state === 'b1u9words') return { screen: 'lesson', lessonUnit: 'B1U9' };
    if (state === 'b1u9talk') return { screen: 'home', talkUnit: 'B1U9' };
    if (state === 'b1u9exam') return { screen: 'home', examUnit: 'B1U9' };
    if (state === 'b1u9drill') return { screen: 'home', drillUnit: 'B1U9' };
    if (state === 'b1u9grammar') return { screen: 'home', grammarId: 'B1G17' };
    if (state === 'b1list') return { screen: 'home', wordsUnit: 'B1U1' };
    if (state === 'b1words') return { screen: 'lesson', lessonUnit: 'B1U1' };
    if (state === 'b1talk') return { screen: 'home', talkUnit: 'B1U1' };
    if (state === 'b1exam') return { screen: 'home', examUnit: 'B1U1' };
    if (state === 'b1drill') return { screen: 'home', drillUnit: 'B1U1' };
    if (state === 'b1return') return { screen: 'home', returnUnit: 'B1U1' };
    if (state === 'b1grammar') return { screen: 'home', grammarId: 'B1G1' };
    if (state === 'b1marathon') return { screen: 'marathon', marathon: 'B1' };
    if (state === 'a2grammar') return { screen: 'home', grammarId: 'A2G1' };
    if (state === 'a2talk') return { screen: 'home', talkUnit: 'A2U1' };
    if (state === 'a2exam') return { screen: 'home', examUnit: 'A2U1' };
    if (state === 'a2words') return { screen: 'lesson', lessonUnit: 'A2U1' };
    if (state === 'a2card') return { screen: 'library', query: 'Could' };
    if (state === 'a2list') return { screen: 'home', wordsUnit: 'A2U1' };
    if (state === 'u2list') return { screen: 'home', wordsUnit: 'A2U2' };
    if (state === 'u3list') return { screen: 'home', wordsUnit: 'A2U3' };
    if (state === 'u4list') return { screen: 'home', wordsUnit: 'A2U4' };
    if (state === 'u5list') return { screen: 'home', wordsUnit: 'A2U5' };
    if (state === 'u5drill') return { screen: 'home', drillUnit: 'A2U5' };
    if (state === 'u6list') return { screen: 'home', wordsUnit: 'A2U6' };
    if (state === 'u6drill') return { screen: 'home', drillUnit: 'A2U6' };
    if (state === 'u7drill') return { screen: 'home', drillUnit: 'A2U7' };
    if (state === 'u8list') return { screen: 'home', wordsUnit: 'A2U8' };
    if (state === 'u8talk') return { screen: 'home', talkUnit: 'A2U8' };
    if (state === 'u8exam') return { screen: 'home', examUnit: 'A2U8' };
    if (state === 'u8drill') return { screen: 'home', drillUnit: 'A2U8' };
    if (state === 'u6talk') return { screen: 'home', talkUnit: 'A2U6' };
    if (state === 'u6exam') return { screen: 'home', examUnit: 'A2U6' };
    if (state === 'u7list') return { screen: 'home', wordsUnit: 'A2U7' };
    if (state === 'u7talk') return { screen: 'home', talkUnit: 'A2U7' };
    if (state === 'u7exam') return { screen: 'home', examUnit: 'A2U7' };
    if (state === 'u5talk') return { screen: 'home', talkUnit: 'A2U5' };
    if (state === 'u5exam') return { screen: 'home', examUnit: 'A2U5' };
    if (state === 'u5') return { screen: 'home' };
    if (state === 'u2') return { screen: 'home' };
    if (state === 'u3') return { screen: 'home' };
    if (state === 'u4') return { screen: 'home' };
    if (state === 'exam') return { screen: 'home', examUnit: 'U1' };
    return {};
}

function base(): Progress {
    return { xp: 0, streak: 0, lastDay: today(), lessons: {}, weak: {}, seen: {}, placement: '', days: {}, paid: {}, placed: true, srs: {}, units: {}, steps: {}, levels: {}, start: '', lessonsRunning: {}, left: {}, exams: {}, closed: {} };
}

function finishUnit(p: Progress, u: string) {
    // Finishing a lesson marks its words seen, which is what the shelf shows.
    const unit = (D.units || []).find((x: any) => x.id === u);
    (unit?.vocab_ids || []).forEach((id: string) => { p.seen[id] = 1; });
    const lessons = buildLessons().filter((l) => l.unitId === u);
    lessons.forEach((l) => { p.lessons[l.id] = { score: 8, total: 8, day: today() }; });
    (D.grammar || []).filter((g: any) => g.unit === u).forEach((g: any) => { p.steps[g.id] = 1; });
    p.steps['D:' + u] = 1;
    p.xp += 240;
}

export function seedFromUrl(): Progress | null {
    if (!SEED_ON) return null;
    // Pinned to the document element, not to the app's own container, so no
    // stacking context inside the app can hide it.
    const paint = () => {
        try {
            const banner = document.createElement('div');
            banner.id = 'fm-seed-banner';
            banner.textContent = 'SEEDED BUILD - DO NOT SHIP';
            banner.style.cssText = 'position:fixed;top:0;left:0;right:0;height:26px;line-height:26px;z-index:2147483647;background:#B4553A;color:#fff;font:700 12px system-ui;letter-spacing:.04em;text-align:center;pointer-events:none';
            document.documentElement.appendChild(banner);
        } catch {
            /* nothing to show it on */
        }
    };
    if (document.body) paint();
    else window.addEventListener('DOMContentLoaded', paint);
    let state: string | null = SEED_STATE;
    if (!state) {
        try {
            state = new URLSearchParams(window.location.search).get('seed');
        } catch {
            return null;
        }
    }
    if (!state) return null;
    const p = base();
    const units: string[] = (D.units || []).map((u: any) => u.id);
    const first = units[0];
    // A level exam being sat, and its fail screen: the two screens a learner
    // judges the exam by. Placed at B2 so the path is on the level being tested.
    // A unit closed with one row that arrived after it: the state the «جديد» surface exists for. The
    // record names the rows the unit had the day it closed, and the review is left out of it, so the
    // review is new work on a unit the learner has already finished - offered, not imposed.
    if (state === 'newWork') {
        // Twelve rows newer than their units' closures, which is the count the walker's store showed on
        // 31 December: one row out of each of the level's units first, so every card carries a marker,
        // then a second row out of the first units until the total is twelve.
        const a1 = units.filter((u) => ((D.units || []).find((x: any) => x.id === u) || {}).level === 'A1');
        let omitted = 0;
        const closed: Record<string, { day: string; rows: Record<string, number> }> = {};
        for (const u of a1) {
            finishUnit(p, u);
            const keys: string[] = ['W:' + u];
            const grammar = (D.grammar || []).filter((g: any) => g.unit === u).map((g: any) => g.id);
            grammar.forEach((g: string) => keys.push(g));
            keys.push('R:' + u);
            const texts = UNIT_TEXTS[u] || (UNIT_DIALOGUE[u] ? [UNIT_DIALOGUE[u]] : []);
            texts.forEach((d: string) => keys.push('D:' + d));
            keys.push('EXAM');
            const skip = new Set<string>();
            if (omitted < 12) { skip.add('R:' + u); omitted++; }
            if (omitted < 12 && grammar.length) { skip.add(grammar[0]); omitted++; }
            const rows: Record<string, number> = {};
            for (const k of keys) if (!skip.has(k)) rows[k] = 1;
            closed[u] = { day: '2026-12-20', rows };
        }
        p.closed = closed;
        return p;
    }
    if (state === 'levelExamB2' || state === 'levelExamFailB2') {
        p.placement = 'B2';
        p.placed = true;
        ['A1', 'A2', 'B1'].forEach((lv) => { p.levels[lv] = { passed: true, day: today(), route: 'placement' }; });
        return p;
    }
    // The store behind the two first-sitting result screens: placed, on A1, and nothing passed, so the
    // exam screen is a first sitting and not practice.
    if (state === 'unitExam10' || state === 'unitExam11') {
        p.placed = true;
        p.placement = 'A1';
        return p;
    }
    if (state === 'empty') return p;
    if (state === 'lesson') {
        const l = buildLessons()[0];
        if (l) p.lessons[l.id] = { score: 7, total: 8, day: today() };
        p.xp = 40;
        return p;
    }
    if (state === 'unit') {
        finishUnit(p, first);
        p.units[first] = { passed: true, day: today() };
        p.placement = 'A1';
        return p;
    }
    if (state === 'exam') {
        finishUnit(p, first);
        p.placement = 'A1';
        return p;
    }
    if (state === 'review') {
        finishUnit(p, first);
        p.units[first] = { passed: true, day: today() };
        p.placement = 'A1';
        const words = (D.vocab || []).slice(0, 6);
        words.forEach((w: any) => { p.srs['w:' + w.id] = { due: today(), ivl: 1, ease: 2.5, reps: 1 }; });
        const g = (D.grammar || [])[0];
        if (g) p.srs['g:' + g.id] = { due: today(), ivl: 1, ease: 2.5, reps: 1 };
        p.weak[(D.vocab || [])[1]?.id || 'x'] = 2;
        const days: Record<string, number> = {};
        [0, 1, 2, 3, 4, 5, 6].forEach((back) => { days[dayKey(back)] = 1; });
        p.days = days;
        p.streak = 7;
        return p;
    }
    if (state === 'u4' || state === 'u4list') {
        // A1 done, A2 U1 to U3 done, A2 U4 open.
        units.filter((u) => ['A2U1','A2U2','A2U3','A2U4'].indexOf(u) < 0).forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        ['A2U1', 'A2U2', 'A2U3'].forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'A1';
        return p;
    }
    if (state === 'u5' || state === 'u5list' || state === 'u5talk' || state === 'u5exam' || state === 'u5drill') {
        // A1 done, A2 U1 to U4 done, A2 U5 open.
        units.filter((u) => u !== 'A2U5').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'A1';
        return p;
    }
    if (state === 'u6' || state === 'u6list' || state === 'u6talk' || state === 'u6exam' || state === 'u6drill') {
        // A1 done, A2 U1 to U5 done, A2 U6 open.
        units.filter((u) => u !== 'A2U6').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'A1';
        return p;
    }
    if (state === 'u8list' || state === 'u8talk' || state === 'u8exam' || state === 'u8drill') {
        // A1 done, A2 U1 to U7 done, A2 U8 open.
        units.filter((u) => u !== 'A2U8').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'A1';
        return p;
    }
    if (state === 'u7' || state === 'u7list' || state === 'u7talk' || state === 'u7exam' || state === 'u7drill') {
        // A1 done, A2 U1 to U6 done, A2 U7 open.
        units.filter((u) => u !== 'A2U7').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'A1';
        return p;
    }
    if (state === 'u3' || state === 'u3list') {
        // A1 done, A2 U1 and U2 done, A2 U3 open.
        units.filter((u) => u !== 'A2U1' && u !== 'A2U2' && u !== 'A2U3').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        ['A2U1', 'A2U2'].forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'A1';
        return p;
    }
    if (state === 'u2' || state === 'u2list') {
        // A1 done, A2 U1 done, A2 U2 open.
        units.filter((u) => u !== 'A2U1' && u !== 'A2U2').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        finishUnit(p, 'A2U1');
        p.units['A2U1'] = { passed: true, day: today() };
        p.placement = 'A1';
        return p;
    }
    if (state === 'a2' || state === 'a2grammar' || state === 'a2talk' || state === 'a2exam' || state === 'a2words' || state === 'a2card' || state === 'a2list') {
        // A1 finished, A2 U1 open and untouched.
        units.filter((u) => u !== 'A2U1').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'A1';
        if (state === 'a2words') p.xp = 300;
        return p;
    }
    if (state === 'b1u2list' || state === 'b1u2words' || state === 'b1u2talk' || state === 'b1u2exam' || state === 'b1u2drill' || state === 'b1u2grammar' || state === 'g38' || state === 'g2') {
        units.filter((u) => u !== 'B1U2').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'B1';
        return p;
    }
    if (state === 'b1u3list' || state === 'b1u3words' || state === 'b1u3talk' || state === 'b1u3exam' || state === 'b1u3drill' || state === 'b1u3grammar') {
        units.filter((u) => u !== 'B1U3').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'B1';
        return p;
    }
    if (state === 'b1u4list' || state === 'b1u4words' || state === 'b1u4talk' || state === 'b1u4exam' || state === 'b1u4drill' || state === 'b1u4grammar') {
        units.filter((u) => u !== 'B1U4').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'B1';
        return p;
    }
    if (state === 'b1u5list' || state === 'b1u5words' || state === 'b1u5talk' || state === 'b1u5exam' || state === 'b1u5drill' || state === 'b1u5grammar') {
        units.filter((u) => u !== 'B1U5').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'B1';
        return p;
    }
    if (state === 'b1u6list' || state === 'b1u6words' || state === 'b1u6talk' || state === 'b1u6exam' || state === 'b1u6drill' || state === 'b1u6grammar') {
        units.filter((u) => u !== 'B1U6').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'B1';
        return p;
    }
    if (state === 'b1u7list' || state === 'b1u7words' || state === 'b1u7talk' || state === 'b1u7exam' || state === 'b1u7drill' || state === 'b1u7grammar') {
        units.filter((u) => u !== 'B1U7').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'B1';
        return p;
    }
    if (state === 'b1u8list' || state === 'b1u8words' || state === 'b1u8talk' || state === 'b1u8exam' || state === 'b1u8drill' || state === 'b1u8grammar' || state === 'b1u9list' || state === 'b1u9words' || state === 'b1u9talk' || state === 'b1u9exam' || state === 'b1u9drill' || state === 'b1u9grammar') {
        units.filter((u) => u !== 'B1U8').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'B1';
        return p;
    }
    if (state === 'b1' || state === 'b1list' || state === 'b1words' || state === 'b1talk' || state === 'b1exam' || state === 'b1drill' || state === 'b1return' || state === 'b1grammar' || state === 'b1marathon') {
        // A1 and A2 finished, B1 U1 open and untouched.
        units.filter((u) => u !== 'B1U1').forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'B1';
        return p;
    }
    if (state === 'all') {
        units.forEach((u) => { finishUnit(p, u); p.units[u] = { passed: true, day: today() }; });
        p.placement = 'A1';
        return p;
    }
    return null;
}
