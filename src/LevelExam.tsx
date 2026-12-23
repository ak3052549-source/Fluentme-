// The level exam: one per level, 40 items, 32 to pass. It asks whether the
// learner has the level, which is a different question from the placement test
// (where should they start, across four skills) and from a unit exam (is this
// unit's work done). The items come from the units' own authored exams, drawn
// so every unit of the level is represented, and the sections follow what the
// level gives: words, grammar, patterns, listening.
import React, { useMemo, useState } from 'react';
import { D } from './data';
import { Icon } from './icons';
import { fmt } from './ar';
import { DLG_AUDIO } from './listenAudio';
import { Mixed } from './bidi';
import { STORED_EXAMS } from './UnitExam';
import { EXAM_UNITS } from './examUnits';
import { UNIT_TEXTS } from './pathmap';
import { A1_LEVEL_EXAM } from './data/a1levelexam';
import { A2_LEVEL_EXAM } from './data/a2levelexam';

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
};

// 40 items: 15 words, 10 grammar, 5 patterns, 10 listening. The split follows
// what a level gives - words are the bulk of every unit, grammar is one point
// per unit, patterns are the sentence-shape work, and listening is a tenth of
// the paper because it is a tenth of the work.
export const QUOTA: Record<Section, number> = { word: 15, grammar: 10, pattern: 5, listen: 10 };
export const PASS_RATE = 0.8;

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

// Every unit of the level contributes, in turn, so a level of 40 units is
// covered once rather than sampled from three units that happen to have items.
// A level whose paper is written as a paper (A1 for now) uses it whole: the
// items were chosen to cover the level, so drawing a subset would throw that
// away. A level assembled from its units' exams goes through the pools below.
export const LEVEL_EXAMS: Record<string, any[]> = {
    A1: A1_LEVEL_EXAM,
    A2: A2_LEVEL_EXAM,
};

export function buildLevelItems(level: string): LevelItem[] {
    const authored = LEVEL_EXAMS[level];
    if (authored) {
        return authored.map((it) => normalise(it, it.unit || level))
            .filter((x): x is LevelItem => !!x);
    }
    const units = ((D.units || []) as any[]).filter((u) => (u.level || 'A1') === level);
    const pools: Record<Section, LevelItem[][]> = { word: [], grammar: [], pattern: [], listen: [] };
    units.forEach((u) => {
        if (!EXAM_UNITS.includes(u.id)) return;
        const stored = STORED_EXAMS[u.id] || [];
        (['word', 'grammar', 'pattern', 'listen'] as Section[]).forEach((k) => {
            const mine = stored.map((it: any) => normalise(it, u.id)).filter((x): x is LevelItem => !!x && x.kind === k);
            if (mine.length) pools[k].push(shuffle(mine));
        });
    });
    const draw = (k: Section): LevelItem[] => {
        const want = QUOTA[k];
        const queues = pools[k].map((q) => q.slice());
        const out: LevelItem[] = [];
        let guard = 0;
        while (out.length < want && guard < 400) {
            guard += 1;
            let took = false;
            for (const q of queues) {
                if (out.length >= want) break;
                const next = q.shift();
                if (next) { out.push(next); took = true; }
            }
            if (!took) break;
        }
        return out;
    };
    // Listening items need a clip; one without audio cannot be listened to.
    const listen = draw('listen').filter((it) => !it.audioId || DLG_AUDIO[it.audioId]);
    return shuffle([...draw('word'), ...draw('grammar'), ...draw('pattern'), ...listen]);
}

export function levelExamAvailable(level: string): boolean {
    const items = buildLevelItems(level);
    return items.length >= Math.round(40 * PASS_RATE);
}

type Props = {
    level: string;
    onExit: () => void;
    onDone: (passed: boolean, score: number, total: number) => void;
    // Review seed only: opens the results screen as a fail, so the screen a
    // learner judges the exam by can be looked at without answering 40 items.
    failSeed?: boolean;
};

export function LevelExam({ level, onExit, onDone, failSeed }: Props) {
    const [items, setItems] = useState<LevelItem[]>(() => buildLevelItems(level));
    const [i, setI] = useState(0);
    const [answers, setAnswers] = useState<(number | null)[]>(() =>
        items.map((it, k) => (failSeed ? (it.answer + 1) % it.options.length : null)));
    const [done, setDone] = useState(!!failSeed);
    const total = items.length;
    const pass = Math.ceil(total * PASS_RATE);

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
        if (i + 1 >= total) setDone(true);
        else setI(i + 1);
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
                            {passed ? 'نجحت في امتحان المستوى. المستوى التالي مفتوح لك.'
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
                    {wrong.length > 0 && (
                        <div className="fm-bigcard">
                            <h3 className="fm-bigh">ما أخطأت فيه</h3>
                            {wrong.map(({ it, k, picked }) => (
                                <div key={k} className="fm-wrongitem">
                                    <p className="fm-dim">{SECTION_AR[it.kind]} · {fmt(k + 1)}</p>
                                    <p className="fm-ptext" dir={it.en ? 'ltr' : undefined}>{it.prompt}</p>
                                    <p className="fm-dim">
                                        إجابتك: {picked === null ? 'لم تجب' : it.options[picked]}
                                    </p>
                                    <p className="fm-good">الصحيح: {it.options[it.answer]}</p>
                                    {it.why ? <p className="fm-dim">{it.why}</p> : null}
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
                    {it.audioId && DLG_AUDIO[it.audioId] && (
                        <button type="button" className="fm-cta fm-cta-sm fm-examaudio"
                            onClick={() => { const a = new Audio(DLG_AUDIO[it.audioId as string]); a.play().catch(() => {}); }}>
                            <Icon name="headphones" /> استمع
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
