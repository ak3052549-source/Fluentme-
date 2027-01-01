// The in-app dictionary: one field, two directions. An English word typed in finds its Arabic
// meanings, an Arabic word finds its English meanings, and the direction is decided by the script
// of what he typed rather than by a switch he has to set.
//
// The words are not ours. They come from English Wiktionary through the Kaikki extracts and are
// CC BY-SA 4.0, so every entry carries the source, its page, the licence and what was modified, and
// the credits screen is generated from those fields instead of being hand-written. The lookup rows
// stay word and meaning only, as he asked; the attribution lives one tap away behind the About line.
//
// No Arabic-script pronunciation appears here, by his rule.
import { useEffect, useMemo, useState } from 'react';
import type { DictEntry } from './dict/entries';
import { Icon } from './icons';

const AR = /[\u0600-\u06FF]/;
// Harakat and tatweel are stripped for matching only: a learner typing بلا حركات has to find the
// voweled headword, and the headword itself is shown exactly as the source wrote it.
// Harakat and tatweel are stripped for matching, the shadda is not: كتاب and كُتَّاب are different
// words and must not collide, while كتاب typed without vowels must still find كِتَاب.
const strip = (s: string) => s.replace(/[\u064B-\u0650\u0652\u0670\u0640]/g, '').toLowerCase().trim();

type Row = { e: DictEntry; key: string };

// The dictionary is 64,000 entries and 16 MB of data. It loads as its own chunk the first time the
// screen opens, so the rest of the app is not carrying it: a learner opening the course should not
// download a dictionary to see his next lesson.
function useEntries() {
    const [entries, setEntries] = useState<DictEntry[] | null>(null);
    // The chunk is 14 MB and it is fetched when this screen opens. Without a catch, a dropped
    // connection or a rotated chunk name left «جارٍ تحميل القاموس…» on screen for ever - a
    // permanent loading line, which is the worst failure state in the app because it looks like
    // patience. A failure is now a failure, and it offers the one thing that can fix it.
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);
    useEffect(() => {
        let live = true;
        setFailed(false);
        import('./dict/entries')
            .then((m) => {
                if (live) setEntries(m.ENTRIES);
            })
            .catch(() => {
                if (live) setFailed(true);
            });
        return () => {
            live = false;
        };
    }, [attempt]);
    return { entries, failed, retry: () => setAttempt((n) => n + 1) };
}

// The family index is generated from the source's own derived and related terms, so it is its own
// chunk: a learner who never types a word with a family should not download one.
type Families = { FAMILIES: Record<string, string[]>; MEMBER_OF: Record<string, string[]> };

function useFamilies() {
    const [fam, setFam] = useState<Families | null>(null);
    useEffect(() => {
        let live = true;
        import('./dict/families').then((m) => {
            if (live) setFam(m as Families);
        });
        return () => {
            live = false;
        };
    }, []);
    return fam;
}

// Inflected forms come from the source's own tables on the entry, so the map is a plain lookup and
// loads with the screen rather than with the app.
function useForms() {
    const [forms, setForms] = useState<Record<string, string> | null>(null);
    useEffect(() => {
        let live = true;
        import('./dict/forms').then((m) => {
            if (live) setForms(m.FORMS);
        });
        return () => {
            live = false;
        };
    }, []);
    return forms;
}

function useIndex(entries: DictEntry[] | null) {
    return useMemo(() => {
        const en: Row[] = [];
        const ar: Row[] = [];
        const heads = new Set<string>();
        for (const e of entries || []) {
            // An English lookup reads rows whose "en" is an English headword. In the Arabic-entry
            // layer "en" is a gloss - the English meaning of an Arabic word - so indexing it as a
            // headword put sentences like "the state of being distracted" in front of him as words.
            const englishRow = e.src === 'course' || e.src === 'FluentMe content' || e.src === 'en.wiktionary';
            if (!englishRow) continue;
            heads.add(strip(e.en));
            en.push({ e, key: strip(e.en) });
            // An Arabic lookup answers from the course and from the Arabic entry's own gloss. A
            // translation row taken from the English side is a meaning of the English word, not of
            // the Arabic one - it is how كتاب came to answer "application".
            // Our own rows are written pairs, so an Arabic lookup reads them the same way it reads the
            // course. A translation row from the English side is not, which is why it is excluded.
            if (e.src === 'course' || e.src === 'FluentMe content' || e.src.indexOf('Arabic entry') >= 0) ar.push({ e, key: strip(e.ar) });
        }
        // An Arabic lookup answers from the layers in a different order from an English one: the
        // course first, then the Arabic entry's own gloss, and only then a translation row taken
        // from the English side, which is where "بيت" would otherwise answer "home" before the
        // Arabic entry's own "house, building" is reached.
        const rank = (src: string) => (src === 'course' ? 0 : 1);
        ar.sort((a, b) => rank(a.e.src) - rank(b.e.src));
        return { en, ar, heads };
    }, [entries]);
}

const POS_AR: Record<string, string> = {
    noun: 'اسم',
    verb: 'فعل',
    adj: 'صفة',
    adv: 'ظرف',
    pron: 'ضمير',
    prep: 'حرف جر',
    conj: 'حرف ربط',
    phrase: 'عبارة',
    num: 'عدد',
    interj: 'تعجب',
    particle: 'أداة',
    det: 'أداة تعريف',
    article: 'أداة',
};

export function Dictionary({ onExit }: { onExit: () => void }) {
    const [q, setQ] = useState('');
    const [about, setAbout] = useState(false);
    const { entries, failed: entriesFailed, retry: retryEntries } = useEntries();
    const families = useFamilies();
    const forms = useForms();
    const idx = useIndex(entries);
    const query = strip(q);
    const arabic = AR.test(q);
    const pool = arabic ? idx.ar : idx.en;

    const hits = useMemo(() => {
        if (query.length < 1) return { exact: [] as Row[], near: [] as Row[] };
        const exact: Row[] = [];
        const near: Row[] = [];
        const seen = new Set<string>();
        const push = (list: Row[], r: Row) => {
            const k = strip(r.e.ar) + '|' + strip(r.e.en);
            if (seen.has(k)) return;
            seen.add(k);
            list.push(r);
        };
        for (const r of pool) {
            if (r.key === query) {
                push(exact, r);
            } else if (r.key.startsWith(query)) {
                push(near, r);
            }
            if (exact.length >= 30 && near.length >= 20) break;
        }
        // One row per meaning: the same headword with the same English sense twice - تلميذ and
        // تلميذة, or a voweled and an unvoweled spelling - is one row carrying both forms, because
        // two rows that differ only in gender look to a learner like a duplicate, not a distinction.
        const merge = (list: Row[]): Row[] => {
            const order: string[] = [];
            const byKey: Record<string, { e: DictEntry; forms: string[] }> = {};
            for (const r of list) {
                const k = strip(r.e.en) + '|' + strip(r.e.sense);
                if (!byKey[k]) {
                    byKey[k] = { e: r.e, forms: [r.e.ar] };
                    order.push(k);
                } else if (byKey[k].forms.indexOf(r.e.ar) < 0) {
                    byKey[k].forms.push(r.e.ar);
                }
            }
            return order.map((k) => ({ e: { ...byKey[k].e, ar: byKey[k].forms.join(' / ') }, key: k }));
        };
        return { exact: merge(exact).slice(0, 30), near: merge(near).slice(0, 20) };
    }, [query, pool]);

    // A word's family comes from the source's derived and related lists, never from a suffix rule,
    // and only from members that exist here as entries: a name he can tap has to lead to a meaning.
    // A member answers with its lemma's family, so distraction shows what distract shows.
    const inDict = idx.heads.has(query);
    const family = useMemo(() => {
        if (arabic || !families || !query) return { lemma: '', rows: [] as Row[] };
        const direct = families.FAMILIES[query] || [];
        const parents = families.MEMBER_OF[query] || [];
        const lemma = direct.length > 0 ? query : parents[0] || '';
        if (!lemma) return { lemma: '', rows: [] as Row[] };
        const members = families.FAMILIES[lemma] || [];
        const byHead = new Map<string, Row>();
        for (const r of idx.en) {
            if (!byHead.has(r.key)) byHead.set(r.key, r);
        }
        const rows: Row[] = [];
        // A member answers with its lemma: the lemma itself is the first row, because it is the word
        // the family is built from and the one he needs to see.
        if (lemma !== query) {
            const l = byHead.get(lemma);
            if (l) rows.push(l);
        }
        for (const m of members) {
            if (m === query || m === lemma) continue;
            const r = byHead.get(m);
            if (r) rows.push(r);
        }
        return { lemma, rows };
    }, [arabic, families, query, idx]);

    // A learner types the form he met, not the dictionary form. When the word he typed is not an
    // entry but the source lists it as a form of one, the entry it belongs to answers, with a line
    // saying which form he typed.
    const formOf = useMemo(() => {
        if (arabic || !forms || !query || idx.heads.has(query)) return { lemma: '', rows: [] as Row[] };
        const lemma = forms[query];
        if (!lemma || !idx.heads.has(lemma)) return { lemma: '', rows: [] as Row[] };
        // One row per Arabic meaning: be arrives from the course and from Wiktionary, and the two
        // rows saying كان are one fact, not two.
        const rows: Row[] = [];
        const seen = new Map<string, number>();
        for (const r of idx.en) {
            if (r.key !== lemma) continue;
            const k = strip(r.e.ar);
            const at = seen.get(k);
            if (at === undefined) {
                seen.set(k, rows.length);
                rows.push(r);
            } else if (!rows[at].e.sense && r.e.sense) {
                rows[at] = r;
            }
            if (rows.length >= 8) break;
        }
        return { lemma, rows };
    }, [arabic, forms, query, idx]);

    // A member shown in the family group is not repeated under the prefix divider: the same headword
    // with the same meaning twice on one screen reads as a duplicate, not as two facts.
    const nearOnly = useMemo(() => {
        const shown = new Set(family.rows.map((r) => strip(r.e.en)));
        return hits.near.filter((r) => !shown.has(strip(r.e.en)));
    }, [hits.near, family.rows]);

    function download() {
        // The manifest is generated from the entries themselves, so it cannot drift from what the
        // screen shows. One line per entry, every attribution field included.
        const rows = (entries || []).map((e) => [e.en, e.ar, e.pos, e.sense, e.src, e.url, e.lic, e.mod].map((x) => '"' + String(x).replace(/"/g, '""') + '"').join(','));
        const csv = 'en,ar,pos,sense,source,url,licence,modification\n' + rows.join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'fluentme-dictionary-credits.csv';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }

    if (about) {
        const bySource = new Map<string, number>();
        for (const e of entries || []) bySource.set(e.src, (bySource.get(e.src) || 0) + 1);
        return (
            <div className="fm-screen">
                <div className="fm-screentop">
                    <button type="button" className="fm-x" onClick={() => setAbout(false)} aria-label="رجوع"><Icon name="cross" /></button>
                    <h2 className="fm-screenh">حول بيانات القاموس</h2>
                </div>
                <div className="fm-body">
                    <div className="fm-bigcard">
                        <p className="fm-dim fm-small">
                            الكلمات في هذا القاموس ليست من تأليفنا. مصدرها ويكاموس الإنجليزي، من خلال مستخلصات Kaikki، وهي منشورة
                            برخصة المشاع الإبداعي نَسب المُصنَّف - الترخيص بالمثل 4.0 (CC BY-SA 4.0). كل مدخل يحتفظ باسم المصدر
                            ورابط صفحته والرخصة ووصف التعديل، والقائمة الكاملة قابلة للتنزيل من هنا.
                        </p>
                        <p className="fm-dim fm-small" dir="ltr" style={{ textAlign: 'left' }}>
                            The words in this dictionary are not ours. They come from English Wiktionary through the Kaikki
                            extracts and are published under CC BY-SA 4.0. Every entry keeps its source, page URL, licence and a
                            note of what was modified. The full credits list downloads from here.
                        </p>
                        <p className="fm-dim fm-small">
                            وفيه مجموعة صغيرة من الكلمات كتبناها بأنفسنا لسدّ ثغرات لا يغطيها المصدر، وهي مسجّلة في القائمة باسم
                            «FluentMe content» وعددها ظاهر أمامها.
                        </p>
                        <p className="fm-dim fm-small" dir="ltr" style={{ textAlign: 'left' }}>
                            A small set of words is written in-house to fill gaps the source does not cover. They are listed
                            as "FluentMe content" with their count beside them.
                        </p>
                        <p className="fm-dim fm-small">
                            الرخصة: <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>
                            {' · '}
                            شروط الاستخدام: <a href="https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use" target="_blank" rel="noreferrer">Wikimedia</a>
                        </p>
                        <ul className="fm-credits">
                            {Array.from(bySource.entries()).map(([s, n]) => (
                                <li key={s}>
                                    <b dir="ltr">{s}</b> · {n} مدخل
                                </li>
                            ))}
                        </ul>
                        <button type="button" className="fm-cta" onClick={download}>تنزيل قائمة الحقوق</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="fm-screen">
            <div className="fm-screentop">
                <button type="button" className="fm-x" onClick={onExit} aria-label="رجوع"><Icon name="cross" /></button>
                <h2 className="fm-screenh">القاموس</h2>
            </div>
            <div className="fm-body">
                <input
                    className="fm-input fm-dictq"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="اكتب كلمة بالإنجليزية أو بالعربية"
                    aria-label="ابحث في القاموس"
                    autoComplete="off"
                    spellCheck={false}
                    dir="auto"
                />
                {!entries ? (
                    entriesFailed ? (
                        <div className="fm-dim fm-small fm-dicthint">
                            <p>تعذّر تحميل القاموس. قد تكون نسخة التطبيق تغيّرت وأنت على الشاشة.</p>
                            <button type="button" className="fm-cta fm-cta-sm" onClick={retryEntries}>أعد المحاولة</button>
                        </div>
                    ) : (
                        <p className="fm-dim fm-small fm-dicthint">جارٍ تحميل القاموس…</p>
                    )
                ) : query.length === 0 ? (
                    <p className="fm-dim fm-small fm-dicthint">اكتب كلمة واحدة. الإنجليزية تجد العربية، والعربية تجد الإنجليزية.</p>
                ) : hits.exact.length === 0 && nearOnly.length === 0 && family.rows.length === 0 && formOf.rows.length === 0 ? (
                    <p className="fm-dim fm-small fm-dicthint">لا توجد نتائج لهذه الكلمة في القاموس بعد.</p>
                ) : (
                    <div className="fm-dictlist">
                        {hits.exact.map((r, i) => {
                            const head = arabic ? r.e.ar : r.e.en;
                            const mean = arabic ? r.e.en : r.e.ar;
                            return (
                                <div className="fm-dictrow" key={r.e.en + '|' + r.e.ar + '|' + i}>
                                    <div className="fm-dicthead" dir={arabic ? 'rtl' : 'ltr'}>{head}</div>
                                    <div className="fm-dictmean" dir={arabic ? 'ltr' : 'rtl'}>{mean}</div>
                                    {!arabic && r.e.sense ? <div className="fm-dictsense" dir="ltr">{r.e.sense}</div> : null}
                                    <div className="fm-dictpos">{POS_AR[r.e.pos] || r.e.pos}</div>
                                </div>
                            );
                        })}
                        {formOf.rows.length > 0 ? (
                            <>
                                <p className="fm-dictdiv fm-dictdiv-form">«<bdi>{query}</bdi>» صيغة من «<bdi>{formOf.lemma}</bdi>»</p>
                                {formOf.rows.map((r, i) => (
                                    <div className="fm-dictrow" key={'m' + r.e.en + '|' + r.e.ar + '|' + i}>
                                        <div className="fm-dicthead" dir="ltr">{r.e.en}</div>
                                        <div className="fm-dictmean" dir="rtl">{r.e.ar}</div>
                                        {r.e.sense ? <div className="fm-dictsense" dir="ltr">{r.e.sense}</div> : null}
                                        <div className="fm-dictpos">{POS_AR[r.e.pos] || r.e.pos}</div>
                                    </div>
                                ))}
                            </>
                        ) : null}
                        {family.rows.length > 0 && formOf.rows.length === 0 ? (
                            <>
                                {!inDict ? (
                                    <p className="fm-dictnone">لا يوجد مدخل لهذه الكلمة هنا، وهذه عائلتها.</p>
                                ) : null}
                                <p className="fm-dictdiv fm-dictdiv-fam">عائلة الكلمة «<bdi>{family.lemma}</bdi>»</p>
                                {family.rows.map((r, i) => (
                                    <div className="fm-dictrow fm-dictrow-fam" key={'f' + r.e.en + '|' + r.e.ar + '|' + i}>
                                        <div className="fm-dicthead" dir="ltr">{r.e.en}</div>
                                        <div className="fm-dictmean" dir="rtl">{r.e.ar}</div>
                                        {r.e.sense ? <div className="fm-dictsense" dir="ltr">{r.e.sense}</div> : null}
                                        <div className="fm-dictpos">{POS_AR[r.e.pos] || r.e.pos}</div>
                                    </div>
                                ))}
                            </>
                        ) : null}
                        {nearOnly.length > 0 ? (
                            <>
                                <p className="fm-dictdiv">كلمات تبدأ بـ «{arabic ? q.trim() : q.trim().toLowerCase()}»</p>
                                {nearOnly.map((r, i) => {
                                    const head = arabic ? r.e.ar : r.e.en;
                                    const mean = arabic ? r.e.en : r.e.ar;
                                    return (
                                        <div className="fm-dictrow fm-dictrow-near" key={'n' + r.e.en + '|' + r.e.ar + '|' + i}>
                                            <div className="fm-dicthead" dir={arabic ? 'rtl' : 'ltr'}>{head}</div>
                                            <div className="fm-dictmean" dir={arabic ? 'ltr' : 'rtl'}>{mean}</div>
                                            {!arabic && r.e.sense ? <div className="fm-dictsense" dir="ltr">{r.e.sense}</div> : null}
                                            <div className="fm-dictpos">{POS_AR[r.e.pos] || r.e.pos}</div>
                                        </div>
                                    );
                                })}
                            </>
                        ) : null}
                    </div>
                )}
                <button type="button" className="fm-dictabout" onClick={() => setAbout(true)}>
                    البيانات من ويكاموس · CC BY-SA 4.0 · حول البيانات
                </button>
            </div>
        </div>
    );
}
