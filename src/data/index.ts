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

import { A2_UNITS } from './unitsA2';
import { B1_UNITS } from './unitsB1';
import { B2_UNITS } from './unitsB2';
import { C1_UNITS } from './unitsC1';
import { C2_UNITS } from './unitsC2';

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

// The unit lists of every level are eager: the path draws six levels and the bar works
// out each level's lock from them. The banks - words, grammar, dialogues, patterns and
// translations - arrive when a level is first read. A1 and the core are here from the
// first byte, because every learner starts on A1 and the first screen must not wait.
export const LEVEL_UNITS: any[] = [...A2_UNITS, ...B1_UNITS, ...B2_UNITS, ...C1_UNITS, ...C2_UNITS];

const BANK_LOADERS: Record<string, () => Promise<any>> = {
    A2: () => import('./levelA2'),
    B1: () => import('./levelB1'),
    B2: () => import('./levelB2'),
    C1: () => import('./levelC1'),
    C2: () => import('./levelC2'),
};

const seen = new Map<string, string>();
export const VOCAB: any[] = [];
const AR_FILES: Record<string, any> = {};

function addWords(lists: any[]) {
    lists.forEach((list) => {
        (list || []).forEach((w: any) => {
            const key = String(w.en || '').trim().toLowerCase();
            if (!key) return;
            const kept = seen.get(key);
            if (kept) {
                // Keep the promise the comment above makes: the dropped id is pointed
                // at the entry that survived. Without this line the repeat simply
                // disappears and every screen that lists the unit by id loses a word
                // with no error anywhere.
                if (!ALIAS[w.id]) ALIAS[w.id] = kept;
                return;
            }
            seen.set(key, w.id);
            VOCAB.push(w);
        });
    });
}

function addArabic(vocab: any[], ar: Record<string, any>) {
    Object.assign(AR_FILES, ar || {});
    for (const v of vocab) {
        const file = AR_FILES[v.unit];
        if (file && !v.ar) v.ar = file[v.id] || '';
    }
}

addWords(UNITS);

export const D: any = {
    ...CORE,
    vocab: VOCAB,
    units: [...(CORE.units || []), ...LEVEL_UNITS],
    grammar: [...(CORE.grammar || [])],
    dialogues: [...(CORE.dialogues || [])],
    phrases: [...(CORE.phrases || [])],
};

const LOADED = new Set<string>(['A1']);
const PENDING: Record<string, Promise<void>> = {};
// Listeners the screens subscribe to, so a level landing re-renders what asked for it
// without every screen polling.
const WAITERS: Array<() => void> = [];

export function onLevelLoaded(fn: () => void): () => void {
    WAITERS.push(fn);
    return () => {
        const at = WAITERS.indexOf(fn);
        if (at >= 0) WAITERS.splice(at, 1);
    };
}

export function levelLoaded(level: string): boolean {
    return LOADED.has(String(level || 'A1').toUpperCase());
}

// The merge itself, exported so a check can assemble the whole bank in Node - where
// there is no dynamic import to call - without a second copy of these four lines.
export function mergeLevelBank(level: string, bank: any) {
    const L = String(level).toUpperCase();
    addWords(bank.vocab || []);
    addArabic(VOCAB, bank.ar || {});
    D.grammar.push(...(bank.grammar || []));
    D.dialogues.push(...(bank.dialogues || []));
    D.phrases.push(...(bank.phrases || []));
    LOADED.add(L);
    WAITERS.slice().forEach((fn) => fn());
}

// One promise per level, so two screens asking at once share one fetch instead of
// racing two merges into the same arrays.
export function ensureLevel(level: string): Promise<void> {
    const L = String(level || 'A1').toUpperCase();
    if (L === 'A1' || LOADED.has(L)) return Promise.resolve();
    const load = BANK_LOADERS[L];
    if (!load) return Promise.resolve();
    if (!PENDING[L]) {
        PENDING[L] = load()
            .then((mod: any) => {
                const bank = mod[L + '_BANK'];
                if (!bank) throw new Error('level ' + L + ' arrived without a bank');
                mergeLevelBank(L, bank);
            })
            .catch((err) => {
                delete PENDING[L];
                throw err;
            });
    }
    return PENDING[L];
}

// The library and the picture shelf read across levels by design - every grammar point,
// every topic word - so they ask for every bank. The dictionary does not: it reads its
// own entries chunk.
export function ensureAllLevels(): Promise<void> {
    return Promise.all(Object.keys(BANK_LOADERS).map((lv) => ensureLevel(lv))).then(() => undefined);
}

