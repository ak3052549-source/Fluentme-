import { useEffect, useMemo, useRef, useState } from 'react';
import { Mixed } from './bidi';
import { D, ensureLevel, levelLoaded } from './data';
import { Icon } from './icons';
import {fmt, missCardText, missLeftText} from './ar';
import { speak, VOICE_MESSAGE, VoiceState } from './audio';
import { Progress, today } from './progress';
import { orderOptions } from './optorder';
import { avoidGlosses, sameGloss } from './meaning';
import { playCue, unlockSound } from './sfx';
import { dueList, Grade, splitKey } from './srs';
import { levelOfCard, resolvesCard } from './cardkeys';
import { SOUND_GROUPS, Pair } from './sounds';
import { LISTEN_QUESTIONS, roleLabel } from './listening';

// A dialogue can hold three voices, not two: a clinic has a receptionist and a
// doctor in the same conversation, and "your temperature is high" in the
// receptionist's voice is a comprehension problem rather than a detail. The
// label itself lives in one place, roleLabel in listening.ts, so this screen and
// the unit conversation and the marathon cannot disagree about who is talking.
import { addMiss, clearMiss, loadMisses, Miss } from './listenReview';
import * as offline from './listenOffline';
import { GrammarRun } from './GrammarRun';
import { wordById } from './types';
import { DLG_AUDIO, DLG_TIMING, DLG_BYTES } from './listenAudio';
import { TitleText } from './unitTitle';

function useVoice() {
    const [state, setState] = useState<VoiceState>('idle');
    const [msg, setMsg] = useState('');
    const play = (t: string, slow?: boolean) => {
        setMsg('');
        speak(t, {
            rate: slow ? 0.6 : 0.9,
            onState: (s) => {
                setState(s);
                if (s === 'blocked' || s === 'novoice') setMsg(VOICE_MESSAGE[s]);
            },
        });
    };
    return { state, msg, play, setMsg };
}

function Top({ title, onExit }: { title: string; onExit: () => void }) {
    return (
        <div className="fm-screentop">
            <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
            <h2 className="fm-screenh"><TitleText text={title} /></h2>
        </div>
    );
}

/* ------------------------------------------------------------------- review */

// The options a card's question offers. Empty until the card's level has loaded, which is why the
// null case is a value rather than an early return. Named so a test holds the behaviour - the
// screen shows the options of the card it is on - rather than the expression that produces them.
function cardOptions(word: any, opts: { list: string[] } | null): string[] {
    return word && opts ? opts.list : [];
}

export function wordOptions(w: any) {
    // A distractor has to be the same kind of thing as the answer. A learner who
    // can rule an option out by its shape - a particle among nouns, a phrase
    // among single words - answers without knowing the word.
    const shape = (x: any) => (x.pos || '') + '|' + (String(x.ar).trim().split(/\s+/).length > 1 ? 'phrase' : 'word');
    const sameShape = D.vocab.filter((x: any) => x.id !== w.id && shape(x) === shape(w));
    const samePos = D.vocab.filter((x: any) => x.id !== w.id && x.pos === w.pos);
    const pool = sameShape.length >= 3 ? sameShape : samePos.length >= 3 ? samePos : D.vocab.filter((x: any) => x.id !== w.id);
    // A distractor that means the same as the answer marks a right answer
    // wrong, so the pool drops every word that shares this word's meaning.
    const avoid = new Set(avoidGlosses(w).map((g: string) => String(g)));
    const others = pool.filter((x: any) => !avoid.has(String(x.ar))).map((x: any) => x.ar);
    const picks: string[] = [];
    let s = (w.id.length * 977 + w.en.length * 131) % 1000;
    while (picks.length < 3 && others.length) {
        s = (s * 9301 + 49297) % 233280;
        const idx = Math.floor((s / 233280) * others.length);
        const v = others.splice(idx, 1)[0];
        // no two options may mean the same thing, the key included: هم and ـهم
        // beside each other is one meaning wearing two spellings.
        const clash = sameGloss(v, w.ar) || picks.some((p) => sameGloss(p, v));
        if (v !== w.ar && picks.indexOf(v) < 0 && !clash) picks.push(v);
    }
    const list = [w.ar].concat(picks);
    for (let i = list.length - 1; i > 0; i--) {
        s = (s * 9301 + 49297) % 233280;
        const j = Math.floor((s / 233280) * (i + 1));
        const t = list[i];
        list[i] = list[j];
        list[j] = t;
    }
    return { list, answer: list.indexOf(w.ar) };
}

const GRADES: { g: Grade; label: string; cls: string }[] = [
    { g: 'again', label: 'أعِد', cls: 'fm-g-again' },
    { g: 'hard', label: 'صعب', cls: 'fm-g-hard' },
    { g: 'good', label: 'جيد', cls: 'fm-g-good' },
    { g: 'easy', label: 'سهل', cls: 'fm-g-easy' },
];

export function Review({
    p,
    onExit,
    onLeft,
    onGrade,
    onDone,
}: {
    p: Progress;
    onExit: () => void;
    onLeft?: (key: string) => void;
    onGrade: (key: string, g: Grade) => void;
    onDone: (ok: number, total: number) => void;
}) {
    const [queue] = useState(() => dueList(p, today()).slice(0, 12));
    const [i, setI] = useState(0);
    const [pick, setPick] = useState<number | null>(null);
    const [ok, setOk] = useState(0);
    const { msg, play } = useVoice();

    const card = i < queue.length ? queue[i] : null;
    const parts = card ? splitKey(card) : null;
    // A card with nothing to ask skips itself and the next takes its place. The
    // schedule is pruned when it loads, but a key can die while the screen is
    // open, and a prune that runs once does not catch that.
    useEffect(() => {
        if (card && !resolvesCard(card)) setI((n) => n + 1);
    }, [card]);
    // A card from a level whose bank has not arrived has nothing to draw: the
    // content lives in that level's bank, and D holds only the core plus the banks
    // that have landed. Before this, the card fell through to the word layout with
    // no word, printed «قاعدة:» with no title and drew no option - the empty card
    // seen three times on a real device. Skipping it is not the answer: the schedule
    // says the card is due, and a skip drops a real review. The bank is loaded and
    // the card waits, with a screen that says so rather than a blank one.
    const needLevel = card ? levelOfCard(card) : null;
    const [waiting, setWaiting] = useState<string | null>(null);
    const [loadFailed, setLoadFailed] = useState(false);
    const [, setArrived] = useState(0);
    const [retry, setRetry] = useState(0);
    useEffect(() => {
        if (!card || !needLevel || levelLoaded(needLevel)) {
            setWaiting(null);
            setLoadFailed(false);
            return;
        }
        let live = true;
        setWaiting(needLevel);
        setLoadFailed(false);
        ensureLevel(needLevel)
            .then(() => {
                if (!live) return;
                setWaiting(null);
                // The merge filled D; this re-renders so the card can be read from it.
                setArrived((n) => n + 1);
            })
            .catch(() => {
                if (!live) return;
                setWaiting(null);
                setLoadFailed(true);
            });
        return () => {
            live = false;
        };
    }, [card, needLevel, retry]);

    // Leaving the screen with a card open stamps it, so it sorts behind the cards
    // not yet seen today instead of staying at the head of the queue. It is not a
    // grade: the schedule keeps its interval, only the order moves.
    const leave = () => {
        if (card) onLeft?.(card);
        onExit();
    };
    const word = parts && parts.kind === 'word' ? wordById(parts.id) : null;
    const gram = parts && parts.kind === 'grammar' ? D.grammar.find((x: any) => x.id === parts.id) : null;
    // The distractor list follows the word, not only the card. When a card's level
    // has to be loaded first, the card mounts with word null and the word arrives a
    // render later; a memo keyed on the card alone then kept its null and the word
    // layout read .list off it - "Cannot read properties of null (reading 'list')",
    // the screen boundary's «حدث خطأ». The card's id is what the list depends on.
    const cardKey = word && word.id;
    const opts = useMemo(() => (word ? wordOptions(word) : null), [card, cardKey]);

    if (!queue.length) {
        return (
            <div className="fm-screen fm-fill">
                <Top title="مراجعة اليوم" onExit={leave} />
                <div className="fm-body">
                <div className="fm-bigcard fm-center">
                    <div className="fm-big"><Icon name="sun" /></div>
                    <h2 className="fm-bigh">لا شيء بانتظارك</h2>
                    <p className="fm-dim">أكمل درسًا، وعند حلول موعد المراجعة ستجد الكلمات والقواعد هنا.</p>
                    <button type="button" className="fm-cta" onClick={onExit}>حسنًا</button>
                </div>
                </div>
            </div>
        );
    }

    // A failed load is a phone on a bad connection, not an exotic case: the card
    // says so and offers a retry, and the X still leaves the review.
    if (loadFailed) {
        return (
            <div className="fm-screen fm-fill">
                <Top title="مراجعة اليوم" onExit={leave} />
                <div className="fm-body">
                <div className="fm-bigcard fm-center">
                    <div className="fm-big"><Icon name="cross" /></div>
                    <h2 className="fm-bigh">تعذّر تحميل البطاقة</h2>
                    <p className="fm-dim">هذه البطاقة من مستوى لم يُحمَّل بعد. تحقّق من الاتصال ثم أعد المحاولة.</p>
                    <button type="button" className="fm-cta" onClick={() => setRetry((n) => n + 1)}>حاول مرة أخرى</button>
                </div>
                </div>
            </div>
        );
    }

    if (waiting) {
        return (
            <div className="fm-screen fm-fill">
                <Top title="مراجعة اليوم" onExit={leave} />
                <div className="fm-body">
                <div className="fm-bigcard fm-center">
                    <div className="fm-big"><Icon name="review" /></div>
                    <h2 className="fm-bigh">جارٍ تحميل البطاقة</h2>
                    <p className="fm-dim">هذه البطاقة من مستوى آخر، ويُحمَّل الآن.</p>
                </div>
                </div>
            </div>
        );
    }

    if (gram) {
        return (
            <GrammarRun
                pointId={gram.id}
                onExit={() => {
                    onLeft?.(card as string);
                    setI(i + 1);
                }}
                onFinish={(good, score, total) => {
                    onGrade(card as string, good ? 'good' : 'again');
                    setOk(ok + (good ? 1 : 0));
                    setI(i + 1);
                }}
            />
        );
    }

    if (!card) {
        return (
            <div className="fm-screen fm-fill">
                <Top title="مراجعة اليوم" onExit={leave} />
                <div className="fm-body">
                <div className="fm-bigcard fm-center">
                    <div className="fm-big"><Icon name="check" /></div>
                    {/* The number is the score, not a position, and it was framed like
                        progress: twelve cards with one wrong on purpose ended «١١ من ١٢»
                        after the last card's header read «١٢ من ١٢». A right number that
                        looks like a miscount. The number stays; the frame says what it
                        counts, and the line under it says the review is over. */}
                    <h2 className="fm-bigh">{fmt(ok)} من {fmt(queue.length)} صحيحة</h2>
                    <p className="fm-dim">هذه نتيجتك في هذه المراجعة. ولكل كلمة وقاعدة موعدها القادم بحسب تقييمك.</p>
                    <button type="button" className="fm-cta" onClick={() => onDone(ok, queue.length)}>تم</button>
                </div>
                </div>
            </div>
        );
    }

    const options = cardOptions(word, opts);
    const answer = word ? opts!.answer : 0;

    return (
        <div className={'fm-screen fm-fill fm-reviewscreen' + (pick !== null ? ' fm-reviewscreen-answered' : '')}>
            <Top title="مراجعة اليوم" onExit={leave} />
            <div className="fm-lbar fm-lbar2"><i style={{ width: Math.round(((i + 1) / Math.max(1, queue.length)) * 100) + '%' }} /></div>
            <div className="fm-body">
            {msg && <p className="fm-vmsg">{msg}</p>}
            {/* The counter and the question are what he reads before answering. Once
                the verdict is up they are answered context, and at 553px they were
                the difference between the word fitting above the card and sitting
                under it. */}
            {pick === null && (
                <>
                    <p className="fm-ask fm-dim">{fmt(i + 1)} من {fmt(queue.length)}</p>
                    <p className="fm-ask">
                        {word ? 'ما معنى هذه الكلمة؟' : 'قاعدة: ' + (gram ? gram.title_ar : '')}
                    </p>
                </>
            )}

            {word && (
                <button type="button" className={'fm-bigword' + (pick !== null ? ' fm-bigword-sm' : '')} onClick={() => play(word.en)}>
                    {word.en}
                    <span className="fm-spk"><Icon name="speaker" /></span>
                </button>
            )}

            {/* Before the answer this is a list of four to choose from. After it,
                there is nothing left to choose: the two that matter are the one he
                picked and the one that was right, and they are shown as a pair. The
                list used to stay, scroll inside the body and be cut off at the
                verdict card's edge, so the learner saw one option out of four and
                the screen read as broken rather than tight. */}
            {pick === null ? (
                options.map((o, n) => (
                    <button
                        type="button"
                        key={n}
                        className="fm-choice fm-ar"
                        onClick={() => {
                            unlockSound();
                            playCue(n === answer ? 'correct' : 'wrong');
                            setPick(n);
                            if (n === answer) setOk(ok + 1);
                        }}
                    >
                        {o}
                    </button>
                ))
            ) : null}

            </div>
            {pick !== null && (
                <div className="fm-footarea">
                    {/* The verdict the exam and the grammar row already give: the word's
                        meaning, its own example sentence and that sentence's Arabic.
                        Nothing is written here that the word does not already carry -
                        every word in the bank has all three, so this is derived, never
                        invented. It sits in the foot with the grade row so it cannot be
                        pushed below the fold by a long option list. */}
                    <div className="fm-bigcard fm-revverdict">
                        <b>{pick === answer ? <>صحيح <Icon name="check" /></> : 'غير صحيح'}</b>
                        {pick !== answer && (
                            <p className="fm-why fm-revchose">
                                <span className="fm-revx" aria-hidden="true">✕</span>
                                <span className="fm-revchose-t">{'اخترت: ' + options[pick]}</span>
                            </p>
                        )}
                        <p className="fm-why">{word ? (pick === answer ? word.ar : 'الصحيح: ' + word.ar) : ''}</p>
                        {word && word.ex_en ? <p className="fm-en fm-revex" dir="ltr">{word.ex_en}</p> : null}
                        {word && word.ex_ar ? <p className="fm-why fm-revexar">{word.ex_ar}</p> : null}
                    </div>
                    <p className="fm-ask fm-ask2">ما مدى سهولة الدرس؟</p>
                    <div className="fm-grades">
                        {GRADES.map((x) => (
                            <button
                                type="button"
                                key={x.g}
                                className={'fm-grade ' + x.cls}
                                onClick={() => {
                                    onGrade(card, x.g);
                                    setPick(null);
                                    setI(i + 1);
                                }}
                            >
                                {x.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

/* ------------------------------------------------------------------- sounds */

export function Sounds({ onExit }: { onExit: () => void }) {
    const { state, msg, play } = useVoice();
    const [drill, setDrill] = useState<{ g: string; pair: Pair; side: 'a' | 'b'; round: number; pick: string | null; score: number } | null>(null);

    function startDrill(id: string) {
        const g = SOUND_GROUPS.find((x) => x.id === id);
        if (!g) return;
        const pair = g.pairs[Math.floor(Math.random() * g.pairs.length)];
        const side: 'a' | 'b' = Math.random() < 0.5 ? 'a' : 'b';
        setDrill({ g: id, pair, side, round: 1, pick: null, score: 0 });
        play(pair[side]);
    }

    function nextRound(d: NonNullable<typeof drill>) {
        const g = SOUND_GROUPS.find((x) => x.id === d.g);
        if (!g) return;
        if (d.round >= 3) return;
        const pair = g.pairs[Math.floor(Math.random() * g.pairs.length)];
        const side: 'a' | 'b' = Math.random() < 0.5 ? 'a' : 'b';
        const next = { ...d, pair, side, round: d.round + 1, pick: null };
        setDrill(next);
        play(pair[side]);
    }

    return (
        <div className="fm-screen">
            <Top title="أصوات صعبة على الناطق بالعربية" onExit={onExit} />
            {msg && <p className="fm-vmsg">{msg}</p>}
            <p className="fm-dim">كل مجموعة صوت واحد يفرّق في المعنى. اضغط أي كلمة تسمعها، ثم جرّب «اختبر أذنك».</p>

            {SOUND_GROUPS.map((g) => {
                const d = drill && drill.g === g.id ? drill : null;
                return (
                    <div className="fm-bigcard" key={g.id}>
                        <div className="fm-soundhead">
                            <span className="fm-soundtag fm-en">{g.tag}</span>
                            <span className="fm-dim">{g.ar}</span>
                        </div>
                        <p className="fm-rule">{g.tip}</p>

                        {g.pairs.map((pr, n) => (
                            <div className="fm-pair2" key={n}>
                                <button type="button" className={'fm-word' + (state === 'speaking' ? ' fm-playing' : '')} onClick={() => play(pr.a)}>
                                    <span className="fm-en">{pr.a}</span>
                                    <span className="fm-spk"><Icon name="speaker" /></span>
                                </button>
                                <button type="button" className={'fm-word' + (state === 'speaking' ? ' fm-playing' : '')} onClick={() => play(pr.b)}>
                                    <span className="fm-en">{pr.b}</span>
                                    <span className="fm-spk"><Icon name="speaker" /></span>
                                </button>
                                {pr.hint_ar && <span className="fm-pairhint">{pr.hint_ar}</span>}
                            </div>
                        ))}

                        {!d && (
                            <button type="button" className="fm-slow fm-drillbtn" onClick={() => startDrill(g.id)}>
                                <Icon name="headphones" /> اختبر أذنك
                            </button>
                        )}

                        {d && (
                            <div className="fm-drill">
                                <p className="fm-ask">أي كلمة سمعت؟ ({fmt(d.round)} من ٣)</p>
                                <div className="fm-grades">
                                    {(['a', 'b'] as const).map((side) => {
                                        const label = d.pair[side];
                                        const isPick = d.pick === side;
                                        const isRight = side === d.side;
                                        const cls = d.pick === null ? '' : isRight ? ' fm-g-good' : isPick ? ' fm-g-again' : '';
                                        return (
                                            <button
                                                type="button"
                                                key={side}
                                                className={'fm-grade fm-en' + cls}
                                                disabled={d.pick !== null}
                                                onClick={() => {
                                                    const right = side === d.side;
                                                    setDrill({ ...d, pick: side, score: d.score + (right ? 1 : 0) });
                                                }}
                                            >
                                                {label}
                                            </button>
                                        );
                                    })}
                                    <button type="button" className="fm-grade" onClick={() => play(d.pair[d.side], true)}>أبطأ</button>
                                </div>
                                {d.pick !== null && (
                                    <button
                                        type="button"
                                        className="fm-cta"
                                        onClick={() => {
                                            if (d.round >= 3) setDrill(null);
                                            else nextRound(d);
                                        }}
                                    >
                                        {d.round >= 3 ? 'أتممت (' + fmt(d.score) + ' من ' + fmt(d.round) + ')' : 'التالي'}
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

/* ---------------------------------------------------------------- listening */

// Pre-generated dialogue audio lives in listenAudio.ts: one file per dialogue,
// two fixed voices inside it, so playback never depends on the phone's voices.

// The review row's own mark: a drawn arrow turning back on itself, in the app's
// clay, so the row does not read like a dialogue card with different words.
function ReviewMark() {
    return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <circle cx="15" cy="15" r="13.6" fill="#FFFBF1" stroke="#DCCDB0" strokeWidth="1.2" />
            <path d="M10 15.6a5.6 5.6 0 1 1 2.1 4.4" fill="none" stroke="#B4563A" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M8.6 12.1l1.5 3.7 3.7-1.5" fill="none" stroke="#B4563A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function Listening({ onExit, onCredit }: { onExit: () => void; onCredit?: (d: string) => void }) {
    const [open, setOpen] = useState<string | null>(null);
    const [showScript, setShowScript] = useState(false);
    const [lineIdx, setLineIdx] = useState(-1);
    const [pick, setPick] = useState<Record<number, number>>({});
    const [misses, setMisses] = useState<Miss[]>(() => loadMisses());
    const [queue, setQueue] = useState<Miss[]>([]);
    const [reviewing, setReviewing] = useState(false);
    const [rp, setRp] = useState<Record<string, number>>({});
    const [lineStop, setLineStop] = useState<number | null>(null);
    const [lineRate, setLineRate] = useState(1);
    const [offUrls, setOffUrls] = useState<Record<string, string>>({});
    const [dl, setDl] = useState<{ done: number; total: number } | null>(null);
    const [dlNote, setDlNote] = useState('');

    useEffect(() => {
        let live = true;
        void offline.urls().then((u) => {
            if (live) setOffUrls(u);
        });
        return () => {
            live = false;
        };
    }, []);

    const audioTotal = Object.keys(DLG_BYTES).reduce((n, k) => n + DLG_BYTES[k], 0);
    const audioMb = fmt(Math.round((audioTotal / 1048576) * 10) / 10).replace('.', '٫');
    const savedCount = Object.keys(offUrls).length;

    async function downloadAudio() {
        setDlNote('');
        const total = Object.keys(DLG_AUDIO).length;
        setDl({ done: 0, total });
        const got = await offline.downloadAll(DLG_AUDIO, (p) => setDl({ done: p.done, total: p.total }));
        setOffUrls((prev) => ({ ...prev, ...got.urls }));
        setDl(null);
        if (got.failed.length) setDlNote('تم تنزيل ' + fmt(total - got.failed.length) + ' من ' + fmt(total) + '، والباقي يحتاج إنترنت.');
        else setDlNote('');
    }
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const { msg, setMsg } = useVoice();

    const dlg = open ? D.dialogues.find((d: any) => d.id === open) : null;
    const qs = open ? LISTEN_QUESTIONS[open] || [] : [];

    function playDialogue(rate: number) {
        const a = audioRef.current;
        if (!a) return;
        setMsg('');
        try {
            a.pause();
            a.currentTime = 0;
            a.playbackRate = rate;
            setLineStop(null);
            setLineRate(rate);
            void a.play();
        } catch (e) {
            /* ignore */
        }
    }

    function onTime() {
        const a = audioRef.current;
        if (!a || !dlg) return;
        const t = a.currentTime;
        if (lineStop !== null && t >= lineStop) {
            a.pause();
            setLineStop(null);
            setPlaying(false);
            setLineIdx(-1);
            return;
        }
        const list = (DLG_TIMING[dlg.id] || { lines: [] }).lines;
        let idx = -1;
        for (let i = 0; i < list.length; i++) if (t >= list[i].start) idx = i;
        setLineIdx(idx);
    }

    // Play one line by playing its own stretch of the dialogue file. The file is
    // the same per-line clips joined in order, and these boundaries are the exact
    // offsets those clips were written at, so the line he taps is the line he hears.
    function playLine(n: number, rate: number) {
        const a = audioRef.current;
        if (!a || !dlg) return;
        const timing = DLG_TIMING[dlg.id];
        if (!timing || !timing.lines[n]) return;
        const list = timing.lines;
        const start = Math.max(0, list[n].start - 0.03);
        const end = n + 1 < list.length ? list[n + 1].start : timing.duration;
        setMsg('');
        try {
            a.pause();
            a.currentTime = start;
            a.playbackRate = rate;
            setLineStop(end);
            setLineRate(rate);
            setLineIdx(n);
            void a.play();
        } catch (e) {
            /* ignore */
        }
    }

    if (reviewing) {
        const left = misses.length;
        return (
            <div className="fm-screen fm-fill">
                <Top title="مراجعة أخطائك" onExit={onExit} />
                <div className="fm-body">
                    <p className="fm-dim">هذه الأسئلة التي أخطأت فيها. ما تجيب عنه إجابة صحيحة يخرج من المراجعة، وما تخطئ فيه مرة أخرى يبقى في مكانه.</p>
                    {queue.map((m) => {
                        const d = D.dialogues.find((x: any) => x.id === m.d);
                        const q = (LISTEN_QUESTIONS[m.d] || [])[m.q];
                        if (!d || !q) return null;
                        const key = m.d + '.' + m.q;
                        const chosen = rp[key];
                        const locked = chosen !== undefined;
                        return (
                            <div className="fm-scenecard" key={key}>
                                <p className="fm-dim fm-small">{d.title_ar}</p>
                                <p className="fm-qtext fm-qen"><Mixed text={q.q} /></p>
                                {(() => {
                                    const od = orderOptions(m.d + '#' + m.q, q.options || [], q.answer);
                                    return od.opts.map((o: string, n: number) => (
                                    <button
                                        type="button"
                                        key={n}
                                        disabled={locked}
                                        className={'fm-choice fm-en' + (locked && n === od.ans ? ' fm-ok' : '') + (locked && n === chosen && n !== od.ans ? ' fm-no' : '')}
                                        onClick={() => {
                                            setRp({ ...rp, [key]: n });
                                            if (n === od.ans) clearMiss(m.d, m.q);
                                            else addMiss(m.d, m.q);
                                            setMisses(loadMisses());
                                        }}
                                    >
                                        {o}
                                        {locked && n === od.ans && <span className="fm-mark"><Icon name="check" /></span>}
                                        {locked && n === chosen && n !== od.ans && <span className="fm-mark"><Icon name="cross" /></span>}
                                    </button>
                                    ));
                                })()}
                                {locked && <p className="fm-why"><Mixed text={q.why} /></p>}
                            </div>
                        );
                    })}
                    <div className="fm-bigcard fm-center">
                        <h2 className="fm-bigh">{missLeftText(left)}</h2>
                        <p className="fm-dim">{left === 0 ? 'لا توجد أخطاء متبقية. أحسنت.' : 'ما زالت هناك أسئلة تحتاج إجابة صحيحة.'}</p>
                        <button type="button" className="fm-cta" onClick={() => { setReviewing(false); setRp({}); }}>العودة إلى الاستماع</button>
                    </div>
                </div>
            </div>
        );
    }

    if (!dlg) {
        return (
            <div className="fm-screen fm-fill">
                <Top title="الاستماع" onExit={onExit} />
                <div className="fm-body">
                {msg && <p className="fm-vmsg">{msg}</p>}
                <p className="fm-dim">حوارات قصيرة. استمع أولًا، ثم أجب عن الأسئلة، ثم افتح النص إن احتجت.</p>
                {misses.length > 0 && (
                    <button
                        type="button"
                        className="fm-libcard fm-dlgcard fm-reviewcard"
                        onClick={() => { setQueue(loadMisses()); setRp({}); setReviewing(true); }}
                    >
                        <span className="fm-libterm">
                            <ReviewMark />
                            <span>مراجعة أخطائك</span>
                        </span>
                        <span className="fm-libar fm-dim">{missCardText(misses.length)}</span>
                    </button>
                )}
                {savedCount < Object.keys(DLG_AUDIO).length && (
                    <div className="fm-bigcard fm-dlcard">
                        <button type="button" className="fm-cta" disabled={dl !== null} onClick={() => void downloadAudio()}>
                            {dl ? 'جارٍ التنزيل… ' + fmt(dl.done) + ' من ' + fmt(dl.total) : 'تنزيل الصوت'}
                        </button>
                        <p className="fm-dim fm-small">{audioMb} ميجابايت، وبعدها تعمل كل الحوارات دون إنترنت.</p>
                        {dl && <div className="fm-lbar"><i style={{ width: Math.round((dl.done / dl.total) * 100) + '%' }} /></div>}
                        {savedCount > 0 && dl === null && <p className="fm-dim fm-small">حُفظ {fmt(savedCount)} من {fmt(Object.keys(DLG_AUDIO).length)}.</p>}
                        {dlNote && <p className="fm-dim fm-small">{dlNote}</p>}
                    </div>
                )}
                {savedCount >= Object.keys(DLG_AUDIO).length && (
                    <p className="fm-dim fm-small fm-dlnote">
                        {offline.isPersistent()
                            ? 'الصوت محفوظ على الجهاز، ويعمل دون إنترنت.'
                            : 'الصوت لم يُحفظ هنا لأن هذا المتصفح لا يحفظ الملفات، فسيُنزَّل مرة أخرى في المرة القادمة.'}
                    </p>
                )}
                <div className="fm-list">
                    {D.dialogues.map((d: any) => (
                        <button
                            type="button"
                            key={d.id}
                            className="fm-libcard fm-dlgcard"
                            onClick={() => {
                                setOpen(d.id);
                                setShowScript(false);
                                setPick({});
                                setLineIdx(-1);
                                setMsg('');
                            }}
                        >
                            <span className="fm-libterm">
                                <span><Icon name="headphones" /></span>
                                <span>{d.title_ar}</span>
                            </span>
                            <span className="fm-libar fm-dim">{d.scene_ar}</span>
                        </button>
                    ))}
                </div>
                </div>
            </div>
        );
    }

    const answered = Object.keys(pick).length;
    const rightCount = qs.filter((q, n) => pick[n] === q.answer).length;

    return (
        <div className="fm-screen fm-fill">
            <Top title={dlg.title_ar} onExit={onExit} />
            <div className="fm-body">
            {msg && <p className="fm-vmsg">{msg}</p>}
            <div className="fm-bigcard fm-playerbox">
                <p className="fm-dim fm-scene">{dlg.scene_ar}</p>
                <button type="button" className={'fm-playbtn' + (playing ? ' fm-playing' : '')} onClick={() => playDialogue(1)}>
                    {playing ? <Icon name="playing" /> : <Icon name="play" />}
                </button>
                <audio
                    ref={audioRef}
                    src={offUrls[dlg.id] || DLG_AUDIO[dlg.id]}
                    preload="auto"
                    onTimeUpdate={onTime}
                    onPlay={() => setPlaying(true)}
                    onEnded={() => {
                        setPlaying(false);
                        setLineIdx(-1);
                    }}
                    onPause={() => setPlaying(false)}
                    style={{ display: 'none' }}
                />
                <div className="fm-grades">
                    <button type="button" className="fm-grade" onClick={() => playDialogue(0.7)}>أبطأ</button>
                    {answered === qs.length && (
                        <button type="button" className="fm-grade" onClick={() => { setShowScript(!showScript); }}>
                            {showScript ? 'أخفِ النص' : 'أظهر النص'}
                        </button>
                    )}
                </div>
                {lineIdx >= 0 && (
                        <p className="fm-dim fm-center">
                            يتحدث الآن: {roleLabel(dlg.id, dlg.lines[lineIdx].who)}
                        </p>
                    )}
            </div>

            {showScript && answered === qs.length && (
                <div className="fm-bigcard">
                    {dlg.lines.map((l: any, n: number) => (
                        <button
                            type="button"
                            className={'fm-line fm-linetap' + (n === lineIdx ? ' fm-line-on' : '')}
                            key={n}
                            onClick={() => playLine(n, lineRate)}
                        >
                            <span className="fm-who">{roleLabel(dlg.id, l.who)}</span>
                            <div>
                                <div className="fm-en fm-line-en">{l.en}</div>
                                <div className="fm-dim fm-line-ar">{l.ar}</div>
                            </div>
                        </button>
                    ))}
                </div>
            )}

            <h3 className="fm-h3">أسئلة الفهم</h3>
            {answered < qs.length && (
                <p className="fm-dim fm-center">أجب عن الأسئلة الثلاثة أولًا، ثم يُفتح النص والإجابات.</p>
            )}
            {qs.map((q, qi) => {
                const nextOpen = qs.findIndex((x: any, k: number) => pick[k] === undefined);
                if (nextOpen !== -1 && qi > nextOpen) return null;
                return (
                <div className="fm-scenecard" key={qi}>
                    <p className="fm-qtext fm-qen"><Mixed text={q.q} /></p>
                    {(() => {
                        const od = orderOptions(dlg.id + '#' + qi, q.options || [], q.answer);
                        return od.opts.map((o, n) => {
                        const chosen = pick[qi];
                        const locked = chosen !== undefined;
                        return (
                            <button
                                type="button"
                                key={n}
                                disabled={locked}
                                className={'fm-choice fm-en' + (locked && n === od.ans ? ' fm-ok' : '') + (locked && n === chosen && n !== od.ans ? ' fm-no' : '')}
                                onClick={() => {
                                    const next = { ...pick, [qi]: n };
                                    setPick(next);
                                    if (n !== od.ans) {
                                        addMiss(dlg.id, qi);
                                        setMisses(loadMisses());
                                    }
                                    // This screen kept its answers in state and wrote
                                    // nothing, so a learner who did his listening here
                                    // lost it on the next reload: the row stayed grey
                                    // and the unit exam locked behind it. A dialogue
                                    // answered right through credits the same step the
                                    // unit path writes, so both routes agree.
                                    if (dlg.id && qs.length > 0 && qs.every((x: any, k: number) => next[k] === x.answer)) {
                                        onCredit?.(dlg.id);
                                    }
                                }}
                            >
                                {o}
                                {locked && n === od.ans && <span className="fm-mark"><Icon name="check" /></span>}
                                {locked && n === chosen && n !== od.ans && <span className="fm-mark"><Icon name="cross" /></span>}
                            </button>
                        );
                        });
                    })()}
                    {pick[qi] !== undefined && <p className="fm-why"><Mixed text={q.why} /></p>}
                </div>
                );
            })}

            {answered === qs.length && (
                <div className="fm-bigcard fm-center">
                    <h2 className="fm-bigh">{fmt(rightCount)} من {fmt(qs.length)}</h2>
                    <p className="fm-dim">استمع إلى الحوار مرة أخرى إن أردت، أو ارجع لتختار حوارًا آخر.</p>
                    <button type="button" className="fm-cta" onClick={() => { setOpen(null); setShowScript(false); setPick({}); }}>حوار آخر</button>
                </div>
            )}
            </div>
        </div>
    );
}
