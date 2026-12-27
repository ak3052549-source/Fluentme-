// B1: its own module, so a level can be loaded without the other five.
// Same imports and the same order the one-file index used, so the data is
// identical - only the boundary is new.
import { B1U1, B1U1_UNIT, B1U1_PATTERNS } from './b1u1';
import { B1U1_GRAMMAR } from './b1u1grammar';
import { B1U1_DIALOGUES } from './b1u1dialogues';
import { B1U2, B1U2_UNIT, B1U2_PATTERNS } from './b1u2';
import { B1U2_GRAMMAR } from './b1u2grammar';
import { B1U2_DIALOGUES } from './b1u2dialogues';
import { B1U3, B1U3_UNIT, B1U3_PATTERNS } from './b1u3';
import { B1U3_GRAMMAR } from './b1u3grammar';
import { B1U3_DIALOGUES } from './b1u3dialogues';
import { B1U4, B1U4_UNIT, B1U4_PATTERNS } from './b1u4';
import { B1U4_GRAMMAR } from './b1u4grammar';
import { B1U4_DIALOGUES } from './b1u4dialogues';
import { B1U5, B1U5_UNIT, B1U5_PATTERNS } from './b1u5';
import { B1U6, B1U6_UNIT, B1U6_PATTERNS } from './b1u6';
import { B1U5_GRAMMAR } from './b1u5grammar';
import { B1U6_GRAMMAR } from './b1u6grammar';
import { B1U5_DIALOGUES } from './b1u5dialogues';
import { B1U6_DIALOGUES } from './b1u6dialogues';
import { B1U7, B1U7_UNIT, B1U7_PATTERNS } from './b1u7';
import { B1U7_GRAMMAR } from './b1u7grammar';
import { B1U7_DIALOGUES } from './b1u7dialogues';
import { B1U8, B1U8_UNIT, B1U8_PATTERNS } from './b1u8';
import { B1U9, B1U9_UNIT, B1U9_PATTERNS } from './b1u9';
import { B1U8_GRAMMAR } from './b1u8grammar';
import { B1U9_GRAMMAR } from './b1u9grammar';
import { B1U8_DIALOGUES } from './b1u8dialogues';
import { B1U9_DIALOGUES } from './b1u9dialogues';

// B1: the unit list is small enough to load with the path, so it is separate from
// the bank. The path and the six-level bar need every level's units to draw and to
// work out the locks; they do not need a word of any level but the one being read.
export const B1_UNITS: any[] = [B1U1_UNIT, B1U2_UNIT, B1U3_UNIT, B1U4_UNIT, B1U5_UNIT, B1U6_UNIT, B1U7_UNIT, B1U8_UNIT, B1U9_UNIT];

export const B1_BANK = {
    grammar: [...B1U1_GRAMMAR, ...B1U2_GRAMMAR, ...B1U3_GRAMMAR, ...B1U4_GRAMMAR, ...B1U5_GRAMMAR, ...B1U6_GRAMMAR, ...B1U7_GRAMMAR, ...B1U8_GRAMMAR, ...B1U9_GRAMMAR],
    dialogues: [...B1U1_DIALOGUES, ...B1U2_DIALOGUES, ...B1U3_DIALOGUES, ...B1U4_DIALOGUES, ...B1U5_DIALOGUES, ...B1U6_DIALOGUES, ...B1U7_DIALOGUES, ...B1U8_DIALOGUES, ...B1U9_DIALOGUES],
    phrases: [...B1U1_PATTERNS, ...B1U2_PATTERNS, ...B1U3_PATTERNS, ...B1U4_PATTERNS, ...B1U5_PATTERNS, ...B1U6_PATTERNS, ...B1U7_PATTERNS, ...B1U8_PATTERNS, ...B1U9_PATTERNS],
    vocab: [B1U1, B1U2, B1U3, B1U4, B1U5, B1U6, B1U7, B1U8, B1U9],
};

