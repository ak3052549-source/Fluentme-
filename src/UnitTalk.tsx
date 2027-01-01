// The conversation step of a unit: the unit's dialogue, then its three listening
// questions. Opening the page is not finishing it, so the step is done only when
// two of the three are right. The transcript stays hidden until the questions
// are answered, the same way the listening screen treats it.
import { useEffect, useRef, useState } from 'react';
import { D } from './data';
import { Icon } from './icons';
import { fmt } from './ar';
import { Mixed } from './bidi';
import { orderOptions } from './optorder';
import { LISTEN_QUESTIONS, roleLabel, LQ } from './listening';
import { DLG_AUDIO } from './listenAudio';
import { UNIT_DIALOGUE, UNIT_TEXTS } from './pathmap';
import { TitleText } from './unitTitle';

// A dialogue can hold three voices: the timing file carries the speaker code for
// each line, so the label is looked up per line rather than assumed from an A/B
// split. In a clinic the doctor and the receptionist are different people. The
// lookup itself is roleLabel in listening.ts, shared with the other two screens.

// A right answer counts whether it came first or after «جرّب مرة أخرى»: the check button renders
// only while the item is unchecked, so there is no double count to guard against. Named so the
// behaviour is what a test holds.
function isRight(pick: number | null, od: { ans: number }): boolean {
    return pick === od.ans;
}

// The end card's verdict. One comparison, one name, so the rule has a single home.
function hasPassed(score: number, need: number): boolean {
    return score >= need;
}

export function UnitTalk({
    dialogueId,
    unitTitle,
    onExit,
    onPass,
    onUnavailable,
}: {
    dialogueId: string;
    unitTitle: string;
    onExit: () => void;
    onPass: () => void;
    // A recording the data does not have is not a fault the learner can fix by
    // retrying, so the row marks itself done and stays open to read.
    onUnavailable: () => void;
}) {
    const d = (D.dialogues || []).find((x: any) => x.id === dialogueId);
    // The unit's five patterns, shown on the transcript after the questions, so
    // what he just heard has a shape he can take away and say himself.
    const unitId =
        Object.keys(UNIT_TEXTS).find((k) => UNIT_TEXTS[k].indexOf(dialogueId) >= 0) ||
        Object.keys(UNIT_DIALOGUE).find((k) => UNIT_DIALOGUE[k] === dialogueId) ||
        '';
    const pats = (D.phrases || []).filter((x: any) => x.unit === unitId && !Array.isArray(x.examples));
    const all: LQ[] = LISTEN_QUESTIONS[dialogueId] || [];
    const total = all.length;
    const need = Math.min(total, Math.max(2, Math.ceil(total * 0.6)));

    const [i, setI] = useState(0);
    const [pick, setPick] = useState<number | null>(null);
    const [checked, setChecked] = useState(false);
    // A wrong answer used to say "استمع مرة أخرى ثم جرّب" and then lock the item:
    // the options were disabled and تحقّق was gone. The retry is real now, and a
    // second attempt never earns the point, so the score still means first attempt.
    const [score, setScore] = useState(0);
    const [done, setDone] = useState(false);
    const [tries, setTries] = useState(0);
    const audio = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    // The lesson's listen row is the screen a learner meets eight times a unit,
    // and it had the same dead-button fault the exam had: no clip meant no
    // element, so the press did nothing; a refused play only reset the label.
    const [clipEnded, setClipEnded] = useState(false);
    // A press that produces no sound for a second or two is indistinguishable
    // from a press that did nothing. The bar says the clip is moving and the
    // label says it is still arriving, so a learner on a quiet phone can tell
    // loading from playing from silence.
    const [prog, setProg] = useState(0);
    const [loading, setLoading] = useState(false);
    const [clipErr, setClipErr] = useState<string | null>(null);
    // Two different failures, kept apart on purpose: an id that resolves to
    // nothing is missing from the data and can never play, so the row must not
    // gate the path; an id that resolves and fails to load is transient, and a
    // network blip must never hand out a completed row.
    const noClip = !DLG_AUDIO[dialogueId];
    const marked = useRef(false);
    useEffect(() => {
        if (noClip && !marked.current) {
            marked.current = true;
            onUnavailable();
        }
    }, [noClip]);

    const head = (
        <div className="fm-screentop">
            <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
            <h2 className="fm-screenh"><TitleText text={unitTitle} /></h2>
        </div>
    );

    function play() {
        const src = DLG_AUDIO[dialogueId];
        const a = audio.current;
        if (!src || !a) {
            setClipErr('لا يوجد تسجيل لهذه المحادثة.');
            return;
        }
        setClipErr(null);
        setLoading(true);
        // A press while the clip runs is a stop, not a restart.
        if (!a.paused) {
            a.pause();
            return;
        }
        try {
            if (clipEnded || a.getAttribute('src') !== src) {
                a.src = src;
                a.currentTime = 0;
            }
            const started = a.play();
            if (started && started.catch) {
                started.catch((err: any) => {
                    // A second press interrupts the first: that is the learner
                    // pressing again, not a broken recording.
                    if (err && err.name === 'AbortError') return;
                    setPlaying(false);
                    setLoading(false);
                    setClipErr('تعذّر تشغيل التسجيل على هذا الجهاز.');
                });
            }
        } catch {
            setLoading(false);
            setClipErr('تعذّر تشغيل التسجيل على هذا الجهاز.');
        }
        // A play() that resolves and then never starts is a hang the learner
        // reads as loading. Four seconds is longer than any real start and
        // short enough that the button goes back to a pressable word.
        window.setTimeout(() => {
            const el = audio.current;
            if (el && el.paused) setLoading(false);
        }, 4000);
    }

    if (!d || !total) {
        return (
            <div className="fm-screen fm-fill">
                {head}
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <p className="fm-dim">لا توجد محادثة لهذه الوحدة بعد.</p>
                        <button type="button" className="fm-cta" onClick={onExit}>حسنًا</button>
                    </div>
                </div>
            </div>
        );
    }

    if (done) {
        const passed = hasPassed(score, need);
        return (
            <div className="fm-screen fm-fill">
                {head}
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <div className="fm-big" style={{ color: passed ? 'var(--sage)' : 'var(--clay)' }}>
                            <Icon name={passed ? 'star' : 'compass'} />
                        </div>
                        <h2 className="fm-bigh">{fmt(score)} من {fmt(total)}</h2>
                        <p className="fm-dim">
                            {passed ? 'أتممت المحادثة.' : 'أعد المحادثة مرة أخرى. استمع ثم أجب.'}
                        </p>
                        <button
                            type="button"
                            className="fm-cta"
                            onClick={() => {
                                if (passed) { onPass(); return; }
                                setTries(tries + 1);
                                setI(0); setPick(null); setChecked(false); setScore(0); setDone(false);
                            }}
                        >
                            {passed ? 'تم' : 'أعد المحاولة'}
                        </button>
                    </div>
                    {pats.length > 0 && (
                        <div className="fm-bigcard fm-patterns">
                            <p className="fm-kicker">عبارات هذه الوحدة</p>
                            {pats.map((pt: any) => (
                                <div key={pt.id} className="fm-pat">
                                    <p className="fm-en" dir="ltr"><Mixed text={pt.en} /></p>
                                    <p className="fm-dim fm-small"><Mixed text={pt.ar} /></p>
                                    <p className="fm-patwhen">{pt.when_ar}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    <div className="fm-lines">
                        {(d.lines || []).map((ln: any, n: number) => (
                            <div key={n} className="fm-line">
                                <span className="fm-who">{roleLabel(d.id, ln.who)}</span>
                                <div>
                                    <p className="fm-en" dir="ltr">{ln.en}</p>
                                    <p className="fm-dim fm-small"><Mixed text={ln.ar} /></p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    const q = all[i];
    const od = orderOptions(dialogueId + '#' + i, q.options || [], q.answer);
    return (
        <div className="fm-screen fm-fill">
            {head}
            <div className="fm-body fm-body-top">
                <div className="fm-player">
                    <button type="button" className="fm-cta fm-cta-sm" onClick={play}>
                        {loading && !playing ? 'تحميل…' : playing ? 'إيقاف مؤقت' : clipEnded ? 'استمع مرة أخرى' : 'استمع'}
                    </button>
                    <p className="fm-plabel">{d.title_ar}</p>
                    {/* The element is always mounted so the press has something to
                        talk to: a unit with no recording gets a message instead of
                        a button that silently does nothing. */}
                    <audio
                        ref={audio}
                        src={DLG_AUDIO[dialogueId] || undefined}
                        onPlay={() => { setPlaying(true); setClipEnded(false); setLoading(false); }}
                        onPlaying={() => setLoading(false)}
                        onCanPlay={() => setLoading(false)}
                        onWaiting={() => setLoading(true)}
                        onTimeUpdate={() => {
                            const a = audio.current;
                            if (!a) return;
                            const dur = a.duration;
                            if (dur && isFinite(dur) && dur > 0) setProg(Math.min(1, a.currentTime / dur));
                        }}
                        onPause={() => setPlaying(false)}
                        onEnded={() => { setPlaying(false); setClipEnded(true); setLoading(false); setProg(1); }}
                        onError={() => {
                            const a = audio.current;
                            if (a) a.removeAttribute('src');
                            setPlaying(false);
                            setLoading(false);
                            setProg(0);
                            setClipErr('تعذّر تحميل التسجيل. تحقّق من الاتصال ثم أعد المحاولة.');
                        }}
                    />
                </div>
                {/* The bar tracks the element's own clock, so it moves only when
                    the clip is actually running. */}
                {!noClip && (loading || prog > 0) && (
                    <div
                        role="progressbar"
                        aria-label="تقدّم التسجيل"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.round(prog * 100)}
                        style={{ height: 3, borderRadius: 2, background: 'rgba(42,79,203,.16)', margin: '2px 0 6px', overflow: 'hidden' }}
                    >
                        <div style={{ height: '100%', width: Math.round(prog * 100) + '%', background: 'var(--clay)', transition: 'width .25s linear' }} />
                    </div>
                )}
                {/* Below the pill, not inside it: inside, the message squeezed the
                    dialogue's name to an ellipsis and wrapped to two lines. */}
                {noClip
                    ? <p className="fm-clipwarn"><Icon name="mute" /><span>لا يوجد تسجيل لهذه المحادثة. يمكنك المتابعة.</span></p>
                    : clipErr && <p className="fm-clipwarn"><Icon name="mute" /><span>{clipErr}</span></p>}
                {i === 0 && !checked && (
                    <p className="fm-dim fm-small fm-sceneline">{d.scene_ar}</p>
                )}
                <p className="fm-ask fm-dim">{fmt(i + 1)} / {fmt(total)}</p>
                <div className="fm-prompt">
                    <p className="fm-kicker">اسمع ثم أجب</p>
                    <p className="fm-ptext" dir="ltr"><Mixed text={q.q} /></p>
                    <div className="fm-prule" />
                </div>
                <div className="fm-answers">
                {od.opts.map((o, n) => (
                    <button
                        type="button"
                        key={n}
                        disabled={checked}
                        className={'fm-choice fm-ar'
                            + (checked && pick === od.ans && n === od.ans ? ' fm-ok' : '')
                            + (checked && n === pick && n !== od.ans ? ' fm-no' : '')}
                        onClick={() => setPick(n)}
                    >
                        <Mixed text={o} />
                        {checked && pick === od.ans && n === od.ans && <span className="fm-mark"><Icon name="check" /></span>}
                        {checked && n === pick && n !== od.ans && <span className="fm-mark"><Icon name="cross" /></span>}
                    </button>
                ))}
                </div>
                {/* A wrong answer must not print the sentence he was meant to hear.
                    The reason line is a quote of the transcript in English, so it
                    turned a listening question into a reading question: he could
                    read it and pass the retry without listening at all. Wrong gets
                    the clip again and another try; the quote waits until he has it
                    right, or until the transcript at the end. */}
                {/* The green tick and the reason are for a right answer only. Marking
                    the correct option on a wrong answer taught the answer to a learner
                    who never listened, which is the whole point of the row. */}
                {checked && pick === od.ans && <div className="fm-bigcard"><p className="fm-why"><Mixed text={q.why} /></p></div>}
                {checked && pick !== od.ans && (
                    <div className="fm-bigcard">
                        <p className="fm-why">ليست الإجابة الصحيحة. استمع مرة أخرى ثم جرّب.</p>
                        <button type="button" className="fm-cta fm-cta-sm" onClick={play}>أعد الاستماع</button>
                        <button type="button" className="fm-cta fm-cta-sm" onClick={() => { setChecked(false); setPick(null); }}>جرّب مرة أخرى</button>
                    </div>
                )}
                {checked ? (
                    <button
                        type="button"
                        className="fm-cta"
                        onClick={() => {
                            if (i + 1 >= total) { setDone(true); return; }
                            setI(i + 1); setPick(null); setChecked(false);
                        }}
                    >
                        {i + 1 >= total ? 'أنهِ المحادثة' : 'التالي'}
                    </button>
                ) : (
                    <button
                        type="button"
                        className={'fm-cta' + (pick === null ? ' fm-cta-off' : '')}
                        disabled={pick === null}
                        onClick={() => {
                            setChecked(true);
                            // A right answer counts whether it came first or after «جرّب مرة
                            // أخرى». The `!retry` guard here meant a learner who missed once could
                            // never pass: on a one-question listen the score stayed 0, the end
                            // card said «٠ من ١» and the only way out was to leave the row and
                            // start it again. The check button renders only while the item is
                            // unchecked, so there is no double count to guard against.
                            if (isRight(pick, od)) setScore(score + 1);
                        }}
                    >
                        تحقّق
                    </button>
                )}
            </div>
        </div>
    );
}
