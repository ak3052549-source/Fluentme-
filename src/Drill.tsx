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
import { DRILL, drillUrl, MARATHONS, marathonUrl } from './data/drill';
import { LISTEN_ROLES } from './listening';
import { TitleText } from './unitTitle';

// Two digits, in the app's own numerals, so a clock never mixes Arabic-Indic
// minutes with Latin seconds.
function pad2(n: number): string {
    const s = fmt(n);
    return s.length < 2 ? '٠' + s : s;
}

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
                    <h2 className="fm-screenh"><TitleText text={unit.title_ar || 'تدريب الكلمات'} /></h2>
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
    const mmss = (s: number) => fmt(Math.floor(s / 60)) + ':' + pad2(Math.floor(s % 60));

    return (
        <div className="fm-screen fm-fill">
            <div className="fm-screentop">
                <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
                <div className="fm-screentop-txt">
                    <p className="fm-kicker">تدريب الكلمات</p>
                    <h2 className="fm-screenh"><TitleText text={unit.title_ar || unitId} /></h2>
                </div>
            </div>
            <div className="fm-body">
                <div className="fm-lbar fm-lbar2"><i style={{ width: pct + '%' }} /></div>
                <p className="fm-dim fm-small">
                    {fmt(at + 1)} من {fmt(entries.length)} · {mmss(t)} من {mmss(drill.duration)}
                </p>

                <div className="fm-bigcard fm-center fm-focus">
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

// The marathon walks the course one unit at a time: that unit's conversation,
// three seconds, then that unit's drill, then the next unit. The screen says
// which half of the unit is playing. In the drill it shows the word; in the
// conversation there is no single word, so it shows the line and who is
// speaking, which is the most it can honestly say about a scene.
export function Marathon({ onExit, level = 'A1' }: { onExit: () => void; level?: 'A1' | 'A2' | 'B1' }) {
    const [lvl, setLvl] = useState<'A1' | 'A2' | 'B1'>(level);
    const MARATHON = MARATHONS[lvl];
    const audio = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const [started, setStarted] = useState(false);
    const [t, setT] = useState(0);

    let ui = 0;
    for (let i = 0; i < MARATHON.units.length; i += 1) if (t >= MARATHON.units[i].start) ui = i;
    const u = MARATHON.units[ui];
    const talk = u ? (u.parts.find((p: any) => p.kind === 'talk') as any) : null;
    const drillPart = u ? (u.parts.find((p: any) => p.kind === 'drill') as any) : null;
    const inTalk = !!(talk && t < talk.start + talk.duration);
    const part = inTalk ? talk : drillPart;

    let at = 0;
    if (part) {
        const starts = part.kind === 'talk' ? part.lines.map((l: any) => l.start) : part.entries.map((e: any) => e.start);
        for (let i = 0; i < starts.length; i += 1) if (t >= starts[i]) at = i;
    }
    const word = !inTalk && drillPart ? wordById(drillPart.entries[at] ? drillPart.entries[at].id : '') : null;
    const unitTitle = u ? ((D.units || []).find((x: any) => x.id === u.unit) || {}).title_ar || u.unit : '';
    const roles: any = talk ? LISTEN_ROLES[talk.dialogue] || {} : {};
    // Which speaker is talking comes from the app's own dialogue, not from the
    // timing file: some timing files carry the line number in `who` instead of
    // the speaker, and a marathon that labelled every line with the first voice
    // was the visible result.
    const dlgSrc = talk ? ((D.dialogues || []).find((d: any) => d.id === talk.dialogue) || {}).lines || [] : [];
    const whoAt = (dlgSrc[at] && dlgSrc[at].who) || (talk && talk.lines[at] ? talk.lines[at].who : '');
    const speaker = talk && talk.lines[at] ? (whoAt === 'B' ? roles.b || 'B' : roles.a || 'A') : '';
    const dlgTitle = talk ? ((D.dialogues || []).find((d: any) => d.id === talk.dialogue) || {}).title_ar || '' : '';

    useEffect(() => {
        if (!('mediaSession' in navigator)) return;
        try {
            navigator.mediaSession.metadata = new window.MediaMetadata({
                title: inTalk ? (dlgTitle || 'حوار') : (word ? word.en : unitTitle),
                artist: unitTitle,
                album: 'FluentMe · الماراثون',
            });
        } catch (e) { /* older browser keeps the default */ }
    }, [inTalk, word, unitTitle, dlgTitle]);

    function seekUnit(k: number) {
        const a = audio.current;
        if (!a) return;
        const j = Math.max(0, Math.min(MARATHON.units.length - 1, k));
        a.currentTime = MARATHON.units[j].start;
        setT(MARATHON.units[j].start);
    }

    function toggle() {
        const a = audio.current;
        if (!a) return;
        if (a.paused) { void a.play(); setStarted(true); } else a.pause();
    }

    const pct = MARATHON.duration > 0 ? Math.min(100, Math.round((t / MARATHON.duration) * 100)) : 0;
    const mmss = (x: number) => fmt(Math.floor(x / 60)) + ':' + pad2(Math.floor(x % 60));

    return (
        <div className="fm-screen fm-fill">
            <div className="fm-screentop">
                <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
                <h2 className="fm-screenh">الماراثون · الوحدة {fmt(ui + 1)} من {fmt(MARATHON.units.length)}</h2>
            </div>
            <div className="fm-grades">
                {(['A1', 'A2', 'B1'] as const).map((k) => (
                    <button
                        key={k}
                        type="button"
                        className={'fm-segbtn' + (lvl === k ? ' fm-segbtn-on' : '')}
                        onClick={() => {
                            const a = audio.current;
                            if (a) a.pause();
                            setLvl(k);
                            setT(0);
                            setPlaying(false);
                        }}
                    >
                        {'مستوى ' + k}
                    </button>
                ))}
            </div>
            <div className="fm-body">
                <div className="fm-lbar fm-lbar2"><i style={{ width: pct + '%' }} /></div>
                <p className="fm-dim fm-small">
                    {mmss(t)} من {mmss(MARATHON.duration)} · {unitTitle} · {inTalk ? 'الحوار' : 'التدريب'}
                </p>

                {inTalk ? (
                    <div className="fm-bigcard fm-center">
                        <p className="fm-kicker">استمع إلى الحوار</p>
                        <h2 className="fm-bigh">{speaker}</h2>
                        <p className="fm-ask">{dlgTitle}</p>
                        <p className="fm-dim fm-small">
                            السطر {fmt(at + 1)} من {fmt(talk ? talk.lines.length : 0)}
                        </p>
                    </div>
                ) : (
                    <div className="fm-bigcard fm-center">
                        <p className="fm-kicker">اسمع وردّد</p>
                        <h2 className="fm-bigh fm-en" dir="ltr"><Mixed text={word ? word.en : ''} /></h2>
                        <p className="fm-ask">{word ? word.ar : ''}</p>
                        {word && word.ex_en ? <p className="fm-dim fm-en fm-small" dir="ltr"><Mixed text={word.ex_en} /></p> : null}
                    </div>
                )}

                <div className="fm-scenecard">
                    <p className="fm-dim fm-small">
                        كل وحدة: حوارها كاملًا، ثم تدريب كلماتها، ثم الوحدة التالية. يمكنك إطفاء الشاشة والتسجيل يكمل.
                    </p>
                </div>

                <div className="fm-grades">
                    <button type="button" className="fm-segbtn" onClick={() => seekUnit(ui - 1)} aria-label="الوحدة السابقة">الوحدة السابقة</button>
                    <button type="button" className="fm-cta" onClick={toggle} aria-label={playing ? 'إيقاف' : 'تشغيل'}>
                        {playing ? 'إيقاف مؤقت' : started ? 'أكمل' : 'ابدأ الماراثون'}
                    </button>
                    <button type="button" className="fm-segbtn" onClick={() => seekUnit(ui + 1)} aria-label="الوحدة التالية">الوحدة التالية</button>
                </div>

                <audio
                    ref={audio}
                    src={marathonUrl(level)}
                    preload="metadata"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onEnded={() => { setPlaying(false); setT(MARATHON.duration); }}
                    onTimeUpdate={(e) => setT((e.target as HTMLAudioElement).currentTime)}
                />
            </div>
        </div>
    );
}
