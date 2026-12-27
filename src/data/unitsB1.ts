// The unit list of B1 alone: the path draws six levels and the bar works out
// each level's lock, so these must arrive with the first byte. Kept out of
// levelB1.ts so that module - the words, grammar, dialogues and patterns - stays
// reachable only through the dynamic import, and a level is a chunk of its own.
import { B1U1_UNIT } from './b1u1';
import { B1U2_UNIT } from './b1u2';
import { B1U3_UNIT } from './b1u3';
import { B1U4_UNIT } from './b1u4';
import { B1U5_UNIT } from './b1u5';
import { B1U6_UNIT } from './b1u6';
import { B1U7_UNIT } from './b1u7';
import { B1U8_UNIT } from './b1u8';
import { B1U9_UNIT } from './b1u9';

export const B1_UNITS: any[] = [B1U1_UNIT, B1U2_UNIT, B1U3_UNIT, B1U4_UNIT, B1U5_UNIT, B1U6_UNIT, B1U7_UNIT, B1U8_UNIT, B1U9_UNIT];
