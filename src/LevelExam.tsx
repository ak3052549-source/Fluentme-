// The level exam: one paper per level, 80% to pass. The word, pattern and listening
// sections are authored; the grammar section is derived from the points the level's unit
// exams never ask about, so a level with a gap sits a longer paper. It asks whether the
// learner has the level, which is a different question from the placement test
// (where should they start, across four skills) and from a unit exam (is this
// unit's work done). The items come from the units' own authored exams, drawn
// so every unit of the level is represented, and the sections follow what the
// level gives: words, grammar, patterns, listening.
import { useState } from 'react';
import { D } from './data';
import { Icon } from './icons';
import { fmt } from './ar';
import { DLG_AUDIO } from './listenAudio';
import { Mixed } from './bidi';
import { STORED_EXAMS, pickedGrammarPointIds } from './UnitExam';
import { EXAM_UNITS } from './examUnits';
import { UNIT_TEXTS } from './pathmap';
import { A1_LEVEL_EXAM } from './data/a1levelexam';
import { A2_LEVEL_EXAM } from './data/a2levelexam';
import { B1_LEVEL_EXAM } from './data/b1levelexam';

export type Section = 'word' | 'grammar' | 'pattern' | 'listen';

export type LevelItem = {
    kind: Section;
    unit: string;
    prompt: string;
    promptAr?: string;
    options: string[];
    answer: number;
    why: string;
    audioId?: string;
    en?: boolean;
    pointId?: string;
};

// 40 items: 15 words, 10 grammar, 5 patterns, 10 listening. The split follows
// what a level gives - words are the bulk of every unit, grammar is one point
// per unit, patterns are the sentence-shape work, and listening is a tenth of
// the paper because it is a tenth of the work.
export const QUOTA: Record<Section, number> = { word: 15, grammar: 10, pattern: 5, listen: 10 };
// The pass mark lives in src/passmark.ts, with the unit exam's, so the two cannot disagree.
import { PASS_RATE, passCount } from './passmark';
import { SITTING_VERSION } from './examSitting';

export const SECTION_AR: Record<Section, string> = {
    word: 'الكلمات',
    grammar: 'القواعد',
    pattern: 'التراكيب',
    listen: 'الاستماع',
};

function shuffle<T>(a: T[]): T[] {
    const out = a.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = out[i];
        out[i] = out[j];
        out[j] = t;
    }
    return out;
}

function normalise(item: any, unit: string): LevelItem | null {
    const options: string[] = shuffle((item.options || []).map((o: any) => String(o)));
    const key = (item.options || [])[item.answer];
    const at = options.indexOf(String(key));
    const prompt = item.prompt || item.q || '';
    if (!prompt || at < 0 || options.length < 3) return null;
    const kind: Section = (item.kind === 'word' || item.kind === 'grammar'
        || item.kind === 'pattern' || item.kind === 'listen') ? item.kind : 'word';
    // A listening item names its clip by position in the unit's own dialogue
    // list, never by id, so the clip is resolved the same way the unit exam
    // resolves it.
    const texts = UNIT_TEXTS[unit] || [];
    const audioId = item.audioId || (item.listenIndex ? texts[item.listenIndex - 1] : undefined);
    return { kind, unit, prompt, promptAr: item.promptAr, options, answer: at,
             why: item.why || '', audioId, en: item.en };
}

// A level whose paper is written as a paper uses it whole: the items were chosen
// to cover the level, so drawing a subset would throw that away.
export const LEVEL_EXAMS: Record<string, any[]> = {
    A1: A1_LEVEL_EXAM,
    A2: A2_LEVEL_EXAM,
    B1: B1_LEVEL_EXAM,
};

// The draw. Every unit of the level is examined in every sitting: the round-robin
// walks the whole unit list and wraps when there are fewer units than slots, so
// B2's 40 units take one item each and C1's 34 or C2's 24 take one and then a
// second for the units that come round again. Before this the walk went in data
// order and stopped when the section was full, so B2's paper only ever asked
// about U1-U15 and the rest of the level was never examined at all.
// The grammar a unit exam never asks about. A unit samples three items from its points, so a unit
// with seven points leaves four untouched; the level paper is where those are examined, and it
// takes exactly those rather than a fixed ten. That makes "every point a level teaches is examined
// somewhere" structural instead of a thing to hope for.
function uncoveredGrammar(level: string): any[] {
    const units = ((D.units || []) as any[]).filter((u) => (u.level || 'A1') === level).map((u) => u.id);
    const covered = new Set<string>();
    units.forEach((id: string) => pickedGrammarPointIds(id).forEach((g) => covered.add(g)));
    const out: any[] = [];
    ((D.grammar || []) as any[]).forEach((g) => {
        if (!units.includes(g.unit) || covered.has(g.id) || g.reference) return;
        const ex = (g.exercises || []).filter((e: any) => (e.kind === 'choice' || e.kind === 'answer')
            && Array.isArray(e.options) && e.options.length >= 3 && typeof e.answer === 'number')[0];
        if (!ex) return;
        const options: string[] = shuffle(ex.options.map((o: any) => String(o)));
        const key = String(ex.options[ex.answer]);
        const at = options.indexOf(key);
        if (at < 0) return;
        out.push({
            kind: 'grammar', unit: g.unit, pointId: g.id,
            prompt: ex.kind === 'say' ? ex.prompt_ar : ex.q, promptAr: g.title_ar,
            options, answer: at, why: ex.why || '', en: ex.kind !== 'say',
        });
    });
    return out;
}

export function buildLevelItems(level: string): LevelItem[] {
    const authored = LEVEL_EXAMS[level];
    if (authored) {
        const base = authored.map((it) => normalise(it, it.unit || level))
            .filter((x): x is LevelItem => !!x);
        // pointId rides along so a check can prove which points the paper examines; normalise()
        // builds its own item and would drop it otherwise.
        const derived = uncoveredGrammar(level)
            .map((it) => {
                const built = normalise(it, it.unit || level);
                return built ? ({ ...built, pointId: it.pointId } as LevelItem) : null;
            })
            .filter((x): x is LevelItem => !!x);
        if (!derived.length) return base;
        // The paper is forty items whatever the gap is. When a level's units leave fewer points
        // uncovered than the ten a paper asks about, the derived items alone would build a
        // thirty-one item paper - the shape a learner sees and the one the level check records as
        // wrong. The uncovered points come first, because those are the ones nothing else
        // examines, and the rest of the grammar section is the authored items.
        const authoredGrammar = base.filter((it) => it.kind === 'grammar');
        const keep = Math.max(0, QUOTA.grammar - derived.length);
        const grammar = derived.concat(authoredGrammar.slice(0, keep));
        return base.filter((it) => it.kind !== 'grammar').concat(grammar);
    }
    // A level with no written paper still has to examine the points its unit exams leave alone.
    // B2, C1 and C2 had no paper, so their whole paper came from unit exams, and a unit exam
    // samples three points - a unit holding four left one examined nowhere, and the only way to
    // keep the level honest was to choose destinations by counting boxes. The uncovered points
    // are taken first here too, and the pool supplies the rest of the grammar section.
    const derived = uncoveredGrammar(level)
        .map((it) => {
            const built = normalise(it, it.unit || level);
            return built ? ({ ...built, pointId: it.pointId } as LevelItem) : null;
        })
        .filter((x): x is LevelItem => !!x);
    const units = ((D.units || []) as any[]).filter((u) => (u.level || 'A1') === level);
    const pools: Record<Section, Record<string, LevelItem[]>> = { word: {}, grammar: {}, pattern: {}, listen: {} };
    units.forEach((u) => {
        if (!EXAM_UNITS.includes(u.id)) return;
        const stored = STORED_EXAMS[u.id] || [];
        (['word', 'grammar', 'pattern', 'listen'] as Section[]).forEach((k) => {
            const mine = stored.map((it: any) => normalise(it, u.id))
                .filter((x): x is LevelItem => !!x && x.kind === k && (k !== 'listen' || !x.audioId || !!DLG_AUDIO[x.audioId]));
            if (mine.length) pools[k][u.id] = shuffle(mine);
        });
    });

    const budget: Record<Section, number> = { ...QUOTA, grammar: Math.max(0, QUOTA.grammar - derived.length) };
    const out: LevelItem[] = [];
    const used: Record<string, number> = {};
    // A derived item already asks about its own unit, and it takes a slot the pool no longer
    // has. Counting it as that unit's item keeps the paper asking about every unit: without
    // this, the pool has one slot fewer than the level has units and one unit drops out
    // unseen - B2U21 did, the moment B2U37's fourth point was taken into the paper.
    derived.forEach((it) => { if (it.unit) used[it.unit] = (used[it.unit] || 0) + 1; });
    const take = (unitId: string, k: Section): boolean => {
        const pool = pools[k][unitId];
        if (!pool || !pool.length || budget[k] <= 0) return false;
        out.push(pool.shift() as LevelItem);
        budget[k] -= 1;
        used[unitId] = (used[unitId] || 0) + 1;
        return true;
    };

    // The units are shuffled, so a retry changes which unit gets which section and
    // which item of that unit, while the coverage stays the whole level.
    const order = shuffle(units.map((u) => u.id));
    const KINDS: Section[] = ['pattern', 'grammar', 'listen', 'word'];
    // A unit that can supply only one section goes first. The sections are already
    // taken scarcest-budget-first, but a unit with a single kind of item can still
    // lose its only budget to the units that come before it in the shuffle, and then
    // the paper never asks about it at all: B2U39 and C1U28 did exactly that, on a
    // paper that still had forty items. The same rule the sections use among
    // themselves, applied to the units.
    const width = (id: string) => KINDS.filter((k) => (pools[k][id] || []).length > 0).length;
    const first = order.slice().sort((a, b) => width(a) - width(b));
    // One pass over every unit: each takes a section it can supply, preferring the
    // scarcest budget first and starting the preference at a different point per
    // unit, so the sections spread instead of the first units taking the patterns.
    first.forEach((unitId, i) => {
        if (used[unitId]) return;
        const pref = KINDS.map((_, n) => KINDS[(n + i) % KINDS.length]);
        for (const k of pref) {
            if (budget[k] > 0 && take(unitId, k)) return;
        }
    });
    // Whatever is left fills by wrapping the same order, so a level with fewer
    // units than slots gives the second item to the units that come round again.
    let guard = 0;
    while (guard < 400) {
        guard += 1;
        let took = false;
        // A unit nobody has asked about yet comes before a unit asked twice.
        for (const unitId of order.slice().sort((a, b) => (used[a] || 0) - (used[b] || 0))) {
            for (const k of KINDS) {
                if (budget[k] > 0 && take(unitId, k)) { took = true; break; }
            }
            if (Object.values(budget).every((n) => n === 0)) break;
        }
        if (!took || Object.values(budget).every((n) => n === 0)) break;
    }
    return shuffle(out.concat(derived));
}

export function levelExamAvailable(level: string): boolean {
    const items = buildLevelItems(level);
    return items.length >= passCount(40);
}

type Props = {
    level: string;
    onExit: () => void;
    onDone: (passed: boolean, score: number, total: number) => void;
    // Review seed only: opens the results screen as a fail, so the screen a
    // learner judges the exam by can be looked at without answering 40 items.
    failSeed?: boolean;
    // Whether the level after this one is open once this pass is recorded. The
    // pass screen may only promise the next level when the bar really opens it.
    nextOpen?: boolean;
    // How many of the level's units are still open. A paper passed over open units is kept,
    // but it does not open the next level, so the screen says what is missing instead of
    // promising one.
    missing?: number;
    // The paper's own position, written on every pick. The unit exam has kept one since
    // 31 December and the paper did not, so a reload in the middle of forty items threw
    // every answer away, and a pass was written only by «تم» - the X on the same screen
    // left it unsaved. A record here carries the answers themselves, because this paper
    // recomputes its score from them: a position with no answers would resume at item
    // twenty with a score that belongs to nothing.
    resume?: LevelSitting | null;
    onStep?: (at: number, score: number, answers: (number | null)[]) => void;
    onScored?: (passed: boolean, score: number, total: number) => void;
};

export type LevelSitting = { i: number; score: number; answers: (number | null)[]; v?: number; day?: string };

// What a saved paper may claim. Same rule as the unit exam's sittingStart: a record this
// build did not write, or one that could not belong to this paper, is not a position.
function sittingOf(resume: LevelSitting | null | undefined, total: number): { i: number; answers: (number | null)[] } {
    const fresh = { i: 0, answers: new Array(total).fill(null) as (number | null)[] };
    if (!resume || !(total > 0)) return fresh;
    if (Number(resume.v) !== SITTING_VERSION) return fresh;
    const i = Number(resume.i);
    if (!Number.isFinite(i) || i < 0 || i >= total) return fresh;
    const ans = Array.isArray(resume.answers) ? resume.answers : null;
    if (!ans || ans.length !== total) return fresh;
    const score = Number(resume.score);
    if (!Number.isFinite(score) || score < 0 || score > i) return fresh;
    return { i: Math.floor(i), answers: ans.map((a) => (typeof a === 'number' ? a : null)) };
}

export function LevelExam({ level, onExit, onDone, failSeed, nextOpen, missing, resume, onStep, onScored }: Props) {
    const [items, setItems] = useState<LevelItem[]>(() => buildLevelItems(level));
    const [i, setI] = useState(() => (failSeed ? 0 : sittingOf(resume, buildLevelItems(level).length).i));
    const [answers, setAnswers] = useState<(number | null)[]>(() => {
        const built = buildLevelItems(level);
        if (failSeed) return built.map((it) => (it.answer + 1) % it.options.length);
        return sittingOf(resume, built.length).answers;
    });
    const [done, setDone] = useState(!!failSeed);
    const total = items.length;
    const pass = passCount(total);

    const head = (
        <div className="fm-screentop">
            <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
            <h2 className="fm-screenh">امتحان المستوى {level}</h2>
        </div>
    );

    function pick(k: number) {
        if (done) return;
        const next = answers.slice();
        next[i] = k;
        setAnswers(next);
        const sc = items.reduce((n, it, x) => n + (next[x] === it.answer ? 1 : 0), 0);
        // The position is written with the answers, so a reload between two items resumes at
        // the next one with the score it had. On the last item the paper is scored here, and
        // the record is then zeroed by the caller: a finished sitting leaves no position.
        if (onStep) onStep(i + 1, sc, next);
        if (i + 1 >= total) {
            setDone(true);
            if (onScored) onScored(sc >= pass, sc, total);
        } else setI(i + 1);
    }

    if (!total) {
        return (
            <div className="fm-screen fm-fill">{head}
                <div className="fm-body"><div className="fm-bigcard fm-center">
                    <p className="fm-dim">لا يوجد امتحان لهذا المستوى بعد.</p>
                    <button type="button" className="fm-cta" onClick={onExit}>حسنًا</button>
                </div></div>
            </div>
        );
    }

    if (done) {
        const score = items.reduce((n, it, k) => n + (answers[k] === it.answer ? 1 : 0), 0);
        const passed = score >= pass;
        const bySection: Record<string, { right: number; total: number }> = {};
        items.forEach((it, k) => {
            const row = bySection[it.kind] || (bySection[it.kind] = { right: 0, total: 0 });
            row.total += 1;
            if (answers[k] === it.answer) row.right += 1;
        });
        const wrong = items.map((it, k) => ({ it, k, picked: answers[k] }))
            .filter((x) => x.picked !== x.it.answer);
        return (
            <div className="fm-screen fm-fill">{head}
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <div className="fm-big" style={{ color: passed ? 'var(--sage)' : 'var(--clay)' }}>
                            <Icon name={passed ? 'star' : 'compass'} />
                        </div>
                        <h2 className="fm-bigh">{fmt(score)} من {fmt(total)}</h2>
                        <p className="fm-dim">
                            {passed ? (nextOpen ? 'نجحت في امتحان المستوى. المستوى التالي مفتوح لك.'
                                                : (missing && missing > 0
                                                    ? 'نجحت في امتحان المستوى. بقي لك ' + fmt(missing) + ' وحدة قبل أن يُفتح المستوى التالي.'
                                                    : 'نجحت في امتحان المستوى.'))
                                    : 'لم تصل إلى ' + fmt(pass) + ' من ' + fmt(total) + '. راجع ما أخطأت فيه ثم أعد الامتحان.'}
                        </p>
                    </div>
                    <div className="fm-bigcard">
                        {(['word', 'grammar', 'pattern', 'listen'] as Section[]).map((k) => {
                            const row = bySection[k];
                            if (!row) return null;
                            return (
                                <p key={k} className="fm-dim">
                                    {SECTION_AR[k]}: {fmt(row.right)} من {fmt(row.total)}
                                </p>
                            );
                        })}
                    </div>
                    {wrong.length === 0 && (
                        <div className="fm-bigcard">
                            {/* Four section scores and nothing else reads as if nothing
                                happened. One line is enough: the learner who got everything
                                right has nothing to look through, and a card would be a
                                list of nothing. */}
                            <p className="fm-dim">لم تخطئ في أي سؤال.</p>
                        </div>
                    )}
                    {wrong.length > 0 && (
                        <div className="fm-bigcard">
                            <h3 className="fm-bigh">ما أخطأت فيه</h3>
                            {wrong.map(({ it, k, picked }) => (
                                <div key={k} className="fm-wrongitem">
                                    {/* The number is the item's place in the paper, so it is
                                        named as one: a bare number beside a section name reads
                                        as the item's place inside that section. */}
                                    <p className="fm-dim">{SECTION_AR[it.kind]} · سؤال {fmt(k + 1)}</p>
                                    <p className="fm-ptext" dir={it.en ? 'ltr' : undefined}>{it.prompt}</p>
                                    {/* The label is Arabic and the answer is English, so the label
                                        keeps its own direction and the answer takes the direction of
                                        its first strong character. Without that the colon lands on
                                        the far side of the English and «إجابتك:» reads backwards. */}
                                    {/* bdi, not dir="auto" on a span: an isolated run is placed
                                        as one unit after the label in the page's right-to-left flow,
                                        so the label stays on the right with its colon and the English
                                        answer sits to its left. With dir="auto" alone the answer took
                                        the line and pushed the label to the far end. */}
                                    {/* The label sits on its own line and the answer under it. bdi
                                        keeps the bidi right, but a mixed line still splits an
                                        English answer around an Arabic label, and the learner
                                        should never have to change direction mid-sentence to read
                                        one answer. */}
                                    <p className="fm-dim">{'إجابتك:'}</p>
                                    <p className="fm-ptext" dir="auto">{picked === null ? 'لم تجب' : it.options[picked]}</p>
                                    <p className="fm-good">{'الصحيح:'}</p>
                                    <p className="fm-ptext" dir="auto">{it.options[it.answer]}</p>
                                    {/* dir=auto, not a forced ltr: an explanation is usually
                                        an English sentence, and in the page's right-to-left flow
                                        its full stop renders at the left edge and reads as a typo.
                                        auto gives the line the direction of its first strong
                                        character, so English reads left to right and an Arabic
                                        explanation still reads right to left - and an Arabic word
                                        inside an English sentence, like (العمة), stays where the
                                        sentence put it. Isolating each run by hand moved that word
                                        to the end of the line and left the brackets empty. */}
                                    {it.why ? <p className="fm-dim" dir="auto">{it.why}</p> : null}
                                </div>
                            ))}
                        </div>
                    )}
                    <button type="button" className="fm-cta" onClick={() => onDone(passed, score, total)}>تم</button>
                    {!passed && (
                        <button type="button" className="fm-cta fm-cta-sm" onClick={() => {
                            const fresh = buildLevelItems(level);
                            setItems(fresh);
                            setAnswers(fresh.map(() => null));
                            setI(0);
                            setDone(false);
                            if (onStep) onStep(0, 0, fresh.map(() => null));
                        }}>أعد الامتحان</button>
                    )}
                </div>
            </div>
        );
    }

    const it = items[i];
    const kicker = it.kind === 'listen' ? 'اسمع ثم أجب'
        : it.kind === 'word' ? (/\?/.test(it.prompt) ? 'أجب عن السؤال' : 'أكمل')
        : it.kind === 'pattern' ? 'اختر الجملة الصحيحة'
        : 'أكمل';
    return (
        <div className="fm-screen fm-fill fm-exam">
            {head}
            <div className="fm-body">
                <p className="fm-ask fm-dim">{fmt(i + 1)} / {fmt(total)}</p>
                <div className="fm-prompt">
                    <p className="fm-kicker">{kicker}</p>
                    {/* The gap between the icon and the word is the icon's own margin:
                        a space here became part of the button's label (" استمع"), which
                        reads as a typo to a screen reader and to any test reading it. */}
                    {it.audioId && DLG_AUDIO[it.audioId] && (
                        <button type="button" className="fm-cta fm-cta-sm fm-examaudio" aria-label="استمع"
                            onClick={() => { const a = new Audio(DLG_AUDIO[it.audioId as string]); a.play().catch(() => {}); }}>
                            <Icon name="headphones" />استمع
                        </button>
                    )}
                    <p className={'fm-ptext' + (it.en ? ' fm-pillword' : '')} dir={it.en ? 'ltr' : undefined}><Mixed text={it.prompt} /></p>
                </div>
                <div className="fm-opts">
                    {it.options.map((o, k) => {
                        // An English option inside an RTL page renders its full
                        // stop on the left without this: fm-en sets the
                        // direction and isolates the run, and Mixed wraps each
                        // Latin stretch in <bdi> so the punctuation stays where
                        // the sentence put it.
                        const latin = /[A-Za-z]/.test(o);
                        return (
                            <button key={k} type="button"
                                className={'fm-choice' + (latin ? ' fm-en' : ' fm-ar')}
                                dir={latin ? 'ltr' : undefined}
                                onClick={() => pick(k)}>
                                <Mixed text={o} />
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
