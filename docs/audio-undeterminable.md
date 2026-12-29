# Rows the gender audit cannot decide

`scripts/audio_gender_audit.py` compares each dialogue speaker's measured pitch with the
gender of the label the learner reads. 103 of 790 rows come out `undeterminable`. They are
listed here so that a label change later does not have to rediscover them: a gap that is
written down is a decision.

Whole tree, 30 December: A1 88 speakers, A2 48, B1 54, B2 244, C1 204, C2 144. Zero
disagreements at every level. 103 undeterminable.

## 91 rows are the learner's own part

Labelled «أنت» in A1 (44), A2 (22) and B1 (25). There is no third person to read a gender
from: the learner is one man, and his rows were measured separately at 143-152 Hz.

## 8 rows in B2 are named speakers with no role label

| Dialogue | Speaker | Label | Hz | Note |
| --- | --- | --- | --- | --- |
| D138 | B | داليا | 202 | woman's name, woman's pitch |
| D140 | B | داليا | 202 | as above |
| D162 | A | هنا | 195 | as above |
| D163 | A | هنا | 202 | as above |
| D198 | A | يارا | 204 | as above |
| D201 | A | داليا | 143 | **woman's name on a man's pitch, and the cast says af_bella** |
| D203 | B | لبنى | 199 | woman's name, woman's pitch |
| D209 | A | راندا | 202 | as above |

The audit reads labels from `LISTEN_ROLES` in `src/listening.ts`. These eight dialogues
carry names there (`D201: { a: 'داليا', b: 'هاني' }`) but no role label, so the audit's
label column comes out empty, `from` reads `none`, and the row is skipped rather than
checked. That is a hole in the instrument, not a decision about the audio: D201 speaker A
is cast af_bella and measures 143 Hz, which is a man's band. The seven others measure in a
woman's band and agree with their names by luck of the measurement, not by a check.

## 4 rows have a label whose gender sits in a pronoun

| Dialogue | Speaker | Label | Hz | Why it cannot be read |
| --- | --- | --- | --- | --- |
| C1 | D232 | B | زميلها | 119 | "her colleague" - the possessor's gender, not the speaker's |
| C1 | D235 | B | زميلها | 119 | as above |
| C2 | D359 | B | من سيوقّعها | 119 | "who will sign it" - a relative clause, no person noun |
| C2 | D378 | B | أخوها | 117 | "her brother" - the speaker is the brother; the pronoun is the sister's |

Inventing a gender for these would be a guess. If Ahmed renames any of them to a person
noun, the row becomes checkable and should be re-run rather than assumed.
