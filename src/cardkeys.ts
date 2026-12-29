// Whether a review key still has something to ask.
//
// A learner's schedule lives on his device, so a card he graded survives the word
// or the grammar point being removed or renamed in the content: 109 ids exist in
// this tree's history and are gone from it today. A key that resolves to nothing
// used to render «قاعدة:» with an empty title and no button - twice seen at 2/12
// and 5/12 on 29 December - and, worse, was never graded, so it stayed at the head
// of the queue for ever and kept every word behind it.
import { GRAMMAR_IDS, WORD_IDS, LEVEL_OF } from './cardids';
import { splitKey } from './srs';

export function resolvesCard(key: string): boolean {
    const parts = splitKey(key);
    if (!parts || !parts.id) return false;
    if (parts.kind === 'word') return WORD_IDS.has(parts.id);
    return GRAMMAR_IDS.has(parts.id);
}

// The level whose bank has to be loaded before this key can be drawn.
//
// The review queue is built from the schedule, which spans every level the learner
// has studied, and D holds only the core plus the banks that have arrived. A card
// from a level that had not arrived looked its content up, found nothing, and drew
// «قاعدة:» with no title and no button - three times on a real device, at 2 and 5
// of 12, always between working cards. The id is alive (that is why nothing skipped
// it) and the content exists (it is in another level's bank), so neither the prune
// nor the skip was ever going to catch it. The screen loads the bank instead.
export function levelOfCard(key: string): string | null {
    const parts = splitKey(key);
    if (!parts || !parts.id) return null;
    return LEVEL_OF[parts.id] || null;
}

export function pruneSchedule<T>(srs: Record<string, T>): Record<string, T> {
    const out: Record<string, T> = {};
    for (const k of Object.keys(srs)) if (resolvesCard(k)) out[k] = srs[k];
    return out;
}
