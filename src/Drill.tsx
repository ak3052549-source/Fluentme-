// One A1 unit's word drill: twenty-odd entries played straight through, the
// word in English, its Arabic gloss, the example sentence, then the sentence
// again. The learner presses play and can put the phone down: nothing here
// needs the screen awake, and the screen follows the track by itself so a
// glance shows which word is being said.
import React, { useEffect, useRef, useState } from 'react';
import { D } from './data';
import { Icon } from './icons';
import { fmt } from './ar';
import { Mixed } from './bidi';
import { wordById } from './types';
import { DRILL, drillUrl } from './data/drill';

export function Drill({ unitId, onExit }: { unitId: string; onExit: () => void }) {
    const unit = (D.units || []).find((u: any) => u.id === unitId) || {};
    const drill = DRILL[unitId];
    const entries = drill ? drill.entries : [];
    const words = entries.map((e) => wordById(e.id)).filter(Boolean) as any[];
    const audio = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const [t, setT] = useState(0);
    const [started, setStarted] = useState(false);

    // The entry being heard: the last one whose start is at or before the clock.
    let at = 0;
    for (let i = 0; i < entries.length; i += 1) if (t >= entries[i].start) at = i;
    const word = words[at];
    const next = entries[at + 1];

    useEffect(() => {
        const a = audio.current;
        if (!a) return;
        // The lock screen and the notification show which unit and which word,
        // so the learner can see where they are without unlocking.
        if ('mediaSession' in navigator && word) {
            try {
                navigator.mediaSession.metadata = new window.MediaMetadata({
                    title: word.en,
                    artist: unit.title_ar || unitId,
                    album: 'FluentMe',
                });
                navigator.mediaSession.setActionHandler('play', () => { void a.play(); });
                navigator.mediaSession.setActionHandler('pause', () => a.pause());
                navigator.mediaSession.setActionHandler('nexttrack', () => seekTo(at + 1));
                navigator.mediaSession.setActionHandler('previoustrack', () => seekTo(at - 1));
            } catch (e) {
                /* an older browser simply keeps the default metadata */
            }
        }
    }, [at, word]);

    function seekTo(i: number) {
        const a = audio.current;
        if (!a || !entries.length) return;
        const k = Math.max(0, Math.min(entries.length - 1, i));
        a.currentTime = entries[k].start;
        setT(entries[k].start);
    }

    function toggle() {
        const a = audio.current;
        if (!a) return;
        if (a.paused) {
            void a.play();
            setStarted(true);
        } else {
            a.pause();
        }
    }

    if (!drill) {
        return (
            <div className="fm-screen fm-fill">
                <div className="fm-screentop">
                    <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
                    <h2 className="fm-screenh">{unit.title_ar || 'تدريب الكلمات'}</h2>
                </div>
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <p className="fm-dim">لا يوجد تدريب صوتي لهذه الوحدة بعد.</p>
                        <button type="button" className="fm-cta" onClick={onExit}>حسنًا</button>
                    </div>
                </div>
            </div>
        );
    }

    const pct = drill.duration > 0 ? Math.min(100, Math.round((t / drill.duration) * 100)) : 0;
    const mmss = (s: number) => fmt(Math.floor(s / 60)) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

    return (
        <div className="fm-screen fm-fill">
            <div className="fm-screentop">
                <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
                <h2 className="fm-screenh">تدريب الكلمات · {unit.title_ar || unitId}</h2>
            </div>
            <div className="fm-body">
                <div className="fm-lbar fm-lbar2"><i style={{ width: pct + '%' }} /></div>
                <p className="fm-dim fm-small">
                    {fmt(at + 1)} من {fmt(entries.length)} · {mmss(t)} من {mmss(drill.duration)}
                </p>

                <div className="fm-bigcard fm-center">
                    <p className="fm-kicker">اسمع وردّد</p>
                    <h2 className="fm-bigh fm-en" dir="ltr"><Mixed text={word ? word.en : ''} /></h2>
                    <p className="fm-ask">{word ? word.ar : ''}</p>
                    {word && word.ex_en ? (
                        <p className="fm-dim fm-en fm-small" dir="ltr"><Mixed text={word.ex_en} /></p>
                    ) : null}
                </div>

                <div className="fm-scenecard">
                    <p className="fm-dim fm-small">
                        الكلمة بالإنجليزية، ثم معناها بالعربية، ثم الجملة مرتين، وبينهما وقت للترديد.
                        يمكنك إطفاء الشاشة والتسجيل يكمل.
                    </p>
                </div>

                <div className="fm-grades">
                    <button type="button" className="fm-segbtn" onClick={() => seekTo(at - 1)} aria-label="الكلمة السابقة">السابق</button>
                    <button type="button" className="fm-cta" onClick={toggle} aria-label={playing ? 'إيقاف' : 'تشغيل'}>
                        {playing ? 'إيقاف مؤقت' : started ? 'أكمل' : 'شغّل التدريب'}
                    </button>
                    <button type="button" className="fm-segbtn" onClick={() => seekTo(at + 1)} aria-label="الكلمة التالية">التالي</button>
                </div>

                <button type="button" className="fm-slow fm-drillbtn" onClick={() => seekTo(0)}>من البداية</button>

                {next ? (
                    <p className="fm-dim fm-small fm-center">
                        التالي: <span className="fm-en" dir="ltr"><Mixed text={(words[at + 1] || {}).en || ''} /></span>
                    </p>
                ) : (
                    <p className="fm-dim fm-small fm-center">آخر كلمة في هذا التدريب.</p>
                )}

                <audio
                    ref={audio}
                    src={drillUrl(unitId)}
                    preload="metadata"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onEnded={() => { setPlaying(false); setT(drill.duration); }}
                    onTimeUpdate={(e) => setT((e.target as HTMLAudioElement).currentTime)}
                />
            </div>
        </div>
    );
}
