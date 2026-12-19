# C2U2 plan | الاعتراف بالخطأ أمام من تضرّر (Admitting a fault to the person it hurt)

From the C2 spine (row 2):
- Grammar: **complex noun phrases with chained pre- and post-modification** (the delay in the answer that we gave them / a decision of theirs that nobody could defend).
- Learner goal: say what happened, what it cost the person it hurt, and what you will not promise.
- Exam task: Writing Part 1.

## Word selection

Thirty-five cards in five sections of seven: **14 C1-band headwords, 4 idioms or fixed
collocations, 3 phrasal verbs and 14 cards the tree already teaches**. Every band word is
checked against `docs/sources/oxford-5000-bands.tsv` and `docs/sources/oxford-bands.tsv` and
is a headword no level in the tree teaches yet. Counted from the tree after unit 1:
366 C1-band headwords free, 363 usable after Ahmed's three exclusions.

| section | Arabic title | cards | words |
|---|---|---|---|
| C2U2S1 | ما وقع فعلًا | 7 | assault, brutal, vicious, rage, abuse, harassment, inflict |
| C2U2S2 | ما حمله الطرف الآخر | 7 | misery, sin, mercy, virtue, tempt, tribute, vow |
| C2U2S3 | التعبيرات التي تحمل الاعتراف | 7 | face the music, eat humble pie, make amends, come clean, patch up, fess up, live down |
| C2U2S4 | القول أمام الشخص نفسه | 7 | apology, fault, blame, admit, confess, sincere, honest |
| C2U2S5 | ما يبقى بعد الاعتذار | 7 | forgive, regret, shame, damage, hurt, repair, owe |

The three phrasal cards are **patch up**, **fess up** and **live down**. The first two I
reached for, **own up** and **make up for**, are cards in C1U4 already, and the check found
both before the gate did, the same way unit 1's phrasal picks were caught. The four idiom
cards are **face the music**, **eat humble pie**, **make amends** and **come clean**.

The fourteen already-taught cards are the ones that carry the subject: apology, fault,
blame, admit, confess, sincere, honest, forgive, regret, shame, damage, hurt, repair, owe.
Each is taught elsewhere in the tree at another sense, so this unit teaches the sense an
apology needs and no new headword.

## Pattern boxes (2)

**on behalf of** and **to the extent that** — each with a reason in Arabic on every wrong
example, as C1 wrote them.

## Dialogues

Three, twenty lines each, English and Arabic, every line answering the line before it:
D321 the fault that was admitted only after it was proved, D322 the apology that named the
cost to the other person, D323 the promise that was refused because it could not be kept.
Ids continue from unit 1, which ended at D320.

## What this unit needs in the tree, per docs/c2/unit-contract.md

- `src/data/c2u2.ts` cards, `c2u2grammar.ts`, `c2u2dialogues.ts`, `c2u2exam.ts`, `src/data/lang/ar/c2u2.ts`
- wiring: `src/data/index.ts`, `src/pathmap.ts` (UNIT_TEXTS), `src/data/drill.ts`
- listening: `src/listening.ts` (LISTEN_ROLES for D321 to D323, and the quotes the bank carries)
- audio: `src/listenAudio.ts` (DLG_AUDIO rows and the timing map), then dialogue audio, the
  drill and the word clips
- `tests/c2u2_pilot_test.py`, `audio/c2u2/inputs.sha256` stamped by a full generation run

## What was read for this unit, and what was not

Sources are read for topic, task shape and register only, under Ahmed's rule of 19 December
2026: nothing reproduced, nothing under a licence we do not hold, every word and sentence
written in-house. The record is kept here as it is done, with the topic and the task type
taken and nothing else.

- **Cambridge English, C2 Proficiency exam format**: the Writing Part 1 shape already
  recorded in the unit 1 plan still governs this unit's exam task. Nothing new was consulted
  for the plan itself, and no text from any source enters the cards, dialogues, items or
  glosses. Rows are added below as each source is opened while the unit is written.

## Still to write

Thirty-five cards with Arabic glosses and both examples, the two pattern boxes, grammar
C2G2, three dialogues, a thirteen-item exam, then the machine half: word audio in three
slots, dialogue audio, the drill, the manifest, the pilot test and the wiring into the app.
