// The placement test: 48 items across four skills, four per band per skill, and
// one start level taken from the weakest skill. The items come from the reviewed
// bank (src/data/placementItems.ts) and the app's own reading passages, never
// retyped here. The machinery is in placementTest.ts; this file is the screen.

import React, { useMemo, useRef, useState } from 'react';
import { Icon } from './icons';
import { fmt } from './ar';
import { BANDS, PlacementItem, SKILL_LABEL } from './data/placementItems';
import { READING } from './data/placementReading';
import { Answer, Built, buildTest, Report, scoreTest } from './placementTest';
import { PLACEMENT_AUDIO } from './placementAudio';

function Top({ onExit }: { onExit: () => void }) {
    return (
        <div className="fm-screentop">
            <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
            <h2 className="fm-screenh">اختبار تحديد المستوى</h2>
        </div>
    );
}

// A learner hears each clip at most twice. The count is per item, and the button
// says what is left rather than going quietly dead.
function Clip({ id }: { id: string }) {
    const ref = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const [played, setPlayed] = useState(0);
    const left = 2 - played;
    function toggle() {
        const a = ref.current;
        if (!a) return;
        if (playing) {
            a.pause();
            return;
        }
        if (left <= 0) return;
        a.currentTime = 0;
        const p = a.play();
        if (p && p.catch) p.catch(() => undefined);
    }
    return (
        <div className="fm-clip">
            <audio
                ref={ref}
                src={PLACEMENT_AUDIO[id]}
                preload="auto"
                onPlay={() => {
                    setPlaying(true);
                    setPlayed((n) => n + 1);
                }}
                onEnded={() => setPlaying(false)}
                onPause={() => setPlaying(false)}
            />
            <button type="button" className="fm-clipbtn" onClick={toggle} disabled={left <= 0 && !playing}>
                <Icon name={playing ? 'playing' : 'play'} />
                <span>{playing ? 'يُشغَّل' : played === 0 ? 'استمع' : 'أعد الاستماع'}</span>
            </button>
            <span className="fm-dim fm-small">
                {left > 0 ? 'بقيت ' + fmt(left) + ' من مرتين' : 'انتهت مرات الاستماع'}
            </span>
        </div>
    );
}

function Passage({ id }: { id: string }) {
    const p = READING.find((x) => x.id === id);
    if (!p) return null;
    return (
        <div className="fm-passage">
            <p dir="ltr">{p.text}</p>
        </div>
    );
}

function Result({ report, onDone }: { report: Report; onDone: () => void }) {
    const drivers = report.drivers.map((s) => SKILL_LABEL[s]).join(' و');
    return (
        <div className="fm-screen fm-fill">
            <div className="fm-body">
                <div className="fm-bigcard">
                    <div className="fm-big"><Icon name="compass" /></div>
                    <h2 className="fm-bigh">تبدأ من {report.start}</h2>
                    <p className="fm-dim">
                        {report.drivers.length
                            ? 'المستوى الذي تبدأ منه هو أضعف مهارة عندك: ' + drivers + '.'
                            : 'أربع مهارات، ووصلت إلى أعلى مستوى في كل واحدة.'}
                    </p>
                    <div className="fm-plrows">
                        {report.skills.map((s) => (
                            <div className="fm-plrow" key={s.skill}>
                                <span className="fm-plskill">{SKILL_LABEL[s.skill]}</span>
                                <span className="fm-plpips">
                                    {s.bands.map((b, bi) => {
                                        // A band above a failed band is not reached, whatever
                                        // the learner scored in it: the pips show the road
                                        // walked, not the raw marks.
                                        const reached = s.bands.slice(0, bi + 1).every((x) => x.passed);
                                        return (
                                            <i key={b.band} className={'fm-pip' + (reached ? ' fm-pipon' : '')} title={fmt(b.right) + ' من ' + fmt(b.total)}>
                                                {b.band}
                                            </i>
                                        );
                                    })}
                                </span>
                                <b className="fm-pllevel">
                                    {s.level}
                                    {!s.passed && <span className="fm-plno">لم تُجتَز</span>}
                                </b>
                            </div>
                        ))}
                    </div>
                    <p className="fm-dim fm-small">
                        المستويات التي دون مستواك فُتحت في المسار. يمكنك إعادة الاختبار في أي وقت من «مستواي».
                    </p>
                    <button type="button" className="fm-cta" onClick={onDone}>ابدأ من هنا</button>
                </div>
            </div>
        </div>
    );
}

// Screenshot builds open the test part-way through and open the result with a
// fixed answer plan. The prop is undefined in the app that ships, and devseed
// only hands it over when its own SEED_ON switch is flipped in a throwaway build.
export type PlacementSeed = { index?: number; plan?: Record<string, number[]> };

export function Placement({ onExit, onResult, seed }: { onExit: () => void; onResult: (level: string) => void; seed?: PlacementSeed }) {
    const [items] = useState<Built[]>(() => buildTest());
    const [idx, setIdx] = useState(seed && seed.index !== undefined ? seed.index : 0);
    const [answers, setAnswers] = useState<Answer[]>([]);
    const [report, setReport] = useState<Report | null>(() => {
        if (!seed || !seed.plan) return null;
        const out: Answer[] = [];
        for (const b of items) {
            const per = seed.plan[b.item.skill] || [];
            const bandIdx = BANDS.indexOf(b.item.band);
            const right = per[bandIdx] === undefined ? 4 : per[bandIdx];
            const n = items.filter((x) => x.item.skill === b.item.skill && x.item.band === b.item.band).indexOf(b);
            out.push({ item: b.item, correct: n < right });
        }
        return scoreTest(out);
    });
    const [started, setStarted] = useState(!!(seed && seed.index !== undefined));
    const total = items.length;
    const cur = items[Math.min(idx, total - 1)];

    function pick(n: number) {
        const next = answers.concat([{ item: cur.item, correct: n === cur.answer }]);
        setAnswers(next);
        if (idx + 1 >= total) {
            setReport(scoreTest(next));
            return;
        }
        setIdx(idx + 1);
    }

    if (report) return <Result report={report} onDone={() => onResult(report.start)} />;

    if (!started) {
        return (
            <div className="fm-screen fm-fill">
                <Top onExit={onExit} />
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <div className="fm-big"><Icon name="compass" /></div>
                        <h2 className="fm-bigh">أين تبدأ؟</h2>
                        <p className="fm-dim">
                            {fmt(total)} سؤالًا في أربع مهارات: المفردات والقواعد والاستماع والقراءة. نحو ثماني عشرة دقيقة.
                        </p>
                        <p className="fm-dim fm-small">
                            لا تظهر الإجابة الصحيحة أثناء الاختبار، ولا يمكن الرجوع إلى سؤال سابق. في الاستماع تسمع المقطع مرتين على الأكثر.
                        </p>
                        <button type="button" className="fm-cta" onClick={() => setStarted(true)}>ابدأ الاختبار</button>
                        <button type="button" className="fm-skip" onClick={onExit}>اتركها لاحقًا</button>
                    </div>
                </div>
            </div>
        );
    }

    const item: PlacementItem = cur.item;
    return (
        <div className="fm-screen fm-fill">
            <Top onExit={onExit} />
            <div className="fm-lbar fm-lbar2"><i style={{ width: Math.round((idx / total) * 100) + '%' }} /></div>
            <div className="fm-body">
                <div className="fm-quizhead">
                    <span className="fm-tag2">{SKILL_LABEL[item.skill]}</span>
                    <span className="fm-dim">سؤال {fmt(idx + 1)} من {fmt(total)}</span>
                </div>
                {item.clip && <Clip id={item.clip} />}
                {item.passageId && <Passage id={item.passageId} />}
                <div className="fm-scenecard">
                    <p className="fm-qtext fm-en">{item.prompt}</p>
                </div>
                {cur.options.map((o, n) => (
                    <button type="button" key={n} className={'fm-choice' + (item.skill === 'vocabulary' || item.skill === 'grammar' ? ' fm-en' : ' fm-en')} onClick={() => pick(n)}>
                        {o}
                    </button>
                ))}
            </div>
            <div className="fm-footarea">
                <button type="button" className="fm-skip" onClick={onExit}>اتركها لاحقًا</button>
            </div>
        </div>
    );
}
