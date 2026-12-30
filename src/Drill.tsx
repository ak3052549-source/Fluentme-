// One A1 unit's word drill: twenty-odd entries played straight through, the
// word in English, its Arabic gloss, the example sentence, then the sentence
// again. The learner presses play and can put the phone down: nothing here
// needs the screen awake, and the screen follows the track by itself so a
// glance shows which word is being said.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { D } from './data';
import { Icon } from './icons';
import { fmt } from './ar';
import { Mixed } from './bidi';
import { wordById } from './types';
import { DRILL, drillUrl, MARATHONS, marathonUrl } from './data/drill';
import { roleLabel } from './listening';
import { DLG_AUDIO } from './listenAudio';
import { TitleText } from './unitTitle';

// Two digits, in the app's own numerals, so a clock never mixes Arabic-Indic
// minutes with Latin seconds.
function pad2(n: number): string {
    const s = fmt(n);
    return s.length < 2 ? '٠' + s : s;
}

export function Drill({ unitId, onExit, onDone, onWord, autoPlay }: { unitId: string; onExit: () => void; onDone?: () => void; onWord?: (id: string) => void; autoPlay?: boolean }) {
    const unit = (D.units || []).find((u: any) => u.id === unitId) || {};
    const drill = DRILL[unitId];
    const entries = drill ? drill.entries : [];
    const words = entries.map((e) => wordById(e.id)).filter(Boolean) as any[];
    const audio = useRef<HTMLAudioElement | null>(null);
    // The training plays the whole unit in one file, so reaching its end is what
    // "listened to all of them" means - and it is what completes the words row.
    const finished = useRef(false);
    // The row has no completion beat of its own: the audio ends, onDone fires, and App credits the
    // words and closes the screen, so the last word went straight into the grammar row with nothing
    // saying the six and a half minutes counted. Five units in a row read that way to the walker
    // (C1 U12 to U16) and it is the row a learner spends the most time in. The card is the same
    // beat the grammar row gives (GrammarRun.tsx): what was done, in one line, and a «تم» to leave.
    const [ended, setEnded] = useState(false);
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

    // Each entry is credited as it is reached, not when the file ends. An entry's
    // start is already in the drill's own timing, and `at` is the entry the clock
    // is inside, so this is the same word the screen is showing.
    useEffect(() => {
        if (!started) return;
        const e = entries[at];
        if (e && onWord) onWord(e.id);
    }, [at, started]);

    function seekTo(i: number) {
        const a = audio.current;
        if (!a || !entries.length) return;
        const k = Math.max(0, Math.min(entries.length - 1, i));
        a.currentTime = entries[k].start;
        setT(entries[k].start);
    }

    // The button on the words row says «شغّل التدريب الصوتي» - play the drill - and it used to
    // only open this view, so a learner pressed play, saw the player loaded and paused at 0:00,
    // and had nothing telling them to press again. When that button opened the view, the track
    // starts by itself; the player's own button still pauses and resumes. A browser that refuses
    // the start (no gesture left on the page) leaves exactly the screen it used to show.
    useEffect(() => {
        if (!autoPlay) return;
        const a = audio.current;
        if (!a) return;
        setStarted(true);
        const p = a.play();
        if (p && p.catch) p.catch(() => { /* the learner presses play; the view is already open */ });
    }, [autoPlay]);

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

    if (ended) {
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
                    <div className="fm-bigcard fm-center">
                        <div className="fm-big" style={{ color: 'var(--sage)' }}><Icon name="star" /></div>
                        <h2 className="fm-bigh">{fmt(words.length)} كلمة</h2>
                        <p className="fm-dim">النقطة تمّت. ستعود الكلمات في المراجعة.</p>
                        <button type="button" className="fm-cta" onClick={() => { if (onDone) onDone(); else onExit(); }}>تم</button>
                    </div>
                </div>
            </div>
        );
    }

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
                    {fmt(at + 1)} / {fmt(entries.length)} · {mmss(t)} من {mmss(drill.duration)}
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
                        الكلمة بالإنجليزية، ثم جملتها مرتين، وبينهما وقت للترديد.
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
                    onEnded={() => {
                        setPlaying(false);
                        setT(drill.duration);
                        if (!finished.current) {
                            finished.current = true;
                            setEnded(true);
                        }
                    }}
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
// The marathon used to ship as one file per level: every unit's dialogue then its drill,
// concatenated with three seconds between. Two of those files (A2 at 25.1 MB, B1 at 35 MB)
// were over the host's per-file limit, and re-encoding them to fit was refused on principle -
// this is a pronunciation app and its audio is the product. The files were a pure concatenation
// of audio the app already ships, so the player walks the parts instead: one element, its src
// moving down the list, the same timeline the labels and the seek bar already use.
// A1 keeps its single file, which is under the limit, so the old path stays exercised.
type MarathonPartUrl = { start: number; duration: number; url: string };

function marathonParts(lvl: 'A1' | 'A2' | 'B1'): MarathonPartUrl[] {
    const m = MARATHONS[lvl];
    const out: MarathonPartUrl[] = [];
    for (const u of m.units as any[]) {
        for (const p of u.parts as any[]) {
            const url = p.kind === 'talk' ? DLG_AUDIO[p.dialogue] : drillUrl(u.unit);
            if (!url) return [];
            out.push({ start: p.start, duration: p.duration, url });
        }
    }
    return out;
}

export function Marathon({ onExit, level = 'A1' }: { onExit: () => void; level?: 'A1' | 'A2' | 'B1' }) {
    const [lvl, setLvl] = useState<'A1' | 'A2' | 'B1'>(level);
    const MARATHON = MARATHONS[lvl];
    const audio = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const [started, setStarted] = useState(false);
    const [t, setT] = useState(0);
    // A1 plays its single file; A2 and B1 walk their parts. A missing part empties the queue
    // and the level falls back to its single file rather than going quiet.
    // A part that fails to load is dropped and the queue steps over it: one missing file must not
    // turn the level into a dead marathon. The level is unplayable only when the first part fails -
    // the marathon has to start at the beginning - or when every part has failed. `playable` used to
    // be computed from the manifest alone, so a part that 404'd left a play control that could not play.
    const fullQueue = useMemo(() => (lvl === 'A1' ? [] : marathonParts(lvl)), [lvl]);
    const [dropped, setDropped] = useState<string[]>([]);
    const queue = useMemo(() => fullQueue.filter((p) => dropped.indexOf(p.url) < 0), [fullQueue, dropped]);
    const [pi, setPi] = useState(0);
    const cur = queue.length ? queue[Math.min(pi, queue.length - 1)] : null;
    const partStart = cur ? cur.start : 0;
    // Three states, and the third one is the reason this exists: parts present, no parts but
    // the level's single file present, or neither. The old code had two, and its fallback
    // landed on a file that no longer ships - a play button that does nothing is worse than a
    // sentence saying the marathon is not ready, because the learner cannot tell the difference
    // between a broken app and a quiet room. A2 and B1 ship with no single file, so this is the
    // state they are in until their parts play.
    const singleAvailable = lvl === 'A1';
    const [failed, setFailed] = useState(false);
    const [dead, setDead] = useState(false);
    const playable = (queue.length > 0 && !dead) || (singleAvailable && !failed);
    // Set when a part is dropped and the next one should take over without the learner pressing play.
    const resume = useRef(false);
    useEffect(() => {
        if (!resume.current) return;
        resume.current = false;
        const a = audio.current;
        if (a) {
            a.load();
            void a.play();
        }
    }, [cur ? cur.url : '']);

    function partFailed() {
        const bad = cur ? cur.url : null;
        if (!bad) {
            setFailed(true);
            return;
        }
        const rest = queue.filter((p) => p.url !== bad);
        const first = pi === 0;
        setDropped((d) => (d.indexOf(bad) < 0 ? d.concat([bad]) : d));
        setPlaying(false);
        if (first || rest.length === 0) {
            setDead(true);
            return;
        }
        resume.current = true;
        setPi(Math.min(pi, rest.length - 1));
    }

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
    // Which speaker is talking comes from the app's own dialogue, not from the
    // timing file: some timing files carry the line number in `who` instead of
    // the speaker, and a marathon that labelled every line with the first voice
    // was the visible result.
    const dlgSrc = talk ? ((D.dialogues || []).find((d: any) => d.id === talk.dialogue) || {}).lines || [] : [];
    const whoAt = (dlgSrc[at] && dlgSrc[at].who) || (talk && talk.lines[at] ? talk.lines[at].who : '');
    // The label comes from roleLabel, the same function the dialogue screen and the
    // unit conversation use. This line used to choose between two names by hand,
    // which is right while a dialogue has two speakers and puts the A name on a C
    // line once it has three - in D99, the agent's name over the couple's words.
    const speaker = talk && talk.lines[at] ? roleLabel(talk.dialogue, whoAt) : '';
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

    // The parts are separate files, so the join between two of them is a load, not a sample.
    // Warming the next part into the HTTP cache while this one plays is the whole of what can
    // be done from a web page about that gap; how much it costs is measured, not assumed.
    useEffect(() => {
        if (!queue.length || pi + 1 >= queue.length) return;
        const next = new Audio();
        next.preload = 'auto';
        next.src = queue[pi + 1].url;
        return () => { next.src = ''; };
    }, [pi, queue]);

    function seekUnit(k: number) {
        const a = audio.current;
        if (!a) return;
        const j = Math.max(0, Math.min(MARATHON.units.length - 1, k));
        const at = MARATHON.units[j].start;
        setT(at);
        if (!queue.length) { a.currentTime = at; return; }
        let idx = 0;
        for (let i = 0; i < queue.length; i += 1) if (at >= queue[i].start) idx = i;
        setPi(idx);
        const local = Math.max(0, at - queue[idx].start);
        const go = () => { a.currentTime = Math.min(local, Math.max(0, queue[idx].duration - 0.05)); };
        if (a.src.endsWith(queue[idx].url)) go();
        else { a.src = queue[idx].url; a.addEventListener('loadedmetadata', go, { once: true }); }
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
                            setPi(0);
                            setT(0);
                            setPlaying(false);
                            setFailed(false);
                            setDropped([]);
                            setDead(false);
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
                    {playable ? (
                        <button type="button" className="fm-cta" onClick={toggle} aria-label={playing ? 'إيقاف' : 'تشغيل'}>
                            {playing ? 'إيقاف مؤقت' : started ? 'أكمل' : 'ابدأ الماراثون'}
                        </button>
                    ) : (
                        <button type="button" className="fm-cta fm-cta-off" disabled aria-label="غير متوفر">
                            الماراثون غير متوفر بعد
                        </button>
                    )}
                    <button type="button" className="fm-segbtn" onClick={() => seekUnit(ui + 1)} aria-label="الوحدة التالية">الوحدة التالية</button>
                </div>

                <audio
                    ref={audio}
                    src={cur ? cur.url : (singleAvailable ? marathonUrl(lvl) : undefined)}
                    onError={partFailed}
                    preload="metadata"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onEnded={() => {
                        // play() is called from inside this handler, so the next part stays in
                        // the same user-initiated media session and iOS does not refuse it.
                        const a = audio.current;
                        if (!a || !queue.length || pi + 1 >= queue.length) {
                            setPlaying(false);
                            setT(MARATHON.duration);
                            return;
                        }
                        const next = pi + 1;
                        setPi(next);
                        a.src = queue[next].url;
                        setT(queue[next].start);
                        void a.play();
                    }}
                    onTimeUpdate={(e) => setT(partStart + (e.target as HTMLAudioElement).currentTime)}
                />
            </div>
        </div>
    );
}
