// The conversation step of a unit: the unit's dialogue, then its three listening
// questions. Opening the page is not finishing it, so the step is done only when
// two of the three are right. The transcript stays hidden until the questions
// are answered, the same way the listening screen treats it.
import React, { useRef, useState } from 'react';
import { D } from './data';
import { Icon } from './icons';
import { fmt } from './ar';
import { LISTEN_QUESTIONS, LQ } from './listening';
import { DLG_AUDIO } from './listenAudio';

export function UnitTalk({
    dialogueId,
    unitTitle,
    onExit,
    onPass,
}: {
    dialogueId: string;
    unitTitle: string;
    onExit: () => void;
    onPass: () => void;
}) {
    const d = (D.dialogues || []).find((x: any) => x.id === dialogueId);
    const all: LQ[] = LISTEN_QUESTIONS[dialogueId] || [];
    const total = all.length;
    const need = Math.max(2, Math.ceil(total * 0.6));

    const [i, setI] = useState(0);
    const [pick, setPick] = useState<number | null>(null);
    const [checked, setChecked] = useState(false);
    const [score, setScore] = useState(0);
    const [done, setDone] = useState(false);
    const [tries, setTries] = useState(0);
    const audio = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);

    const head = (
        <div className="fm-screentop">
            <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
            <h2 className="fm-screenh">{unitTitle}</h2>
        </div>
    );

    function play() {
        const a = audio.current;
        if (!a) return;
        a.currentTime = 0;
        a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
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
        const passed = score >= need;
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
                    <div className="fm-lines">
                        {(d.lines || []).map((ln: any, n: number) => (
                            <div key={n} className="fm-line">
                                <span className="fm-who">{ln.who}</span>
                                <div>
                                    <p className="fm-en" dir="ltr">{ln.en}</p>
                                    <p className="fm-dim fm-small">{ln.ar}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    const q = all[i];
    return (
        <div className="fm-screen">
            {head}
            <div className="fm-body">
                {i === 0 && !checked && (
                    <div className="fm-bigcard">
                        <p className="fm-ask">{d.title_ar}</p>
                        <p className="fm-dim fm-small">{d.scene_ar}</p>
                        <button type="button" className="fm-cta" onClick={play}>
                            {playing ? 'استمع مرة أخرى' : 'استمع'}
                        </button>
                        {DLG_AUDIO[dialogueId] && (
                            <audio ref={audio} src={DLG_AUDIO[dialogueId]} onEnded={() => setPlaying(false)} />
                        )}
                    </div>
                )}
                <p className="fm-ask fm-dim">{fmt(i + 1)} من {fmt(total)}</p>
                <p className="fm-ask" dir="ltr">{q.q}</p>
                {q.options.map((o, n) => (
                    <button
                        type="button"
                        key={n}
                        disabled={checked}
                        className={'fm-choice fm-ar' + (checked && n === q.answer ? ' fm-ok' : '') + (checked && n === pick && n !== q.answer ? ' fm-no' : '')}
                        onClick={() => setPick(n)}
                    >
                        {o}
                        {checked && n === q.answer && <span className="fm-mark"><Icon name="check" /></span>}
                        {checked && n === pick && n !== q.answer && <span className="fm-mark"><Icon name="cross" /></span>}
                    </button>
                ))}
                {checked && <div className="fm-bigcard"><p className="fm-why">{q.why}</p></div>}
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
                            if (pick === q.answer) setScore(score + 1);
                        }}
                    >
                        تحقّق
                    </button>
                )}
            </div>
        </div>
    );
}
