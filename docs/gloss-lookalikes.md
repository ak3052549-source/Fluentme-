# Glosses that look alike but are not the same word

Ahmed found `habit` = عادة and `usually` = عادةً two lines apart in B1U2. The
strings are not equal, so the synonym check never saw them, and to a learner the
tanween is invisible. The fix was `usually` = في العادة.

`tests/gloss_unique_test.py` now has two passes on top of the synonym check:

- two glosses that are equal once the diacritics are stripped, and are not a
  listed synonym pair, fail the build.
- two glosses in the same unit with the same part of speech that are one edit
  apart, and are not a listed synonym pair, fail unless the pair is on this page.

The second pass is deliberately narrow. Across the whole bank 229 pairs sit
within one edit of each other, and almost all of them are unrelated words that
happen to share Arabic root letters (يعبر, يعرف, يعترف). Within one unit, at the
same part of speech, the count is sixteen, and those are below.

| English | English | Arabic | Arabic | why both stay |
| --- | --- | --- | --- | --- |
| mother | father | أم | أب | the two parents, one letter apart, both are the first words of the unit |
| mother | brother | أم | أخ | a parent and a sibling, different letters to an Arabic reader |
| father | brother | أب | أخ | a parent and a sibling |
| sister | brother | أخت | أخ | a sibling pair, and أخت carries the ت that tells them apart |
| son | daughter | ابن | ابنة | the pair is the point of the lesson, the ة is the gender marker being taught |
| wife | husband | زوجة | زوج | the same, the ة is the marker |
| grandfather | grandmother | جد | جدة | the same, the ة is the marker |
| lecture | lecturer | محاضرة | محاضر | the noun and the person, and the tile shows the part of speech |
| teacher | school | مدرّس | مدرسة | the person and the place, and the tile shows the part of speech |
| train | airport | قطار | مطار | two places of travel, and the first letter differs |
| frightening | silly | مخيف | سخيف | different roots, the only shared shape is the ي and the ف |
| myself | yourself | نفسي | نفسك | a reflexive pair, and the ending is the whole lesson |
| teach | advertise | يعلّم | يعلن | different roots, both are verbs of a B1U3 lesson |
| repair | shout | يُصلح | يصيح | different roots |
| declare | insist | يُصرّح | يُصرّ | different roots, and the ح is the difference, but the pair is the closest on this page |
| repeat | lend | يعيد | يُعير | different roots, and the ع is the difference, but the pair is the closest on this page |

The last two are the ones I would change if a re-record is cheap: `insist` could
read يُلحّ and `lend` could read يُقرض, both correct and neither one letter from
its neighbour. Each costs one gloss clip, so I have not changed them without a
word from him.
