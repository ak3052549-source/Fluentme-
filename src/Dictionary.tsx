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
    useEffect(() => {
        let live = true;
        import('./dict/entries').then((m) => {
            if (live) setEntries(m.ENTRIES);
        });
        return () => {
            live = false;
        };
    }, []);
    return entries;
}

function useIndex(entries: DictEntry[] | null) {
    return useMemo(() => {
        const en: Row[] = [];
        const ar: Row[] = [];
        for (const e of entries || []) {
            en.push({ e, key: strip(e.en) });
            // An Arabic lookup answers from the course and from the Arabic entry's own gloss. A
            // translation row taken from the English side is a meaning of the English word, not of
            // the Arabic one - it is how كتاب came to answer "application".
            if (e.src === 'course' || e.src.indexOf('Arabic entry') >= 0) ar.push({ e, key: strip(e.ar) });
        }
        // An Arabic lookup answers from the layers in a different order from an English one: the
        // course first, then the Arabic entry's own gloss, and only then a translation row taken
        // from the English side, which is where "بيت" would otherwise answer "home" before the
        // Arabic entry's own "house, building" is reached.
        const rank = (src: string) => (src === 'course' ? 0 : 1);
        ar.sort((a, b) => rank(a.e.src) - rank(b.e.src));
        return { en, ar };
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
    const entries = useEntries();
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
                    <p className="fm-dim fm-small fm-dicthint">جارٍ تحميل القاموس…</p>
                ) : query.length === 0 ? (
                    <p className="fm-dim fm-small fm-dicthint">اكتب كلمة واحدة. الإنجليزية تجد العربية، والعربية تجد الإنجليزية.</p>
                ) : hits.exact.length === 0 && hits.near.length === 0 ? (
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
                        {hits.near.length > 0 ? (
                            <>
                                <p className="fm-dictdiv">كلمات تبدأ بـ «{q.trim()}»</p>
                                {hits.near.map((r, i) => {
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
