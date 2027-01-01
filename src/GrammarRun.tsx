// The six exercises of one grammar point, one item at a time. Each kind is
// answered its own way: a choice, a written correction, a sentence built from
// its words, a short answer, and the one where the learner picks what they
// would say. The why is what the learner sees when they get it wrong, and the
// score at the end goes to the same scheduler the words use.
import { useEffect, useState } from 'react';
import { D } from './data';
import { Icon } from './icons';
import { playCue, unlockSound } from './sfx';
import { fmt } from './ar';
import { Mixed } from './bidi';
import { orderOptions } from './optorder';
import { lessonCounter } from './lessonQueue';
import { TitleText } from './unitTitle';

type Ex = any;

function norm(s: string): string {
    return String(s || '')
        .toLowerCase()
        .replace(/[.!?،؟]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

// Free production is compared on words, not on typing: case, punctuation,
// spacing and contractions are the learner's habits, not their grammar. "I've
// been" and "I have been" are the same answer, and marking one wrong would be
// the naive error this app keeps out.
function normAnswer(s: string): string {
    return String(s || '')
        .toLowerCase()
        .replace(/[’‘]/g, "'")
        .replace(/\bcan't\b/g, 'cannot')
        .replace(/n't\b/g, ' not')
        .replace(/'re\b/g, ' are')
        .replace(/'ve\b/g, ' have')
        .replace(/'ll\b/g, ' will')
        .replace(/'m\b/g, ' am')
        .replace(/'d\b/g, ' would')
        .replace(/'s\b/g, ' is')
        .replace(/[^a-z0-9 ]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function shuffle<T>(a: T[]): T[] {
    const out = a.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = out[i];
        out[i] = out[j];
        out[j] = t;
    }
    return out;
}

// The answer box prints the tiles in the order they were picked, which is the order the grader
// compares. It used to print one slot per stored token and put each tile back in its stored place,
// so the box always showed the correct sentence however the learner had arranged it - and the card
// then marked a correct arrangement wrong. 28 December 2026. Named so the behaviour is what a test
// holds rather than the shape of the map.
function pickedOrder(built: number[], tokens: string[]) {
    return built.map((n: number) => (
        <span key={n} className="fm-slot fm-slot-on fm-en">{tokens[n]}</span>
    ));
}

export function GrammarRun({
    pointId,
    onExit,
    onFinish,
}: {
    pointId: string;
    onExit: () => void;
    onFinish: (ok: boolean, score: number, total: number) => void;
}) {
    const g = (D.grammar || []).find((x: any) => x.id === pointId);
    const items: Ex[] = (g && g.exercises) || [];
    const total = items.length;

    // The counter is drawn only after the first paint: the row flashed ١ / ١ while its items
    // were still arriving, and a counter that shows a wrong total for a frame is the same
    // fault as one that shows a position past its total. Nothing is better than a wrong
    // number (Ahmed, 28 December 2026).
    const [ready, setReady] = useState(false);
    useEffect(() => { setReady(true); }, []);
    const [i, setI] = useState(0);
    const [picked, setPicked] = useState<number | null>(null);
    const [typed, setTyped] = useState('');
    const [built, setBuilt] = useState<number[]>([]);
    const [checked, setChecked] = useState(false);
    const [ok, setOk] = useState(false);
    // A 'say' item with no options is a production item: the learner writes the
    // sentence and, when it does not match word for word, marks it himself. The
    // app cannot judge free production honestly, so it never pretends to.
    const [sayAsk, setSayAsk] = useState(false);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    // Every ordering item gets its own shuffled tile order. This used to be built
    // from items[0] alone and reused only when i === 0, so from the second order
    // item on the tiles were drawn in the answer's own order: the sentence was
    // handed over already sequenced and the item measured nothing.
    const [orders] = useState<number[][]>(() => items.map((it: Ex): number[] => {
        if (!it || it.kind !== 'order') return [];
        const base = it.tokens.map((_: string, n: number) => n);
        const mixed = shuffle(base.slice());
        // A shuffle can land on the answer's own order - one chance in six for a
        // three-token item - and an ordering item that renders in order hands the
        // learner the answer and tests nothing. Rotate by one when that happens,
        // so the tiles are never in the order the sentence is written in.
        if (mixed.length > 1 && mixed.every((v, i) => v === base[i])) mixed.push(mixed.shift() as number);
        return mixed as number[];
    }));

    if (!g || total === 0) {
        return (
            <div className="fm-screen fm-fill">
                <div className="fm-screentop">
                    <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
                    <h2 className="fm-screenh"><TitleText text={g ? g.title_ar : ''} /></h2>
                </div>
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <p className="fm-dim">تمارين هذه القاعدة داخل وحدتها في المسار.</p>
                        <button type="button" className="fm-cta" onClick={onExit}>حسنًا</button>
                    </div>
                </div>
            </div>
        );
    }

    const head = (
        <div className="fm-screentop">
            <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
            <h2 className="fm-screenh"><TitleText text={g.title_ar} /></h2>
        </div>
    );

    if (finished) {
        const good = score >= Math.ceil(total * 0.8);
        return (
            <div className="fm-screen fm-fill">
                {head}
                <div className="fm-body">
                    <div className="fm-bigcard fm-center">
                        <div className="fm-big" style={{ color: good ? 'var(--sage)' : 'var(--clay)' }}><Icon name={good ? 'star' : 'compass'} /></div>
                        <h2 className="fm-bigh">{fmt(score)} من {fmt(total)}</h2>
                        <p className="fm-dim">{good ? 'النقطة تمّت. ستعود في المراجعة.' : 'النقطة تحتاج جولة أخرى. ستعود قريبًا في المراجعة.'}</p>
                        <button type="button" className="fm-cta" onClick={() => onFinish(good, score, total)}>تم</button>
                    </div>
                </div>
            </div>
        );
    }

    const ex = items[i];
    // An answer item with no options is a production item: the learner writes the
    // reply with nothing in front of them. It used to be classed as a choice and
    // rendered an empty option list, so the item could not be answered at all.
    // A 'say' item carries an Arabic instruction and the sentences it accepts,
    // and no options at all: it is a production item like 'answer'. It used to
    // fall into the choice branch, which drew an empty option list under the
    // Arabic prompt and left تحقّق disabled - a dead end on unit 9's last row,
    // where the row could not be finished at all.
    const hasOptions = Array.isArray(ex.options) && ex.options.length > 0;
    const isSay = ex.kind === 'say';
    const isSayProd = isSay && !hasOptions;
    const isFreeAnswer = (ex.kind === 'answer' && !hasOptions) || isSayProd;
    const isChoice = (ex.kind === 'choice' || ex.kind === 'answer' || ex.kind === 'say') && !isFreeAnswer;
    // A correction item usually says nothing about what it wants: «صحّح الجملة» over a
    // sentence that is already grammatical asks the learner to find a fault that is not
    // there, and a sentence with two possible repairs gets one of them marked wrong.
    // Four items carry prompt_ar, which states the task instead of naming an error. An
    // item without it renders exactly as before.
    const fixPrompt = ex.kind === 'fix' && ex.prompt_ar ? ex.prompt_ar : null;
    const prompt = isSay ? ex.prompt_ar : ex.q;
    const sayAccepted = (isSayProd ? [ex.answer, ...(ex.accept || [])] : []).filter(Boolean) as string[];
    // One test for "is this sentence one of the accepted ones", used by the grader
    // and by the self-mark alike. They disagreed before: the grader said no while
    // the screen showed the learner's sentence as the expected one.
    const sayMatches = (t: string) => sayAccepted.some((a) => normAnswer(a) === normAnswer(t));
    // A variant list only helps when it says something the learner did not write.
    // Comparing on the same normalisation the grader uses means a typed answer that
    // already matched does not come back at him a second time as "also accepted".
    const extraAccepted: string[] = isFreeAnswer
        ? ([ex.answer, ...(ex.accept || [])] as string[]).filter((a) => a && normAnswer(a) !== normAnswer(typed))
        : [];
    // Last line of defence: an item that reached the choice branch with nothing
    // to choose between draws a screen nobody can answer. Say so instead.
    const brokenChoice = isChoice && !hasOptions;
    const tokens: number[] = ex.kind === 'order' ? (orders[i] && orders[i].length ? orders[i] : (ex.tokens || []).map((_: string, n: number) => n)) : (ex.tokens || []).map((_: string, n: number) => n);
    const sentence = built.map((n) => ex.tokens[n]).join(' ');
    // The fixed "?" is for a sentence whose answer ends in one but whose tiles do
    // not carry it. When the tiles already include the mark, printing the fixed
    // one as well gave every question-mark order item two identical "?" tiles -
    // noise on the bank, and a learner left wondering which one to use.
    const tokenHasMark = (ex.tokens || []).some((t: string) => ['?', '؟'].indexOf(String(t).trim()) >= 0);
    const mark = !tokenHasMark && String(ex.answer || '').trim().endsWith('?') ? '?' : '';
    // The stored index is always 0, so the options are ordered from the item's own key.
    const od = isChoice ? orderOptions(pointId + '#' + i, ex.options || [], ex.answer) : { opts: [], ans: -1 };

    const canCheck = checked ? true : brokenChoice ? true : isSayProd ? typed.trim().length > 0 : isChoice ? picked !== null : (ex.kind === 'fix' || isFreeAnswer) ? typed.trim().length > 0 : ex.kind === 'order' ? built.length === ex.tokens.length : built.length > 0;

    function check() {
        // An item with nothing to choose between is not scored: the button says
        // skip and moves on, because a screen nobody can answer must not also
        // trap the learner in the row.
        if (brokenChoice) { next(); return; }
        if (isSayProd) {
            if (sayMatches(typed)) {
                // A correct answer that is not counted is the worst kind of wrong:
                // the screen says صحيح and the row total ignores it.
                setOk(true); setChecked(true); setScore(score + 1); unlockSound(); return;
            }
            // Not a match is not a mistake. Show the model and let him decide.
            setSayAsk(true);
            return;
        }
        let good = false;
        if (isChoice) good = picked === od.ans;
        else if (ex.kind === 'fix') good = (ex.accept || []).some((a: string) => norm(a) === norm(typed));
        else if (isFreeAnswer) good = [ex.answer, ...(ex.accept || [])].filter(Boolean).some((a: string) => norm(a) === norm(typed));
        else if (ex.kind === 'order') good = norm(sentence) === norm(ex.answer);
        unlockSound();
        playCue(good ? 'correct' : 'wrong');
        setOk(good);
        setChecked(true);
        if (good) setScore(score + 1);
    }

    function next() {
        if (i + 1 >= total) { setFinished(true); return; }
        setI(i + 1);
        setPicked(null);
        setTyped('');
        setBuilt([]);
        setChecked(false);
        setOk(false);
    }

    return (
        <div className="fm-screen fm-run">
            {head}
            <div className="fm-body">
                {i === 0 && g.guide_before_practice && (
                    <div className="fm-bigcard fm-patterns fm-b2-grammar-guide">
                        <p className="fm-patwhen"><Mixed text={g.rule_ar} /></p>
                        {(g.examples || []).map((example: string) => (
                            <p key={example} className="fm-en" dir="ltr">{example}</p>
                        ))}
                    </div>
                )}
                {ready && total > 0 && (() => {
                    const shown = lessonCounter(i + 1, total);
                    return <p className="fm-ask fm-dim">{fmt(shown.pos)} / {fmt(shown.len)}</p>;
                })()}
                {ex.kind === 'fix' || isFreeAnswer ? (
                    <>
                        <p className="fm-ask fm-ask2">{fixPrompt ? fixPrompt : isSayProd ? 'قلها بالإنجليزية' : isFreeAnswer ? 'اكتب الجواب' : 'صحّح الجملة'}</p>
                        <p className="fm-dim fm-small">{fixPrompt ? 'المطلوب' : isSayProd ? 'المطلوب' : isFreeAnswer ? 'السؤال' : 'الجملة الخطأ'}</p>
                        <div className="fm-bigcard">
                            {isSayProd
                                ? <p className="fm-dim">{ex.prompt_ar}</p>
                                : <p className="fm-en fm-exline" dir="ltr">{isFreeAnswer ? ex.q : ex.wrong}</p>}
                        </div>
                        {/* A sentence the learner writes needs to be readable while they
                            write it. A single-line field cut it off mid-word at the
                            right edge; this one wraps and grows. */}
                        {/* Once the answer is submitted the field has nothing left to
                            do: the settled panel and the comparison card both print the
                            sentence. It used to come back on the settled screen and the
                            learner's sentence appeared twice. */}
                        {!checked && (
                            <>
                                <p className="fm-dim fm-small">{isFreeAnswer ? 'جوابك' : 'تصحيحك'}</p>
                                <textarea
                                    className="fm-input fm-input-wrap fm-en"
                                    dir="ltr"
                                    rows={2}
                                    autoCapitalize="none"
                                    autoCorrect="off"
                                    spellCheck={false}
                                    value={typed}
                                    disabled={checked}
                                    onChange={(e) => setTyped(e.target.value)}
                                    placeholder={isFreeAnswer ? 'اكتب الجواب بالإنجليزية' : 'اكتب الجملة الصحيحة'}
                                />
                            </>
                        )}
                        {isSayProd && sayAsk && !checked && (
                            <div className="fm-bigcard">
                                {/* The app does not decide this one. It shows what the
                                    sentence should have been and asks the learner to say
                                    whether he wrote the same thing; a false wrong on a
                                    correct sentence is worse than an unanswered one. */}
                                <p className="fm-dim fm-small">جوابك</p>
                                <p className="fm-en fm-exline" dir="ltr">{typed}</p>
                                <p className="fm-dim fm-small">قارن جوابك بالجواب المتوقع</p>
                                <p className="fm-en fm-exline" dir="ltr">{sayAccepted[0]}</p>
                                <p className="fm-ask fm-ask2">هل ما كتبته هو نفسه؟ القرار قرارك.</p>
                                {/* Both outlined, neither primary: a learner who can see the
                                    model answer must not be nudged by button weight into
                                    passing himself. */}
                                <button type="button" className="fm-cta" style={{ background: 'transparent', color: 'var(--clay)', border: '1.5px solid var(--clay)', boxShadow: 'none' }} onClick={() => { setOk(true); setChecked(true); setSayAsk(false); setScore(score + 1); }}>نعم، هذا ما كتبته</button>
                                <button type="button" className="fm-cta" style={{ background: 'transparent', color: 'var(--clay)', border: '1.5px solid var(--clay)', boxShadow: 'none' }} onClick={() => { setOk(false); setChecked(true); setSayAsk(false); }}>لا، أخطأت</button>
                            </div>
                        )}
                        {checked && (
                            <div className="fm-bigcard">
                                {/* A typed answer is echoed back as typed. The line used to
                                    print the stored answer, so a learner who wrote
                                    "Can I have the bill, please?" read back
                                    "Can I have the bill?" and saw their own sentence with
                                    words removed. The accepted form is shown beside it only
                                    when it differs from what they wrote. */}
                                {/* The learner's own sentence, labelled. Without the
                                    label it sat between المطلوب and صحيح and read as the
                                    expected answer. */}
                                {isFreeAnswer ? <p className="fm-dim fm-small">جوابك</p> : null}
                                <p className="fm-en fm-exline" dir="ltr">{isFreeAnswer ? (typed.trim() || ex.answer) : ex.accept[0]}</p>
                                {extraAccepted.length ? (
                                    <p className="fm-dim fm-small">وأيضًا مقبول: <span className="fm-en" dir="ltr">{extraAccepted.join(' / ')}</span></p>
                                ) : null}
                                {/* The reason is drawn once, in the settled panel below,
                                    which every kind shares. It used to be drawn here as
                                    well, so a correction item printed its explanation
                                    twice on the same screen. */}
                            </div>
                        )}
                    </>
                ) : ex.kind === 'order' ? (
                    <>
                        <p className="fm-ask fm-ask2">رتّب الكلمات</p>
                        {/* The sentence the learner is asked to build, in Arabic. Without
                            it the screen showed five English tiles and no meaning at all,
                            so the item was solvable only when one arrangement happened to
                            be the only grammatical one. Every order item carries this in
                            the data now, and a check holds that. */}
                        {ex.sentenceAr ? <p className="fm-hint">{ex.sentenceAr}</p> : null}
                        {/* The answer is an English sentence inside an Arabic page, so
                            the row itself carries dir="ltr": the first tile picked
                            lands in the leftmost slot and the sentence reads the way
                            English reads. Set on the row, not per tile. */}
                        <div className="fm-answerslots" dir="ltr">
                            {/* The box prints the tiles in the order they were picked, which is
                                the order the grader compares. It used to print one slot per stored
                                token and put each tile back in its stored place, so the box always
                                showed the correct sentence however the learner had arranged it -
                                and the card then marked a correct arrangement wrong, teaching the
                                collocation the box already displayed. 28 December 2026. */}
                            {pickedOrder(built, ex.tokens)}
                            {Array.from({ length: Math.max(0, ex.tokens.length - built.length) }).map((_, k) => (
                                <span key={'e' + k} className="fm-slot fm-en" />
                            ))}
                            {mark ? <span className="fm-slot fm-slot-fixed fm-en">{mark}</span> : null}
                        </div>
                        <div className="fm-grades" dir="ltr">
                            {tokens.filter((n) => built.indexOf(n) < 0).map((n) => (
                                <button type="button" key={n} className="fm-chip2 fm-en" disabled={checked} onClick={() => setBuilt([...built, n])}>
                                    {ex.tokens[n]}
                                </button>
                            ))}
                        </div>
                        {built.length > 0 && !checked && (
                            <button type="button" className="fm-segbtn" onClick={() => setBuilt([])}>مسح</button>
                        )}
                        {checked && (
                            <div className="fm-bigcard">
                                <p className="fm-en fm-exline" dir="ltr">{ex.answer}</p>
                                {/* The why line is printed once, by the shared feedback
                                    block below; printing it here too made every order item
                                    show its explanation twice. */}
                            </div>
                        )}
                    </>
                ) : (
                    <>
                        <p className="fm-ask fm-en" dir="ltr">{prompt}</p>
                        {brokenChoice ? (
                            <p className="fm-clipwarn">هذا السؤال ناقص ولا يمكن الإجابة عنه. تخطَّه للمتابعة.</p>
                        ) : null}
                        {od.opts.map((o: string, n: number) => (
                            <button
                                type="button"
                                key={n}
                                disabled={checked}
                                className={'fm-choice fm-en' + (checked && n === od.ans ? ' fm-ok' : '') + (checked && n === picked && n !== od.ans ? ' fm-no' : '') + (picked === n && !checked ? ' fm-sel' : '')}
                                onClick={() => setPicked(n)}
                            >
                                <Mixed text={o} />
                                {checked && n === od.ans && <span className="fm-mark"><Icon name="check" /></span>}
                                {checked && n === picked && n !== od.ans && <span className="fm-mark"><Icon name="cross" /></span>}
                            </button>
                        ))}
                    </>
                )}

            </div>
            <div className="fm-run-foot">
                {checked && (
                    <div className="fm-bigcard">
                        <b>{ok ? <>صحيح <Icon name="check" /></> : 'غير صحيح'}</b>
                        <p className="fm-why"><Mixed text={ex.why} /></p>
                    </div>
                )}
            {checked ? (
                <button type="button" className="fm-cta" onClick={next}>{i + 1 >= total ? 'أنهِ النقطة' : 'التالي'}</button>
            ) : (
                <>
                    {/* While the learner is asked to mark his own sentence, تحقّق
                        has nothing left to do; the two buttons above are the way on. */}
                    {!(sayAsk && !checked) && (
                        <button type="button" className={'fm-cta' + (canCheck ? '' : ' fm-cta-off')} disabled={!canCheck} onClick={check}>تحقّق</button>
                    )}
                </>
            )}
            </div>
        </div>
    );
}
