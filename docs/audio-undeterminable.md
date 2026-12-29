# Rows the gender audit cannot decide

`scripts/audio_gender_audit.py` compares each dialogue speaker's measured pitch with the
gender of the label the learner reads. 95 of 790 rows come out `undeterminable`. They are
listed here so that a label change later does not have to rediscover them: a gap that is
written down is a decision.

Whole tree, 30 December: A1 88 speakers, A2 48, B1 54, B2 244, C1 204, C2 144. Zero
disagreements at every level. 95 undeterminable, all of them in the two groups below.

## 91 rows are the learner's own part

Labelled «أنت» in A1 (44), A2 (22) and B1 (25). There is no third person to read a gender
from: the learner is one man, and his rows were measured separately at 143-152 Hz.

## The eight named B2 speakers are checked now

They used to be skipped. The role map in `src/listening.ts` is keyed `A`/`B` and the
dialogue lines say `a`/`b`, so every lookup was a case miss: the label column came out
empty, `from` read `none`, and the row was passed over instead of checked. A name is a
label - it is what the learner reads - so the audit now reads the name and decides.

| Dialogue | Speaker | Name | Hz | Before | Now |
| --- | --- | --- | --- | --- | --- |
| D138 | B | داليا | 202 | skipped | agree |
| D140 | B | داليا | 202 | skipped | agree |
| D162 | A | هنا | 195 | skipped | agree |
| D163 | A | هنا | 202 | skipped | agree |
| D198 | A | يارا | 204 | skipped | agree |
| D201 | A | داليا | 143 | skipped | **disagree - recast to af_bella, now 200 Hz** |
| D203 | B | لبنى | 199 | skipped | agree |
| D209 | A | راندا | 202 | skipped | agree |

Three of those names - يارا، لبنى، راندا - were not in the women's-name list either, so
the fix is in two places: the lookup reads the right key, and the name list carries the
names the tree actually uses. B2 now reads 244 speakers, 244 agree, 0 disagree, 0
undeterminable.

## 4 rows have a label whose gender sits in a pronoun

| Dialogue | Speaker | Label | Hz | Why it cannot be read |
| --- | --- | --- | --- | --- |
| C1 | D232 | B | زميلها | 119 | "her colleague": the ـها says the *colleague* is a woman, and the speaker is the colleague, so what we know is that this speaker is not described by the label at all |
| C1 | D235 | B | زميلها | 119 | as above |
| C2 | D359 | B | من سيوقّعها | 119 | "the one who will sign it": ـها is the document, not a person; nothing about the speaker |
| C2 | D378 | B | أخوها | 117 | "her brother": the speaker is the brother, and the ـها belongs to his sister, who is the other speaker - so the label implies a man, but by an argument about the scene rather than about the words, and that is the kind of inference that has been wrong three times tonight |

Inventing a gender for these would be a guess. If Ahmed renames any of them to a person
noun, the row becomes checkable and should be re-run rather than assumed.
