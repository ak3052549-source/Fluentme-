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
`assess` = يقيّم and `evaluate` = يقيّم المستوى two cards apart. It compares the
first Arabic word of each gloss, reduced to its stem, and looks at pairs of the
same part of speech where one is built on the other. Exact matching could never
see that, and a qualifier bolted onto the same verb teaches a learner that two
English words are one word.

**The rule the check enforces.** Within one level, two glosses may never share a
stem, and no entry on this page excuses it: the learner meets both cards in the
same course, often in the same week. Across levels, a shared stem is flagged for
a human and the decision is recorded below. A near-synonym across two levels is
the honest translation, and meeting the second word a level later is a reminder,
not a collision. Ahmed set that rule on 15 December; do not re-litigate it per
pair.

| English | English | Arabic | Arabic | decision |
| --- | --- | --- | --- | --- |
| examine | inspect | يفحص | يفحص عن قرب | approved, cross-level: inspect is the closer look at condition, and B2 is two levels after A2 |
| advise | recommend | ينصح | ينصح بشيء | approved, cross-level: recommend carries a suggestion, advise carries counsel, and they are a level apart |
| refuse | dismiss | يرفض | يرفض من دون نظر كافٍ | approved, cross-level: dismiss adds deciding without a fair look, which is the B2 sense, and it sits two levels later |
| keep | hold | يحتفظ | يحتفظ بالحجز | approved, cross-level: hold a booking is a reservation, keep is possession, and they are a level apart |
| grade | estimate | تقدير | تقدير مبدئي | approved, cross-level: estimate is a first figure, grade is a mark, and they are a level apart |
| weekday | day | يوم عمل | يوم | approved, cross-level: the compound narrows a day to a working one |
| fortnight | week | أسبوعان | أسبوع | approved, cross-level: the dual form carries the number |
| remind | specify | يُذكّر | يذكر بالتحديد | approved, cross-level: different roots and different senses |
| measure | try on | يقيس | يقيس (ملابس) | approved, cross-level: the parenthesis is on the tile |
| photocopy | version | نسخة مصوّرة | نسخة | approved, cross-level: a machine copy and one state of a document |
| pick | move | ينتقي | ينتقل | approved, cross-level: different roots, ن ت ق and ن ق ل |

## Four pairs inside one level, fixed on 15 December

The rule made these failures, and each needed a new gloss on one side plus a new
clip, because the tile and the audio have to say the same thing. All four are
installed and hash-verified.

| English | English | Arabic before | Arabic now | clip |
| --- | --- | --- | --- | --- |
| fix | repair | يُصلح / يُصلح عطلًا | repair = يرمّم ما تعطّل | A2U7G-18-gloss |
| succeed | manage | ينجح / ينجح في | manage = يتمكّن من فعل شيء | B1U3G-5-gloss |
| repeat | reschedule | يعيد / يعيد تحديد الموعد | reschedule = يحدّد موعدًا جديدًا | A2U8G-14-gloss |
| check in | check out | يسجل الوصول / يسجل المغادرة | check out = يُنهي التسجيل عند المغادرة | A2U4G-34-gloss |

Each card's Arabic example moved with its gloss, so the sentence still uses the
word the tile teaches. The English examples and their clips did not change.

## C1U1: authentic against genuine

- `authentic` (C1U1-3) is glossed **أصلية** for a document that is not a copy.
- `genuine` (B2U1-9) is glossed **أصلي** for a thing that is not a fake.

They are one idea at two levels and the two words are not interchangeable in English: a
passport is genuine, a signature on a letter is authentic. Both glosses stay, because the
Arabic adjective agrees with the noun it describes and the two cards are in different units
at different levels. Recorded 17 December 2026, when the C1 coverage check first saw the pair.

## C1U1: presume against suppose

- `presume` (C1U1-15) is glossed **نفترض ابتداءً**: you take something as true because nothing
  suggests otherwise.
- `suppose` (B1U8-27) is glossed **يفترض**: you think something is probably true.

The C1 card carries the extra word ابتداءً precisely so the two are not one gloss at two
levels, and the pair stays recorded rather than merged. 17 December 2026.

## own up against admit, 17 December 2026

- `admit` (B1U6) is glossed **يعترف**: you say that something is true, often something you
  would rather not say.
- `own up` (C1U4-21) is glossed **يعترف بذنبه**: you say that you are the one who did it,
  usually after being asked.

The C1 card carries بذنبه so the two are not one gloss at two levels, and the difference is
the one the unit teaches: admit accepts the fact, own up accepts the fault.

## prejudice against bias, 17 December 2026

- `bias` (C1U1-23) is glossed **تحيّز**: an unfair preference that shapes judgement, whether
  or not the person knows it.
- `prejudice` (C1U4-13) is glossed **تحيّز مسبق**: an opinion formed before the facts are known.

The C1U4 card carries مسبق so the two are not one gloss, and it is the difference the unit
uses: bias leans a reading, prejudice decides it in advance.

## bind against compel, 17 December 2026

- `compel` (C1U9-6) is glossed **يُلزم**: it leaves no choice, and what follows is the act.
- `bind` (C1U12-17) is glossed **يُلزِم**: it places someone under an obligation, which is what
  a protocol does to a researcher.

The two glosses are one word once the diacritics are stripped, and they stay: the haraka is
carrying the difference the unit teaches, an obligation laid on someone against a choice taken
away. bind's own comment in the unit says it is not يُقيّد, which was the earlier gloss and
collided with restrict.

## reside against assess, 18 December 2026

- `assess` (B2U1-16) is glossed **يقيّم**.
- `reside` (C1U20-17) is glossed **يقيم**: the reader's ruling replaced يقيم إقامة, which was a
  verb plus its own cognate object rather than a word.

The two read as one word once the diacritics are stripped and they stay: the shadda is the whole
difference between them, and the alternative gloss for reside (يسكن) is weaker Arabic for a card
whose sense is living in a place.

## marketplace against market, and water down against mitigate, 18 December 2026

- `market` (B1U3-29) is glossed **سُوق**; `marketplace` (C1U21-13) is glossed **سوق**. The two
  read as one word once the diacritics are stripped, and marketplace keeps it: the word for the
  field goods are sold in is the same word, and no better alternative exists that a learner of
  this level would meet.
- `mitigate` (C1U2-22) is glossed **يخفّف**; `water down` (C1U21-17) is glossed **يخفف**. The
  shadda carries the difference the two cards teach: mitigate is softening an effect, water down
  is weakening a statement or a rule on purpose.

## haunt against remain, 19 December 2026

`haunt` (C2U9-15) is glossed **يظلّ يطارد** and `remain` (B1U8-16) is glossed **يظل**. The
stem pass reads the first word of each and sees one verb twice. They are different words in
different levels: remain says that something is still there, and haunt says that a decision
keeps returning to the person who made it. The C2 gloss needs the second verb, because يظلّ
alone would teach remain again at C2. Both stay.

## The rule, before the list

The pairs below are what the check caught. This is what to do before it catches anything, and it
comes from three units running where the same fault had to be fixed by hand.

1. **A C2 gloss is written against the whole tree, not against its own unit.** Before a gloss is
   typed, its first word is checked against every card already taught: `python3
   scripts/pool_query.py --check` answers for the headword, and the Arabic first word is what the
   learner sees twice. Two glosses sharing a first word is the fault, not two glosses that are
   equal.
2. **When a new gloss collides with an older card, the new one moves.** The older card is what the
   learner met first; changing it re-teaches a word the course has already settled. The C2 gloss
   takes the qualifier: يعترف بذنبه stays with own up, and own up to takes يعترف بما هو له.
3. **Diacritics are invisible at 14px.** Two glosses that differ only by a mark are one gloss to a
   learner, so the check strips the marks before comparing and so should the writer. A gloss whose
   only difference from another is a shadda or a tanween is not a different gloss.
4. **A prepositional or phrasal form takes the object it selects.** يتراجع عن قوله for recant,
   يتراجع خطوة خطوة for walk it back: the qualifier is the meaning, and a bare verb would teach
   the older card again.
5. **Record the decision, not only the fix.** Every pair that is allowed to stay gets a row below
   with the reason both stay, because the next writer meets the same pair and needs the answer
   rather than the puzzle.

## C2U15: the first word of the gloss, reviewed

Six pairs in unit 15 build one gloss on another's first word. Each is a different word and the
second is the one the C2 unit needs, so both stay.

- `reconsider` = يعيد النظر against `repeat` = يعيد (A2U1-21). Reconsider is not repeating: the
  نظر is the review, and يعيد alone would teach repeat again.
- `acquiesce` = يقبل بلا اعتراض against `accept` = يقبل (A2U8-17). The unit is about agreeing
  without agreeing, so the بلا اعتراض is the whole meaning.
- `concur` = يوافق رسمًا against `agree` = يوافق (B1U3-4). Concur is agreeing on a record, and
  the رسمًا is what makes it formal.
- `inconsistency` = تناقض في الموقف against `contradiction` = تناقض (B2U1-12). A contradiction
  is between two statements; an inconsistency is inside one person's position.
- `recant` = يتراجع عن قوله against `accumulate` = يتراكم (C1U14-33). Different roots that share
  a first word by accident of the Arabic form, and the عن قوله is what recant means.
- `own up to` = يعترف بما هو له against `own up` = يعترف بذنبه (C1U4-21). The card is the
  prepositional form, which takes the thing owned rather than the fault.

| English | other English | why both stay |
|---|---|---|
| reconsider | repeat | reconsider is not repeating: the review is the meaning, and يعيد alone would teach repeat again |
| acquiesce | accept | the unit is agreeing without agreeing, so بلا اعتراض is the whole meaning |
| concur | agree | concur is agreeing on a record, and رسمًا is what makes it formal |
| inconsistency | contradiction | a contradiction is between two statements, an inconsistency is inside one position |
| recant | accumulate | different roots that share a first word by accident of the Arabic form |
| backpedal | accumulate | same, and يتهرّب من موقفه is the movement away, not the piling up |
| own up to | own up | the card is the prepositional form, which takes the thing owned rather than the fault |
| walk it back | step back | walk it back withdraws a statement in steps; step back is a movement, not a withdrawal |
| dissemble | conceal | dissemble hides what you think behind a manner; conceal hides a thing |
| reconsider | reproduce | different roots that share a first word; reconsider is the review, not the making again |
| remediate | fix | remediate is the work of bringing ground or a record back to a standard; fix is the everyday word and loses the standard |
| terrorism | terrorist | الإرهاب | الإرهابي | the act and the person, both the standard word, and the ي is what makes one a person |
