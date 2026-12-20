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
import { B2U1, B2U1_UNIT, B2U1_PATTERNS } from './b2u1';
import { B2U1_GRAMMAR } from './b2u1grammar';
import { B2U1_DIALOGUES } from './b2u1dialogues';
import { B2U2, B2U2_UNIT, B2U2_PATTERNS } from './b2u2';
import { B2U2_GRAMMAR } from './b2u2grammar';
import { B2U2_DIALOGUES } from './b2u2dialogues';
import { B2U2_AR } from './lang/ar/b2u2';
import { B2U3, B2U3_UNIT, B2U3_PATTERNS } from './b2u3';
import { B2U3_GRAMMAR } from './b2u3grammar';
import { B2U3_DIALOGUES } from './b2u3dialogues';
import { B2U3_AR } from './lang/ar/b2u3';
import { B2U4, B2U4_UNIT, B2U4_PATTERNS } from './b2u4';
import { B2U4_GRAMMAR } from './b2u4grammar';
import { B2U4_DIALOGUES } from './b2u4dialogues';
import { B2U4_AR } from './lang/ar/b2u4';
import { B2U5, B2U5_UNIT, B2U5_PATTERNS } from './b2u5';
import { B2U5_GRAMMAR } from './b2u5grammar';
import { B2U5_DIALOGUES } from './b2u5dialogues';
import { B2U5_AR } from './lang/ar/b2u5';
import { B2U6, B2U6_UNIT, B2U6_PATTERNS } from './b2u6';
import { B2U6_GRAMMAR } from './b2u6grammar';
import { B2U6_DIALOGUES } from './b2u6dialogues';
import { B2U6_AR } from './lang/ar/b2u6';
import { B2U7, B2U7_UNIT, B2U7_PATTERNS } from './b2u7';
import { B2U7_GRAMMAR } from './b2u7grammar';
import { B2U7_DIALOGUES } from './b2u7dialogues';
import { B2U7_AR } from './lang/ar/b2u7';
import { B2U8, B2U8_UNIT, B2U8_PATTERNS } from './b2u8';
import { B2U8_GRAMMAR } from './b2u8grammar';
import { B2U8_DIALOGUES } from './b2u8dialogues';
import { B2U8_AR } from './lang/ar/b2u8';
import { B2U9, B2U9_UNIT, B2U9_PATTERNS } from './b2u9';
import { B2U9_GRAMMAR } from './b2u9grammar';
import { B2U9_DIALOGUES } from './b2u9dialogues';
import { B2U9_AR } from './lang/ar/b2u9';
import { B2U10, B2U10_UNIT, B2U10_PATTERNS } from './b2u10';
import { B2U10_GRAMMAR } from './b2u10grammar';
import { B2U10_DIALOGUES } from './b2u10dialogues';
import { B2U10_AR } from './lang/ar/b2u10';
import { B2U11, B2U11_UNIT, B2U11_PATTERNS } from './b2u11';
import { B2U11_GRAMMAR } from './b2u11grammar';
import { B2U11_DIALOGUES } from './b2u11dialogues';
import { B2U11_AR } from './lang/ar/b2u11';
import { B2U12, B2U12_UNIT, B2U12_PATTERNS } from './b2u12';
import { B2U12_GRAMMAR } from './b2u12grammar';
import { B2U12_DIALOGUES } from './b2u12dialogues';
import { B2U12_AR } from './lang/ar/b2u12';
import { B2U13, B2U13_UNIT, B2U13_PATTERNS } from './b2u13';
import { B2U13_GRAMMAR } from './b2u13grammar';
import { B2U13_DIALOGUES } from './b2u13dialogues';
import { B2U13_AR } from './lang/ar/b2u13';
import { B2U14, B2U14_UNIT, B2U14_PATTERNS } from './b2u14';
import { B2U14_GRAMMAR } from './b2u14grammar';
import { B2U14_DIALOGUES } from './b2u14dialogues';
import { B2U14_AR } from './lang/ar/b2u14';
import { B2U15, B2U15_UNIT, B2U15_PATTERNS } from './b2u15';
import { B2U15_GRAMMAR } from './b2u15grammar';
import { B2U15_DIALOGUES } from './b2u15dialogues';
import { B2U15_AR } from './lang/ar/b2u15';
import { B2U16, B2U16_UNIT, B2U16_PATTERNS } from './b2u16';
import { B2U16_GRAMMAR } from './b2u16grammar';
import { B2U16_DIALOGUES } from './b2u16dialogues';
import { B2U16_AR } from './lang/ar/b2u16';
import { B2U17, B2U17_UNIT, B2U17_PATTERNS } from './b2u17';
import { B2U17_GRAMMAR } from './b2u17grammar';
import { B2U17_DIALOGUES } from './b2u17dialogues';
import { B2U17_AR } from './lang/ar/b2u17';
import { B2U18, B2U18_UNIT, B2U18_PATTERNS } from './b2u18';
import { B2U18_GRAMMAR } from './b2u18grammar';
import { B2U18_DIALOGUES } from './b2u18dialogues';
import { B2U18_AR } from './lang/ar/b2u18';
import { B2U19, B2U19_UNIT, B2U19_PATTERNS } from './b2u19';
import { B2U19_GRAMMAR } from './b2u19grammar';
import { B2U19_DIALOGUES } from './b2u19dialogues';
import { B2U19_AR } from './lang/ar/b2u19';
import { B2U20, B2U20_UNIT, B2U20_PATTERNS } from './b2u20';
import { B2U20_GRAMMAR } from './b2u20grammar';
import { B2U20_DIALOGUES } from './b2u20dialogues';
import { B2U20_AR } from './lang/ar/b2u20';
import { B2U21, B2U21_UNIT, B2U21_PATTERNS } from './b2u21';
import { B2U21_GRAMMAR } from './b2u21grammar';
import { B2U21_DIALOGUES } from './b2u21dialogues';
import { B2U21_AR } from './lang/ar/b2u21';
import { B2U22, B2U22_UNIT, B2U22_PATTERNS } from './b2u22';
import { B2U22_GRAMMAR } from './b2u22grammar';
import { B2U22_DIALOGUES } from './b2u22dialogues';
import { B2U22_AR } from './lang/ar/b2u22';
import { B2U23, B2U23_UNIT, B2U23_PATTERNS } from './b2u23';
import { B2U23_GRAMMAR } from './b2u23grammar';
import { B2U23_DIALOGUES } from './b2u23dialogues';
import { B2U23_AR } from './lang/ar/b2u23';
import { B2U24, B2U24_UNIT, B2U24_PATTERNS } from './b2u24';
import { B2U24_GRAMMAR } from './b2u24grammar';
import { B2U24_DIALOGUES } from './b2u24dialogues';
import { B2U24_AR } from './lang/ar/b2u24';
import { B2U25, B2U25_UNIT, B2U25_PATTERNS } from './b2u25';
import { B2U25_GRAMMAR } from './b2u25grammar';
import { B2U25_DIALOGUES } from './b2u25dialogues';
import { B2U25_AR } from './lang/ar/b2u25';
import { B2U26, B2U26_UNIT, B2U26_PATTERNS } from './b2u26';
import { B2U26_GRAMMAR } from './b2u26grammar';
import { B2U26_DIALOGUES } from './b2u26dialogues';
import { B2U26_AR } from './lang/ar/b2u26';
import { B2U27, B2U27_UNIT, B2U27_PATTERNS } from './b2u27';
import { B2U27_GRAMMAR } from './b2u27grammar';
import { B2U27_DIALOGUES } from './b2u27dialogues';
import { B2U27_AR } from './lang/ar/b2u27';
import { B2U28, B2U28_UNIT, B2U28_PATTERNS } from './b2u28';
import { B2U28_GRAMMAR } from './b2u28grammar';
import { B2U28_DIALOGUES } from './b2u28dialogues';
import { B2U28_AR } from './lang/ar/b2u28';
import { B2U29, B2U29_UNIT, B2U29_PATTERNS } from './b2u29';
import { B2U29_GRAMMAR } from './b2u29grammar';
import { B2U29_DIALOGUES } from './b2u29dialogues';
import { B2U29_AR } from './lang/ar/b2u29';
import { B2U30, B2U30_UNIT, B2U30_PATTERNS } from './b2u30';
import { B2U30_GRAMMAR } from './b2u30grammar';
import { B2U30_DIALOGUES } from './b2u30dialogues';
import { B2U30_AR } from './lang/ar/b2u30';
import { B2U31, B2U31_UNIT, B2U31_PATTERNS } from './b2u31';
import { B2U31_GRAMMAR } from './b2u31grammar';
import { B2U31_DIALOGUES } from './b2u31dialogues';
import { B2U31_AR } from './lang/ar/b2u31';
import { B2U32, B2U32_UNIT, B2U32_PATTERNS } from './b2u32';
import { B2U32_GRAMMAR } from './b2u32grammar';
import { B2U32_DIALOGUES } from './b2u32dialogues';
import { B2U32_AR } from './lang/ar/b2u32';
import { B2U33, B2U33_UNIT, B2U33_PATTERNS } from './b2u33';
import { B2U33_GRAMMAR } from './b2u33grammar';
import { B2U33_DIALOGUES } from './b2u33dialogues';
import { B2U33_AR } from './lang/ar/b2u33';
import { B2U34, B2U34_UNIT, B2U34_PATTERNS } from './b2u34';
import { B2U34_GRAMMAR } from './b2u34grammar';
import { B2U34_DIALOGUES } from './b2u34dialogues';
import { B2U34_AR } from './lang/ar/b2u34';
import { B2U35, B2U35_UNIT, B2U35_PATTERNS } from './b2u35';
import { B2U35_GRAMMAR } from './b2u35grammar';
import { B2U35_DIALOGUES } from './b2u35dialogues';
import { B2U35_AR } from './lang/ar/b2u35';
import { B2U36, B2U36_UNIT, B2U36_PATTERNS } from './b2u36';
import { B2U36_GRAMMAR } from './b2u36grammar';
import { B2U36_DIALOGUES } from './b2u36dialogues';
import { B2U36_AR } from './lang/ar/b2u36';
import { B2U37, B2U37_UNIT, B2U37_PATTERNS } from './b2u37';
import { B2U37_GRAMMAR } from './b2u37grammar';
import { B2U37_DIALOGUES } from './b2u37dialogues';
import { B2U37_AR } from './lang/ar/b2u37';
import { B2U38, B2U38_UNIT, B2U38_PATTERNS } from './b2u38';
import { B2U39, B2U39_UNIT, B2U39_PATTERNS } from './b2u39';
import { B2U40, B2U40_UNIT, B2U40_PATTERNS } from './b2u40';
import { C2U1, C2U1_UNIT, C2U1_PATTERNS } from './c2u1';
import { C2U2, C2U2_UNIT, C2U2_PATTERNS } from './c2u2';
import { C2U3, C2U3_UNIT, C2U3_PATTERNS } from './c2u3';
import { C2U4, C2U4_UNIT, C2U4_PATTERNS } from './c2u4';
import { C2U5, C2U5_UNIT, C2U5_PATTERNS } from './c2u5';
import { C2U6, C2U6_UNIT, C2U6_PATTERNS } from './c2u6';
import { C2U7, C2U7_UNIT, C2U7_PATTERNS } from './c2u7';
import { C2U8, C2U8_UNIT, C2U8_PATTERNS } from './c2u8';
import { C2U9, C2U9_UNIT, C2U9_PATTERNS } from './c2u9';
import { C2U10, C2U10_UNIT, C2U10_PATTERNS } from './c2u10';
import { C2U11, C2U11_UNIT, C2U11_PATTERNS } from './c2u11';
import { C2U12, C2U12_UNIT, C2U12_PATTERNS } from './c2u12';
import { C2U13, C2U13_UNIT, C2U13_PATTERNS } from './c2u13';
import { C2U14, C2U14_UNIT, C2U14_PATTERNS } from './c2u14';
import { C2U15, C2U15_UNIT, C2U15_PATTERNS } from './c2u15';
import { C2U16, C2U16_UNIT, C2U16_PATTERNS } from './c2u16';
import { C2U17, C2U17_UNIT, C2U17_PATTERNS } from './c2u17';
import { C2U18, C2U18_UNIT, C2U18_PATTERNS } from './c2u18';
import { C2U19, C2U19_UNIT, C2U19_PATTERNS } from './c2u19';
import { C2U20, C2U20_UNIT, C2U20_PATTERNS } from './c2u20';
import { C2U21, C2U21_UNIT, C2U21_PATTERNS } from './c2u21';
import { C2U22, C2U22_UNIT, C2U22_PATTERNS } from './c2u22';
import { C2U23, C2U23_UNIT, C2U23_PATTERNS } from './c2u23';
import { C2U24, C2U24_UNIT, C2U24_PATTERNS } from './c2u24';
import { C2U1_GRAMMAR } from './c2u1grammar';
import { C2U2_GRAMMAR } from './c2u2grammar';
import { C2U3_GRAMMAR } from './c2u3grammar';
import { C2U4_GRAMMAR } from './c2u4grammar';
import { C2U5_GRAMMAR } from './c2u5grammar';
import { C2U6_GRAMMAR } from './c2u6grammar';
import { C2U7_GRAMMAR } from './c2u7grammar';
import { C2U8_GRAMMAR } from './c2u8grammar';
import { C2U9_GRAMMAR } from './c2u9grammar';
import { C2U10_GRAMMAR } from './c2u10grammar';
import { C2U11_GRAMMAR } from './c2u11grammar';
import { C2U12_GRAMMAR } from './c2u12grammar';
import { C2U13_GRAMMAR } from './c2u13grammar';
import { C2U14_GRAMMAR } from './c2u14grammar';
import { C2U15_GRAMMAR } from './c2u15grammar';
import { C2U16_GRAMMAR } from './c2u16grammar';
import { C2U17_GRAMMAR } from './c2u17grammar';
import { C2U18_GRAMMAR } from './c2u18grammar';
import { C2U19_GRAMMAR } from './c2u19grammar';
import { C2U20_GRAMMAR } from './c2u20grammar';
import { C2U21_GRAMMAR } from './c2u21grammar';
import { C2U22_GRAMMAR } from './c2u22grammar';
import { C2U23_GRAMMAR } from './c2u23grammar';
import { C2U24_GRAMMAR } from './c2u24grammar';
import { C2U1_DIALOGUES } from './c2u1dialogues';
import { C2U2_DIALOGUES } from './c2u2dialogues';
import { C2U3_DIALOGUES } from './c2u3dialogues';
import { C2U4_DIALOGUES } from './c2u4dialogues';
import { C2U5_DIALOGUES } from './c2u5dialogues';
import { C2U6_DIALOGUES } from './c2u6dialogues';
import { C2U7_DIALOGUES } from './c2u7dialogues';
import { C2U8_DIALOGUES } from './c2u8dialogues';
import { C2U9_DIALOGUES } from './c2u9dialogues';
import { C2U10_DIALOGUES } from './c2u10dialogues';
import { C2U11_DIALOGUES } from './c2u11dialogues';
import { C2U12_DIALOGUES } from './c2u12dialogues';
import { C2U13_DIALOGUES } from './c2u13dialogues';
import { C2U14_DIALOGUES } from './c2u14dialogues';
import { C2U15_DIALOGUES } from './c2u15dialogues';
import { C2U16_DIALOGUES } from './c2u16dialogues';
import { C2U17_DIALOGUES } from './c2u17dialogues';
import { C2U18_DIALOGUES } from './c2u18dialogues';
import { C2U19_DIALOGUES } from './c2u19dialogues';
import { C2U20_DIALOGUES } from './c2u20dialogues';
import { C2U21_DIALOGUES } from './c2u21dialogues';
import { C2U22_DIALOGUES } from './c2u22dialogues';
import { C2U23_DIALOGUES } from './c2u23dialogues';
import { C2U24_DIALOGUES } from './c2u24dialogues';
import { C2U1_AR } from './lang/ar/c2u1';
import { C2U2_AR } from './lang/ar/c2u2';
import { C2U3_AR } from './lang/ar/c2u3';
import { C2U4_AR } from './lang/ar/c2u4';
import { C2U5_AR } from './lang/ar/c2u5';
import { C2U6_AR } from './lang/ar/c2u6';
import { C2U7_AR } from './lang/ar/c2u7';
import { C2U8_AR } from './lang/ar/c2u8';
import { C2U9_AR } from './lang/ar/c2u9';
import { C2U10_AR } from './lang/ar/c2u10';
import { C2U11_AR } from './lang/ar/c2u11';
import { C2U12_AR } from './lang/ar/c2u12';
import { C2U13_AR } from './lang/ar/c2u13';
import { C2U14_AR } from './lang/ar/c2u14';
import { C2U15_AR } from './lang/ar/c2u15';
import { C2U16_AR } from './lang/ar/c2u16';
import { C2U17_AR } from './lang/ar/c2u17';
import { C2U18_AR } from './lang/ar/c2u18';
import { C2U19_AR } from './lang/ar/c2u19';
import { C2U20_AR } from './lang/ar/c2u20';
import { C2U21_AR } from './lang/ar/c2u21';
import { C2U22_AR } from './lang/ar/c2u22';
import { C2U23_AR } from './lang/ar/c2u23';
import { C2U24_AR } from './lang/ar/c2u24';
import { C1U1, C1U1_UNIT, C1U1_PATTERNS } from './c1u1';
import { C1U1_GRAMMAR } from './c1u1grammar';
import { C1U1_DIALOGUES } from './c1u1dialogues';
import { C1U1_AR } from './lang/ar/c1u1';
import { C1U2, C1U2_UNIT, C1U2_PATTERNS } from './c1u2';
import { C1U2_GRAMMAR } from './c1u2grammar';
import { C1U2_DIALOGUES } from './c1u2dialogues';
import { C1U2_AR } from './lang/ar/c1u2';
import { C1U3, C1U3_UNIT, C1U3_PATTERNS } from './c1u3';
import { C1U3_GRAMMAR } from './c1u3grammar';
import { C1U3_DIALOGUES } from './c1u3dialogues';
import { C1U3_AR } from './lang/ar/c1u3';
import { C1U4, C1U4_UNIT, C1U4_PATTERNS } from './c1u4';
import { C1U4_GRAMMAR } from './c1u4grammar';
import { C1U4_DIALOGUES } from './c1u4dialogues';
import { C1U4_AR } from './lang/ar/c1u4';
import { C1U5, C1U5_UNIT, C1U5_PATTERNS } from './c1u5';
import { C1U5_GRAMMAR } from './c1u5grammar';
import { C1U5_DIALOGUES } from './c1u5dialogues';
import { C1U5_AR } from './lang/ar/c1u5';
import { C1U6, C1U6_UNIT, C1U6_PATTERNS } from './c1u6';
import { C1U6_GRAMMAR } from './c1u6grammar';
import { C1U6_DIALOGUES } from './c1u6dialogues';
import { C1U6_AR } from './lang/ar/c1u6';
import { C1U7, C1U7_UNIT, C1U7_PATTERNS } from './c1u7';
import { C1U7_GRAMMAR } from './c1u7grammar';
import { C1U7_DIALOGUES } from './c1u7dialogues';
import { C1U7_AR } from './lang/ar/c1u7';
import { C1U8, C1U8_UNIT, C1U8_PATTERNS } from './c1u8';
import { C1U8_GRAMMAR } from './c1u8grammar';
import { C1U8_DIALOGUES } from './c1u8dialogues';
import { C1U8_AR } from './lang/ar/c1u8';
import { C1U9, C1U9_UNIT, C1U9_PATTERNS } from './c1u9';
import { C1U9_GRAMMAR } from './c1u9grammar';
import { C1U9_DIALOGUES } from './c1u9dialogues';
import { C1U9_AR } from './lang/ar/c1u9';
import { C1U10, C1U10_UNIT, C1U10_PATTERNS } from './c1u10';
import { C1U10_GRAMMAR } from './c1u10grammar';
import { C1U10_DIALOGUES } from './c1u10dialogues';
import { C1U10_AR } from './lang/ar/c1u10';
import { C1U11, C1U11_UNIT, C1U11_PATTERNS } from './c1u11';
import { C1U11_GRAMMAR } from './c1u11grammar';
import { C1U11_DIALOGUES } from './c1u11dialogues';
import { C1U11_AR } from './lang/ar/c1u11';
import { C1U12, C1U12_UNIT, C1U12_PATTERNS } from './c1u12';
import { C1U12_GRAMMAR } from './c1u12grammar';
import { C1U12_DIALOGUES } from './c1u12dialogues';
import { C1U12_AR } from './lang/ar/c1u12';
import { C1U13, C1U13_UNIT, C1U13_PATTERNS } from './c1u13';
import { C1U13_GRAMMAR } from './c1u13grammar';
import { C1U13_DIALOGUES } from './c1u13dialogues';
import { C1U13_AR } from './lang/ar/c1u13';
import { C1U14, C1U14_UNIT, C1U14_PATTERNS } from './c1u14';
import { C1U14_GRAMMAR } from './c1u14grammar';
import { C1U14_DIALOGUES } from './c1u14dialogues';
import { C1U14_AR } from './lang/ar/c1u14';
import { C1U15, C1U15_UNIT, C1U15_PATTERNS } from './c1u15';
import { C1U15_GRAMMAR } from './c1u15grammar';
import { C1U15_DIALOGUES } from './c1u15dialogues';
import { C1U15_AR } from './lang/ar/c1u15';
import { C1U16, C1U16_UNIT, C1U16_PATTERNS } from './c1u16';
import { C1U16_GRAMMAR } from './c1u16grammar';
import { C1U16_DIALOGUES } from './c1u16dialogues';
import { C1U16_AR } from './lang/ar/c1u16';
import { C1U17, C1U17_UNIT, C1U17_PATTERNS } from './c1u17';
import { C1U17_GRAMMAR } from './c1u17grammar';
import { C1U17_DIALOGUES } from './c1u17dialogues';
import { C1U17_AR } from './lang/ar/c1u17';
import { C1U18, C1U18_UNIT, C1U18_PATTERNS } from './c1u18';
import { C1U18_GRAMMAR } from './c1u18grammar';
import { C1U18_DIALOGUES } from './c1u18dialogues';
import { C1U18_AR } from './lang/ar/c1u18';
import { C1U19, C1U19_UNIT, C1U19_PATTERNS } from './c1u19';
import { C1U19_GRAMMAR } from './c1u19grammar';
import { C1U19_DIALOGUES } from './c1u19dialogues';
import { C1U19_AR } from './lang/ar/c1u19';
import { C1U20, C1U20_UNIT, C1U20_PATTERNS } from './c1u20';
import { C1U20_GRAMMAR } from './c1u20grammar';
import { C1U20_DIALOGUES } from './c1u20dialogues';
import { C1U20_AR } from './lang/ar/c1u20';
import { C1U21, C1U21_UNIT, C1U21_PATTERNS } from './c1u21';
import { C1U21_GRAMMAR } from './c1u21grammar';
import { C1U21_DIALOGUES } from './c1u21dialogues';
import { C1U21_AR } from './lang/ar/c1u21';
import { C1U22, C1U22_UNIT, C1U22_PATTERNS } from './c1u22';
import { C1U22_GRAMMAR } from './c1u22grammar';
import { C1U22_DIALOGUES } from './c1u22dialogues';
import { C1U22_AR } from './lang/ar/c1u22';
import { C1U23, C1U23_UNIT, C1U23_PATTERNS } from './c1u23';
import { C1U23_GRAMMAR } from './c1u23grammar';
import { C1U23_DIALOGUES } from './c1u23dialogues';
import { C1U23_AR } from './lang/ar/c1u23';
import { C1U24, C1U24_UNIT, C1U24_PATTERNS } from './c1u24';
import { C1U24_GRAMMAR } from './c1u24grammar';
import { C1U24_DIALOGUES } from './c1u24dialogues';
import { C1U24_AR } from './lang/ar/c1u24';
import { C1U25, C1U25_UNIT, C1U25_PATTERNS } from './c1u25';
import { C1U25_GRAMMAR } from './c1u25grammar';
import { C1U25_DIALOGUES } from './c1u25dialogues';
import { C1U25_AR } from './lang/ar/c1u25';
import { C1U26, C1U26_UNIT, C1U26_PATTERNS } from './c1u26';
import { C1U26_GRAMMAR } from './c1u26grammar';
import { C1U26_DIALOGUES } from './c1u26dialogues';
import { C1U26_AR } from './lang/ar/c1u26';
import { C1U27, C1U27_UNIT, C1U27_PATTERNS } from './c1u27';
import { C1U27_GRAMMAR } from './c1u27grammar';
import { C1U27_DIALOGUES } from './c1u27dialogues';
import { C1U27_AR } from './lang/ar/c1u27';
import { C1U28, C1U28_UNIT, C1U28_PATTERNS } from './c1u28';
import { C1U28_GRAMMAR } from './c1u28grammar';
import { C1U28_DIALOGUES } from './c1u28dialogues';
import { C1U28_AR } from './lang/ar/c1u28';
import { C1U29, C1U29_UNIT, C1U29_PATTERNS } from './c1u29';
import { C1U29_GRAMMAR } from './c1u29grammar';
import { C1U29_DIALOGUES } from './c1u29dialogues';
import { C1U29_AR } from './lang/ar/c1u29';
import { C1U30, C1U30_UNIT, C1U30_PATTERNS } from './c1u30';
import { C1U30_GRAMMAR } from './c1u30grammar';
import { C1U30_DIALOGUES } from './c1u30dialogues';
import { C1U30_AR } from './lang/ar/c1u30';
import { C1U31, C1U31_UNIT, C1U31_PATTERNS } from './c1u31';
import { C1U31_GRAMMAR } from './c1u31grammar';
import { C1U31_DIALOGUES } from './c1u31dialogues';
import { C1U31_AR } from './lang/ar/c1u31';
import { C1U32, C1U32_UNIT, C1U32_PATTERNS } from './c1u32';
import { C1U32_GRAMMAR } from './c1u32grammar';
import { C1U32_DIALOGUES } from './c1u32dialogues';
import { C1U32_AR } from './lang/ar/c1u32';
import { C1U33, C1U33_UNIT, C1U33_PATTERNS } from './c1u33';
import { C1U33_GRAMMAR } from './c1u33grammar';
import { C1U33_DIALOGUES } from './c1u33dialogues';
import { C1U33_AR } from './lang/ar/c1u33';
import { C1U34, C1U34_UNIT, C1U34_PATTERNS } from './c1u34';
import { C1U34_GRAMMAR } from './c1u34grammar';
import { C1U34_DIALOGUES } from './c1u34dialogues';
import { C1U34_AR } from './lang/ar/c1u34';
import { B2U38_GRAMMAR } from './b2u38grammar';
import { B2U39_GRAMMAR } from './b2u39grammar';
import { B2U40_GRAMMAR } from './b2u40grammar';
import { B2U38_DIALOGUES } from './b2u38dialogues';
import { B2U39_DIALOGUES } from './b2u39dialogues';
import { B2U40_DIALOGUES } from './b2u40dialogues';
import { B2U38_AR } from './lang/ar/b2u38';
import { B2U39_AR } from './lang/ar/b2u39';
import { B2U40_AR } from './lang/ar/b2u40';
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
    A2U1,
    A2U2,
    A2U3,
    A2U4,
    A2U5,
    A2U6,
    A2U7,
    A2U8,
    B1U1,
    B1U2,
    B1U3,
    B1U4,
    B1U5,
    B1U6,
    B1U7,
    B1U8,
    B1U9,
    B2U1,
    B2U2,
    B2U3,
    B2U4,
    B2U5,
    B2U6,
    B2U7,
    B2U8,
    B2U9,
    B2U10,
    B2U11,
    B2U12,
    B2U13,
    B2U14,
    B2U15,
    B2U16,
    B2U17,
    B2U18,
    B2U19,
    B2U20,
    B2U21,
    B2U22,
    B2U23,
    B2U24,
    B2U25,
    B2U26,
    B2U27,
    B2U28,
    B2U29,
    B2U30,
    B2U31,
    B2U32,
    B2U33,
    B2U34,
    B2U35,
    B2U36,
    B2U37,
    B2U38,
    B2U39,
    B2U40,
    C2U1,
    C2U2,
    C2U3,
    C2U4,
    C2U5,
    C2U6,
    C2U7,
    C2U8,
    C2U9,
    C2U10,
    C2U11,
    C2U12,
    C2U13,
    C2U14,
    C2U15,
    C2U16,
    C2U17,
    C2U18,
    C2U19,
    C2U20,
    C2U21,
    C2U22,
    C2U23,
    C2U24,
    C1U1,
    C1U2,
    C1U3,
    C1U4,
    C1U5,
    C1U6,
    C1U7,
    C1U8,
    C1U9,
    C1U10,
    C1U11,
    C1U12,
    C1U13,
    C1U14,
    C1U15,
    C1U16,
    C1U17,
    C1U18,
    C1U19,
    C1U20,
    C1U21,
    C1U22,
    C1U23,
    C1U24,
    C1U25,
    C1U26,
    C1U27,
    C1U28,
    C1U29,
    C1U30,
    C1U31,
    C1U32,
    C1U33,
    C1U34,
];

const seen = new Map<string, string>();
export const VOCAB: any[] = [];
UNITS.forEach((list) => {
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
const AR_FILES: Record<string, Record<string, string>> = {
    C2U1: C2U1_AR,
    C2U2: C2U2_AR,
    C2U3: C2U3_AR,
    C2U4: C2U4_AR,
    C2U5: C2U5_AR,
    C2U6: C2U6_AR,
    C2U7: C2U7_AR,
    C2U8: C2U8_AR,
    C2U9: C2U9_AR,
    C2U10: C2U10_AR,
    C2U11: C2U11_AR,
    C2U12: C2U12_AR,
    C2U13: C2U13_AR,
    C2U14: C2U14_AR,
    C2U15: C2U15_AR,
    C2U16: C2U16_AR,
    C2U17: C2U17_AR,
    C2U18: C2U18_AR,
    C2U19: C2U19_AR,
    C2U20: C2U20_AR,
    C2U21: C2U21_AR,
    C2U22: C2U22_AR,
    C2U23: C2U23_AR,
    C2U24: C2U24_AR,
    C1U1: C1U1_AR,
    C1U2: C1U2_AR,
    C1U3: C1U3_AR,
    C1U4: C1U4_AR,
    C1U5: C1U5_AR,
    C1U6: C1U6_AR,
    C1U7: C1U7_AR,
    C1U8: C1U8_AR,
    C1U9: C1U9_AR,
    C1U10: C1U10_AR,
    C1U11: C1U11_AR,
    C1U12: C1U12_AR,
    C1U13: C1U13_AR,
    C1U14: C1U14_AR,
    C1U15: C1U15_AR,
    C1U16: C1U16_AR,
    C1U17: C1U17_AR,
    C1U18: C1U18_AR,
    C1U19: C1U19_AR,
    C1U20: C1U20_AR,
    C1U21: C1U21_AR,
    C1U22: C1U22_AR,
    C1U23: C1U23_AR,
    C1U24: C1U24_AR,
    C1U25: C1U25_AR,
    C1U26: C1U26_AR,
    C1U27: C1U27_AR,
    C1U28: C1U28_AR,
    C1U29: C1U29_AR,
    C1U30: C1U30_AR,
    C1U31: C1U31_AR,
    C1U32: C1U32_AR,
    C1U33: C1U33_AR,
    C1U34: C1U34_AR,
    B2U2: B2U2_AR,
    B2U3: B2U3_AR,
    B2U4: B2U4_AR,
    B2U5: B2U5_AR,
    B2U6: B2U6_AR,
    B2U7: B2U7_AR,
    B2U8: B2U8_AR,
    B2U9: B2U9_AR,
    B2U10: B2U10_AR,
    B2U11: B2U11_AR,
    B2U12: B2U12_AR,
    B2U13: B2U13_AR,
    B2U14: B2U14_AR,
    B2U15: B2U15_AR,
    B2U16: B2U16_AR,
    B2U17: B2U17_AR,
    B2U18: B2U18_AR,
    B2U19: B2U19_AR,
    B2U20: B2U20_AR,
    B2U21: B2U21_AR,
    B2U22: B2U22_AR,
    B2U23: B2U23_AR,
    B2U24: B2U24_AR,
    B2U25: B2U25_AR,
    B2U26: B2U26_AR,
    B2U27: B2U27_AR,
    B2U28: B2U28_AR,
    B2U29: B2U29_AR,
    B2U30: B2U30_AR,
    B2U31: B2U31_AR,
    B2U32: B2U32_AR,
    B2U33: B2U33_AR,
    B2U34: B2U34_AR,
    B2U35: B2U35_AR,
    B2U36: B2U36_AR,
    B2U37: B2U37_AR,
    B2U38: B2U38_AR,
    B2U39: B2U39_AR,
    B2U40: B2U40_AR,
};
for (const v of VOCAB) {
    const file = AR_FILES[v.unit];
    if (file && !v.ar) v.ar = file[v.id] || '';
}

export const D: any = {
    ...CORE,
    vocab: VOCAB,
    units: [...(CORE.units || []), A2U1_UNIT, A2U2_UNIT, A2U3_UNIT, A2U4_UNIT, A2U5_UNIT, A2U6_UNIT, A2U7_UNIT, A2U8_UNIT, B1U1_UNIT, B1U2_UNIT, B1U3_UNIT, B1U4_UNIT, B1U5_UNIT, B1U6_UNIT, B1U7_UNIT, B1U8_UNIT, B1U9_UNIT, B2U1_UNIT, B2U2_UNIT, B2U3_UNIT, B2U4_UNIT, B2U5_UNIT, B2U6_UNIT, B2U7_UNIT, B2U8_UNIT, B2U9_UNIT, B2U10_UNIT, B2U11_UNIT, B2U12_UNIT, B2U13_UNIT, B2U14_UNIT, B2U15_UNIT, B2U16_UNIT, B2U17_UNIT, B2U18_UNIT, B2U19_UNIT, B2U20_UNIT, B2U21_UNIT, B2U22_UNIT, B2U23_UNIT, B2U24_UNIT, B2U25_UNIT, B2U26_UNIT, B2U27_UNIT, B2U28_UNIT, B2U29_UNIT, B2U30_UNIT, B2U31_UNIT, B2U32_UNIT, B2U33_UNIT, B2U34_UNIT, B2U35_UNIT, B2U36_UNIT, B2U37_UNIT, B2U38_UNIT, B2U39_UNIT, B2U40_UNIT, C1U1_UNIT, C1U2_UNIT, C1U3_UNIT, C1U4_UNIT, C1U5_UNIT, C1U6_UNIT, C1U7_UNIT, C1U8_UNIT, C1U9_UNIT, C1U10_UNIT, C1U11_UNIT, C1U12_UNIT, C1U13_UNIT, C1U14_UNIT, C1U15_UNIT, C1U16_UNIT, C1U17_UNIT, C1U18_UNIT, C1U19_UNIT, C1U20_UNIT, C1U21_UNIT, C1U22_UNIT, C1U23_UNIT, C1U24_UNIT, C1U25_UNIT, C1U26_UNIT, C1U27_UNIT, C1U28_UNIT, C1U29_UNIT, C1U30_UNIT, C1U31_UNIT, C1U32_UNIT, C1U33_UNIT, C1U34_UNIT, C2U1_UNIT, C2U2_UNIT, C2U3_UNIT, C2U4_UNIT, C2U5_UNIT, C2U6_UNIT, C2U7_UNIT, C2U8_UNIT, C2U9_UNIT, C2U10_UNIT, C2U11_UNIT, C2U12_UNIT, C2U13_UNIT, C2U14_UNIT, C2U15_UNIT, C2U16_UNIT, C2U17_UNIT, C2U18_UNIT, C2U19_UNIT, C2U20_UNIT, C2U21_UNIT, C2U22_UNIT, C2U23_UNIT, C2U24_UNIT],
    grammar: [...(CORE.grammar || []), ...A2U1_GRAMMAR, ...A2U2_GRAMMAR, ...A2U3_GRAMMAR, ...A2U4_GRAMMAR, ...A2U5_GRAMMAR, ...A2U6_GRAMMAR, ...A2U7_GRAMMAR, ...A2U8_GRAMMAR, ...B1U1_GRAMMAR, ...B1U2_GRAMMAR, ...B1U3_GRAMMAR, ...B1U4_GRAMMAR, ...B1U5_GRAMMAR, ...B1U6_GRAMMAR, ...B1U7_GRAMMAR, ...B1U8_GRAMMAR, ...B1U9_GRAMMAR, ...B2U1_GRAMMAR, ...B2U2_GRAMMAR, ...B2U3_GRAMMAR, ...B2U4_GRAMMAR, ...B2U5_GRAMMAR, ...B2U6_GRAMMAR, ...B2U7_GRAMMAR, ...B2U8_GRAMMAR, ...B2U9_GRAMMAR, ...B2U10_GRAMMAR, ...B2U11_GRAMMAR, ...B2U12_GRAMMAR, ...B2U13_GRAMMAR, ...B2U14_GRAMMAR, ...B2U15_GRAMMAR, ...B2U16_GRAMMAR, ...B2U17_GRAMMAR, ...B2U18_GRAMMAR, ...B2U19_GRAMMAR, ...B2U20_GRAMMAR, ...B2U21_GRAMMAR, ...B2U22_GRAMMAR, ...B2U23_GRAMMAR, ...B2U24_GRAMMAR, ...B2U25_GRAMMAR, ...B2U26_GRAMMAR, ...B2U27_GRAMMAR, ...B2U28_GRAMMAR, ...B2U29_GRAMMAR, ...B2U30_GRAMMAR, ...B2U31_GRAMMAR, ...B2U32_GRAMMAR, ...B2U33_GRAMMAR, ...B2U34_GRAMMAR, ...B2U35_GRAMMAR, ...B2U36_GRAMMAR, ...B2U37_GRAMMAR, ...B2U38_GRAMMAR, ...B2U39_GRAMMAR, ...B2U40_GRAMMAR, ...C1U1_GRAMMAR, ...C1U2_GRAMMAR, ...C1U3_GRAMMAR, ...C1U4_GRAMMAR, ...C1U5_GRAMMAR, ...C1U6_GRAMMAR, ...C1U7_GRAMMAR, ...C1U8_GRAMMAR, ...C1U9_GRAMMAR, ...C1U10_GRAMMAR, ...C1U11_GRAMMAR, ...C1U12_GRAMMAR, ...C1U13_GRAMMAR, ...C1U14_GRAMMAR, ...C1U15_GRAMMAR, ...C1U16_GRAMMAR, ...C1U17_GRAMMAR, ...C1U18_GRAMMAR, ...C1U19_GRAMMAR, ...C1U20_GRAMMAR, ...C1U21_GRAMMAR, ...C1U22_GRAMMAR, ...C1U23_GRAMMAR, ...C1U24_GRAMMAR, ...C1U25_GRAMMAR, ...C1U26_GRAMMAR, ...C1U27_GRAMMAR, ...C1U28_GRAMMAR, ...C1U29_GRAMMAR, ...C1U30_GRAMMAR, ...C1U31_GRAMMAR, ...C1U32_GRAMMAR, ...C1U33_GRAMMAR, ...C1U34_GRAMMAR, ...C2U1_GRAMMAR, ...C2U2_GRAMMAR, ...C2U3_GRAMMAR, ...C2U4_GRAMMAR, ...C2U5_GRAMMAR, ...C2U6_GRAMMAR, ...C2U7_GRAMMAR, ...C2U8_GRAMMAR, ...C2U9_GRAMMAR, ...C2U10_GRAMMAR, ...C2U11_GRAMMAR, ...C2U12_GRAMMAR, ...C2U13_GRAMMAR, ...C2U14_GRAMMAR, ...C2U15_GRAMMAR, ...C2U16_GRAMMAR, ...C2U17_GRAMMAR, ...C2U18_GRAMMAR, ...C2U19_GRAMMAR, ...C2U20_GRAMMAR, ...C2U21_GRAMMAR, ...C2U22_GRAMMAR, ...C2U23_GRAMMAR, ...C2U24_GRAMMAR],
    dialogues: [...(CORE.dialogues || []), ...A2U1_DIALOGUES, ...A2U2_DIALOGUES, ...A2U3_DIALOGUES, ...A2U4_DIALOGUES, ...A2U5_DIALOGUES, ...A2U6_DIALOGUES, ...A2U7_DIALOGUES, ...A2U8_DIALOGUES, ...B1U1_DIALOGUES, ...B1U2_DIALOGUES, ...B1U3_DIALOGUES, ...B1U4_DIALOGUES, ...B1U5_DIALOGUES, ...B1U6_DIALOGUES, ...B1U7_DIALOGUES, ...B1U8_DIALOGUES, ...B1U9_DIALOGUES, ...B2U1_DIALOGUES, ...B2U2_DIALOGUES, ...B2U3_DIALOGUES, ...B2U4_DIALOGUES, ...B2U5_DIALOGUES, ...B2U6_DIALOGUES, ...B2U7_DIALOGUES, ...B2U8_DIALOGUES, ...B2U9_DIALOGUES, ...B2U10_DIALOGUES, ...B2U11_DIALOGUES, ...B2U12_DIALOGUES, ...B2U13_DIALOGUES, ...B2U14_DIALOGUES, ...B2U15_DIALOGUES, ...B2U16_DIALOGUES, ...B2U17_DIALOGUES, ...B2U18_DIALOGUES, ...B2U19_DIALOGUES, ...B2U20_DIALOGUES, ...B2U21_DIALOGUES, ...B2U22_DIALOGUES, ...B2U23_DIALOGUES, ...B2U24_DIALOGUES, ...B2U25_DIALOGUES, ...B2U26_DIALOGUES, ...B2U27_DIALOGUES, ...B2U28_DIALOGUES, ...B2U29_DIALOGUES, ...B2U30_DIALOGUES, ...B2U31_DIALOGUES, ...B2U32_DIALOGUES, ...B2U33_DIALOGUES, ...B2U34_DIALOGUES, ...B2U35_DIALOGUES, ...B2U36_DIALOGUES, ...B2U37_DIALOGUES, ...B2U38_DIALOGUES, ...B2U39_DIALOGUES, ...B2U40_DIALOGUES, ...C1U1_DIALOGUES, ...C1U2_DIALOGUES, ...C1U3_DIALOGUES, ...C1U4_DIALOGUES, ...C1U5_DIALOGUES, ...C1U6_DIALOGUES, ...C1U7_DIALOGUES, ...C1U8_DIALOGUES, ...C1U9_DIALOGUES, ...C1U10_DIALOGUES, ...C1U11_DIALOGUES, ...C1U12_DIALOGUES, ...C1U13_DIALOGUES, ...C1U14_DIALOGUES, ...C1U15_DIALOGUES, ...C1U16_DIALOGUES, ...C1U17_DIALOGUES, ...C1U18_DIALOGUES, ...C1U19_DIALOGUES, ...C1U20_DIALOGUES, ...C1U21_DIALOGUES, ...C1U22_DIALOGUES, ...C1U23_DIALOGUES, ...C1U24_DIALOGUES, ...C1U25_DIALOGUES, ...C1U26_DIALOGUES, ...C1U27_DIALOGUES, ...C1U28_DIALOGUES, ...C1U29_DIALOGUES, ...C1U30_DIALOGUES, ...C1U31_DIALOGUES, ...C1U32_DIALOGUES, ...C1U33_DIALOGUES, ...C1U34_DIALOGUES, ...C2U1_DIALOGUES, ...C2U2_DIALOGUES, ...C2U3_DIALOGUES, ...C2U4_DIALOGUES, ...C2U5_DIALOGUES, ...C2U6_DIALOGUES, ...C2U7_DIALOGUES, ...C2U8_DIALOGUES, ...C2U9_DIALOGUES, ...C2U10_DIALOGUES, ...C2U11_DIALOGUES, ...C2U12_DIALOGUES, ...C2U13_DIALOGUES, ...C2U14_DIALOGUES, ...C2U15_DIALOGUES, ...C2U16_DIALOGUES, ...C2U17_DIALOGUES, ...C2U18_DIALOGUES, ...C2U19_DIALOGUES, ...C2U20_DIALOGUES, ...C2U21_DIALOGUES, ...C2U22_DIALOGUES, ...C2U23_DIALOGUES, ...C2U24_DIALOGUES],
    phrases: [...(CORE.phrases || []), ...A2U1_PATTERNS, ...A2U2_PATTERNS, ...A2U3_PATTERNS, ...A2U4_PATTERNS, ...A2U5_PATTERNS, ...A2U6_PATTERNS, ...A2U7_PATTERNS, ...A2U8_PATTERNS, ...B1U1_PATTERNS, ...B1U2_PATTERNS, ...B1U3_PATTERNS, ...B1U4_PATTERNS, ...B1U5_PATTERNS, ...B1U6_PATTERNS, ...B1U7_PATTERNS, ...B1U8_PATTERNS, ...B1U9_PATTERNS, ...B2U1_PATTERNS, ...B2U2_PATTERNS, ...B2U3_PATTERNS, ...B2U4_PATTERNS, ...B2U5_PATTERNS, ...B2U6_PATTERNS, ...B2U7_PATTERNS, ...B2U8_PATTERNS, ...B2U9_PATTERNS, ...B2U10_PATTERNS, ...B2U11_PATTERNS, ...B2U12_PATTERNS, ...B2U13_PATTERNS, ...B2U14_PATTERNS, ...B2U15_PATTERNS, ...B2U16_PATTERNS, ...B2U17_PATTERNS, ...B2U18_PATTERNS, ...B2U19_PATTERNS, ...B2U20_PATTERNS, ...B2U21_PATTERNS, ...B2U22_PATTERNS, ...B2U23_PATTERNS, ...B2U24_PATTERNS, ...B2U25_PATTERNS, ...B2U26_PATTERNS, ...B2U27_PATTERNS, ...B2U28_PATTERNS, ...B2U29_PATTERNS, ...B2U30_PATTERNS, ...B2U31_PATTERNS, ...B2U32_PATTERNS, ...B2U33_PATTERNS, ...B2U34_PATTERNS, ...B2U35_PATTERNS, ...B2U36_PATTERNS, ...B2U37_PATTERNS, ...B2U38_PATTERNS, ...B2U39_PATTERNS, ...B2U40_PATTERNS, ...C1U1_PATTERNS, ...C1U2_PATTERNS, ...C1U3_PATTERNS, ...C1U4_PATTERNS, ...C1U5_PATTERNS, ...C1U6_PATTERNS, ...C1U7_PATTERNS, ...C1U8_PATTERNS, ...C1U9_PATTERNS, ...C1U10_PATTERNS, ...C1U11_PATTERNS, ...C1U12_PATTERNS, ...C1U13_PATTERNS, ...C1U14_PATTERNS, ...C1U15_PATTERNS, ...C1U16_PATTERNS, ...C1U17_PATTERNS, ...C1U18_PATTERNS, ...C1U19_PATTERNS, ...C1U20_PATTERNS, ...C1U21_PATTERNS, ...C1U22_PATTERNS, ...C1U23_PATTERNS, ...C1U24_PATTERNS, ...C1U25_PATTERNS, ...C1U26_PATTERNS, ...C1U27_PATTERNS, ...C1U28_PATTERNS, ...C1U29_PATTERNS, ...C1U30_PATTERNS, ...C1U31_PATTERNS, ...C1U32_PATTERNS, ...C1U33_PATTERNS, ...C1U34_PATTERNS, ...C2U1_PATTERNS, ...C2U2_PATTERNS, ...C2U3_PATTERNS, ...C2U4_PATTERNS, ...C2U5_PATTERNS, ...C2U6_PATTERNS, ...C2U7_PATTERNS, ...C2U8_PATTERNS, ...C2U9_PATTERNS, ...C2U10_PATTERNS, ...C2U11_PATTERNS, ...C2U12_PATTERNS, ...C2U13_PATTERNS, ...C2U14_PATTERNS, ...C2U15_PATTERNS, ...C2U16_PATTERNS, ...C2U17_PATTERNS, ...C2U18_PATTERNS, ...C2U19_PATTERNS, ...C2U20_PATTERNS, ...C2U21_PATTERNS, ...C2U22_PATTERNS, ...C2U23_PATTERNS, ...C2U24_PATTERNS],
};
