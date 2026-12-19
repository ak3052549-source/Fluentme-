# C2U9 plan | تبرير قرار أمام من عارضه (Defending a decision to the person who argued against it)

From the C2 spine (row 9):
- Grammar: **concessive and counterfactual combined** (Even had he known …).
- Learner goal: give the other side's case its strongest form first, then answer it.
- Exam task: Reading Part 5.

## Word selection

Thirty-five cards in five sections of seven: **14 C1-band headwords, 4 idioms or fixed
collocations, 3 phrasal verbs and 14 cards at or below the level**. Every band word is checked
against `docs/sources/oxford-5000-bands.tsv`, `docs/sources/oxford-bands.tsv` and every card
file in `src/data`, legacy `u1` to `u9` included, and each of the thirty-five below is checked
free by name against all 1,776 cards in the tree.

This unit's query returns **268 free C1-band headwords** and 81 free B2 ones, measured the way
`bank_test` measures the tree: 4,101 cards from every file in `src/data`, the first array each
file declares, rows carrying `en`, `id` and `pos`, and a file that declares cards and will not
parse fails the query instead of being skipped.

The first version of this plan carried 497, because the query I wrote JSON-parsed each file's
first array and silently dropped every file that was not pure JSON. `scripts/pool_query.py`
is that query rewritten to the rule above, with the denominator printed next to the answer.

At fourteen C1-band cards a unit and sixteen units still to write, 268 headwords leave 224
needed and **44 spare**. The pool is no longer a risk to the level's shape: a unit that has to
reach outside the band from here is a choice, not a shortage.

| section | Arabic title | cards | words |
|---|---|---|---|
| C2U9S1 | من يعارضك | 7 | take issue with, interference, spite, lawsuit, nonsense, ridiculous, villain |
| C2U9S2 | ما تقوله حين تسلّم | 7 | give ground, come round, row back, fend off, swallow, miserable, mate |
| C2U9S3 | الحجة التي تُقام ضدّك | 7 | haunt, creep, gut, countless, random, nearby, so-called |
| C2U9S4 | كيف تردّ | 7 | steer, scrap, collide, cling, occupy, thumb, terribly |
| C2U9S5 | ما يبقى بعد القرار | 7 | in hindsight, be that as it may, disturbing, disastrous, ironically, weird, scare |

The three phrasal cards are **come round**, **row back** and **fend off**. The ones I reached
for first, stand by, push back, own up, weigh in, back down, give in, hold out, play down and
head off, are all cards already, and the pool query caught them before any card was written,
for the ninth unit running. The four idiom cards are **take issue with**, **give ground**, **in
hindsight** and **be that as it may**: three of them are the moves this unit teaches, and the
fourth is the concession that starts the reply.

## Pattern boxes (2)

**much as + clause** and **having said that** are the concessive moves the grammar does not
carry: much as concedes the fact and keeps the objection, having said that concedes the point
and turns to the answer. Both are free of every frame already in the tree.

## Dialogues

Three, twenty lines each, English and Arabic, every line answering the line before it, staged
as two people disagreeing in the second person. The coverage series is 3, 2, 11, 6, 10, 6, 6,
15, and the number is reported as the check reads it.
- D342: the colleague who argued against the decision, in the room where it was taken.
- D343: the reviewer who wants the objection written into the record.
- D344: the person who lost the argument and now has to carry the decision.

## Exam

Thirteen items in the 5/3/2/3 shape: five word, three grammar, two pattern, three listening.
The task shape is Reading Part 5: a short text with gaps, each gap testing one word or one
structure, so the exam reads as the task the spine names.

## What was read for this unit, and what was not

Sources are read for topic, task shape and register only, under Ahmed's rule of 19 December
2026: nothing reproduced, nothing under a licence we do not hold, every word and sentence
written in-house. The record is kept here as it is done.

- **Cambridge English, C2 Proficiency exam format**: the Reading Part 5 shape recorded in the
  level's spine row governs this unit's exam task. No new source was opened for the plan
  itself; rows are added as each is opened while the unit is written.

## Still to write

Thirty-five cards with Arabic glosses and both examples, the two pattern boxes, grammar C2G9,
three dialogues, a thirteen-item exam, then the machine half: word audio in slices, dialogue
audio, the drill, the manifest, the pilot test and the wiring into the app.
