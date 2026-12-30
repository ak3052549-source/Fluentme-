// A1 comes back before the unit exam, not after it: a revision step that arrives
// after the test is a post-mortem, and before it, it is a warm-up on old ground
// that makes the new ground steadier.
//
// It is practice only. It does not gate the unit and it does not touch the exam
// score: the exam is the wall, and a second wall in front of it teaches people
// to stop opening the app.
//
// It shows one line of reminder naming the point, not the box again. He met the
// point in A1; the whole box a second time is re-teaching under a new name.
import React, { useEffect, useRef, useState } from 'react';
import { D } from './data';
import { Icon } from './icons';
import { fmt } from './ar';
import { Mixed } from './bidi';
import { reviewLabel } from './reviewLabel';

type Item = {
    pointId: string;
    pointTitle: string;
    pointUnit: string;
    prompt: string;
    options: string[];
    answer: number;
    why: string;
};

// The first nine points a learner meets, and the only nine that no exam can ask
// him about, because they carry no unit and no exercises of their own.
const EARLY = ['G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8', 'G9'];

import { orderOptions } from './optorder';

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

// Two points, three items. Early units draw from G1 to G9; later units draw from
// the A1 points whose unit the learner has already finished.
function pickPoints(unitId: string): any[] {
    const ids: string[] = (D.units || []).map((u: any) => u.id);
    const at = ids.indexOf(unitId);
    const grammar: any[] = (D.grammar || []);
    const early = grammar.filter((g: any) => EARLY.indexOf(g.id) >= 0);
    // The unit the learner is in does NOT count. The row is labelled «مراجعة» and it
    // sat right under the unit's own grammar rows, so drawing from the unit he had
    // just finished re-asked the item he answered a minute ago with the options
    // shuffled - repetition, not review, and the walker hit it twice in a row on B2
    // units 27 and 28. The pool is the units before this one.
    const finished = new Set(ids.slice(0, at));
    const done = grammar.filter((g: any) => g.unit && finished.has(g.unit) && (g.exercises || []).length);
    // The early units used to review G1 to G9 whatever the unit was, and those
    // nine points belong to no unit at all - so the first three units reviewed
    // points the learner had not been taught, and never their own. The pool is the
    // points of the units before this one, and G1 to G9 are only the filler for a
    // unit that has fewer than two of its own.
    // The unit's own points are the fallback, not the rule. A review brings back older
    // material whenever there is any; only a unit with nothing before it - A1's first -
    // draws on itself, because there it is the only truthful thing the row can do.
    const own = grammar.filter((g: any) => g.unit === unitId && (g.exercises || []).length);
    const pool = done.length >= 2 ? done : done.concat(own);
    if (pool.length >= 2) return shuffle(pool).slice(0, 2);
    const fallback = shuffle(done.concat(own, early));
    return fallback.slice(0, Math.min(2, fallback.length));
}

// G1 to G9 carry no exercises of their own: their items are the quiz questions
// the point already has, which is what the library tests him on.
function candidates(point: any): any[] {
    const exs = (point.exercises || [])
        .filter((e: any) => e.kind === 'choice' && e.options && e.options.length >= 3)
        .map((e: any) => ({ q: e.q, options: e.options, answer: e.answer, why: e.why || '' }));
    const quiz = ((point.quiz_ids || []) as string[])
        .map((id: string) => ((D as any).quiz || []).find((x: any) => x.id === id))
        .filter(Boolean)
        .filter((x: any) => x.options && x.options.length >= 3)
        .map((x: any) => ({ q: x.prompt, options: x.options, answer: x.answer, why: x.why_ar || '' }));
    return exs.concat(quiz);
}

// Exported so the review's pool can be asserted: which points a review draws
// from is not visible on any screen until the learner has already sat it.
export function buildItems(unitId: string): Item[] {
    const points = pickPoints(unitId);
    const items: Item[] = [];
    // Two items from the first point and one from the second, so a learner who
    // is weak on one point sees it more than once.
    const plan = [points[0], points[0], points[1]];
    const used = new Set<string>();
    for (const pt of plan) {
        if (!pt) continue;
        const choices = candidates(pt).filter((e: any) => !used.has(e.q));
        const ex = choices.length ? shuffle(choices)[0] : undefined;
        if (!ex) continue;
        used.add(ex.q);
        const od = orderOptions(pt.id + '#' + ex.q, ex.options || [], ex.answer);
        items.push({
            pointId: pt.id,
            pointTitle: pt.title_ar || '',
            pointUnit: pt.unit || '',
            prompt: ex.q,
            options: od.opts,
            answer: od.ans,
            why: ex.why || '',
        });
    }
    return items;
}

export function GrammarReturn({ unitId, onExit, onDone, onComplete }: { unitId: string; onExit: () => void; onDone: () => void; onComplete?: () => void }) {
    const [items] = useState<Item[]>(() => buildItems(unitId));
    const [i, setI] = useState(0);
    const [pick, setPick] = useState<number | null>(null);
    const [checked, setChecked] = useState(false);
    const [wrong, setWrong] = useState<string[]>([]);
    const [done, setDone] = useState(false);
    // The row is recorded when the summary appears, not when «تم» is pressed. The summary
    // says «أتممت المراجعة» - a learner who reads that and backs out has finished the work
    // and was leaving the row unrecorded, with the listens behind it still locked. «تم»
    // now only closes the screen and hands on.
    const recorded = useRef(false);
    useEffect(() => {
        if (!done || recorded.current) return;
        recorded.current = true;
        if (onComplete) onComplete();
    }, [done, onComplete]);

    const head = (
        <div className="fm-screentop">
            <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
            {/* The level and unit are the ones the drawn points actually come from.
                A fixed «مراجعة من A1» was true only while the pool was still all A1. */}
            <h2 className="fm-screenh">{reviewLabel(items.map((it) => it.pointUnit), unitId)}</h2>
        </div>
    );

    if (!items.length) {
        return (
            <div className="fm-screen fm-fill">
                {head}
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <p className="fm-dim">لا توجد نقاط مراجعة لهذه الوحدة بعد.</p>
                        <button type="button" className="fm-cta" onClick={onExit}>حسنًا</button>
                    </div>
                </div>
            </div>
        );
    }

    if (done) {
        const weak = Array.from(new Set(wrong));
        const names = items.filter((it) => weak.indexOf(it.pointId) >= 0);
        const first = names[0];
        const unitTitle = first ? ((D.units || []).find((u: any) => u.id === first.pointUnit) || {}).title_ar : '';
        const many = weak.length >= 2;
        return (
            <div className="fm-screen fm-fill">
                {head}
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <div className="fm-big" style={{ color: many ? 'var(--clay)' : 'var(--sage)' }}><Icon name={many ? 'compass' : 'check'} /></div>
                        <h2 className="fm-bigh">{fmt(items.length - wrong.length)} من {fmt(items.length)}</h2>
                        <p className="fm-dim">
                            {many && first
                                ? 'راجع «' + first.pointTitle + '»' + (unitTitle ? ' في وحدة ' + unitTitle : '') + ' قبل الامتحان.'
                                /* The line used to read "الأساس ثابت. الامتحان هو الخطوة التالية." on a
                                   three-item review. Two things were wrong with it: it claimed a
                                   foundation was solid on the strength of three questions, and it named
                                   the unit exam as next when four listening sections come before it. A
                                   review end line says what was just done and nothing it cannot know. */
                                : 'أتممت المراجعة.'}
                        </p>
                        <button type="button" className="fm-cta" onClick={onDone}>تم</button>
                    </div>
                </div>
            </div>
        );
    }

    const it = items[i];
    return (
        <div className="fm-screen fm-fill">
            {head}
            <div className="fm-body">
                <p className="fm-ask fm-dim">{fmt(i + 1)} / {fmt(items.length)}</p>
                <p className="fm-dim fm-small">{it.pointTitle}</p>
                <div className="fm-prompt">
                    <p className="fm-kicker">أكمل</p>
                    <p className="fm-ptext" dir="ltr"><Mixed text={it.prompt} /></p>
                    <div className="fm-prule" />
                </div>
                <div className="fm-answers">
                    {it.options.map((o, n) => (
                        <button
                            type="button"
                            key={n}
                            disabled={checked}
                            className={'fm-choice fm-en' + (checked && n === it.answer ? ' fm-ok' : '') + (checked && n === pick && n !== it.answer ? ' fm-no' : '') + (pick === n && !checked ? ' fm-sel' : '')}
                            onClick={() => setPick(n)}
                        >
                            <Mixed text={o} />
                        </button>
                    ))}
                </div>
                {/* A review item that locks its options and says nothing leaves the
                    learner to guess whether the silence means right or wrong. Grammar
                    rows answer on both outcomes; this row answers on both too. */}
                {checked && (
                    <div className="fm-bigcard">
                        <b>{pick === it.answer ? <>صحيح <Icon name="check" /></> : 'غير صحيح'}</b>
                        {pick !== it.answer && it.why ? <p className="fm-why"><Mixed text={it.why} /></p> : null}
                        {pick !== it.answer ? <p className="fm-dim fm-small"><span dir="rtl">الصحيح:</span> <span className="fm-en" dir="ltr">{it.options[it.answer]}</span></p> : null}
                    </div>
                )}
                {!checked ? (
                    <button
                        type="button"
                        className="fm-cta"
                        disabled={pick === null}
                        onClick={() => setChecked(true)}
                    >
                        تحقّق
                    </button>
                ) : (
                    <button
                        type="button"
                        className="fm-cta"
                        onClick={() => {
                            const nextWrong = pick === it.answer ? wrong : wrong.concat([it.pointId]);
                            if (i + 1 >= items.length) {
                                setWrong(nextWrong);
                                setDone(true);
                            } else {
                                setWrong(nextWrong);
                                setI(i + 1);
                                setPick(null);
                                setChecked(false);
                            }
                        }}
                    >
                        {i + 1 >= items.length ? 'تم' : 'التالي'}
                    </button>
                )}
            </div>
        </div>
    );
}
