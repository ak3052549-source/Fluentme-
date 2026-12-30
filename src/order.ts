// The accepted orders of a word-order item.
//
// Two ways an entry can say which orders of its example sentence are right. `ex_en_alt` lists them
// outright, which is what the eleven entries read on 30 December carry. `ex_en_float` declares a word
// and the slots it may occupy - `{ word: 'now', slots: [3] }` - and the orders are generated from that
// declaration, so an author cannot produce a placement nobody thought about, which is the class of
// defect that put «...is now mainstream in the school» in front of a learner as wrong.
//
// The declaration is optional and purely additive: an entry without it accepts exactly `ex_en` and
// its `ex_en_alt`, and nothing else. That is checked, not assumed.
export type Float = { word: string; slots: number[] };

// The sentence with `word` moved to each declared slot. A slot is a position in the sentence with the
// word taken out, so slot 0 puts it first and slot n puts it last, and a slot equal to where it
// already sits produces the sentence itself.
export function floatOrders(sentence: string, float: Float | null | undefined): string[] {
    if (!float || !float.word) return [];
    const toks = String(sentence || '').split(/\s+/).filter(Boolean);
    const at = toks.findIndex((t) => t.toLowerCase().replace(/[^a-z0-9']/g, '') === float.word.toLowerCase());
    if (at < 0) return [];
    const rest = toks.slice(0, at).concat(toks.slice(at + 1));
    // The word moves without the sentence's full stop: «in the school now.» puts a bare «now» in the
    // middle and leaves the stop where it belongs, at the end.
    const punct = (toks[at].match(/[.,!?;:]+$/) || [''])[0];
    const bare = punct ? toks[at].slice(0, -punct.length) : toks[at];
    const out: string[] = [];
    for (const slot of float.slots || []) {
        if (!Number.isInteger(slot) || slot < 0 || slot > rest.length) continue;
        const movedToks = rest.slice(0, slot).concat([bare], rest.slice(slot));
        if (punct && movedToks.length && !/[.,!?;:]$/.test(movedToks[movedToks.length - 1])) {
            movedToks[movedToks.length - 1] += punct;
        }
        const moved = movedToks.join(' ');
        if (out.indexOf(moved) < 0) out.push(moved);
    }
    return out;
}

// Every order a word-order item should accept.
export function acceptedOrders(w: any): string[] {
    const out: string[] = Array.isArray(w && w.ex_en_alt) ? w.ex_en_alt.slice() : [];
    for (const order of floatOrders((w && w.ex_en) || '', (w && w.ex_en_float) || null)) {
        if (out.indexOf(order) < 0) out.push(order);
    }
    return out;
}
