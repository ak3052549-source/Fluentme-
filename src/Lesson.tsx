import { useEffect, useMemo, useState } from 'react';
import { D } from './data';
import { WORDS, sameShape } from './types';
import { Icon } from './icons';
import { VOICE_MESSAGE, VoiceState } from './audio';
import { playWordAudio } from './wordAudio';
import { playCue, unlockSound, isMuted, setMuted } from './sfx';
import { Bar } from './motion';
import { acceptedOrders } from './order';
import { distractorAllowed } from './nearSynonyms';
import { fmt, glossPlain } from './ar';
import { sameEnglish, sameGloss } from './meaning';
import { Mixed } from './bidi';
import { lessonCounter } from './lessonQueue';

export { buildLessons, legacyLessons, migrateLessons, type Lesson } from './chunk';
import { buildLessons, type Lesson } from './chunk';

type Ex =
    | { kind: 'mcq'; word: any; options: string[]; answer: number; askEn: boolean }
    | { kind: 'listen'; word: any; options: string[]; answer: number }
    | { kind: 'arrange'; word: any; tokens: string[]; answer: string; accept: string[]; sentenceAr: string }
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
    // Words only. Punctuation used to arrive as its own chip, which made a word-order exercise
    // ask the learner to place a comma as though it were a word - one more thing to get wrong
    // for no learning gain - and the comparison already ignores punctuation (norm strips it).
    return s.replace(/([.,!?])/g, ' ').split(/\s+/).filter(Boolean);
}

export function buildExercises(lesson: Lesson): Ex[] {
    const words = lesson.words.map((id) => D.vocab.find((w: any) => w.id === id));
    const pool = D.vocab.filter((w: any) => w.unit === lesson.unitId && lesson.words.indexOf(w.id) < 0);
    const seed = lesson.n * 137 + 7;
    // A learner choosing between four answers should not be reading a
    // parenthetical, so the options carry the plain gloss and the two options
    // are told apart by the word itself. The prompt and the feedback keep the
    // whole gloss, because that is where the word is being studied.
    const opts = (w: any, askEn: boolean) => {
        const right = askEn ? glossPlain(w.ar) : w.en;
        // Same shape first: three verbs and one noun beside each other lets a
        // learner answer by grammar shape without knowing the word.
        const others = shuffle(sameShape(pool, w, 8, WORDS), seed + w.id.length)
            .filter((x: any) => (askEn ? glossPlain(x.ar) : x.en) !== right)
            // a distractor that means the same as the answer marks a right
            // answer wrong, whichever side of the language it sits on
            .filter((x: any) => (askEn ? !sameGloss(glossPlain(x.ar), right) : !sameEnglish(x.en, right)))
            // Two different glosses can still mean one thing: «deadly» is قاتل and «lethal» is فتّاك, and
            // an item asking which word means قاتل cannot offer both. The pairs are listed by hand in
            // src/nearSynonyms.ts, because no comparison over the tree's own fields finds them.
            .filter((x: any) => distractorAllowed(w.en, x.en));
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
    const arr = (w: any): Ex => ({ kind: 'arrange', word: w, tokens: shuffle(tokens(w.ex_en), seed + w.en.length), answer: w.ex_en, accept: acceptedOrders(w), sentenceAr: w.ex_ar });

    // One item per word, and never the same word twice. pick() used to wrap with
    // `i % words.length`, so a lesson of seven words asked its first word at item 1
    // and again at item 8 - same prompt, same four options, same answer - and the
    // last item was free for anyone who remembered the first. The plan below stops
    // at the word count instead of wrapping, so a short lesson is short rather than
    // repeated.
    const plan: Array<(w: any) => Ex> = [
        (w) => mk(w, true, 'mcq'),
        (w) => mk(w, true, 'listen'),
        (w) => arr(w),
        (w) => ({ kind: 'type', word: w }) as Ex,
        (w) => mk(w, false, 'mcq'),
        (w) => mk(w, true, 'listen'),
        (w) => arr(w),
        (w) => mk(w, true, 'mcq'),
    ];
    return words.slice(0, Math.min(plan.length, words.length)).map((w: any, i: number) => plan[i](w));
}

function norm(s: string) {
    return s.toLowerCase().replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim();
}

export interface RunningLesson {
    order: number[];
    i: number;
    missed: number[];
    right: number;
    asked: number[];
}

export function LessonRun({
    lesson,
    onExit,
    onDone,
    onAnswer,
    resume,
    onProgress,
}: {
    lesson: Lesson;
    onExit: () => void;
    onDone: (correct: number, total: number, returned: string[]) => void;
    onAnswer?: (wordId: string, ok: boolean) => void;
    // A row that is left half-finished resumes where it stopped. The level exam already
    // promises "you can leave at any time and come back to it"; a lesson promised nothing
    // and threw nineteen answered items away on a stray tap (Ahmed, 28 December 2026).
    // What is kept is exactly what the summary is computed from: the queue, the position,
    // the items missed so far, the first-attempt score and which items have been asked.
    resume?: RunningLesson | null;
    onProgress?: (state: RunningLesson) => void;
}) {
    const exs = useMemo(() => buildExercises(lesson), [lesson.id]);
    // Ahmed's rule, 28 December 2026: a lesson completes only when every item has
    // been answered correctly, and the ones he got wrong come back at the end until
    // they are right. So the lesson walks a queue of its own items rather than the
    // list once: a wrong answer appends that item to the queue, and the lesson ends
    // only when the queue runs out with nothing waiting to come back.
    const [order, setOrder] = useState<number[]>(() => (resume && resume.order.length ? resume.order : exs.map((_, k) => k)));
    const [missed, setMissed] = useState<number[]>(() => (resume && resume.missed) || []);
    const [asked, setAsked] = useState<Record<number, boolean>>(() => {
        const out: Record<number, boolean> = {};
        for (const n of (resume && resume.asked) || []) out[n] = true;
        return out;
    });
    const [i, setI] = useState(() => (resume && resume.i ? resume.i : 0));
    const [pick, setPick] = useState<number | null>(null);
    const [typed, setTyped] = useState('');
    const [built, setBuilt] = useState<string[]>([]);
    const [checked, setChecked] = useState(false);
    const [right, setRight] = useState(() => (resume && resume.right) || 0);
    const [mute, setMute] = useState(isMuted());
    const [vstate, setVstate] = useState<VoiceState>('idle');
    const [vmsg, setVmsg] = useState('');

    const ex = exs[order[i]];
    const total = exs.length;          // the lesson's own size, which is what the score is out of
    const steps = order.length;        // what the counter shows: the queue, which can grow
    const counter = lessonCounter(i + 1, steps);

    // Every state change that the summary depends on is written back, so leaving the row
    // and coming back cannot change what the card says at the end.
    useEffect(() => {
        if (!onProgress) return;
        onProgress({ order, i, missed, right, asked: Object.keys(asked).map(Number) });
    }, [order, i, missed, right, asked]);

    // A lesson question about a word plays that word's own recording, the way the
    // words shelf and the استماع rows do. This question type went through speech
    // synthesis, which in a browser plays nothing and then tells the learner their
    // phone has no English voice - a false message about a failure that was ours.
    // The phone's voice stays as the fallback inside playWordAudio, for a word we
    // genuinely have no clip for.
    function playWord(id: string, text: string) {
        setVmsg('');
        playWordAudio(id, text, {
            onState: (s: VoiceState) => {
                setVstate(s);
                if (s === 'blocked' || s === 'novoice') setVmsg(VOICE_MESSAGE[s]);
            },
        });
    }

    const isCorrect = () => {
        if (ex.kind === 'mcq' || ex.kind === 'listen') return pick === ex.answer;
        if (ex.kind === 'arrange') {
            // A sentence can have more than one grammatical order of the same chips. "on the last
            // day allowed" and "on the last allowed day" are the same sentence, and the grader
            // used to take only the authored one - a learner who wrote correct English was marked
            // wrong. An item may name the other orders it accepts; nothing else is accepted.
            const said = norm(built.join(' '));
            return [ex.answer, ...(ex.accept || [])].some((a) => norm(a) === said);
        }
        return norm(typed) === norm(ex.word.en);
    };

    const canCheck =
        (ex.kind === 'mcq' || ex.kind === 'listen') ? pick !== null : ex.kind === 'arrange' ? built.length === ex.tokens.length : typed.trim().length > 0;

    function check() {
        if (!canCheck) return;
        unlockSound();
        setChecked(true);
        const good = isCorrect();
        const item = order[i];
        // The score counts an item right the FIRST time it is asked. The item is marked
        // asked here whichever way it goes, because a repeat answered correctly is not a
        // first-attempt success - that mistake printed ٨ من ٨ on a lesson where four items
        // had come back (28 December 2026).
        if (!asked[item]) {
            setAsked({ ...asked, [item]: true });
            if (good) setRight(right + 1);
        }
        if (!good) {
            if (!missed.includes(item)) setMissed([...missed, item]);
            // The item goes back on the queue now, not at the end of the pass, so the
            // counter's total is the real queue at every moment and cannot read finished
            // while a card is still coming.
            if (!order.slice(i + 1).includes(item)) setOrder([...order, item]);
        }
        if (onAnswer && ex.word && ex.word.id) onAnswer(ex.word.id, good);
        playCue(good ? 'correct' : 'wrong');
    }

    function clearAnswer() {
        setPick(null);
        setTyped('');
        setBuilt([]);
        setChecked(false);
    }

    function next() {
        if (i + 1 < steps) {
            setI(i + 1);
            clearAnswer();
            return;
        }
        // The summary names what came back, so a score below the total is explained on
        // the same screen rather than left as a smaller number.
        onDone(right, total, missed.map((m) => {
            const e: any = exs[m];
            return (e && e.word && e.word.en) || (e && e.prompt) || '';
        }).filter(Boolean));
    }

    // Where this lesson sits, printed under the counter. The screen used to show only "1 / 8":
    // a learner moved to another level could not tell where he had landed.
    const where = (() => {
        const all = buildLessons();
        const mine = all.filter((l) => l.unitId === lesson.unitId);
        const at = mine.findIndex((l) => l.id === lesson.id);
        return { level: String(lesson.unitId).replace(/U\d+$/, ''), n: at + 1, of: mine.length };
    })();

    const ok = checked && isCorrect();

    return (
        <div className="fm-lesson">
            <div className="fm-lessontop">
                <button type="button" className="fm-x" onClick={onExit} aria-label="خروج"><Icon name="cross" /></button>
                {/* One value, both numbers: the position and the total come from the same
                    queue, so the screen cannot print a position past its own total. */}
                <Bar pct={counter.pct} />
                <span className="fm-count">{fmt(counter.pos)} / {fmt(counter.len)}</span>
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
            <p className="fm-lessonwhere">{where.level} · {lesson.title} · الدرس {fmt(where.n)} من {fmt(where.of)}</p>

            <div className="fm-stage" key={i}>
                {ex.kind === 'mcq' && (
                    <>
                        <p className="fm-ask">اختر المعنى</p>
                        <button type="button" className="fm-bigword" onClick={() => playWord(ex.word.id, ex.word.en)}>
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
                        <button type="button" className={'fm-playbtn' + (vstate === 'speaking' ? ' fm-playing' : '')} onClick={() => playWord(ex.word.id, ex.word.en)}>
                            {vstate === 'speaking' ? <Icon name="playing" /> : <Icon name="speaker" />}
                        </button>
                        <button type="button" className="fm-slow" onClick={() => playWord(ex.word.id, ex.word.en)}>أبطأ</button>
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
                        {/* The prompt is the sentence the learner is asked to build, not the
                            headword's gloss. It used to read ex.word.ar - "يسكن" over
                            "I live near the market with my brother" - so the screen named one
                            verb and asked for a sentence, and the sentence's meaning was
                            nowhere on it. Every ordering item takes the card's ex_ar, which is
                            the full sentence in the app's register. */}
                        <p className="fm-hint">{ex.sentenceAr}</p>
                        {/* English reads left to right, and the page does not. Without dir="ltr"
                            here the chips lay out from the right, so the first chip a learner taps
                            appears at the far right and the row he builds is the mirror of the
                            sentence he is building - the answer was compared in tap order, so a
                            learner who tapped the sentence correctly still failed. The direction
                            belongs on these two rows, not on the Arabic instruction above them. */}
                        <div className="fm-built" dir="ltr">
                            {built.map((t, n) => (
                                <button type="button" key={n} className="fm-chip2" disabled={checked} onClick={() => setBuilt(built.filter((_, k) => k !== n))}>
                                    {t}
                                </button>
                            ))}
                        </div>
                        <div className="fm-bank" dir="ltr">
                            {(() => {
                                // A chip that has been placed leaves the pool, so what is left is
                                // visible. Counting copies, because a sentence can repeat a word.
                                const left: Record<string, number> = {};
                                for (const t of ex.tokens) left[t] = (left[t] || 0) + 1;
                                for (const t of built) left[t] = (left[t] || 0) - 1;
                                const shown: Record<string, number> = {};
                                return ex.tokens.map((t, n) => {
                                    shown[t] = (shown[t] || 0) + 1;
                                    if (shown[t] > (left[t] || 0)) return null;
                                    return (
                                        <button
                                            type="button"
                                            key={n}
                                            className="fm-chip2 fm-chip-bank"
                                            disabled={checked}
                                            onClick={() => setBuilt([...built, t])}
                                        >
                                            {t}
                                        </button>
                                    );
                                });
                            })()}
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
                    <button type="button" className="fm-spk2" onClick={() => playWord(ex.word.id, ex.word.en)}><Icon name="speaker" /> اسمعها</button>
                </div>
            )}

            <div className="fm-foot">
                {!checked ? (
                    <button type="button" className={'fm-cta' + (canCheck ? '' : ' fm-cta-off')} disabled={!canCheck} onClick={check}>
                        تحقق
                    </button>
                ) : (
                    <button type="button" className="fm-cta" onClick={next}>
                        {i + 1 >= steps ? 'أنهِ الدرس' : 'متابعة'}
                    </button>
                )}
            </div>
        </div>
    );
}
