// A unit exam: ten items that draw on what the unit taught. Six word items come
// from the unit's own words, and four grammar items come from that unit's
// grammar points, taken from the point exercises themselves so the exam never
// tests something the unit did not teach. Seven of ten passes the unit.
import React, { useState } from 'react';
import { D } from './data';
import { Icon } from './icons';
import { fmt } from './ar';
import { WORDS } from './types';

type Item = {
    kind: 'word' | 'grammar';
    prompt: string;
    promptAr?: string;
    options: string[];
    answer: number;
    why: string;
    en?: boolean;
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

function buildItems(unitId: string): Item[] {
    const unitWords = WORDS.filter((w: any) => w.unit === unitId);
    const pool = unitWords.filter((w: any) => w.en && w.ar);
    const wordItems: Item[] = [];
    const picked = shuffle(pool).slice(0, 6);
    for (const w of picked) {
        const wrong = shuffle(pool.filter((x: any) => x.id !== w.id)).slice(0, 3).map((x: any) => x.ar);
        if (wrong.length < 3) break;
        const options = shuffle([w.ar, ...wrong]);
        wordItems.push({
            kind: 'word',
            prompt: w.en,
            en: true,
            options,
            answer: options.indexOf(w.ar),
            why: w.en + ' = ' + w.ar + '.',
        });
    }
    const points = (D.grammar || []).filter((g: any) => g.unit === unitId && g.exercises);
    const grammarItems: Item[] = [];
    const usable = (ex: any) => ex.kind === 'choice' || ex.kind === 'answer' || ex.kind === 'say';
    let round = 0;
    while (grammarItems.length < 4 && round < 6) {
        for (const g of points) {
            const ex = (g.exercises || []).filter(usable)[round];
            if (ex) {
                grammarItems.push({
                    kind: 'grammar',
                    prompt: ex.kind === 'say' ? ex.prompt_ar : ex.q,
                    promptAr: g.title_ar,
                    en: ex.kind !== 'say',
                    options: ex.options,
                    answer: ex.answer,
                    why: ex.why,
                });
            }
            if (grammarItems.length >= 4) break;
        }
        round += 1;
    }
    return wordItems.concat(grammarItems).slice(0, 10);
}

export function UnitExam({
    unitId,
    onExit,
    onDone,
}: {
    unitId: string;
    onExit: () => void;
    onDone: (passed: boolean, score: number, total: number) => void;
}) {
    const unit = (D.units || []).find((u: any) => u.id === unitId);
    const [items] = useState<Item[]>(() => buildItems(unitId));
    const [i, setI] = useState(0);
    const [pick, setPick] = useState<number | null>(null);
    const [checked, setChecked] = useState(false);
    const [score, setScore] = useState(0);
    const [done, setDone] = useState(false);
    const total = items.length;

    const head = (
        <div className="fm-screentop">
            <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
            <h2 className="fm-screenh">امتحان {unit ? unit.title_ar : ''}</h2>
        </div>
    );

    if (done) {
        const passed = score >= Math.ceil(total * 0.7);
        return (
            <div className="fm-screen fm-fill">
                {head}
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <div className="fm-big" style={{ color: passed ? 'var(--sage)' : 'var(--clay)' }}><Icon name={passed ? 'star' : 'compass'} /></div>
                        <h2 className="fm-bigh">{fmt(score)} من {fmt(total)}</h2>
                        <p className="fm-dim">{passed ? 'أتممت الوحدة.' : 'الوحدة تحتاج جولة أخرى. راجع كلماتها وقواعدها ثم أعد الامتحان.'}</p>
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
    return (
        <div className="fm-screen">
            {head}
            <div className="fm-body">
                <p className="fm-ask fm-dim">{fmt(i + 1)} من {fmt(total)}</p>
                {it.promptAr && <p className="fm-ask fm-small">{it.promptAr}</p>}
                <p className={'fm-ask' + (it.en ? ' fm-en' : '')} dir={it.en ? 'ltr' : undefined}>{it.prompt}</p>
                {it.options.map((o, n) => (
                    <button
                        type="button"
                        key={n}
                        disabled={checked}
                        className={'fm-choice' + (it.en ? ' fm-en' : ' fm-ar') + (checked && n === it.answer ? ' fm-ok' : '') + (checked && n === pick && n !== it.answer ? ' fm-no' : '')}
                        onClick={() => setPick(n)}
                    >
                        {o}
                        {checked && n === it.answer && <span className="fm-mark"><Icon name="check" /></span>}
                        {checked && n === pick && n !== it.answer && <span className="fm-mark"><Icon name="cross" /></span>}
                    </button>
                ))}
                {checked && <div className="fm-bigcard"><p className="fm-why">{it.why}</p></div>}
                {checked ? (
                    <button
                        type="button"
                        className="fm-cta"
                        onClick={() => {
                            if (i + 1 >= total) { setDone(true); return; }
                            setI(i + 1); setPick(null); setChecked(false);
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
                            setChecked(true);
                            if (pick === it.answer) setScore(score + 1);
                        }}
                    >
                        تحقّق
                    </button>
                )}
            </div>
        </div>
    );
}
