# What rebuilding the early units actually costs

Written on 20 December 2026, after the band read, for the decision between repairing the C2 level and
reshaping it. Every number here is measured, not estimated: `docs/c2/c2-band-read.tsv` for the verdicts,
`docs/c2/c2-bands.tsv` for the bands, `docs/sources/oxford-5000-bands.tsv` and `scripts/pool_query.py`
for the pool, and `docs/c2/unit-contract.md` for what a card and a unit consist of.

## The size of it

188 cards fail the read: 179 everyday, 8 figure, 1 function word. 169 of the 188 are in units 1 to 14;
units 15 to 24 carry 6 between them. Replacing every failure means 188 new cards. Dropping the early
units to the size the pool can just fill means 169 replacements and 672 cards for the level.

## What one card costs

A card is not a word. By the unit contract it is a headword, an Arabic gloss distinct from every other
gloss in the tree, a sense line, an English example, an Arabic example that shows the gloss, an entry in
the Arabic layer, three clips (natural, slow, sentence), a line in a dialogue that carries it, its share
of the unit's five word exam items, its place in the unit's pilot test and its hash in the audio key.

So 188 cards is 188 headwords, 188 glosses, 188 sense lines, 376 examples, 564 clips, and at least 188
dialogue lines rewritten inside scenes that then have to be recorded again. Every rewritten line moves
its Arabic, its audio, the listening quote and the exam's reason, which are three typed copies of the
same sentence.

## The word supply, and a correction

`pool_query.py`, measured the way `bank_test` measures it (4,655 cards from 125 files): the C1 band holds
1,295 headwords and 181 are free; the B2 band holds 699 and 1 is free. That is 182 free headwords above B2
in the measured pool, against 188 cards that need one.

I said at 16:19 that this settled it. It does not, and the correction belongs in writing before the
decision rather than after it. The pool is the Oxford 5000 list, and the level's rule is that a C2 word is
absent from Oxford 5000 at every band: a word that is not on the list at all also qualifies, and
`pool_query` does not count those. The supply of such words is not bounded by 182, so headwords are not
the wall.

The wall is Arabic.

## The Arabic budget

Every gloss must be distinct from every other card's in the tree once the diacritics are stripped, and
none may be built on another gloss's first word: `gloss_unique_test` fails on both, and the only shared
glosses it allows are the reviewed synonym pairs in `docs/gloss-lookalikes.md`. The tree holds 4,655
cards under that rule today, and a replacement has to add a new gloss without breaking it.

The measured cost of a fresh gloss in the hardest stretch is in the read: five verbs in unit 22 took
eleven attempts, about two per gloss, in a unit where the obvious Arabic for each verb was already spent.
The failures are not random. The obvious word for a new card is usually already taken, so the late
attempts are the second-best ones, which is the fault the read recorded by name: يقلب for ask back,
يتذرّع for quibble, يُبرز for expose.

At that rate, 188 glosses is roughly 400 attempts, and the risk is not that the pass fails but that it
succeeds with second-best Arabic in the last sixty cards. Those sixty sit in the units that look worst
today: U7 with 21 failures, U3 with 17, U4 and U5 with 16 each, U6 and U8 with 14 each. If the rebuild
happens, that is where the Arabic gives out first, and it is better said now than discovered at card 130.

## What option one does to the units that are already right

Units 15 to 24 are the model: 30 to 35 above-B2 cards out of 35, and 6 failures between the ten of them.
A rebuilt early unit has to end up shaped like them, and that is not a repair of its card list.

A unit is 35 cards in five sections of seven; three dialogue sets of twenty lines, written after the
cards so the scenes carry them; thirteen exam items in the 5/3/2/3 shape; one grammar box; pattern boxes
with their own exercises; listening questions with declared roles; three clips per card; dialogue audio;
a drill; the Arabic layer; the pathmap entry; the index wiring; and its pilot test.

Unit 7 holds 9 above-B2 cards of 35. A unit shaped like unit 17 holds 35 of 35. No topic that yields nine
C2 words yields thirty-five by being edited: the topic has to be chosen for the words it can carry, which
is what units 15 to 24 did and what units 1 to 14 did not. So option one is not "rebuild fourteen units of
cards", it is "choose eleven or fourteen new topics and build them the way the last ten were built", and
the card work above is only the part of it that can be counted.

## What is not in question

Units 15 to 24 carrying 6 failures between them is the proof that the standard is achievable in this
level rather than theoretical. Whatever shape is chosen, those ten units stay as they are, and they are
the specification for anything rebuilt.
