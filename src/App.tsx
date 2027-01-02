import { hasExam, levelHasExam } from './examUnits';
import { canOpenLesson, nextContinueTarget, type ContinueTarget } from './continueTarget';
import { progressLabel } from './progresslabel';
import { finishedMap } from './finish';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AppFrame } from './shell';
import { D, ensureLevel, levelLoaded, onLevelLoaded } from './data';

import { DRILL } from './data/drill';
import { StartDay } from './StartDay';
import { buildLessons, migrateLessons, Lesson, LessonRun, RunningLesson } from './Lesson';
import { savedPlace, watchStorage } from './progress';
import { SITTING_VERSION } from './examSitting';
import { migrateClosedUnits, examPassLevels, recordClosures, levelUnitsFinished, levelUnitsMissing, levelPassed } from './finish';
import { isClosed, newRowKeys, rowDone, rowKeys } from './closed';
import { ThemeToggle } from './ThemeToggle';
import { LevelBar, levelState } from './LevelBar';

// The write that closes a unit records the closure, so the tick and the percentage read one fact
// rather than deriving it twice. It has a name because the behaviour is "a commit records the
// closure it causes", and a test that asserts this line rather than the call locks the file's shape
// instead of its behaviour - which is how one of them came to protect a bug on 1 January.
function recordOnWrite(next: Progress): Progress {
    return recordClosures(next);
}

// The one place a level's held paper is settled. A unit can become finished on more than one
// path - the unit exam's scoring, and the carry that repairs units closed under the old rule,
// which runs at mount and again whenever a level's bank lands - so the promotion is applied
// here rather than repeated at each, and a path that forgets it cannot exist. Returns the same
// object when nothing changed, so a caller can compare identity before writing.
function settle(p: Progress): Progress {
    // No promotion write any more. "Is this level behind the learner" is derived in src/levelRule.ts
    // from the paper and the units, so a held paper needs nothing done to it when the last unit
    // closes - and a path that closes a unit cannot forget to do it.
    return recordClosures(migrateClosedUnits(p));
}
import { UnitList } from './UnitList';
import { Dictionary } from './Dictionary';
import { dueCount, dueSplit, recordAnswer, recordGrade } from './srs';
// The screens a learner does not open on the first tap are loaded when they are
// opened, so the home screen paints without waiting for the whole app.
const Library = React.lazy(() => import('./Screens').then((m) => ({ default: m.Library })));
const ExamScreen = React.lazy(() => import('./Screens').then((m) => ({ default: m.ExamScreen })));
const ProgressScreen = React.lazy(() => import('./Screens').then((m) => ({ default: m.ProgressScreen })));
const Placement = React.lazy(() => import('./Placement').then((m) => ({ default: m.Placement })));
const Review = React.lazy(() => import('./Learn').then((m) => ({ default: m.Review })));
const Sounds = React.lazy(() => import('./Learn').then((m) => ({ default: m.Sounds })));
const Listening = React.lazy(() => import('./Learn').then((m) => ({ default: m.Listening })));
const Topics = React.lazy(() => import('./Topics').then((m) => ({ default: m.Topics })));
const UnitWords = React.lazy(() => import('./Screens').then((m) => ({ default: m.UnitWords })));
const GrammarRun = React.lazy(() => import('./GrammarRun').then((m) => ({ default: m.GrammarRun })));
const UnitExam = React.lazy(() => import('./UnitExam').then((m) => ({ default: m.UnitExam })));
const LevelExam = React.lazy(() => import('./LevelExam').then((m) => ({ default: m.LevelExam })));
const UnitTalk = React.lazy(() => import('./UnitTalk').then((m) => ({ default: m.UnitTalk })));
const Drill = React.lazy(() => import('./Drill').then((m) => ({ default: m.Drill })));
const Marathon = React.lazy(() => import('./Drill').then((m) => ({ default: m.Marathon })));
import { UNIT_DIALOGUE, UNIT_TEXTS } from './pathmap';
import { loadNewest as load, save, writePlace, askPersistent, touchDay, markWord, Progress, persists, today, dayKey, pendingPlace, applyPendingPlace, dropPendingPlace } from './progress';
import { DEMO, seeded } from './demo';
import { seedFromUrl, seedScreen } from './devseed';
import { playCue } from './sfx';
import { Bar, useReveal } from './motion';
import { Icon, IconName } from './icons';
import { GrammarReturn } from './GrammarReturn';
import { lessonSummary } from './lessonQueue';
import {firstTryText, returnedText, fmt, lessonNoun, lessonNounAcc, pointUnit, streakText, weekLetter, dueText, stepsLeftText} from './ar';

type Screen = 'home' | 'lesson' | 'library' | 'exam' | 'placement' | 'review' | 'sounds' | 'progress' | 'listening' | 'topics' | 'marathon' | 'dictionary';

const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];


// A placement result has to open the path, not just label it. The path derives the level from the
// first unit that is not passed, so the units below the level he tested into are recorded as passed
// on his behalf - marked, so the screen can say where they came from and so nothing pretends he did
// the work. Everything downstream (the level bar, the units list, the gate on the path) then opens
// where he actually is.
function placePath(prev: Progress, level: string): Progress {
    const at = LEVEL_ORDER.indexOf(level);
    const next: Progress = { ...prev, placement: level, placed: true };
    if (at <= 0) return next;
    const units: any = { ...(prev.units || {}) };
    const levels: Record<string, { passed: boolean; day: string; route: string }> = { ...(prev.levels || {}) };
    for (const u of (D.units || []) as any[]) {
        if (LEVEL_ORDER.indexOf(u.level || 'A1') < at && !(units[u.id] && units[u.id].passed)) {
            units[u.id] = { ...(units[u.id] || {}), passed: true, byPlacement: true };
        }
    }
    // The record the gate reads: the levels the placement skipped are passed by
    // 'placement', written here rather than inferred later from unit flags.
    for (let k = 0; k < at; k += 1) {
        if (!(levels[LEVEL_ORDER[k]] && levels[LEVEL_ORDER[k]].passed)) {
            levels[LEVEL_ORDER[k]] = { passed: true, day: today(), route: 'placement' };
        }
    }
    return { ...next, units, levels };
}

const MISSION_GOAL = 3;
// A completed row is the work a learner does; a grammar row used to pay nothing,
// so the only thing in a unit that paid was its easiest row. Row 100, exam 200,
// once each - a re-pass of a unit already passed pays nothing.
const ROW_XP = 100;
const EXAM_XP = 200;
const MISSION_XP = 50;

const TOOLS: { go: Screen; icon: IconName; label: string }[] = [
    { go: 'review', icon: 'review', label: 'مراجعة' },
    { go: 'library', icon: 'library', label: 'مكتبة' },
    { go: 'topics', icon: 'pictures', label: 'كلمات بالصور' },
    { go: 'exam', icon: 'target', label: 'امتحان' },
    { go: 'sounds', icon: 'sounds', label: 'أصوات' },
    { go: 'listening', icon: 'headphones', label: 'استماع' },
    { go: 'marathon', icon: 'playing', label: 'ماراثون' },
    { go: 'placement', icon: 'compass', label: 'مستواي' },
    { go: 'dictionary', icon: 'book', label: 'قاموس' },
    { go: 'progress', icon: 'progress', label: 'تقدّمي' },
];


export function App() {
    useEffect(() => { askPersistent(); }, []);
    const [p, setP] = useState<Progress>(() => {
        if (DEMO) return seeded();
        // The migration can finish units that the old rule had already told the learner were done.
        // That is a second path to a finished level, so a paper held in levels[lv].paper is settled
        // here as well as in the unit exam's scoring - otherwise a pass would be promoted on one
        // path and not the other, which is how one fact comes to have two answers.
        return settle(migrateLessons(seedFromUrl() || load()));
    });
    const [saveFail, setSaveFail] = useState(false);
    // The newest progress this tab holds, readable from a callback that was bound once (a level's
    // bank landing) and would otherwise close over the value it had at mount.
    const latestP = useRef(p);
    latestP.current = p;
    const seedView = seedScreen();
    const [screen, setScreen] = useState<Screen>(() => (DEMO === 'celebrate' ? 'lesson' : ((seedView.screen as Screen) || 'home')));
    // The path is one level at a time. A learner inside A1 sees A1's units and
    // nothing else; the whole book is a choice he makes, not the default, and a
    // level he taps is the level he sees.
    const [shownLevel, setShownLevel] = useState<string | null>(null);
    const [wholeBook, setWholeBook] = useState(false);
    // A level's words, grammar and dialogues arrive on demand. `bankTick` changes when one
    // lands, so whatever asked for it re-renders; `fetching` is the level being fetched,
    // which the bar draws as a fetching state rather than swallowing the tap.
    const [bankTick, setBankTick] = useState(0);
    const [fetching, setFetching] = useState<string | null>(null);
    const [bankFailed, setBankFailed] = useState<string | null>(null);
    // A unit he has finished is one row he can open, not twenty steps he must
    // scroll past to reach the unit he is actually in.
    const [openUnits, setOpenUnits] = useState<Record<string, boolean>>({});
    const [grammarId, setGrammarId] = useState<string | null>(seedView.grammarId || null);
    const [examUnit, setExamUnit] = useState<string | null>(seedView.examUnit || null);
    const [levelExam, setLevelExam] = useState<string | null>(seedView.levelExam || null);
    const [unitDone, setUnitDone] = useState<string | null>(null);
    // Whether the sitting now on screen is the one that closed its unit. A practice round on a unit
    // already passed ends on «أتممت وحدة…» and «فتحت وحدة…» today, which is a celebration of work that
    // happened days ago and a promise of a unit that did not open. 31 December, Ahmed's reading.
    const examClosedUnit = useRef(false);
    const [talkUnit, setTalkUnit] = useState<string | null>(seedView.talkUnit || null);
    const [wordsUnit, setWordsUnit] = useState<string | null>(seedView.wordsUnit || null);
    const [drillUnit, setDrillUnit] = useState<string | null>(seedView.drillUnit || null);
    // The drill was opened by the words row's «شغّل التدريب الصوتي» button, so it starts playing.
    // A drill restored from a seed view does not: that would be audio starting on its own.
    const [drillAuto, setDrillAuto] = useState(false);
    const [returnUnit, setReturnUnit] = useState<string | null>(seedView.returnUnit || null);
    const [talkDlg, setTalkDlg] = useState<string | null>(
        seedView.talkUnit ? (UNIT_TEXTS[seedView.talkUnit] || [UNIT_DIALOGUE[seedView.talkUnit]])[0] : null
    );
    const [lesson, setLesson] = useState<Lesson | null>(() => {
        if (seedView.lessonUnit) {
            const all = buildLessons();
            return all.find((l) => l.unitId === seedView.lessonUnit) || null;
        }
        if (DEMO !== 'celebrate') return null;
        const all = buildLessons();
        return all.find((l) => !seeded().lessons[l.id]) || all[0];
    });
    const [party, setParty] = useState<{ correct: number; total: number; xp: number; milestone?: boolean; returned?: string[] } | null>(() =>
        DEMO === 'celebrate' ? { correct: 8, total: 8, xp: 100 } : null
    );
    const [skipped, setSkipped] = useState(false);
    // A link that carries someone else's place waits here until he answers, so opening a shared link
    // cannot erase the progress on this device without his say-so.
    const [linkPlace, setLinkPlace] = useState(() => pendingPlace());

    // Cue when a lesson ends, and a second one when the streak hits a week.
    useEffect(() => {
        if (!party) return;
        playCue('complete');
        if (!party.milestone) return;
        const t = setTimeout(() => playCue('streak'), 850);
        return () => clearTimeout(t);
    }, [party]);

    // A lesson's words come from the level's bank, so the list is rebuilt when a bank
    // lands: without bankTick here, a level whose words arrived after the first render
    // would keep an empty path - the whole of chunk 3 in one dependency.
    const lessons = useMemo(() => buildLessons(), [bankTick]);
    const myLevel = levelState(p).current;
    const pathLevel = wholeBook ? null : shownLevel || myLevel;
    const pathLessons = useMemo(() => {
        if (!pathLevel) return lessons;
        return lessons.filter((l) => {
            const u = (D.units || []).find((x: any) => x.id === l.unitId) as any;
            return ((u && u.level) || 'A1') === pathLevel;
        });
    }, [lessons, pathLevel]);
    // The bank of the level being read. A1 is already here; anything else is one chunk,
    // fetched once, and the strip below says so while it lands.
    useEffect(() => {
        const off = onLevelLoaded(() => {
            setBankTick((n) => n + 1);
            // A bank that lands brings units the first render could not see. The migration that
            // carries units closed under the old rule ran once, at mount, when only A1's bank was
            // here - so a level passed by its paper had no lesson records written for it and the
            // bar fell back to A1 with every level above it locked. Run it again each time a bank
            // lands, and write the result only when it added something.
            const prev = latestP.current;
            const carried = settle(prev);
            if (carried !== prev) commit(carried);
        });
        return off;
    }, []);
    // The carry that runs in the initialiser changes the object in memory and nothing else: the
    // mount path never saved, so a learner whose units were carried saw no record in storage and
    // the next load started from the uncarried copy again. That is why the deployed build wrote
    // nothing at all. This runs the carry against the loaded progress and writes the result.
    //
    // A passed level whose words have not arrived cannot be carried - a lesson record needs the
    // unit's lessons, and a lesson needs its words. So for a level the record says is passed and
    // whose bank is not here, ask for the bank; the effect above re-runs the carry when it lands.
    // A learner with nothing passed fetches nothing.
    useEffect(() => {
        const prev = latestP.current;
        const carried = settle(prev);
        if (carried !== prev) { commit(carried); return; }
        for (const lv of LEVEL_ORDER) {
            if (levelPassed(prev, lv) && !levelLoaded(lv)) ensureLevel(lv).catch(() => undefined);
        }
    }, [bankTick]);
    useEffect(() => {
        if (!pathLevel || levelLoaded(pathLevel)) return;
        let live = true;
        setFetching(pathLevel);
        setBankFailed(null);
        ensureLevel(pathLevel)
            .then(() => { if (live) setFetching(null); })
            .catch(() => { if (live) { setFetching(null); setBankFailed(pathLevel); } });
        return () => { live = false; };
    }, [pathLevel, bankTick]);
    const pathGroups = useMemo(() => {
        const out: { unitId: string; items: Lesson[] }[] = [];
        pathLessons.forEach((l) => {
            const g = out[out.length - 1];
            if (g && g.unitId === l.unitId) g.items.push(l);
            else out.push({ unitId: l.unitId, items: [l] });
        });
        return out;
    }, [pathLessons]);
    const nextNode = useRef<HTMLDivElement | null>(null);
    // Leaving a lesson puts him back where he was standing. He was reading a unit
    // page, so the page he comes back to is that one, at the same place - not the
    // next step and not the top of the book. The position is taken when the
    // lesson starts and spent by this effect, once.
    const returnTo = useRef<number | null>(null);
    // A step row opens over the path and closes back onto it. Closing it is not a
    // screen change, so the effect below would not run and the path came back at
    // the top of the book. This tick is what asks it to run.
    const [scrollTick, setScrollTick] = useState(0);
    useEffect(() => {
        const app = document.querySelector('.fm-app') as HTMLElement | null;
        if (!app) return;
        if (returnTo.current !== null) {
            app.scrollTop = returnTo.current;
            returnTo.current = null;
            return;
        }
        // Opening the app lands on the step he is on, not the top of the book.
        const el = nextNode.current;
        if (!el) return;
        const top = el.getBoundingClientRect().top - app.getBoundingClientRect().top + app.scrollTop;
        app.scrollTop = Math.max(0, Math.round(top - app.clientHeight / 2));

    }, [screen, pathLevel, scrollTick]);
    // Counted from the units that are passed, not from a parallel map of lesson
    // records: the dashboard read "أتممت ٩ دروس" while twelve units were passed,
    // because the A2 path never wrote a lesson record. A counter derived from the
    // thing it counts cannot drift from it.
    // Counted over the level on screen, not over every lesson the bank holds: the
    // header prints this number beside a level name, so both have to be about the
    // same level. In the whole-book view pathLessons is every lesson, which is the
    // same answer as before.
    const doneCount = pathLessons.filter(
        (l) => p.lessons[l.id] || !!(l.unitId && p.units[l.unitId] && p.units[l.unitId].passed)
    ).length;
    // Landing: a learner placed into B1 opens the path at B1, not at the top of A1. Runs once per
    // mount, after the first paint, because the node has to exist before it can be measured.
    useEffect(() => {
        const floor = LEVEL_ORDER.indexOf(String(p.placement || '').toUpperCase());
        if (floor <= 0) return;
        const u = (D.units || []).find((x: any) => (x.level || 'A1') === p.placement);
        if (!u) return;
        const t = setTimeout(() => {
            const app = document.querySelector('.fm-app') as HTMLElement | null;
            const el = document.querySelector('[data-unit="' + u.id + '"]') as HTMLElement | null;
            if (!app || !el) return;
            const top = el.getBoundingClientRect().top - app.getBoundingClientRect().top + app.scrollTop;
            app.scrollTop = Math.max(0, top - 8);
        }, 250);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Where «تابع التعلّم» goes. It used to search the whole course and skip only the units a
    // placement test had marked, so a learner on C1 with A1 half-finished was sent back to an A1
    // lesson - the button ignored the level on screen entirely. It searches the level being
    // viewed now, and a level with nothing left falls through to the next one that has.
    // Restored: this was deleted with the old nextLesson rule and the path still asks it which
    // units a placement test skipped. A returning learner's dashboard threw ReferenceError on
    // every load from the moment that shipped, and the retry re-rendered into the same throw.
    const placedPast = (u: string) => !!(p.units && p.units[u] && (p.units[u] as any).byPlacement);
    const levelLessons = pathLevel ? pathLessons : lessons;
    const firstUndone = (list: any[]) => list.find((l: any) => !p.lessons[l.id]);
    const nextLesson = firstUndone(levelLessons)
        || (pathLevel ? firstUndone(lessons.filter((l: any) => !levelLessons.includes(l))) : undefined)
        || null;
    // The dashboard button's order, made explicit on 31 December, because the old path read the
    // level's flat lesson list - which knows nothing about units or gating - and opened the next
    // unit's first lesson while the learner's own unit had seven rows outstanding.
    //
    //   1 the current unit's first outstanding row   2 its unit exam   3 the level paper
    //   4 the next unit, only if it is open          5 nothing left, and the screen says so
    //
    // There is no fallback to the flat next-lesson list: startLesson refuses a unit that is not open,
    // so that path now either lands nowhere or does nothing, and a button that does nothing when
    // pressed is worse than the bug it replaced.
    const continueTarget = (): ContinueTarget => nextContinueTarget({
        units: (D.units || []) as any[],
        pathLevel: pathLevel || null,
        openUnit: (id: string) => unitOpen(id),
        unitFinished: (id: string) => !!fin[id],
        hasRowLeft: (id: string) => unitRows(id).some((r) => !r.done),
        hasExam: (id: string) => hasExam(id),
        examPassed: (id: string) => examPassed(id),
        levelHasExam: (lv: string) => levelHasExam(lv),
        // The derived rule, not a fourth copy of the old one. This inline version asked only whether
        // the record said passed, so the router and the bar could answer the same question differently.
        levelPassed: (lv: string) => levelPassed(p, lv),
    });
    const goContinue = (t: ContinueTarget) => {
        if (t.kind === 'row') openFirstUndoneRow(t.id);
        else if (t.kind === 'exam') setExamUnit(t.id);
        else if (t.kind === 'paper') setLevelExam(t.id);
        else if (t.kind === 'unit') openFirstUndoneRow(t.id);
    };

    // The path is a course, so it is gated twice over. A unit's own steps open in
    // order, and the next unit opens only when this unit is finished - its lessons,
    // its grammar points and its conversations. No exam gates a unit any more, on
    // any level: Ahmed's rule of 27 December, and the unit exam is practice. The
    // library still opens every point for anyone who wants to look ahead.
    const unitIds: string[] = (D.units || []).map((u: any) => u.id);
    const unitGrammar = (u: string) => (D.grammar || []).filter((g: any) => g.unit === u);
    const unitTexts = (u: string) => UNIT_TEXTS[u] || (UNIT_DIALOGUE[u] ? [UNIT_DIALOGUE[u]] : []);
    const convKey = (d: string) => 'D:' + d;
    // The unit's words row is done when every word of the unit has been heard once.
    // "خلصت كلمات الوحدة وسمعتها كلها" is the learner's own test, so it is the app's.
    // Heard ids as a set, built once per progress change: the path draws every
    // unit's rows on every render, and a lookup per word through the whole bank
    // is what makes a list of nine units cost more than the screen it draws.
    const heardSet = useMemo(() => new Set(Object.keys((p as any).heard || {})), [p]);
    // The words row credits each word as it is heard, not all of them when the
    // drill ends. A learner interrupted at word thirty-five of thirty-six had
    // heard thirty-five words and had none of them recorded, because the only
    // write was the one at the end. The ref is written synchronously: commit()
    // sets state, so a burst of words arrives before the next render and would
    // otherwise each be merged into the same stale copy.
    const heardRef = useRef<any>(null);
    heardRef.current = (p as any).heard || {};
    const creditHeard = (u: string, ids: string[]) => {
        const unit: any = (D.units || []).find((x: any) => x.id === u) || {};
        const all: string[] = unit.vocab_ids || [];
        const before: any = heardRef.current || {};
        const wasComplete = all.length > 0 && all.every((id: string) => before[id]);
        const heard: any = { ...before };
        let changed = false;
        for (const id of ids) if (!heard[id]) { heard[id] = 1; changed = true; }
        if (!changed) return;
        heardRef.current = heard;
        const complete = all.length > 0 && all.every((id: string) => heard[id]);
        commit({ ...p, xp: p.xp + (complete && !wasComplete ? ROW_XP : 0), heard } as any);
    };
    // The listening screen's own answers are held in its state, so the step it
    // completes has to be written here, through the same ref the words row uses:
    // commit() sets state, and a burst of writes would otherwise each merge into
    // the same stale copy.
    const stepsRef = useRef<any>(null);
    stepsRef.current = p.steps || {};
    const creditListen = (d: string) => {
        const steps: any = { ...(stepsRef.current || {}) };
        if (steps['D:' + d]) return;
        steps['D:' + d] = 1;
        stepsRef.current = steps;
        commit({ ...p, steps });
    };
    const wordsDone = (u: string) => {
        const unit: any = (D.units || []).find((x: any) => x.id === u) || {};
        const ids: string[] = unit.vocab_ids || [];
        return rowIsDone(u, 'W:' + u, ids.length > 0 && ids.every((id: string) => heardSet.has(id)));
    };
    const examPassed = (u: string) => !!(p.units[u] && p.units[u].passed);
    // Which of a unit's rows are open. The order is the order they are drawn -
    // words, each grammar point, the review, each listen, the exam - and each row
    // waits for the one above it. A row he has already done is always open,
    // because the tick is his work and a done row that refuses to open reads as a
    // broken list.
    const stepGate = (u: string) => {
        const rows: { k: string; done: boolean }[] = [{ k: 'W:' + u, done: wordsDone(u) }];
        unitGrammar(u).forEach((g: any) => rows.push({ k: g.id, done: rowIsDone(u, g.id, !!p.steps[g.id]) }));
        rows.push({ k: 'R:' + u, done: rowIsDone(u, 'R:' + u, !!p.steps['R:' + u]) });
        unitTexts(u).forEach((d: string) => rows.push({ k: 'D:' + d, done: rowIsDone(u, convKey(d), !!p.steps[convKey(d)]) }));
        if (hasExam(u)) rows.push({ k: 'EXAM', done: rowIsDone(u, 'EXAM', examPassed(u)) });
        const open: Record<string, boolean> = {};
        let above = true;   // the words row is always open: it is the unit's own list
        rows.forEach((r) => {
            open[r.k] = r.done || above;
            above = r.done;
        });
        return open;
    };

    // When a row closes, the learner goes to the next open row in the same unit -
    // not home. Home after finishing a row is the app throwing him out of his own
    // place: he does the work and has to find the unit again to continue. Home is
    // right only when the unit is finished, or when he closes the row himself.
    // `now` is the progress the caller just committed. Without it every `done` below
    // is read from the render's own `p`, which does not yet hold the row that was just
    // finished - so the row it was told to skip past still looks undone and the screen
    // reopens the thing the learner just completed. On 29 December a walker pressed
    // «تم» on B2U15's review, the card stayed up, and the listens stayed grey until a
    // second pass: the handler had written the flag and then reopened the review.
    function openNextRow(u: string, afterKey: string, now: Progress = p) {
        if (!u) return;
        const rows: { k: string; done: boolean; open: () => void }[] = [];
        rows.push({ k: 'W:' + u, done: wordsDone(u), open: () => setWordsUnit(u) });
        unitGrammar(u).forEach((g: any) => rows.push({ k: g.id, done: rowDone(now.closed, u, g.id, !!now.steps[g.id]), open: () => setGrammarId(g.id) }));
        rows.push({ k: 'R:' + u, done: rowDone(now.closed, u, 'R:' + u, !!now.steps['R:' + u]), open: () => setReturnUnit(u) });
        unitTexts(u).forEach((d: string) => rows.push({ k: 'D:' + d, done: rowDone(now.closed, u, convKey(d), !!now.steps[convKey(d)]), open: () => { setTalkUnit(u); setTalkDlg(d); } }));
        if (hasExam(u)) rows.push({ k: 'EXAM', done: rowDone(now.closed, u, 'EXAM', !!(now.units[u] && now.units[u].passed)), open: () => setExamUnit(u) });
        const at = rows.findIndex((r) => r.k === afterKey);
        const next = rows.slice(at + 1).find((r) => !r.done);
        if (next) next.open();
    }

    // A unit's rows, in the order the path draws them, each with the way to open it. One list, so the
    // path, openNextRow and the dashboard button cannot disagree about what a unit still has left.
    function unitRows(u: string, now: Progress = p) {
        const rows: { k: string; done: boolean; open: () => void }[] = [];
        rows.push({ k: 'W:' + u, done: wordsDone(u), open: () => setWordsUnit(u) });
        unitGrammar(u).forEach((g: any) => rows.push({ k: g.id, done: rowDone(now.closed, u, g.id, !!now.steps[g.id]), open: () => setGrammarId(g.id) }));
        rows.push({ k: 'R:' + u, done: rowDone(now.closed, u, 'R:' + u, !!now.steps['R:' + u]), open: () => setReturnUnit(u) });
        unitTexts(u).forEach((d: string) => rows.push({ k: 'D:' + d, done: rowDone(now.closed, u, convKey(d), !!now.steps[convKey(d)]), open: () => { setTalkUnit(u); setTalkDlg(d); } }));
        if (hasExam(u)) rows.push({ k: 'EXAM', done: rowDone(now.closed, u, 'EXAM', !!(now.units[u] && now.units[u].passed)), open: () => setExamUnit(u) });
        return rows;
    }

    // Is this row done? The closure record first: a row named in the record the day the unit closed is
    // done whatever the store says about it, which is what closes a unit the walker's stores repaired
    // from a surviving passed record. Every row drawn, gated, counted or opened reads this one answer -
    // the header and the rows under it cannot disagree, because they are not two answers.
    const rowIsDone = (u: string, key: string, storeDone: boolean) => rowDone(p.closed, u, key, storeDone);

    // The row keys a unit has today, in path order - the same list src/closed.ts records when the unit
    // closes. One builder, so the record and the card name the same rows.
    const unitRowKeys = (u: string) => rowKeys(u, unitGrammar(u).map((g: any) => g.id), unitTexts(u), hasExam(u));

    // The rows a closed unit gained after it closed. Offered, not imposed: they are not outstanding,
    // they do not gate the next unit, and the unit does not reopen for them. docs/progress-record.md.
    const newRows = (u: string) => newRowKeys(p.closed, u, unitRowKeys(u));

    // The unit's first row that is not done, opened. Returns false when the unit has nothing left.
    function openFirstUndoneRow(u: string, now: Progress = p) {
        if (!u) return false;
        const next = unitRows(u, now).find((r) => !r.done);
        if (!next) return false;
        next.open();
        return true;
    }

    // A new row, opened from the dashboard: the unit's card is opened first, so the row is met inside
    // the unit it belongs to rather than as a loose screen with no explanation.
    function openNewRow(it: { u: string; k: string }) {
        if (!it || !it.u) return;
        rememberPlace();
        setOpenUnits({ ...openUnits, [it.u]: true });
        const row = unitRows(it.u).find((r) => r.k === it.k);
        if (row) row.open();
    }

    // The unit a grammar point belongs to, so a finished grammar row can hand the
    // learner on inside the same unit.
    function unitOfGrammar(pointId: string): string {
        // A grammar point names its own unit; the unit does not carry a list of
        // them. Looking for the list found nothing and sent a finished row home.
        const g = (D.grammar || []).find((x: any) => x.id === pointId);
        return g ? (g.unit || '') : '';
    }
    const fin = useMemo(() => finishedMap(p), [p, bankTick]);
    const unitOpen = (u: string) => {
        const n = unitIds.indexOf(u);
        return n <= 0 || !!fin[unitIds[n - 1]];
    };
    // The row is shut when the unit is not open. Named inside the component because unitOpen is
    // declared here - a module-level helper cannot see it - and named at all because a test that
    // asserts the expression locks the file's shape instead of its behaviour.
    const unitIsShut = (u: string) => !unitOpen(u);
    // A unit whose lessons are all done draws as a summary rather than a list of rows. Named so the
    // behaviour is what a test holds, not the expression.
    const unitFinished = (items: { id: string }[]) => items.every((l) => !!p.lessons[l.id]);
    // After unitOpen, not before it: this is a const arrow, and calling it above the line that
    // declares unitOpen threw on every render - the path drew nothing at all, which the walk caught
    // as "the level bar drew no level".
    const contTarget = continueTarget();
    // A second tab writing is not a reason to overwrite it: the storage event hands this tab the
    // union and this tab adopts it without writing back.
    useEffect(() => watchStorage((np) => setP(np)), []);

    const rev = useReveal<HTMLDivElement>();

    // A phone's back button must walk out of the app, not out of the browser.
    // The app is a single history entry, so Android's back threw the learner out
    // of the page from a lesson - worse than a blank screen, and the reason he
    // never uses it. One spare entry is kept: a back press spends it on the
    // screen he is on, closing the lesson, then an overlay, then the path, and
    // only leaves the app when there is nothing left to close.
    const backAction = useRef<() => boolean>(() => false);
    backAction.current = () => {
        if (party) { home(); return true; }
        if (lesson) { exitLesson(); return true; }
        if (wordsUnit) { setWordsUnit(null); backToPlace(); return true; }
        if (grammarId) { setGrammarId(null); return true; }
        if (examUnit) { setExamUnit(null); return true; }
        if (talkUnit) { setTalkUnit(null); return true; }
        if (drillUnit) { setDrillUnit(null); return true; }
        if (returnUnit) { setReturnUnit(null); return true; }
        if (screen !== 'home') { setScreen('home'); return true; }
        return false;
    };
    useEffect(() => {
        history.pushState({ fm: 1 }, '');
        const onPop = () => {
            if (backAction.current()) history.pushState({ fm: 1 }, '');
            else history.back();
        };
        window.addEventListener('popstate', onPop);
        return () => window.removeEventListener('popstate', onPop);
    }, []);

    function commit(next: Progress) {
        // A unit that closes on this write is recorded here, once, so the tick and the percentage
        // read the same fact from the next render on. The record is written by the write that closes
        // the unit, not derived later by whoever looks.
        next = recordOnWrite(next);
        writePlace(next);
        // save() merges with whatever another tab has written, so the tab adopts the merged place
        // rather than the copy it started from - otherwise this tab keeps its stale picture in
        // memory and overwrites the other tab's work on its next write.
        const landed = save(next);
        setP(savedPlace() || next);
        // The banner is set from the write's own answer, not from a guess about
        // storage: if the browser refused the save, the learner is told now, while
        // the work is still on screen, and told what to do about it.
        setSaveFail(!landed);
    }

    function finishLesson(correct: number, total: number, returned: string[] = []) {
        if (!lesson) return;
        // The numbers on the card are the checked ones: a first-attempt score above what
        // the lesson allows throws here rather than printing.
        const summary = lessonSummary(correct, total, returned.length);
        // Replaying a finished lesson is allowed and pays nothing. It used to pay the full
        // lesson bonus every time, so a row could be farmed for points by replaying it.
        const firstTime = !(p.lessons && p.lessons[lesson.id]);
        const gained = firstTime ? correct * 10 + (correct === total ? 20 : 0) : 0;
        const before = p.streak;
        let np = touchDay(p);
        const running = { ...(np.lessonsRunning || {}) };
        // Zeroed rather than deleted. Deleting does not work: save() unions lessonsRunning, so the
        // record comes back from the stored copy on the next write and a replay of a finished row
        // opens on its last item with the score from the sitting before - the same fault the exam
        // engine fixed by zeroing. A zeroed record is a fact the union can keep, and LessonRun
        // reads an empty order as "start at item one".
        running[lesson.id] = { order: [], i: 0, missed: [], right: 0, asked: [] };
        // A replay may not lower the row's own record: the card reports this sitting, but the
        // store keeps the best result, so a worse replay cannot reopen a finished lesson.
        const prevRec = (p.lessons || {})[lesson.id];
        const rec = prevRec && prevRec.score >= correct ? prevRec : { score: correct, total, day: np.lastDay };
        np = { ...np, xp: np.xp + gained, lessonsRunning: running, lessons: { ...np.lessons, [lesson.id]: rec } };
        lesson.words.forEach((id) => {
            np = markWord(np, id, true);
        });
        // The daily mission pays once, the day its goal is reached.
        const t = today();
        const finishedToday = Object.keys(np.lessons).filter((k) => np.lessons[k].day === t).length;
        const paid = { ...(np.paid || {}) };
        if (finishedToday >= MISSION_GOAL && !paid[t]) {
            paid[t] = 1;
            np = { ...np, xp: np.xp + MISSION_XP, paid };
        }
        commit(np);
        setParty({ correct: summary.correct, total: summary.total, xp: gained, returned, milestone: np.streak > before && np.streak % 7 === 0 });
    }

    // Where he was standing when he opened a row, and a way back to it.
    function rememberPlace() {
        const app = document.querySelector('.fm-app') as HTMLElement | null;
        returnTo.current = app ? app.scrollTop : null;
    }
    function backToPlace() {
        setScrollTick((n) => n + 1);
    }

    function startLesson(l: Lesson) {
        // A unit that is not open refuses here, whatever called. The path and the dashboard button
        // both come through this line, and on 31 December the button was a way past the gate he set
        // on 27 December: it opened unit 22 lesson 1 while unit 21 had seven rows outstanding and
        // unit 22 did not appear as available. A wrong link is a nuisance; a route that ignores the
        // gate is a hole, so the refusal belongs in the route and not in the caller.
        if (!canOpenLesson(l.unitId, unitOpen)) return;
        const app = document.querySelector('.fm-app') as HTMLElement | null;
        returnTo.current = app ? app.scrollTop : null;
        setLesson(l);
        setParty(null);
        setScreen('lesson');
    }

    // Back from a lesson: the same page, at the same place. Every exit from a
    // lesson goes through here - the X, the phone's back button, and the button
    // on the celebration screen - so no route can drop him somewhere else.
    function exitLesson() {
        setScreen('home');
        setLesson(null);
        setParty(null);
    }

    function home() {
        setScreen('home');
        setLesson(null);
        setParty(null);
    }

    // First launch: find the level before the path, and let them skip it.
    if (!p.placed && !skipped) {
        return (
            <AppFrame>
                <Placement
                    seed={seedView.placement}
                    onExit={() => {
                        setSkipped(true);
                        commit({ ...p, placed: true });
                    }}
                    onResult={(level) => {
                        commit(placePath(p, level));
                        setScreen('home');
                    }}
                />
            </AppFrame>
        );
    }

    if (screen === 'lesson' && lesson) {
        if (party) {
            return (
                <AppFrame>
                    <div className="fm-celebrate">
                        <div className="fm-confetti"><Icon name="confetti" /></div>
                        <h1 className="fm-celeh">أتممت الدرس!</h1>
                        <p className="fm-celesub">{firstTryText(party.correct, party.total)}</p>
                        {party.returned && party.returned.length > 0 && (
                            <p className="fm-celesub fm-celereturned">{returnedText(party.returned)}</p>
                        )}
                        <div className="fm-rewards">
                            <div className="fm-reward"><b>+{fmt(party.xp)}</b><span><Icon name="gem" /> {pointUnit(party.xp)}</span></div>
                            <div className="fm-reward"><b>{fmt(p.streak)}</b><span><Icon name="flame" /> {streakText(p.streak)}</span></div>
                        </div>
                        <button type="button" className="fm-cta" onClick={exitLesson}>أكمل</button>
                    </div>
                </AppFrame>
            );
        }
        return (
            <AppFrame>
                <LessonRun
                    lesson={lesson}
                    resume={(p.lessonsRunning || {})[lesson.id] || null}
                    onProgress={(state: RunningLesson) => commit({ ...p, lessonsRunning: { ...(p.lessonsRunning || {}), [lesson.id]: state } })}
                    onExit={exitLesson}
                    onDone={finishLesson}
                    onAnswer={(wordId, ok) => commit(recordAnswer(p, 'word', wordId, ok, today()))}
                />
            </AppFrame>
        );
    }

    // A unit's grammar, its conversation and its exam open over the path, so they
    // are rendered here rather than inside any one screen.
    const overlays = (
        <>
            {grammarId && (
                <AppFrame>
                    <GrammarRun
                        key={grammarId}
                        pointId={grammarId}
                        onExit={() => setGrammarId(null)}
                        onFinish={(ok) => {
                            const np = recordAnswer(p, 'grammar', grammarId, ok, today());
                            const first = !(np.steps || {})[grammarId];
                            const next = { ...np, xp: np.xp + (first ? ROW_XP : 0), steps: { ...np.steps, [grammarId]: 1 } };
                            commit(next);
                            const gid = grammarId;
                            setGrammarId(null);
                            openNextRow(unitOfGrammar(gid), gid, next);
                        }}
                    />
                </AppFrame>
            )}
            {returnUnit && (
                <AppFrame>
                    <GrammarReturn
                        key={returnUnit}
                        unitId={returnUnit}
                        onExit={() => setReturnUnit(null)}
                        onComplete={() => {
                            // Record the row the moment the summary appears, so backing out
                            // of a finished review cannot leave it unrecorded.
                            const u = returnUnit;
                            if (!u) return;
                            commit({ ...p, steps: { ...p.steps, ['R:' + u]: 1 } });
                        }}
                        onDone={() => {
                            const u = returnUnit;
                            setReturnUnit(null);
                            if (!u) return;
                            const next = { ...p, steps: { ...p.steps, ['R:' + u]: 1 } };
                            commit(next);
                            openNextRow(u, 'R:' + u, next);
                        }}
                    />
                </AppFrame>
            )}
            {levelExam && levelHasExam(levelExam) && (
                <AppFrame>
                    <LevelExam
                        level={levelExam}
                        failSeed={!!seedView.levelExamFail}
                        nextOpen={levelUnitsFinished(p, levelExam)}
                        missing={levelUnitsMissing(p, levelExam)}
                        onExit={() => setLevelExam(null)}
                        resume={(((p.exams || {}) as any)['level:' + levelExam] || null) as any}
                        onStep={(at: number, sc: number, answers: (number | null)[]) => {
                            // Written on every pick, so a reload in the middle of the paper resumes
                            // at the next item with the answers behind it, and the last pick - the one
                            // that scores the paper - no longer depends on «تم» being tapped.
                            const exams = { ...(p.exams || {}), ['level:' + levelExam]: { i: at, score: sc, answers, day: today(), v: SITTING_VERSION } };
                            commit({ ...p, exams });
                        }}
                        onScored={(passed: boolean, score: number, total: number) => {
                            const lv = levelExam;
                            if (!lv) return;
                            // A scored paper is finished whether it passed or not, so it leaves no
                            // position: the record is zeroed rather than deleted, because save() unions
                            // the exams map and a deleted record comes back from the stored copy.
                            const exams = { ...(p.exams || {}), ['level:' + lv]: { i: 0, score: 0, answers: [], day: today(), v: SITTING_VERSION } };
                            if (!passed) {
                                // A failed paper leaves a record of its own: the learner should be able
                                // to see that a re-sit is waiting rather than remembering the result
                                // screen. It is levels[lv].paper with passed:false, which the derived
                                // rule ignores - a failed paper opens nothing.
                                const levels = { ...(p.levels || {}), [lv]: { ...((p.levels || {})[lv] || {}), paper: { passed: false, day: today(), score, total } } };
                                commit({ ...p, levels, exams });
                                return;
                            }
                            // The one record the gate reads. A level exam pass is the 'exam' route;
                            // nothing else is written here. The record means the level is behind the
                            // learner - its units finished and its paper passed - so a paper passed
                            // with units still open writes nothing and the learner stays where Ahmed's
                            // rule puts them. The check lives here, once, instead of in every reader.
                            const levels = examPassLevels(p, lv, today(), { score, total });
                            if (!levels) { commit({ ...p, exams }); return; }
                            commit({ ...p, levels, exams });
                        }}
                        onDone={() => setLevelExam(null)}
                    />
                </AppFrame>
            )}
            {examUnit && hasExam(examUnit) && (
                <AppFrame>
                    <UnitExam
                        key={examUnit}
                        unitId={examUnit}
                        practice={!!(p.units && p.units[examUnit] && p.units[examUnit].passed)}
                        resultSeed={(seedView as any).examResult}
                        resume={(p.exams || {})[examUnit]}
                        onStep={(at, sc) => {
                            // Written on every checked item, so a reload resumes at the next
                            // question instead of the beginning. The day is kept so a stale
                            // position from an old session is visible rather than silent.
                            const exams = { ...(p.exams || {}), [examUnit]: { i: at, score: sc, day: today(), v: SITTING_VERSION } };
                            commit({ ...p, exams });
                        }}
                        onExit={() => setExamUnit(null)}
                        onScored={(passed, score, total) => {
                            // Written when the last item is scored, so the end screen
                            // is a report of a saved result rather than the thing that
                            // saves it. تم below only dismisses.
                            const u = examUnit;
                            if (!u) return;
                            // A sitting that has been scored is finished whether or not it passed. The write
                            // below used to happen only on a pass, so a failed sitting kept the position from
                            // its last-but-one item - the walker's C2U21 record, twelve and nine - and the
                            // next open resumed it. A finished sitting leaves no position at all.
                            if (!passed) {
                                commit({ ...p, exams: { ...(p.exams || {}), [u]: { i: 0, score: 0, day: today(), v: SITTING_VERSION } } });
                                return;
                            }
                            const firstPass = !(p.units && p.units[u] && p.units[u].passed);
                            examClosedUnit.current = firstPass;
                            const units = { ...p.units, [u]: { passed: true, day: today() } };
                            // Closing a unit no longer closes its level. Ahmed's rule, in his own
                            // words: finish the last unit, sit the unit exam, then sit the level
                            // paper, and both have to pass. The level pass is written by the paper
                            // and by nothing else - this write used to hand out the level the
                            // moment the last unit's exam was scored, which skipped the paper
                            // entirely and left the level bar ahead of the work.
                            // The exam is scored, so the record is zeroed rather than deleted. Deleting it
                            // does not work: save() unions the exams map, so the position written on the
                            // previous item comes back from the stored copy the moment this commit lands,
                            // and the next sitting resumes at the last item - which is exactly what the
                            // walker saw on the second open of C2U21, after the first fix. A zeroed record
                            // is a fact the union can keep: the next sitting starts at item one with
                            // nothing scored, and src/examSitting.ts reads it as such.
                            const exams = { ...(p.exams || {}), [u]: { i: 0, score: 0, day: today(), v: SITTING_VERSION } };
                            // Closing this unit may be the one that finishes its level. If a paper
                            // was passed before the units were done, its record has been waiting in
                            // levels[lv].paper; this is where it becomes the level pass, so the
                            // learner is not asked to sit the same paper twice for work they did.
                            commit({ ...p, xp: p.xp + (firstPass ? EXAM_XP : 0), units, exams });
                        }}
                        onDone={(passed) => {
                            const u = examUnit;
                            setExamUnit(null);
                            // A pass on a unit that was already passed is a practice round: the unit did
                            // not close here, so there is nothing to announce and no unit opened.
                            if (!passed || !u || !examClosedUnit.current) return;
                            setUnitDone(u);
                        }}
                    />
                </AppFrame>
            )}
            {drillUnit && (
                <AppFrame>
                    <Drill
                        key={drillUnit}
                        unitId={drillUnit}
                        autoPlay={drillAuto}
                        onWord={(id) => creditHeard(drillUnit, [id])}
                        onExit={() => { setDrillAuto(false); setDrillUnit(null); }}
                        onDone={() => {
                            // The training played every word of the unit, so every word
                            // has been heard: the row is finished by the action he took,
                            // not by twenty separate taps.
                            // The drill credits each word as it plays, so this is the
                            // sweep for anything the player never announced - the last
                            // entry when the file ends on it, a word reached by seeking.
                            // It credits only what is still uncredited, and pays the
                            // row's 100 the moment the unit's words are all heard.
                            const u: any = (D.units || []).find((x: any) => x.id === drillUnit) || {};
                            creditHeard(drillUnit, (u.vocab_ids || []) as string[]);
                            const du = drillUnit;
                            setDrillAuto(false);
                            setDrillUnit(null);
                            // wordsDone reads the heard set, which the credit above has
                            // already updated; the progress is passed for the same reason
                            // as everywhere else.
                            openNextRow(du, 'W:' + du, p);
                        }}
                    />
                </AppFrame>
            )}
            {wordsUnit && (
                <AppFrame>
                    <UnitWords
                        key={wordsUnit}
                        unitId={wordsUnit}
                        onExit={() => { setWordsUnit(null); backToPlace(); }}
                        heard={((p as any).heard || {})}
                        onHeard={(id) => {
                            const heard: any = (p as any).heard || {};
                            if (heard[id]) return;
                            commit({ ...p, heard: { ...heard, [id]: 1 } } as any);
                        }}
                        onDrill={DRILL[wordsUnit] ? () => { setDrillAuto(true); setDrillUnit(wordsUnit); setWordsUnit(null); } : undefined}
                    />
                </AppFrame>
            )}
            {talkDlg && (
                <AppFrame>
                    <UnitTalk
                        key={talkDlg}
                        dialogueId={talkDlg}
                        unitTitle={(D.units.find((u: any) => u.id === talkUnit) || {}).title_ar || ''}
                        onExit={() => { setTalkUnit(null); setTalkDlg(null); }}
                        onUnavailable={() => {
                            const d = talkDlg;
                            if (!d) return;
                            const next = { ...p, steps: { ...p.steps, [convKey(d)]: 1 } };
                            commit(next);
                            openNextRow(talkUnit || '', 'D:' + d, next);
                        }}
                        onPass={() => {
                            const d = talkDlg;
                            const u = talkUnit || '';
                            setTalkUnit(null);
                            setTalkDlg(null);
                            if (!d) return;
                            const next = { ...p, steps: { ...p.steps, [convKey(d)]: 1 } };
                            commit(next);
                            // A finished listen hands on like every other row. This
                            // was the one row that still went home.
                            openNextRow(u, 'D:' + d, next);
                        }}
                    />
                </AppFrame>
            )}
            {unitDone && (
                <AppFrame>
                    <div className="fm-screen fm-fill">
                        <div className="fm-body">
                            <div className="fm-bigcard fm-center">
                                <div className="fm-big" style={{ color: 'var(--sage)' }}><Icon name="star" /></div>
                                <h2 className="fm-bigh">أتممت وحدة {D.units.find((u: any) => u.id === unitDone)?.title_ar}</h2>
                                <p className="fm-dim">
                                    {(() => {
                                        const i = D.units.findIndex((u: any) => u.id === unitDone);
                                        const nx = D.units[i + 1];
                                        return nx ? 'فتحت وحدة ' + nx.title_ar : 'فتح امتحان المستوى';
                                    })()}
                                </p>
                                <button type="button" className="fm-cta" onClick={() => setUnitDone(null)}>تابع</button>
                            </div>
                        </div>
                    </div>
                </AppFrame>
            )}
        </>
    );

    // The one message that must not wait for a screen: the work in front of the
    // learner is not being written down. Fixed to the viewport by .fm-savefail, so
    // it rides over whatever screen is open, including the overlays.
    const saveBanner = saveFail ? (
        <div className="fm-savefail" role="alert">
            <b>تعذّر حفظ تقدّمك على هذا الجهاز.</b>
            لا تُغلق الصفحة الآن. افتح التطبيق في نافذة كاملة أو حرّر مساحة على الجهاز، وسيُحفظ كل ما تعمله بعد ذلك.
        </div>
    ) : null;

    // A grammar point, a conversation or a unit exam opens over whatever screen
    // the learner came from, so it replaces the screen rather than sitting below it.
    if (grammarId || examUnit || levelExam || talkUnit || wordsUnit || drillUnit || unitDone || returnUnit) {
        return <AppFrame>{saveBanner}{overlays}</AppFrame>;
    }

    if (screen !== 'home') {
        return (
            <AppFrame>
                {saveBanner}
                {overlays}
                {screen === 'library' && (
                    <Library
                        initialQuery={seedView.query}
                        onExit={home}
                        onGrammarAnswer={(id, ok) => commit(recordAnswer(p, 'grammar', id, ok, today()))}
                    />
                )}
                {screen === 'listening' && <Listening onExit={home} onCredit={creditListen} />}
                {screen === 'marathon' && <Marathon onExit={home} level={seedView.marathon || 'A1'} />}
                {screen === 'exam' && <ExamScreen onExit={home} />}
                {screen === 'sounds' && <Sounds onExit={home} />}
                {screen === 'topics' && <Topics onExit={home} seen={p.seen} />}
                {screen === 'dictionary' && <Dictionary onExit={home} />}
                {screen === 'progress' && <ProgressScreen p={p} lessons={lessons} onExit={home} />}
                {screen === 'placement' && (
                    <Placement
                        seed={seedView.placement}
                        onExit={home}
                        onResult={(level) => {
                            commit(placePath(p, level));
                            home();
                        }}
                    />
                )}
                {screen === 'review' && (
                    <Review
                        p={p}
                        onExit={home}
                        onLeft={(key) => commit({ ...p, left: { ...(p.left || {}), [key]: Date.now() } })}
                        onGrade={(key, g) => commit(recordGrade(p, key, g, today()))}
                        onDone={(ok, total) => {
                            commit({ ...touchDay(p), xp: p.xp + ok * 5 });
                            home();
                        }}
                    />
                )}
            </AppFrame>
        );
    }

    const todayKey = today();
    const doneToday = Object.keys(p.lessons).filter((k) => p.lessons[k].day === todayKey).length;
    const missionPct = Math.min(100, Math.round((doneToday / MISSION_GOAL) * 100));
    const missionDone = doneToday >= MISSION_GOAL;
    const dueN = dueCount(p, todayKey);
    const dueS = dueSplit(p, todayKey);
    const week = [6, 5, 4, 3, 2, 1, 0].map((back) => {
        const key = dayKey(back);
        const d = new Date();
        d.setDate(d.getDate() - back);
        return { key, label: weekLetter(d.getDay()), on: ((p.days || {})[key] || 0) > 0, today: back === 0 };
    });

    // How many of a unit's step rows are still undone. The header of a finished unit shows
    // this count, so the unit says out loud that its five lessons are not all there is to it.
    const stepsLeft = (uId: string) => {
        // Closed is closed. A row the unit did not have the day it closed is new, not outstanding,
        // and a row it did have is done whatever the store says - which is the repair the walker's
        // stores needed. See docs/progress-record.md.
        if (isClosed(p.closed, uId)) return 0;
        let n = 0;
        if (!wordsDone(uId)) n++;
        for (const g of unitGrammar(uId)) if (!rowIsDone(uId, g.id, !!p.steps[g.id])) n++;
        if (!rowIsDone(uId, 'R:' + uId, !!p.steps['R:' + uId])) n++;
        for (const d of unitTexts(uId)) if (!rowIsDone(uId, convKey(d), !!p.steps[convKey(d)])) n++;
        if (hasExam(uId) && !rowIsDone(uId, 'EXAM', examPassed(uId))) n++;
        return n;
    };

    // The percentage counts units closed, not lessons done. Both denominators are right in themselves, and
    // that was the fault: a learner could reach 100 per cent of a level's lessons with every unit exam
    // unpassed and be told he had finished a level he had not. A unit is closed when nothing is left in it -
    // no exam step for the levels that have no exams, so the rule holds across levels. The lesson count
    // keeps its own labelled line below.
    const levelUnitIds = Array.from(new Set(pathLessons.map((l) => l.unitId)));
    const unitsClosed = levelUnitIds.filter((u) => isClosed(p.closed, u)).length;
    // The new work on units he has already finished, in path order. It is offered where he already
    // looks - the dashboard, under the mission button - because a marker inside a card he has no
    // reason to open is a marker he never meets.
    const newWork = levelUnitIds.flatMap((u) => newRows(u).map((k) => ({ u, k })));
    const label = progressLabel(pathLevel, p.placement, unitsClosed, levelUnitIds.length);
    const pct = label.pct;

    // Which row the exam is waiting for, by name. A gated exam row used to say only «يُفتح بعد
    // إكمال خطوات الوحدة», which tells a learner nothing about which step is missing and told the
    // walker nothing either: on 30 December a walker reported C1 unit 12's exam as unopenable
    // while every row looked done, and the screen could not say which one it thought was not.
    const waitingFor = (uId: string): string => {
        if (!wordsDone(uId)) return 'كلمات الوحدة';
        for (const g of unitGrammar(uId)) if (!p.steps[g.id]) return g.title_ar || 'قواعد الوحدة';
        if (!p.steps['R:' + uId]) return 'مراجعة';
        const texts = unitTexts(uId);
        for (let k = 0; k < texts.length; k += 1) {
            if (!p.steps[convKey(texts[k])]) return texts.length > 1 ? 'استماع ' + fmt(k + 1) : 'المحادثة';
        }
        return '';
    };

    // A unit's step rows, drawn in one place. They used to be drawn only under the unit's LAST
    // lesson circle, so a unit whose lessons were all done had no step rows at all: it collapsed
    // to a header, and its review, its listens and its exam had no door on the path. The block is
    // lifted out of the circle map so the same rows serve the last circle and the expanded header
    // - one copy, so the two can never disagree about what a unit contains.
    const unitSteps = (uId: string) => {
        const gate = stepGate(uId);
        // A row the unit did not have the day it closed, marked where he meets it. The record keeps
        // the closure day, so the card can say when the work he has was finished - the day a row
        // arrived is not stored, and a date the store cannot know is not printed.
        const fresh = new Set(newRows(uId));
        // A unit that is not open is shut at every row, not only at its lesson
        // circles. The words row had no gate at all and the grammar rows started
        // open because stepGate begins with `above = true`, so a learner could
        // walk into a locked unit and work its word list and its first grammar
        // point. A row already done stays open, because the tick is his work.
        const unitShut = unitIsShut(uId);
        const shut = (done: boolean) => unitShut && !done;
        const doneHere = (k: string, storeDone: boolean) => rowDone(p.closed, uId, k, storeDone);
        return (
                                    <div className="fm-unitsteps">
                                        {/* A unit whose points all moved away keeps its words, its dialogue and
                                            its exam, and nothing about grammar - so the heading must not promise
                                            grammar it does not have. */}
                                        <p className="fm-stepgroup">{unitGrammar(uId).length ? 'قواعد الوحدة' : 'خطوات الوحدة'}</p>
                                        {/* A row he has finished must look finished: the words row
                                            carries the same tick as the rest once every word of
                                            the unit has been heard. */}
                                        <button
                                            type="button"
                                            className={'fm-step' + (wordsDone(uId) ? ' fm-step-done' : '') + (shut(wordsDone(uId)) ? ' fm-step-off' : '')}
                                            data-row="words"
                                            data-unit={uId}
                                            disabled={shut(wordsDone(uId))}
                                            onClick={() => { rememberPlace(); setWordsUnit(uId); }}
                                        >
                                            {wordsDone(uId) ? <Icon name="check" /> : <Icon name="library" />} كلمات الوحدة
                                            {fresh.has('W:' + uId) && <span className="fm-newtag">جديد</span>}
                                        </button>
                                        {unitGrammar(uId).map((g: any) => {
                                            const stepDone = doneHere(g.id, !!p.steps[g.id]);
                                            return (
                                                <button
                                                    key={g.id}
                                                    type="button"
                                                    className={'fm-step' + (!gate[g.id] || shut(stepDone) ? ' fm-step-off' : '') + (stepDone ? ' fm-step-done' : '')}
                                                    data-row={g.id}
                                                    data-unit={uId}
                                                    disabled={!gate[g.id] || shut(stepDone)}
                                                    onClick={() => setGrammarId(g.id)}
                                                >
                                                    {stepDone ? <Icon name="check" /> : <Icon name="library" />} {g.title_ar}
                                                    {fresh.has(g.id) && <span className="fm-newtag">جديد</span>}
                                                </button>
                                            );
                                        })}
                                        {(() => {
                                            const rDone = doneHere('R:' + uId, !!p.steps['R:' + uId]);
                                            return (
                                                <button
                                                    type="button"
                                                    className={'fm-step' + (!gate['R:' + uId] || shut(rDone) ? ' fm-step-off' : '') + (rDone ? ' fm-step-done' : '')}
                                                    data-row={'review'}
                                                    data-unit={uId}
                                                    disabled={!gate['R:' + uId] || shut(rDone)}
                                                    onClick={() => setReturnUnit(uId)}
                                                >
                                                    {rDone ? <Icon name="check" /> : <Icon name="library" />} مراجعة
                                                    {fresh.has('R:' + uId) && <span className="fm-newtag">جديد</span>}
                                                </button>
                                            );
                                        })()}
                                        {unitTexts(uId).map((dId, tIdx) => {
                                            const tDone = doneHere(convKey(dId), !!p.steps[convKey(dId)]);
                                            const many = unitTexts(uId).length > 1;
                                            return (
                                                <button
                                                    key={dId}
                                                    type="button"
                                                    className={'fm-step' + (!gate[convKey(dId)] || shut(tDone) ? ' fm-step-off' : '') + (tDone ? ' fm-step-done' : '')}
                                                    data-row={convKey(dId)}
                                                    data-unit={uId}
                                                    disabled={!gate[convKey(dId)] || shut(tDone)}
                                                    onClick={() => { setTalkUnit(uId); setTalkDlg(dId); }}
                                                >
                                                    {tDone ? <Icon name="check" /> : <Icon name="headphones" />}
                                                    {many ? ' استماع ' + fmt(tIdx + 1) : ' المحادثة'}
                                                    {fresh.has(convKey(dId)) && <span className="fm-newtag">جديد</span>}
                                                </button>
                                            );
                                        })}
                                        {hasExam(uId) && <button
                                            type="button"
                                            className={'fm-step fm-step-exam' + (!gate['EXAM'] || shut(doneHere('EXAM', examPassed(uId))) ? ' fm-step-off fm-step-exam-off' : '') + (doneHere('EXAM', examPassed(uId)) ? ' fm-step-done' : '')}
                                            data-row="exam"
                                            data-unit={uId}
                                            data-waiting={gate['EXAM'] ? '' : waitingFor(uId)}
                                            disabled={!gate['EXAM'] || shut(doneHere('EXAM', examPassed(uId)))}
                                            onClick={() => setExamUnit(uId)}
                                        >
                                            {doneHere('EXAM', examPassed(uId)) ? <Icon name="check" /> : <Icon name="target" />} امتحان الوحدة
                                            {fresh.has('EXAM') && <span className="fm-newtag">جديد</span>}
                                            {/* A locked exam must look locked and say what opens it:
                                                it was drawn in the exam colour at full strength
                                                while disabled, so it read as a live control. It now
                                                names the row it is waiting for, because «بعد إكمال
                                                خطوات الوحدة» left the learner - and the walker -
                                                guessing which step the app thought was missing. */}
                                            {!gate['EXAM'] && <span className="fm-stepnote">يُفتح بعد: {waitingFor(uId) || 'خطوات الوحدة'}</span>}
                                        </button>}
                                    </div>
        );
    };

    return (
        <AppFrame>
            {saveBanner}
            <div className="fm-app" ref={rev}>
                <LevelBar progress={p} fetching={fetching} onLevel={(lv) => { setWholeBook(false); setShownLevel(lv); }} />
                {(fetching || bankFailed) && (
                    <div className={'fm-bankstrip' + (bankFailed ? ' fm-bankstrip-bad' : '')} role="status">
                        {bankFailed ? (
                            <>
                                <span>تعذّر تحميل مستوى {bankFailed}</span>
                                <button type="button" onClick={() => { setBankFailed(null); setBankTick((n) => n + 1); }}>أعد المحاولة</button>
                            </>
                        ) : (
                            <>
                                <i className="fm-bankdot" />
                                <span>جارٍ تحميل مستوى {fetching}…</span>
                            </>
                        )}
                    </div>
                )}
                <header className="fm-top" data-rev>
                    <ThemeToggle />
                    <div className="fm-pill"><b>{fmt(p.streak)}</b> <Icon name="flame" /></div>
                    <div className="fm-pill"><b>{fmt(p.xp)}</b> <Icon name="gem" /></div>
                    <div className="fm-level">
                        {/* A percentage is the most confident thing on the screen and it
                            is the one thing the app cannot know while a level's bank is
                            still on its way: the strip above already says it is loading,
                            and «B2 · ٠٪» beside it reads as lost work. So the level name
                            stays and the figure waits until there is a figure. */}
                        {fetching ? (
                            <span className="fm-leveltxt fm-leveltxt-wait">{label.level}</span>
                        ) : (
                            <>
                                <span className="fm-leveltxt">{label.level} · <bdi dir="rtl">{fmt(pct)}٪</bdi></span>
                                <Bar pct={pct} />
                            </>
                        )}
                    </div>
                </header>

                {linkPlace ? (
                    <section className="fm-linkcard" data-rev>
                        <p className="fm-linktext">هذا الرابط يحمل تقدّمًا من جهاز آخر. هل تفتحه بدلًا من تقدّمك هنا؟</p>
                        <div className="fm-linkrow">
                            <button
                                type="button"
                                className="fm-linkkeep"
                                onClick={() => {
                                    dropPendingPlace();
                                    setLinkPlace(null);
                                }}
                            >
                                أبقِ تقدّمي
                            </button>
                            <button
                                type="button"
                                className="fm-linkopen"
                                onClick={() => {
                                    commit(applyPendingPlace(p));
                                    setLinkPlace(null);
                                }}
                            >
                                افتح تقدّم الرابط
                            </button>
                        </div>
                    </section>
                ) : null}

                <h1 className="fm-hello" data-rev style={{ '--d': '280ms' } as any}>لنتعلّم الإنجليزية</h1>
                <p className="fm-hellosub" data-rev style={{ '--d': '320ms' } as any}>
                    {/* Two lines about one state, disagreeing: with nothing left open the mission button
                        was disabled and said «لا شيء متبقٍ» while this line above it told the learner to
                        continue from where he stopped. The line read first is the one that has to be
                        right, so it says the same thing the control does. Ahmed, 31 December. */}
                    {doneCount === 0
                        ? 'ثلاثة دروس اليوم، كل درس ثمانية أسئلة. ابدأ بالأول.'
                        : contTarget.kind === 'none'
                            ? `أتممت ${lessonNounAcc(doneCount)} من ${fmt(pathLessons.length)}. لا شيء متبقٍ.`
                            : `أتممت ${lessonNounAcc(doneCount)} من ${fmt(pathLessons.length)}. تابع من حيث توقفت.`}
                </p>

                <StartDay start={p.start || ''} onSet={(d) => commit({ ...p, start: d })} />

                <section className="fm-mission" data-rev style={{ '--d': '360ms' } as any}>
                    <div className="fm-mission-head">
                        <span className="fm-mission-tag">مهمة اليوم</span>
                        <span className="fm-xpchip">+{fmt(MISSION_XP)} <Icon name="gem" /></span>
                    </div>
                    <h2 className="fm-mission-h">{missionDone ? 'أتممت مهمة اليوم' : 'أكمل ' + lessonNounAcc(MISSION_GOAL) + ' اليوم'}</h2>
                    {missionDone && <p className="fm-mission-sub">عد غدًا لمهمة جديدة</p>}
                    <div className="fm-mission-bar"><i style={{ width: missionPct + '%' }} /></div>
                    <div className="fm-mission-foot">
                        <span className="fm-mission-count">{fmt(Math.min(doneToday, MISSION_GOAL))} من {fmt(MISSION_GOAL)}</span>
                        <button type="button" className="fm-mission-btn" onClick={() => goContinue(contTarget)} disabled={contTarget.kind === 'none'}>
                            {contTarget.kind === 'none' ? 'لا شيء متبقٍ' : missionDone ? 'تابع التعلّم' : 'لنبدأ'}
                        </button>
                        {contTarget.kind === 'none' && (
                            <p className="fm-mission-sub" data-continue-none="1">
                                أتممت كل ما هو مفتوح الآن. الوحدة التالية تُفتح عندما تُتمّ هذه.
                            </p>
                        )}
                    </div>
                </section>

                {newWork.length > 0 && (
                    <div className="fm-newline" data-new-work={newWork.length}>
                        <span className="fm-newline-t">
                            في وحدات أتممتها عمل جديد: {fmt(newWork.length)}
                        </span>
                        <button type="button" className="fm-newline-btn" onClick={() => openNewRow(newWork[0])}>
                            افتحه
                        </button>
                    </div>
                )}

                <h2 className="fm-navh">أقسام التطبيق</h2>
                <div className="fm-tools">
                    {TOOLS.map((t, n) => (
                        <button
                            type="button"
                            key={t.go}
                            className="fm-tool"
                            data-rev
                            style={{ '--d': (420 + n * 35) + 'ms' } as any}
                            onClick={() => setScreen(t.go)}
                        >
                            <span><Icon name={t.icon} /></span><small>{t.label}</small>
                        </button>
                    ))}
                </div>

                <section className="fm-due" data-rev style={{ '--d': '380ms' } as any}>
                    <div className="fm-due-info">
                        <span className="fm-due-tag"><Icon name="review" /> مراجعة اليوم</span>
                        <span className="fm-due-n">{dueText(dueS.words, dueS.grammar)}</span>
                    </div>
                    <button type="button" className="fm-due-btn" onClick={() => setScreen('review')}>
                        {dueN > 0 ? 'ابدأ' : 'اعرض'}
                    </button>
                </section>

                <section className="fm-week" data-rev style={{ '--d': '400ms' } as any}>
                    <div className="fm-week-head">
                        <span className="fm-week-streak"><Icon name="flame" /> {streakText(p.streak)}</span>
                        <span>آخر {fmt(7)} أيام</span>
                    </div>
                    <div className="fm-week-row">
                        {week.map((d) => (
                            <div key={d.key} className={'fm-day' + (d.on ? ' fm-day-on' : '') + (d.today ? ' fm-day-today' : '')}>
                                <span>{d.label}</span>
                                <i>{d.on ? <Icon name="check" /> : null}</i>
                            </div>
                        ))}
                    </div>
                </section>

                <UnitList progress={p} />

                <div className="fm-pathhead">
                    <span className="fm-pathh">{pathLevel ? pathLevel : 'كل الكتاب'}</span>
                    {pathLevel && levelPassed(p, pathLevel) && (
                        <span className="fm-dim">نجحت في هذا المستوى</span>
                    )}
                    <div className="fm-pathchips">
                    {pathLevel && levelHasExam(pathLevel) && (
                        <button
                            type="button"
                            className="fm-pathswitch"
                            onClick={() => setLevelExam(pathLevel)}
                        >
                            امتحان المستوى
                        </button>
                    )}
                    <button
                        type="button"
                        className={'fm-pathswitch' + (wholeBook ? ' fm-pathswitch-on' : '')}
                        onClick={() => { setWholeBook(!wholeBook); if (!wholeBook) setShownLevel(null); }}
                    >
                        {wholeBook ? 'مستواي فقط' : 'كل الكتاب'}
                    </button>
                    </div>
                </div>
                <div className="fm-path">
                    {/* While a level's bank is still loading the path is not empty, it is
                        unknown. An empty list that fills in reads as "there is nothing
                        here"; six grey rows read as "it is on its way", which is what is
                        true. */}
                    {fetching && !pathGroups.length && (
                        <div className="fm-skel" aria-hidden="true">
                            {[0, 1, 2, 3, 4, 5].map((k) => (
                                <div key={k} className="fm-skelrow" style={{ '--d': k * 60 + 'ms' } as any}>
                                    <span className="fm-skelcircle" />
                                    <span className="fm-skelbar" />
                                </div>
                            ))}
                        </div>
                    )}
                    {pathGroups.map((g) => {
                        const unitDone = unitFinished(g.items);
                        if (unitDone) {
                            const u = (D.units || []).find((x: any) => x.id === g.unitId) as any;
                            const opened = !!openUnits[g.unitId];
                            // A finished unit is not a summary. It used to draw as a header with a
                            // tick and nothing else, so its review, its listens and its exam sat
                            // behind a header that did not look like a control: a learner who had
                            // just finished the unit's five lessons had no way to know there was
                            // more, and the rows left were the ones that mattered. The header now
                            // carries a chevron and a count of what is left, and opening it puts
                            // the step rows first, directly under the unit's name, with the
                            // finished lesson circles below them: a learner who wants to redo a
                            // lesson keeps that door, and the rows cannot be mistaken for the next
                            // unit's.
                            return (
                                <div key={'done-' + g.unitId} className="fm-unitrow" data-unit={g.unitId} data-rev>
                                    <button
                                        type="button"
                                        className={'fm-unitrow-btn' + (opened ? ' fm-unitrow-btn-open' : '')}
                                        aria-expanded={opened}
                                        onClick={() => setOpenUnits({ ...openUnits, [g.unitId]: !opened })}
                                    >
                                        <span className="fm-unitrow-main">
                                            <span className="fm-unitrow-t">{(u && u.title_ar) || g.unitId}</span>
                                            <span className="fm-unitrow-c">
                                                <Icon name="check" /> {lessonNoun(g.items.length)} · تم
                                            </span>
                                        </span>
                                        <span className="fm-unitrow-what">{(() => {
                                            const fresh = newRows(g.unitId).length;
                                            if (fresh > 0) return 'عمل جديد: ' + fmt(fresh);
                                            return stepsLeftText(stepsLeft(g.unitId));
                                        })()}</span>
                                        {/* The count was the only sign the row opened, and it reads as a label: the
                                            walker pressed the back control instead and left the card, then reported
                                            the unit as unable to show its rows. A finished unit that still has rows
                                            left now says so in words. */}
                                        <span className="fm-unitrow-open">{opened ? 'إخفاء' : 'عرض الخطوات'}</span>
                                        <Icon name="chevron" className={'fm-unitrow-chev' + (opened ? ' fm-unitrow-chev-open' : '')} />
                                    </button>
                                    {opened && (
                                        <>
                                            {unitSteps(g.unitId)}
                                            <div className="fm-unitcircles" data-unit={g.unitId}>
                                                {g.items.map((l, k) => (
                                                    <div key={l.id} className={'fm-node fm-node-' + (k % 4)} data-unit={l.unitId}>
                                                        <button
                                                            type="button"
                                                            className="fm-circle fm-done"
                                                            onClick={() => startLesson(l)}
                                                            aria-label={l.title + ' ' + lessonNoun(1) + ' ' + fmt(l.n)}
                                                        >
                                                            <Icon name="star" />
                                                        </button>
                                                        <div className="fm-nodelabel">تم</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        }
                        return g.items.map((l) => {
                        const i = pathLessons.indexOf(l);
                        const done = !!p.lessons[l.id];
                        const open = unitOpen(l.unitId);
                        // A lesson opens when its unit is open and the lesson before it in
                        // the same unit is done. This used to be a comparison against the
                        // first undone lesson in the whole book, so a unit whose
                        // predecessor was finished still had every lesson locked while an
                        // earlier unit held one undone - a learner could finish unit 1's
                        // rows and its exam and find unit 2 shut. The rule is per unit now.
                        const mine = lessons.filter((x) => x.unitId === l.unitId);
                        const k = mine.indexOf(l);
                        const unlocked = placedPast(l.unitId) || done || (open && (k <= 0 || !!p.lessons[mine[k - 1].id]));
                        const isNext = open && !done && k === mine.findIndex((x) => !p.lessons[x.id]);
                        const uId = l.unitId;
                        // Rows open in the order they are drawn: each one waits for the row
                        // above it, and a step he has already done is never shut. Ahmed's
                        // rule, 27 December, after the list sat locked under a finished row.
                        const unit = D.units.find((u: any) => u.id === l.unitId);
                        const first = i === 0 || pathLessons[i - 1].unitId !== l.unitId;
                        const last = i === pathLessons.length - 1 || pathLessons[i + 1].unitId !== l.unitId;
                        return (
                            <div
                                key={l.id}
                                ref={isNext ? nextNode : undefined}
                                className={'fm-node fm-node-' + (i % 4)}
                                data-unit={l.unitId}
                                data-rev
                                style={{ '--d': Math.min(i, 6) * 55 + 'ms' } as any}
                            >
                                {first && (
                                    <>
                                        <div className="fm-unitlabel">{unit.level === 'B2' ? <><bdi>B2</bdi> · </> : null}{unit.title_ar}</div>
                                        {!open && <p className="fm-unitlock">يُفتح بعد اجتياز امتحان الوحدة السابقة.</p>}
                                    </>
                                )}
                                <button
                                    type="button"
                                    className={'fm-circle' + (done ? ' fm-done' : '') + (isNext ? ' fm-next' : '') + (!unlocked ? ' fm-locked' : '')}
                                    onClick={() => unlocked && startLesson(l)}
                                    disabled={!unlocked}
                                    aria-label={l.title + ' ' + lessonNoun(1) + ' ' + fmt(l.n)}
                                >
                                    {done ? <Icon name="star" /> : unlocked ? fmt(l.n) : <Icon name="lock" />}
                                </button>
                                <div className="fm-nodelabel">{done ? 'تم' : isNext ? 'ابدأ' : 'درس ' + fmt(l.n)}</div>
                                {last && unitSteps(uId)}

                            </div>
                        );
                        });
                    })}
                </div>

                {!persists() && (
                    <p className="fm-dim fm-warn">التقدّم هنا مؤقت في نافذة المعاينة. في التطبيق نفسه يُحفظ على الهاتف.</p>
                )}
                <button
                    type="button"
                    className="fm-aboutlink"
                    onClick={() => {
                        setScreen('progress');
                        // the block sits at the foot of the progress screen; land on it rather than at the top
                        window.setTimeout(() => {
                            const el = document.getElementById('fm-about');
                            if (el) el.scrollIntoView({ block: 'start' });
                        }, 150);
                    }}
                >عن التطبيق</button>
            </div>
        </AppFrame>
    );
}
