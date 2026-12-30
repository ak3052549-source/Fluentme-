// A probe, not shipped: every vocabulary item's options with the gloss each option belongs to, so a
// scan can ask whether a distractor is another word's translation of the same idea. The app builds
// these options at run time, so nothing on disk holds the item.
import { VOCAB } from '../src/data/indexAll';
import { wordOptions } from '../src/Learn';

const glossOf = new Map<string, string>();
for (const w of (VOCAB as any[])) glossOf.set(String(w.en), String(w.ar || ''));

const rows: any[] = [];
for (const w of (VOCAB as any[])) {
    let o: any = null;
    try { o = wordOptions(w); } catch (e) { continue; }
    if (!o || !Array.isArray(o.list)) continue;
    const opts = o.list.map((x: any) => (typeof x === 'string' ? x : (x && x.en) || ''));
    const key = opts[o.answer] || '';
    rows.push({ id: w.id, unit: w.unit, en: w.en, ar: String(w.ar || ''), sense: String(w.sense || ''), key,
                opts: opts.map((en: string) => ({ en, ar: glossOf.get(en) || '' })) });
}
console.log(JSON.stringify({ items: rows }));
