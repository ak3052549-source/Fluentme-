import React, { useMemo, useState } from 'react';
import { D } from './data';
import { sameShape } from './types';
import { Icon } from './icons';
import { speak, VOICE_MESSAGE, VoiceState } from './audio';
import { playCue, unlockSound, isMuted, setMuted } from './sfx';
import { Bar } from './motion';
import { fmt, glossPlain } from './ar';
import { Mixed } from './bidi';

export type Lesson = { id: string; unitId: string; title: string; words: string[]; n: number };

export function buildLessons(): Lesson[] {
    const out: Lesson[] = [];
    let n = 0;
    D.units.forEach((u: any) => {
        const ids: string[] = u.vocab_ids;
        for (let i = 0; i < ids.length; i += 10) {
            const slice = ids.slice(i, i + 10);
            if (slice.length < 4) continue;
            n += 1;
            out.push({
                id: u.id + '-L' + (Math.floor(i / 10) + 1),
                unitId: u.id,
                title: u.title_ar,
                words: slice,
                n,
            });
        }
    });
    return out;
}

type Ex =
    | { kind: 'mcq'; word: any; options: string[]; answer: number; askEn: boolean }
    | { kind: 'listen'; word: any; options: string[]; answer: number }
    | { kind: 'arrange'; word: any; tokens: string[]; answer: string }
    | { kind: 'type'; word: any };

function shuffle<T>(a: T[], seed: number): T[] {
    const arr = a.slice();
    let s = seed;
    for (let i = arr.length - 1; i > 0; i--) {
        s = (s * 9301 + 49297) % 233280;
        const j = Math.floor((s / 233280) * (i + 1));
        const t = arr[i];
        arr[i] = arr[j];
        arr[j] = t;
    }
    return arr;
}

function tokens(s: string): string[] {
    return s.replace(/([.,!?])/g, ' $1 ').split(/\s+/).filter(Boolean);
}

export function buildExercises(lesson: Lesson): Ex[] {
    const words = lesson.words.map((id) => D.vocab.find((w: any) => w.id === id));
    const pool = D.vocab.filter((w: any) => w.unit === lesson.unitId && lesson.words.indexOf(w.id) < 0);
    const seed = lesson.n * 137 + 7;
    const pick = (i: number) => words[i % words.length];
    // A learner choosing between four answers should not be reading a
    // parenthetical, so the options carry the plain gloss and the two options
    // are told apart by the word itself. The prompt and the feedback keep the
    // whole gloss, because that is where the word is being studied.
    const opts = (w: any, askEn: boolean) => {
        const right = askEn ? glossPlain(w.ar) : w.en;
        // Same shape first: three verbs and one noun beside each other lets a
        // learner answer by grammar shape without knowing the word.
        const others = shuffle(sameShape(pool, w, 8), seed + w.id.length).filter((x: any) => (askEn ? glossPlain(x.ar) : x.en) !== right);
        const list = [right];
        for (let k = 0; k < others.length && list.length < 4; k++) {
            const v = askEn ? glossPlain(others[k].ar) : others[k].en;
            if (list.indexOf(v) < 0) list.push(v);
        }
        return shuffle(list, seed + list.length);
    };
    const mk = (w: any, askEn: boolean, kind: 'mcq' | 'listen'): Ex => {
        const o = opts(w, askEn);
        const right = askEn ? glossPlain(w.ar) : w.en;
        return { kind, word: w, options: o, answer: o.indexOf(right), askEn } as Ex;
    };
    const arr = (w: any): Ex => ({ kind: 'arrange', word: w, tokens: shuffle(tokens(w.ex_en), seed + w.en.length), answer: w.ex_en });

    return [
        mk(pick(0), true, 'mcq'),
        mk(pick(1), true, 'listen'),
        arr(pick(2)),
        { kind: 'type', word: pick(3) },
        mk(pick(4), false, 'mcq'),
        mk(pick(5), true, 'listen'),
        arr(pick(6)),
        mk(pick(7), true, 'mcq'),
    ];
}

function norm(s: string) {
    return s.toLowerCase().replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim();
}

export function LessonRun({
    lesson,
    onExit,
    onDone,
    onAnswer,
}: {
    lesson: Lesson;
    onExit: () => void;
    onDone: (correct: number, total: number) => void;
    onAnswer?: (wordId: string, ok: boolean) => void;
}) {
    const exs = useMemo(() => buildExercises(lesson), [lesson.id]);
    const [i, setI] = useState(0);
    const [pick, setPick] = useState<number | null>(null);
    const [typed, setTyped] = useState('');
    const [built, setBuilt] = useState<string[]>([]);
    const [checked, setChecked] = useState(false);
    const [right, setRight] = useState(0);
    const [mute, setMute] = useState(isMuted());
    const [vstate, setVstate] = useState<VoiceState>('idle');
    const [vmsg, setVmsg] = useState('');

    const ex = exs[i];
    const total = exs.length;

    function play(text: string, slow?: boolean) {
        setVmsg('');
        speak(text, {
            rate: slow ? 0.6 : 0.9,
            onState: (s) => {
                setVstate(s);
                if (s === 'blocked' || s === 'novoice') setVmsg(VOICE_MESSAGE[s]);
            },
        });
    }

    const isCorrect = () => {
        if (ex.kind === 'mcq' || ex.kind === 'listen') return pick === ex.answer;
        if (ex.kind === 'arrange') return norm(built.join(' ')) === norm(ex.answer);
        return norm(typed) === norm(ex.word.en);
    };

    const canCheck =
        (ex.kind === 'mcq' || ex.kind === 'listen') ? pick !== null : ex.kind === 'arrange' ? built.length > 0 : typed.trim().length > 0;

    function check() {
        if (!canCheck) return;
        unlockSound();
        setChecked(true);
        const good = isCorrect();
        if (good) setRight(right + 1);
        if (onAnswer && ex.word && ex.word.id) onAnswer(ex.word.id, good);
        playCue(good ? 'correct' : 'wrong');
    }

    function next() {
        if (i + 1 >= total) {
            onDone(right, total);
            return;
        }
        setI(i + 1);
        setPick(null);
        setTyped('');
        setBuilt([]);
        setChecked(false);
    }

    const ok = checked && isCorrect();

    return (
        <div className="fm-lesson">
            <div className="fm-lessontop">
                <button type="button" className="fm-x" onClick={onExit} aria-label="خروج"><Icon name="cross" /></button>
                <Bar pct={Math.round((i / total) * 100)} />
                <span className="fm-count">{fmt(i + 1)}/{fmt(total)}</span>
                <button
                    type="button"
                    className="fm-mute"
                    aria-label={mute ? 'تشغيل الصوت' : 'كتم الصوت'}
                    onClick={() => {
                        const next = !mute;
                        setMuted(next);
                        setMute(next);
                        if (!next) unlockSound();
                    }}
                >
                    {mute ? <Icon name="mute" /> : <Icon name="speaker" />}
                </button>
            </div>

            <div className="fm-stage" key={i}>
                {ex.kind === 'mcq' && (
                    <>
                        <p className="fm-ask">اختر المعنى</p>
                        <button type="button" className="fm-bigword" onClick={() => play(ex.word.en)}>
                            <Mixed text={ex.askEn ? ex.word.en : ex.word.ar} />
                            {ex.askEn && <span className="fm-spk"><Icon name="speaker" /></span>}
                        </button>
                        <div className="fm-opts">
                            {ex.options.map((o, n) => (
                                <button
                                    type="button"
                                    key={n}
                                    disabled={checked}
                                    className={'fm-choice' + (checked && n === ex.answer ? ' fm-ok' : '') + (checked && n === pick && n !== ex.answer ? ' fm-no' : '') + (pick === n && !checked ? ' fm-sel' : '') + (ex.askEn ? ' fm-ar' : ' fm-en')}
                                    onClick={() => setPick(n)}
                                >
                                    <Mixed text={o} />
                                    {checked && n === ex.answer && <span className="fm-mark"><Icon name="check" /></span>}
                                    {checked && n === pick && n !== ex.answer && <span className="fm-mark"><Icon name="cross" /></span>}
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {ex.kind === 'listen' && (
                    <>
                        <p className="fm-ask">اسمع واختر المعنى</p>
                        <button type="button" className={'fm-playbtn' + (vstate === 'speaking' ? ' fm-playing' : '')} onClick={() => play(ex.word.en)}>
                            {vstate === 'speaking' ? <Icon name="playing" /> : <Icon name="speaker" />}
                        </button>
                        <button type="button" className="fm-slow" onClick={() => play(ex.word.en, true)}>أبطأ</button>
                        <div className="fm-opts">
                            {ex.options.map((o, n) => (
                                <button
                                    type="button"
                                    key={n}
                                    disabled={checked}
                                    className={'fm-choice fm-ar' + (checked && n === ex.answer ? ' fm-ok' : '') + (checked && n === pick && n !== ex.answer ? ' fm-no' : '') + (pick === n && !checked ? ' fm-sel' : '')}
                                    onClick={() => setPick(n)}
                                >
                                    <Mixed text={o} />
                                    {checked && n === ex.answer && <span className="fm-mark"><Icon name="check" /></span>}
                                    {checked && n === pick && n !== ex.answer && <span className="fm-mark"><Icon name="cross" /></span>}
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {ex.kind === 'arrange' && (
                    <>
                        <p className="fm-ask">رتّب الكلمات</p>
                        <p className="fm-hint">{ex.word.ar}</p>
                        <div className="fm-built">
                            {built.map((t, n) => (
                                <button type="button" key={n} className="fm-chip2" disabled={checked} onClick={() => setBuilt(built.filter((_, k) => k !== n))}>
                                    {t}
                                </button>
                            ))}
                        </div>
                        <div className="fm-bank">
                            {ex.tokens.map((t, n) => (
                                <button
                                    type="button"
                                    key={n}
                                    className="fm-chip2 fm-chip-bank"
                                    disabled={checked || built.filter((x) => x === t).length >= ex.tokens.filter((x) => x === t).length}
                                    onClick={() => setBuilt([...built, t])}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {ex.kind === 'type' && (
                    <>
                        <p className="fm-ask">اكتب بالإنجليزي</p>
                        <p className="fm-hint">{ex.word.ar}</p>
                        <input
                            className="fm-input fm-en"
                            value={typed}
                            disabled={checked}
                            onChange={(e) => setTyped(e.target.value)}
                            placeholder="type in English"
                            autoCapitalize="none"
                            autoCorrect="off"
                            spellCheck={false}
                        />
                    </>
                )}
            </div>

            {vmsg && <p className="fm-vmsg">{vmsg}</p>}

            {checked && (
                <div className={'fm-fb ' + (ok ? 'fm-fb-ok' : 'fm-fb-no')}>
                    <b>{ok ? <>صحيح <Icon name="check" /></> : 'غير صحيح'}</b>
                    <span className="fm-fb-en">{ex.kind === 'arrange' ? ex.answer : ex.kind === 'type' ? ex.word.en : ex.word.en}</span>
                    <span className="fm-fb-ar">{ex.word.ar}</span>
                    <button type="button" className="fm-spk2" onClick={() => play(ex.word.en)}><Icon name="speaker" /> اسمعها</button>
                </div>
            )}

            <div className="fm-foot">
                {!checked ? (
                    <button type="button" className={'fm-cta' + (canCheck ? '' : ' fm-cta-off')} disabled={!canCheck} onClick={check}>
                        تحقق
                    </button>
                ) : (
                    <button type="button" className="fm-cta" onClick={next}>
                        {i + 1 >= total ? 'أنهِ الدرس' : 'متابعة'}
                    </button>
                )}
            </div>
        </div>
    );
}
