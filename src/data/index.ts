// The one place the word bank is assembled. Each unit lives in its own file so a
// unit can grow without touching the others; this file keeps the shape the rest
// of the app already reads.
//
// Two rules hold the bank together:
//  - a headword appears once. Import drops a repeat and ALIAS points the dropped
//    id at the entry that survived, so a drawing or a saved review schedule that
//    still names the old id keeps working.
//  - an id is permanent. tests/id_test.py fails the build if an id is reused or
//    a headword repeats.
import { CORE } from './core';
import { TOPIC_WORDS } from './topics';
import { U1 } from './u1';
import { U2 } from './u2';
import { U3 } from './u3';
import { U4 } from './u4';
import { U5 } from './u5';
import { U6 } from './u6';
import { U7 } from './u7';
import { U8 } from './u8';
import { U9 } from './u9';

import { A2_BANK, A2_UNITS } from './levelA2';
import { B1_BANK, B1_UNITS } from './levelB1';
import { B2_BANK, B2_UNITS } from './levelB2';
import { C1_BANK, C1_UNITS } from './levelC1';
import { C2_BANK, C2_UNITS } from './levelC2';

export const ALIAS: Record<string, string> = {
    "U8-7": "U1-18",
    "U3-1": "T28-4",
    "U3-21": "T28-50",
    "U3-2": "T28-63",
    "U3-3": "T28-64",
    "U3-4": "T28-65",
    "U3-22": "T28-66",
    "U9-9": "T23-29",
    "U9-10": "T23-9"
};

const UNITS = [
    TOPIC_WORDS,
    U1,
    U2,
    U3,
    U4,
    U5,
    U6,
    U7,
    U8,
    U9,

];

// The five level modules in course order. One list, so the bank is assembled
// in the same order the one-file index used and a word that repeats across
// levels still resolves to the entry that survived.
// The unit lists of every level, eager: the path draws six levels and the bar has to
// know each level's units to work out its lock. The banks - words, grammar, dialogues,
// patterns, translations - are the heavy part and are a separate export per level.
export const LEVEL_UNITS: any[] = [...A2_UNITS, ...B1_UNITS, ...B2_UNITS, ...C1_UNITS, ...C2_UNITS];
export const LEVEL_MODULES: any[] = [A2_BANK, B1_BANK, B2_BANK, C1_BANK, C2_BANK];
const ALL_VOCAB_LISTS: any[] = [...UNITS, ...LEVEL_MODULES.flatMap((m) => m.vocab)];
const ALL_UNITS = LEVEL_UNITS;
const ALL_GRAMMAR = LEVEL_MODULES.flatMap((m) => m.grammar);
const ALL_DIALOGUES = LEVEL_MODULES.flatMap((m) => m.dialogues);
const ALL_PHRASES = LEVEL_MODULES.flatMap((m) => m.phrases);

const seen = new Map<string, string>();
export const VOCAB: any[] = [];
ALL_VOCAB_LISTS.forEach((list) => {
    (list || []).forEach((w: any) => {
        const key = String(w.en || '').trim().toLowerCase();
        if (!key) return;
        const kept = seen.get(key);
        if (kept) {
            // Keep the promise the comment above makes: the dropped id is
            // pointed at the entry that survived. Without this line the repeat
            // simply disappears and every screen that lists the unit by id
            // loses a word with no error anywhere.
            if (!ALIAS[w.id]) ALIAS[w.id] = kept;
            return;
        }
        seen.set(key, w.id);
        VOCAB.push(w);
    });
});

// A2 is added on top of the A1 core rather than into it, so the A1 bank stays
// one file of record and a level can be reviewed or removed on its own.

// The meaning is a language layer, not a field on the card: the card carries its
// English, and the Arabic comes from a language file keyed by card id. Merging it
// here keeps every screen reading one field, and adding a second language is
// adding a file rather than migrating every card. See docs/content-rules.md.
const AR_FILES: Record<string, any> = Object.assign({}, ...LEVEL_MODULES.map((m) => m.ar || {}));
for (const v of VOCAB) {
    const file = AR_FILES[v.unit];
    if (file && !v.ar) v.ar = file[v.id] || '';
}

export const D: any = {
    ...CORE,
    vocab: VOCAB,
    units: [...(CORE.units || []), ...ALL_UNITS],
    grammar: [...(CORE.grammar || []), ...ALL_GRAMMAR],
    dialogues: [...(CORE.dialogues || []), ...ALL_DIALOGUES],
    phrases: [...(CORE.phrases || []), ...ALL_PHRASES],
};
