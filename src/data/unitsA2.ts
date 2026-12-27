// The unit list of A2 alone: the path draws six levels and the bar works out
// each level's lock, so these must arrive with the first byte. Kept out of
// levelA2.ts so that module - the words, grammar, dialogues and patterns - stays
// reachable only through the dynamic import, and a level is a chunk of its own.
import { A2U1_UNIT } from './a2u1';
import { A2U2_UNIT } from './a2u2';
import { A2U3_UNIT } from './a2u3';
import { A2U4_UNIT } from './a2u4';
import { A2U5_UNIT } from './a2u5';
import { A2U6_UNIT } from './a2u6';
import { A2U7_UNIT } from './a2u7';
import { A2U8_UNIT } from './a2u8';

export const A2_UNITS: any[] = [A2U1_UNIT, A2U2_UNIT, A2U3_UNIT, A2U4_UNIT, A2U5_UNIT, A2U6_UNIT, A2U7_UNIT, A2U8_UNIT];
