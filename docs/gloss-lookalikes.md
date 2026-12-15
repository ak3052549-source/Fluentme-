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

Two rows left this page on 14 Dec when Ahmed approved the change: `insist` now
reads يُلحّ and `lend` reads يُقرض, both correct and neither one letter from its
neighbour any more. The clips for both were recorded with the change.

## Pairs the stem pass found

`tests/gloss_unique_test.py` gained a third pass on 15 December, after Ahmed saw
`assess` = يقيّم and `evaluate` = يقيّم المستوى two cards apart: it compares the
first Arabic word of each gloss, reduced to its stem, and flags any pair of the
same part of speech where one is built on the other. Exact-match uniqueness could
never see that, and a qualifier bolted onto the same verb teaches a learner that
the two English words are one word.

The pairs below are the ones the pass finds across the bank. Each is either fine
as it stands, with the reason, or flagged for a new gloss and clip.

| English | English | Arabic | Arabic | why both stay |
| --- | --- | --- | --- | --- |
| repeat | reschedule | يعيد | يعيد تحديد الموعد | the second names a new time, which is the whole difference, and the qualifier is not a bare repeat |
| photocopy | version | نسخة مصوّرة | نسخة | a copy made by a machine and one state of a document, different objects |
| pick | move | ينتقي | ينتقل | different roots, ن ت ق and ن ق ل, and only the prefix letters match |
| check in | check out | يسجل الوصول | يسجل المغادرة | the pair is the lesson, arrival against departure |
| weekday | day | يوم عمل | يوم | the compound narrows a day to a working one |
| fortnight | week | أسبوعان | أسبوع | the dual form is the point, and it carries the number |
| remind | specify | يُذكّر | يذكر بالتحديد | different roots, ذ ك ر against ذ ك ر with a doubled middle, and different senses |
| measure | try on | يقيس | يقيس (ملابس) | the parenthesis is on the tile, and trying clothes on is not measuring |
| examine | inspect | يفحص | يفحص عن قرب | **flagged**: the qualifier carries the difference; new gloss and clip needed |
| fix | repair | يُصلح | يُصلح عطلًا | **flagged**: the qualifier carries the difference; new gloss and clip needed |
| advise | recommend | ينصح | ينصح بشيء | **flagged**: the qualifier carries the difference; new gloss and clip needed |
| refuse | dismiss | يرفض | يرفض من دون نظر كافٍ | **flagged**: the qualifier carries the difference; new gloss and clip needed |
| hold | keep | يحتفظ بالحجز | يحتفظ | **flagged**: the qualifier carries the difference; new gloss and clip needed |
| succeed | manage | ينجح | ينجح في | **flagged**: the qualifier carries the difference; new gloss and clip needed |
| grade | estimate | تقدير | تقدير مبدئي | **flagged**: the qualifier carries the difference; new gloss and clip needed |
