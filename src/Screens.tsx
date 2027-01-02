import { useState } from 'react';
import { D } from './data';
import { lessonsDone } from './chunk';
import { useAllLevels } from './useAllLevels';
import { returningLabel } from './returningLevels';
import { Mixed } from './bidi';
import { Icon } from './icons';
import { wordById } from './types';
import { orderOptions } from './optorder';
import { RETURNING } from './data/returning';
import { fmt, pointUnit, questionNoun, streakText, wordNoun } from './ar';
import {speak, useVoiceFailure, VOICE_MESSAGE, VoiceState} from './audio';
import { playWordAudio } from './wordAudio';
import { Progress, weakList } from './progress';
import { GrammarRun } from './GrammarRun';
import { drillFor } from './grammar';
import { TitleText } from './unitTitle';

function useVoice() {
    const [state, setState] = useState<VoiceState>('idle');
    const [msg, setMsg] = useState('');
    const note = (s: VoiceState) => {
        setState(s);
        if (s === 'blocked' || s === 'novoice') setMsg(VOICE_MESSAGE[s]);
    };
    const play = (t: string, slow?: boolean) => {
        setMsg('');
        speak(t, { rate: slow ? 0.6 : 0.9, onState: note });
    };
    // A single word plays its recorded clip slow then natural, so the row
    // teaches the sound and not only the spelling. The phone's voice is the
    // fallback when a clip cannot be loaded.
    const playWord = (id: string, text: string) => {
        setMsg('');
        playWordAudio(id, text, { onState: note });
    };
    return { state, msg, play, playWord };
}

function Top({ title, onExit }: { title: string; onExit: () => void }) {
    return (
        <div className="fm-screentop">
            <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
            <h2 className="fm-screenh"><TitleText text={title} /></h2>
        </div>
    );
}

// The grammar list follows the course, not the order the points were written:
// the nine family cards first, then each unit's points under the unit's name.
function grammarGroups(q?: string) {
    const needle = (q || '').trim().toLowerCase();
    const all: any[] = ((D.grammar || []) as any[]).filter(
        (g) =>
            !needle ||
            String(g.title_ar || '').indexOf(needle) >= 0 ||
            String(g.title_en || '').toLowerCase().indexOf(needle) >= 0 ||
            String(g.rule_ar || '').toLowerCase().indexOf(needle) >= 0
    );
    const groups: any[] = [];
    ((D.units || []) as any[]).forEach((u) => {
        const pts = all.filter((g) => g.unit === u.id);
        // The level rides on the heading, as its own element ahead of the title:
        // an Arabic reader starts at the right, so a level inside the same run
        // would trail the title instead of leading it.
        if (pts.length) groups.push({ id: u.id, level: u.level || '', title: u.title_ar, points: pts });
    });
    // The nine book chapters are a reference appendix, not a lesson. They carry
    // no unit, so no unit's path or exam can reach them, and they sit last with
    // the practice button gone: what a unit teaches, the unit teaches.
    const loose = all.filter((g) => !g.unit);
    if (loose.length) groups.push({ id: 'base', title: 'ملحق القواعد', points: loose, appendix: true });
    return groups;
}

// The unit's words, grouped by the text that says them. The unit is built so
// every word is spoken in one of its texts, so the list reads as a script: a
// learner can see which moment each word belongs to instead of meeting it in a
// column with no place attached.
export function UnitWords({ unitId, onExit, onDrill, onHeard, heard }: { unitId: string; onExit: () => void; onDrill?: () => void; onHeard?: (id: string) => void; heard?: Record<string, 1> }) {
    const unit = (D.units || []).find((u: any) => u.id === unitId) || {};
    const { state, msg, playWord } = useVoice();
    const broken = useVoiceFailure();
    // A row on a phone that cannot speak says so: the mark turns to the mute
    // glyph and the reason sits above the list. A word that silently does
    // nothing is the one thing this screen must never do.
    const voiceNote = msg || (broken ? VOICE_MESSAGE[broken] : '');
    // wordById follows the alias a repeated headword leaves behind, so a unit
    // lists every word it teaches instead of silently losing the repeats.
    const words = (unit.vocab_ids || []).map((id: string) => wordById(id)).filter(Boolean) as any[];
    const texts = D.dialogues || [];
    const sections = unit.sections || [];
    const patternBoxes = (D.phrases || []).filter((x: any) => x.unit === unitId && Array.isArray(x.examples));
    // An A2 word names the text it is spoken in; an A1 word names its section.
    // Without the section fallback an A1 unit's list came up empty, which is
    // the worst version of this screen: a heading and no words under it.
    const keyOf = (w: any) => w.group || w.text || w.section || 'all';
    const order: string[] = [];
    words.forEach((w: any) => { const k = keyOf(w); if (order.indexOf(k) < 0) order.push(k); });
    const groupTitle = (tid: string) => {
        const d = texts.find((x: any) => x.id === tid);
        if (d) return d.title_ar;
        const s = sections.find((x: any) => x.id === tid);
        return s ? s.title_ar : tid === 'all' ? unit.title_ar || 'كلمات الوحدة' : tid;
    };
    return (
        <div className="fm-screen">
            <Top title={unit.title_ar || 'كلمات الوحدة'} onExit={onExit} />
            <p className="fm-dim fm-small">{wordNoun(words.length)}{unit.level === 'B2' ? ' في هذه الوحدة.' : '، مرتبة حسب المشهد الذي تسمع فيه كل كلمة.'} اضغط أي كلمة تسمعها مرتين: ببطء ثم بالسرعة الطبيعية.</p>
            {/* The row is done when every word has been heard, so the screen has to
                say how far along he is and mark each word as it registers. Without
                this the only signal was a tick he could not see until he left. */}
            {(() => {
                const heardCount = words.filter((w: any) => heard && heard[w.id]).length;
                const doneAll = words.length > 0 && heardCount === words.length;
                const left = words.length - heardCount;
                return (
                    <p className={'fm-heardcount' + (doneAll ? ' fm-heardcount-done' : '')}>
                        {doneAll ? <><Icon name="check" /> تم — كل كلمات الوحدة مسموعة</> :
                            <>{fmt(heardCount)} من {wordNoun(words.length)} — باقي {fmt(left)} لتُكمل هذه الخطوة</>}
                    </p>
                );
            })()}
            {!onDrill ? null : null}
            {voiceNote ? <p className="fm-dim fm-small fm-voicenote"><Mixed text={voiceNote} /></p> : null}
            {onDrill ? (
                <div className="fm-bigcard">
                    <p className="fm-dim fm-small">
                        تدريب صوتي: الكلمة، ثم جملتها مرتين، بلا توقف. شغّله مرة واحدة واستمع إلى آخره، وتُحتسب كل كلمات الوحدة.
                    </p>
                    <button type="button" className="fm-cta" onClick={onDrill}>شغّل التدريب الصوتي</button>
                </div>
            ) : null}
            {patternBoxes.map((box: any) => (
                <div className="fm-bigcard fm-patterns" key={box.id}>
                    <p className="fm-kicker">صندوق الصيغة</p>
                    <h3 className="fm-h3"><Mixed text={box.title_ar} /></h3>
                    <p className="fm-patwhen"><Mixed text={box.when_ar} /></p>
                    {box.examples.map((example: any) => (
                        <div key={example.en}>
                            <p className="fm-en" dir="ltr">
                                <span aria-label={example.ok ? 'صحيح' : 'خطأ'}>{example.ok ? '✓' : '✗'}</span> {example.en}
                            </p>
                            {!example.ok && example.why_ar ? (
                                <p className="fm-dim fm-small"><Mixed text={example.why_ar} /></p>
                            ) : null}
                        </div>
                    ))}
                </div>
            ))}
            {order.map((tid: string) => {
                const group = words.filter((w: any) => keyOf(w) === tid);
                return (
                    <div key={tid} className="fm-bigcard fm-wordgroup">
                        <h3 className="fm-h3">{groupTitle(tid)}</h3>
                        {group.map((w: any) => (
                            <button
                                type="button"
                                key={w.id}
                                data-wid={w.id}
                                className={'fm-wordrow' + (state === 'speaking' ? ' fm-wordrow-on' : '') + (heard && heard[w.id] ? ' fm-wordrow-heard' : '')}
                                onClick={() => { onHeard && onHeard(w.id); playWord(w.id, w.en); }}
                                aria-label={'اسمع ' + w.en}
                            >
                                <span className={"fm-wordrow-txt" + (w.sense ? " fm-wordrow-detail" : "")}>
                                    <span className="fm-en" dir="ltr"><Mixed text={w.en} /></span>
                                    <span className="fm-dim"><Mixed text={w.ar} /></span>
                                    {w.sense ? (
                                        <>
                                            <span className="fm-dim fm-small">{w.pos}</span>
                                            <span className="fm-en fm-small" dir="ltr">{w.sense}</span>
                                            <span className="fm-en fm-small" dir="ltr">{w.ex_en}</span>
                                            <span className="fm-dim fm-small"><Mixed text={w.ex_ar} /></span>
                                        </>
                                    ) : null}
                                </span>
                                {/* The speaker stays: a word heard once is still a
                                    word a learner may want again. The tick sits
                                    beside it rather than in its place. */}
                                <span className={'fm-wrowspk' + (broken ? ' fm-wrowspk-off' : '')}>
                                    <Icon name={broken ? 'mute' : 'speaker'} />
                                </span>
                                {heard && heard[w.id] ? (
                                    <span className="fm-wrowspk fm-wrowspk-heard" aria-label="مسموعة"><Icon name="check" /></span>
                                ) : null}
                            </button>
                        ))}
                    </div>
                );
            })}
            {(() => {
                const ret = (RETURNING[unitId] || []).map((r: any) => ({ r, w: wordById(r.id) })).filter((x: any) => x.w);
                if (!ret.length) return null;
                // The heading names the levels this list actually draws on,
                // read from each word's own unit rather than from the shape of
                // its id: an A2 word can carry a topic id.
                const lv = returningLabel(ret.map(({ w }: any) => w));
                return (
                    <div className="fm-bigcard fm-wordgroup">
                        <h3 className="fm-h3">{'كلمات من ' + lv + ' تعود في هذه الوحدة'}</h3>
                        <p className="fm-dim fm-small">
                            {'كلمات درستها في ' + lv + ' وتسمعها مرة أخرى في حوارات هذه الوحدة. اضغط أي كلمة تسمعها من جديد. هذه القائمة للسماع فقط — لا تُحتسب في خطوة هذه الوحدة.'}
                        </p>
                        {ret.map(({ r, w }: any) => (
                            <button
                                type="button"
                                key={r.id}
                                data-wid={w.id}
                                className={'fm-retrow' + (state === 'speaking' ? ' fm-wordrow-on' : '')}
                                onClick={() => { onHeard && onHeard(w.id); playWord(w.id, w.en); }}
                                aria-label={'اسمع ' + w.en}
                            >
                                <span className="fm-wordrow-txt">
                                    <span className="fm-en" dir="ltr"><Mixed text={w.en} /></span>
                                    <span className="fm-dim"><Mixed text={w.ar} /></span>
                                </span>
                                <span className={'fm-wrowspk' + (broken ? ' fm-wrowspk-off' : '')}>
                                    <Icon name={broken ? 'mute' : 'speaker'} />
                                </span>
                            </button>
                        ))}
                    </div>
                );
            })()}
        </div>
    );
}

// A grammar point with no exercises used to render one drill question whose
// options graded on click and then said nothing: no mark, no why, no next step.
// The answer was recorded and the learner was not told whether it was right, on
// the screen where he most needs to know which of four sentences was correct.
// This card gives the drill the same treatment the lesson row gives an item: the
// key is marked, his wrong pick is marked, and the why is printed underneath.
function DrillCard({ g, onAnswer }: { g: any; onAnswer: (id: string, ok: boolean) => void }) {
    const d = drillFor(g.id);
    const od = d ? orderOptions('drill#' + g.id, d.options || [], d.answer) : null;
    const [picked, setPicked] = useState<number | null>(null);
    if (!d || !od) return null;
    const done = picked !== null;
    const right = done && picked === od.ans;
    return (
        <div className="fm-grammarq">
            <p className="fm-ask fm-en" dir="ltr"><Mixed text={d.q} /></p>
            {od.opts.map((o: string, n: number) => (
                <button
                    type="button"
                    key={n}
                    disabled={done}
                    className={'fm-choice fm-en' + (done && n === od.ans ? ' fm-ok' : '') + (done && n === picked && n !== od.ans ? ' fm-no' : '') + (picked === n && !done ? ' fm-sel' : '')}
                    onClick={() => {
                        if (done) return;
                        setPicked(n);
                        onAnswer(g.id, n === od.ans);
                    }}
                >
                    <Mixed text={o} />
                    {done && n === od.ans && <span className="fm-mark"><Icon name="check" /></span>}
                    {done && n === picked && n !== od.ans && <span className="fm-mark"><Icon name="cross" /></span>}
                </button>
            ))}
            {done && (
                <div className="fm-bigcard">
                    <b>{right ? <>صحيح <Icon name="check" /></> : 'غير صحيح'}</b>
                    <p className="fm-why"><Mixed text={d.why} /></p>
                </div>
            )}
        </div>
    );
}

export function Library({ onExit, onGrammarAnswer, initialQuery }: { onExit: () => void; onGrammarAnswer: (id: string, ok: boolean) => void; initialQuery?: string }) {
    const [q, setQ] = useState(initialQuery || '');
    const [tab, setTab] = useState<'words' | 'grammar'>(initialQuery ? 'grammar' : 'words');
    const [runId, setRunId] = useState<string | null>(null);
    const { state, msg, play } = useVoice();
    // Every level's grammar point and every word, which is what the library is for: it asks
    // for all six banks and draws what has arrived, so a search on A1 answers at once and
    // the higher levels fill in underneath rather than holding the screen.
    const { pending: banksPending } = useAllLevels();
    const items = D.library.filter((x: any) => !q || x.en.indexOf(q.toLowerCase()) >= 0 || x.ar.indexOf(q) >= 0);

    if (runId) {
        return (
            <GrammarRun
                pointId={runId}
                onExit={() => setRunId(null)}
                onFinish={(ok) => {
                    onGrammarAnswer(runId, ok);
                    setRunId(null);
                }}
            />
        );
    }

    if (tab === 'grammar') {
        return (
            <div className="fm-screen">
                <Top title="المكتبة" onExit={onExit} />
                <div className="fm-seg">
                    <button type="button" className="fm-segbtn" onClick={() => setTab('words')}>تعبيرات</button>
                    <button type="button" className="fm-segbtn fm-segbtn-on" onClick={() => setTab('grammar')}>قواعد</button>
                </div>
                {banksPending.length > 0 && (
                    <div className="fm-bankstrip" role="status">
                        <i className="fm-bankdot" />
                        <span>جارٍ تحميل بقية المستويات… ({banksPending.join('، ')})</span>
                    </div>
                )}
                {msg && <p className="fm-vmsg">{msg}</p>}
                <div className="fm-list">
                    {grammarGroups(q).length === 0 && (
                        <div className="fm-bigcard fm-center">
                            <p className="fm-dim">لا توجد قاعدة بهذا البحث.</p>
                        </div>
                    )}
                    {grammarGroups(q).map((grp: any) => (
                        <div key={grp.id}>
                            <h3 className="fm-h3">
                                {grp.level ? <><span className="fm-dim fm-small">{grp.level}</span>{' · '}</> : null}
                                {grp.title}
                            </h3>
                            {grp.points.map((g: any) => (
                                <div className="fm-bigcard" key={g.id}>
                                    <div className="fm-soundhead">
                                        <span className="fm-soundtag">{g.title_ar}</span>
                                        <span className="fm-dim fm-en fm-gsub">{g.title_en}</span>
                                    </div>
                                    <p className="fm-rule"><Mixed text={g.rule_ar} /></p>
                                    {g.forms.map((f: any, n: number) => (
                                        <button type="button" className="fm-pair" key={n} onClick={() => play(f.example)}>
                                            <span className="fm-dim"><Mixed text={f.label} /></span>
                                            <span className="fm-en fm-exline"><Mixed text={f.example} /></span>
                                        </button>
                                    ))}
                                    {g.common_mistake_ar && (
                                        <div className="fm-why">
                                            {String(g.common_mistake_ar).split('\n').map((ln: string, n: number) => {
                                                // A label and an English sentence on one line fight over the
                                                // colon. Split them: the label keeps its colon, the English
                                                // keeps its own direction.
                                                const cut = ln.indexOf('|');
                                                if (cut < 0) return <p key={n} className="fm-whyp"><Mixed text={ln} /></p>;
                                                return (
                                                    <p key={n} className="fm-whyp">
                                                        <span className="fm-whylabel">{ln.slice(0, cut)}</span>
                                                        <span className="fm-whysay" dir="ltr"><Mixed text={ln.slice(cut + 1)} /></span>
                                                    </p>
                                                );
                                            })}
                                        </div>
                                    )}
                                    {g.reference ? (
                                        <p className="fm-dim fm-small">مرجع سريع. القاعدة تُدرَّس في وحدتها، وهذه بطاقة للرجوع إليها.</p>
                                    ) : g.exercises && g.exercises.length > 0 ? (
                                        <>
                                            <button type="button" className="fm-cta" onClick={() => setRunId(g.id)}>ابدأ التمارين الستة</button>
                                            <p className="fm-dim fm-small">{questionNoun(g.exercises.length)}: اختيار، وتصحيح، وترتيب، وجواب قصير، وما تقوله</p>
                                        </>
                                    ) : (
                                        <DrillCard g={g} onAnswer={onGrammarAnswer} />
                                    )}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="fm-screen">
            <Top title="المكتبة" onExit={onExit} />
            <div className="fm-seg">
                <button type="button" className="fm-segbtn fm-segbtn-on" onClick={() => setTab('words')}>تعبيرات</button>
                <button type="button" className="fm-segbtn" onClick={() => setTab('grammar')}>قواعد</button>
            </div>
            <input className="fm-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن تعبير…" />
            {msg && <p className="fm-vmsg">{msg}</p>}
            {!items.length && (
                <div className="fm-bigcard fm-center fm-empty">
                    <div className="fm-big"><Icon name="library" /></div>
                    <p className="fm-dim">لا شيء يطابق «{q}». جرّب كلمة أقصر، أو ابحث بالعربية.</p>
                    <button type="button" className="fm-cta" onClick={() => setQ('')}>امسح البحث</button>
                </div>
            )}
            <div className="fm-list">
                {items.map((x: any, i: number) => (
                    <div className="fm-libcard" key={i}>
                        <button type="button" className={'fm-libterm' + (state === 'speaking' ? ' fm-playing' : '')} onClick={() => play(x.en)}>
                            <span className="fm-en">{x.en}</span>
                            <span className="fm-spk"><Icon name="speaker" /></span>
                        </button>
                        <div className="fm-libar">{x.ar}</div>
                        <button type="button" className="fm-libex" onClick={() => play(x.ex_en)}>
                            <span className="fm-en">{x.ex_en}</span>
                        </button>
                        <div className="fm-libar fm-dim">{x.ex_ar}</div>
                        <span className="fm-tag">{x.type === 'idiom' ? 'تعبير' : x.type === 'saying' ? 'مثل' : 'شائع'}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function ExamScreen({ onExit }: { onExit: () => void }) {
    const [order, setOrder] = useState<number[] | null>(null);
    const [i, setI] = useState(0);
    const [pick, setPick] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const { msg, play } = useVoice();
    const total = D.quiz.length;

    function start() {
        const ids = D.quiz.map((_: any, n: number) => n);
        for (let k = ids.length - 1; k > 0; k--) {
            const j = Math.floor(Math.random() * (k + 1));
            const t = ids[k];
            ids[k] = ids[j];
            ids[j] = t;
        }
        setOrder(ids);
        setI(0);
        setPick(null);
        setScore(0);
    }

    if (!order) {
        return (
            <div className="fm-screen">
                <Top title="امتحان A1" onExit={onExit} />
                <div className="fm-body fm-body-mid">
                    <div className="fm-bigcard">
                        <p className="fm-dim">{questionNoun(total)}: معنى، ترتيب، سماع، وردّ في حوار.</p>
                        <p className="fm-dim fm-small">يمكنك الخروج في أي وقت والعودة إليه من جديد.</p>
                        <button type="button" className="fm-cta" onClick={start}>ابدأ</button>
                    </div>
                </div>
            </div>
        );
    }
    if (i >= order.length) {
        return (
            <div className="fm-screen">
                <Top title="امتحان A1" onExit={onExit} />
                <div className="fm-bigcard fm-center">
                    <div className="fm-big"><Icon name="target" /></div>
                    <h2 className="fm-bigh">{fmt(score)} من {fmt(order.length)}</h2>
                    <button type="button" className="fm-cta" onClick={start}>أعد الامتحان</button>
                </div>
            </div>
        );
    }
    const q = D.quiz[order[i]];
    const od = orderOptions('quiz#' + q.id, q.options || [], q.answer);
    return (
        <div className="fm-screen">
            <Top title="امتحان A1" onExit={onExit} />
            <div className="fm-lbar fm-lbar2"><i style={{ width: Math.round((i / order.length) * 100) + '%' }} /></div>
            {msg && <p className="fm-vmsg">{msg}</p>}
            <p className="fm-ask">{q.type === 'phrase' ? 'ماذا تقول؟' : q.type === 'reply' ? 'اختر الردّ' : q.type === 'gap' ? 'أكمل الفراغ' : q.type === 'listen' ? 'اسمع واختر' : 'اختر المعنى'}</p>
            <div className="fm-scenecard">
                {q.type === 'listen' ? (
                    <button type="button" className="fm-playbtn" onClick={() => play(q.prompt)}><Icon name="speaker" /></button>
                ) : (
                    <p className={'fm-qtext' + (q.type === 'phrase' || q.type === 'm2w' ? '' : ' fm-en')}>{q.prompt}</p>
                )}
            </div>
            {od.opts.map((o: string, n: number) => (
                <button
                    type="button"
                    key={n}
                    disabled={pick !== null}
                    className={'fm-choice' + (pick !== null && n === od.ans ? ' fm-ok' : '') + (pick !== null && n === pick && n !== od.ans ? ' fm-no' : '') + (q.type === 'm2w' || q.type === 'gap' ? ' fm-en' : ' fm-ar')}
                    onClick={() => {
                        setPick(n);
                        if (n === od.ans) setScore(score + 1);
                    }}
                >
                    {o}
                </button>
            ))}
            {pick !== null && (
                <>
                    <p className="fm-why">{q.why_ar}</p>
                    <button type="button" className="fm-cta" onClick={() => { setI(i + 1); setPick(null); }}>متابعة</button>
                </>
            )}
        </div>
    );
}

export function ProgressScreen({ p, onExit, lessons }: { p: Progress; onExit: () => void; lessons: any[] }) {
    const done = lessonsDone(p, lessons);
    return (
        <div className="fm-screen">
            <Top title="تقدّمي" onExit={onExit} />
            <div className="fm-statrow">
                <div className="fm-stat"><b>{fmt(p.streak)}</b><span>{streakText(p.streak)} <Icon name="flame" /></span></div>
                <div className="fm-stat"><b>{fmt(p.xp)}</b><span>{pointUnit(p.xp)} <Icon name="gem" /></span></div>
                <div className="fm-stat"><b>{fmt(done)}/{fmt(lessons.length)}</b><span>دروس</span></div>
            </div>
            <h3 className="fm-h3">إتقان الوحدات</h3>
            {D.units.map((u: any) => {
                const ul = lessons.filter((l: any) => l.unitId === u.id);
                const d = ul.filter((l: any) => p.lessons[l.id]).length;
                const pct = ul.length ? Math.round((d / ul.length) * 100) : 0;
                return (
                    <div className="fm-mastery" key={u.id}>
                        <div className="fm-mrow"><span>{u.title_ar}</span><span className="fm-dim">{fmt(pct)}%</span></div>
                        <div className="fm-lbar"><i style={{ width: pct + '%' }} /></div>
                    </div>
                );
            })}
            <h3 className="fm-h3">كلمات ضعيفة</h3>
            {weakList(p).length === 0 ? (
                <p className="fm-dim">لا توجد كلمات ضعيفة حتى الآن.</p>
            ) : (
                weakList(p).slice(0, 12).map((id) => {
                    const w = wordById(id);
                    if (!w) return null;
                    return (
                        <div className="fm-weak" key={id}>
                            <span className="fm-en">{w.en}</span>
                            <span className="fm-dim">{w.ar}</span>
                        </div>
                    );
                })
            )}
            <div className="fm-about" id="fm-about">
                <h3 className="fm-h3">عن التطبيق</h3>
                <p className="fm-dim fm-small">الأصوات وُلِّدت محليًا بمحرك Kokoro 82M المفتوح المصدر (Apache 2.0).</p>
                <p className="fm-dim fm-small">الإملاء بريطاني والنطق أمريكي (General American) عن قصد: الكلمة تُكتب كما تكتبها البريطانية وتُسمع كما تُنطق في الأمريكية.</p>
                <p className="fm-dim fm-small">
                    مستويات الكلمات مأخوذة من CEFR-J Wordlist Version 1.6، إعداد Yukio Tono، جامعة طوكيو
                    للدراسات الأجنبية، <span dir="ltr">https://www.cefr-j.org/download.html</span>، ويُستخدم
                    بترخيصه مع هذا الإسناد. المعاني والأمثلة والحوارات من كتابة FluentMe.
                </p>
            </div>
        </div>
    );
}
