import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Mixed } from './bidi';
import { D } from './data';
import { Icon } from './icons';
import { answersText, fmt, missCardText, missLeftText } from './ar';
import { speak, VOICE_MESSAGE, VoiceState } from './audio';
import { Progress, today } from './progress';
import { orderOptions } from './optorder';
import { avoidGlosses, sameGloss } from './meaning';
import { BANDS, Band, BAND_LABEL, PItem, bank } from './placement';
import { playCue, unlockSound } from './sfx';
import { dueList, Grade, splitKey } from './srs';
import { SOUND_GROUPS, Pair } from './sounds';
import { LISTEN_QUESTIONS, LISTEN_ROLES } from './listening';

// A dialogue can hold three voices, not two: a clinic has a receptionist and a
// doctor in the same conversation, and "your temperature is high" in the
// receptionist's voice is a comprehension problem rather than a detail. The
// timing file carries the speaker code per line, so the label is looked up per
// line instead of assumed from a single A/B split.
function roleOf(dialogueId: string, who: string): string {
    const r: any = LISTEN_ROLES[dialogueId] || {};
    if (who === 'A') return r.a ?? 'أنت';
    const key = String(who || '').toLowerCase();
    return r[key] ?? r.b ?? 'الشخص الآخر';
}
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

/* ---------------------------------------------------------------- placement */

type Round = { band: Band; right: number };

export function Placement({ onExit, onResult }: { onExit: () => void; onResult: (level: string, right: number, total: number, skipped: string[]) => void }) {
    const [bandIdx, setBandIdx] = useState(0);
    const [used, setUsed] = useState<string[]>([]);
    const [round, setRound] = useState<Round>({ band: 'A1', right: 0 });
    const [asked, setAsked] = useState(0);
    const [right, setRight] = useState(0);
    const [pick, setPick] = useState<number | null>(null);
    const [cur, setCur] = useState<PItem>(() => bank('A1')[0]);
    const [result, setResult] = useState<{ level: Band } | null>(null);
    const [skipped, setSkipped] = useState<string[]>([]);

    function nextItem(band: Band, taken: string[]): PItem {
        const pool = bank(band);
        return pool.find((x) => taken.indexOf(x.id) < 0) || pool[0];
    }

    function finish(level: Band) {
        setResult({ level });
    }

    function advance() {
        const answered = round.right + (pick === cur.answer ? 1 : 0);
        if (pick === cur.answer && cur.point && skipped.indexOf(cur.point) < 0) setSkipped(skipped.concat(cur.point));
        const taken = used.concat(cur.id);
        const total = asked + 1;
        const allRight = right + (pick === cur.answer ? 1 : 0);
        setUsed(taken);
        setAsked(total);
        setRight(allRight);
        setPick(null);

        const inRound = (total % 3) || 3;
        if (inRound < 3) {
            setRound({ band: round.band, right: answered });
            setCur(nextItem(round.band, taken));
            return;
        }

        // End of a band: 2 of 3 moves up, 1 or less stops here.
        if (answered >= 2) {
            if (bandIdx === BANDS.length - 1) {
                finish('B2');
                return;
            }
            const up = BANDS[bandIdx + 1];
            setBandIdx(bandIdx + 1);
            setRound({ band: up, right: 0 });
            setCur(nextItem(up, taken));
        } else {
            finish(bandIdx === 0 ? 'A1' : BANDS[bandIdx - 1]);
        }
    }

    if (result) {
        const level = result.level;
        return (
            <div className="fm-screen fm-fill">
                <Top title="اختبار تحديد المستوى" onExit={onExit} />
                <div className="fm-body">
                <div className="fm-bigcard fm-center">
                    <div className="fm-big"><Icon name="compass" /></div>
                    <h2 className="fm-bigh">مستواك {level}</h2>
                    <p className="fm-dim">
                        {BAND_LABEL[level]} · {answersText(right, asked)}
                    </p>
                    <p className="fm-dim">المستويات التي دون مستواك فُتحت في المسار. يمكنك إعادة الاختبار في أي وقت من «مستواي».</p>
                    {skipped.length > 0 && (
                        <p className="fm-dim fm-small">
                            تخطّيت هذه النقاط: {skipped.map((id) => { const g = (D.grammar || []).find((x: any) => x.id === id); return g ? g.title_ar : id; }).join('، ')}
                        </p>
                    )}
                    <button type="button" className="fm-cta" onClick={() => onResult(level, right, asked, skipped)}>ابدأ من هنا</button>
                </div>
                </div>
            </div>
        );
    }

    return (
        <div className="fm-screen fm-fill">
            <Top title="اختبار تحديد المستوى" onExit={onExit} />
            <div className="fm-lbar fm-lbar2"><i style={{ width: Math.round((asked / 12) * 100) + '%' }} /></div>
            <div className="fm-body">
            <div className="fm-quizhead">
                <span className="fm-tag2">{BAND_LABEL[round.band]}</span>
                <span className="fm-dim">سؤال {fmt((asked % 3) + 1)} من ٣ في هذا المستوى</span>
            </div>
            <div className="fm-scenecard">
                <p className={'fm-qtext' + (cur.en ? ' fm-en' : '')}>{cur.q}</p>
            </div>
            {cur.options.map((o, n) => (
                <button
                    type="button"
                    key={n}
                    disabled={pick !== null}
                    className={'fm-choice' + (cur.en ? ' fm-en' : ' fm-ar') + (pick !== null && n === cur.answer ? ' fm-ok' : '') + (pick !== null && n === pick && n !== cur.answer ? ' fm-no' : '')}
                    onClick={() => setPick(n)}
                >
                    {o}
                    {pick !== null && n === cur.answer && <span className="fm-mark"><Icon name="check" /></span>}
                    {pick !== null && n === pick && n !== cur.answer && <span className="fm-mark"><Icon name="cross" /></span>}
                </button>
            ))}
            {pick !== null && <p className="fm-why"><Mixed text={cur.why} /></p>}
            </div>
            <div className="fm-footarea">
            {pick !== null && (
                <button type="button" className="fm-cta" onClick={advance}>
                    {asked + 1 >= 3 && pick !== cur.answer ? 'اعرض النتيجة' : 'التالي'}
                </button>
            )}
            <button type="button" className="fm-skip" onClick={onExit}>اتركها لاحقًا</button>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------- review */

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
    onGrade,
    onDone,
}: {
    p: Progress;
    onExit: () => void;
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
    const word = parts && parts.kind === 'word' ? wordById(parts.id) : null;
    const gram = parts && parts.kind === 'grammar' ? D.grammar.find((x: any) => x.id === parts.id) : null;
    const opts = useMemo(() => (word ? wordOptions(word) : null), [card]);

    if (!queue.length) {
        return (
            <div className="fm-screen fm-fill">
                <Top title="مراجعة اليوم" onExit={onExit} />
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

    if (gram) {
        return (
            <GrammarRun
                pointId={gram.id}
                onExit={() => setI(i + 1)}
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
                <Top title="مراجعة اليوم" onExit={onExit} />
                <div className="fm-body">
                <div className="fm-bigcard fm-center">
                    <div className="fm-big"><Icon name="check" /></div>
                    <h2 className="fm-bigh">{fmt(ok)} من {fmt(queue.length)}</h2>
                    <p className="fm-dim">لكل كلمة وقاعدة موعدها القادم بحسب تقييمك.</p>
                    <button type="button" className="fm-cta" onClick={() => onDone(ok, queue.length)}>تم</button>
                </div>
                </div>
            </div>
        );
    }

    const options = word ? opts!.list : [];
    const answer = word ? opts!.answer : 0;

    return (
        <div className="fm-screen fm-fill fm-reviewscreen">
            <Top title="مراجعة اليوم" onExit={onExit} />
            <div className="fm-lbar fm-lbar2"><i style={{ width: Math.round(((i + 1) / Math.max(1, queue.length)) * 100) + '%' }} /></div>
            <div className="fm-body">
            {msg && <p className="fm-vmsg">{msg}</p>}
            <p className="fm-ask fm-dim">{fmt(i + 1)} / {fmt(queue.length)}</p>
            <p className="fm-ask">
                {word ? 'ما معنى هذه الكلمة؟' : 'قاعدة: ' + (gram ? gram.title_ar : '')}
            </p>

            {word && (
                <button type="button" className="fm-bigword" onClick={() => play(word.en)}>
                    {word.en}
                    <span className="fm-spk"><Icon name="speaker" /></span>
                </button>
            )}

            {options.map((o, n) => (
                <button
                    type="button"
                    key={n}
                    disabled={pick !== null}
                    className={'fm-choice fm-ar' + (pick !== null && n === answer ? ' fm-ok' : '') + (pick !== null && n === pick && n !== answer ? ' fm-no' : '')}
                    onClick={() => {
                        unlockSound();
                        playCue(n === answer ? 'correct' : 'wrong');
                        setPick(n);
                        if (n === answer) setOk(ok + 1);
                    }}
                >
                    {o}
                    {pick !== null && n === answer && <span className="fm-mark"><Icon name="check" /></span>}
                    {pick !== null && n === pick && n !== answer && <span className="fm-mark"><Icon name="cross" /></span>}
                </button>
            ))}

            </div>
            {pick !== null && (
                <div className="fm-footarea">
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

export function Listening({ onExit }: { onExit: () => void }) {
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
                            يتحدث الآن: {roleOf(dlg.id, dlg.lines[lineIdx].who)}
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
                            <span className="fm-who">{roleOf(dlg.id, l.who)}</span>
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
                                    setPick({ ...pick, [qi]: n });
                                    if (n !== od.ans) {
                                        addMiss(dlg.id, qi);
                                        setMisses(loadMisses());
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
