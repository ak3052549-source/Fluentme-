// A2: its own module, so a level can be loaded without the other five.
// Same imports and the same order the one-file index used, so the data is
// identical - only the boundary is new.
import { A2U1, A2U1_UNIT, A2U1_PATTERNS } from './a2u1';
import { A2U1_GRAMMAR, A2U1_DIALOGUES } from './a2u1grammar';
import { A2U2, A2U2_UNIT, A2U2_PATTERNS } from './a2u2';
import { A2U3, A2U3_UNIT, A2U3_PATTERNS } from './a2u3';
import { A2U4, A2U4_UNIT, A2U4_PATTERNS } from './a2u4';
import { A2U5, A2U5_UNIT, A2U5_PATTERNS } from './a2u5';
import { A2U6, A2U6_UNIT, A2U6_PATTERNS } from './a2u6';
import { A2U7, A2U7_UNIT, A2U7_PATTERNS } from './a2u7';
import { A2U8, A2U8_UNIT, A2U8_PATTERNS } from './a2u8';
import { A2U3_GRAMMAR, A2U3_DIALOGUES } from './a2u3grammar';
import { A2U4_GRAMMAR, A2U4_DIALOGUES } from './a2u4grammar';
import { A2U2_GRAMMAR, A2U2_DIALOGUES } from './a2u2grammar';
import { A2U5_GRAMMAR, A2U5_DIALOGUES } from './a2u5grammar';
import { A2U6_GRAMMAR, A2U6_DIALOGUES } from './a2u6grammar';
import { A2U7_GRAMMAR, A2U7_DIALOGUES } from './a2u7grammar';
import { A2U8_GRAMMAR } from './a2u8grammar';
import { A2U8_DIALOGUES } from './a2u8dialogues';

// A2: the unit list is small enough to load with the path, so it is separate from
// the bank. The path and the six-level bar need every level's units to draw and to
// work out the locks; they do not need a word of any level but the one being read.
export const A2_UNITS: any[] = [A2U1_UNIT, A2U2_UNIT, A2U3_UNIT, A2U4_UNIT, A2U5_UNIT, A2U6_UNIT, A2U7_UNIT, A2U8_UNIT];

export const A2_BANK = {
    grammar: [...A2U1_GRAMMAR, ...A2U2_GRAMMAR, ...A2U3_GRAMMAR, ...A2U4_GRAMMAR, ...A2U5_GRAMMAR, ...A2U6_GRAMMAR, ...A2U7_GRAMMAR, ...A2U8_GRAMMAR],
    dialogues: [...A2U1_DIALOGUES, ...A2U2_DIALOGUES, ...A2U3_DIALOGUES, ...A2U4_DIALOGUES, ...A2U5_DIALOGUES, ...A2U6_DIALOGUES, ...A2U7_DIALOGUES, ...A2U8_DIALOGUES],
    phrases: [...A2U1_PATTERNS, ...A2U2_PATTERNS, ...A2U3_PATTERNS, ...A2U4_PATTERNS, ...A2U5_PATTERNS, ...A2U6_PATTERNS, ...A2U7_PATTERNS, ...A2U8_PATTERNS],
    vocab: [A2U1, A2U2, A2U3, A2U4, A2U5, A2U6, A2U7, A2U8],
};

