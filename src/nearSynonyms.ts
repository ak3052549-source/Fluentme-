// Word pairs the option builder must never put in one item.
//
// The builder already refuses a distractor whose Arabic gloss equals the key's (sameGloss), which covers
// «someone / somebody» and «cut back / scale back» - the same gloss written twice. It cannot cover two
// different glosses that mean one thing: C1U28-5 «deadly» carries «قاتل» and C1U28-30 «lethal» carries
// «فتّاك», and an item asking «which word means قاتل» with lethal among the options marks a right answer
// wrong. That is the class synonym_distractor_scan.py says it cannot see, and no comparison over the
// tree's own fields finds it, so the pairs are listed here by hand, once each, after a person read them.
//
// This list closes only the cases someone has found. It is not a synonym resource.
import { areSynonyms } from './synonymPairs';

export const NEAR_SYNONYM_PAIRS: string[][] = [
    // C1U28, found by walking unit 28 lesson 1 item 5 on 30 December: «اختر المعنى قاتل» offered
    // lethal, deadly, poor and blue and keyed deadly.
    ['deadly', 'lethal'],
    // Unit 28's exam item 3, found by walking on 30 December: «The storm was ___» answered devastating
    // against key destructive, and both fit. WordNet does not put these in one synset - devastating is
    // «making light of» as well as «causing destruction» - so the generated list does not hold them and
    // this one is by hand.
    ['devastating', 'destructive'],
];

const INDEX = new Map<string, Set<string>>();
for (const [a, b] of NEAR_SYNONYM_PAIRS) {
    const ka = a.toLowerCase(), kb = b.toLowerCase();
    if (!INDEX.has(ka)) INDEX.set(ka, new Set());
    if (!INDEX.has(kb)) INDEX.set(kb, new Set());
    INDEX.get(ka)!.add(kb);
    INDEX.get(kb)!.add(ka);
}

// May `cand` stand beside `key` as a wrong option?
export function distractorAllowed(key: string, cand: string): boolean {
    const k = String(key || '').toLowerCase().trim();
    const c = String(cand || '').toLowerCase().trim();
    if (!k || !c) return false;      // nothing to compare: refuse rather than pair a blank with a word
    if (k === c) return false;       // a word is never its own distractor
    const near = INDEX.get(k);
    if (near && near.has(c)) return false;
    // The generated list is the strict class - two words WordNet puts in one synset, matched on part of
    // speech. It misses the near-synonyms a learner meets (devastating/destructive are not one synset),
    // which is why the hand list above still exists. Neither is complete.
    return !areSynonyms(k, c);
}
