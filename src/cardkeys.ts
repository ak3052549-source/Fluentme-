// Whether a review key still has something to ask.
//
// A learner's schedule lives on his device, so a card he graded survives the word
// or the grammar point being removed or renamed in the content: 109 ids exist in
// this tree's history and are gone from it today. A key that resolves to nothing
// used to render «قاعدة:» with an empty title and no button - twice seen at 2/12
// and 5/12 on 29 December - and, worse, was never graded, so it stayed at the head
// of the queue for ever and kept every word behind it.
import { GRAMMAR_IDS, WORD_IDS } from './cardids';
import { splitKey } from './srs';

export function resolvesCard(key: string): boolean {
    const parts = splitKey(key);
    if (!parts || !parts.id) return false;
    if (parts.kind === 'word') return WORD_IDS.has(parts.id);
    return GRAMMAR_IDS.has(parts.id);
}

export function pruneSchedule<T>(srs: Record<string, T>): Record<string, T> {
    const out: Record<string, T> = {};
    for (const k of Object.keys(srs)) if (resolvesCard(k)) out[k] = srs[k];
    return out;
}
