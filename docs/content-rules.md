# Content rules for the whole app

Rules Ahmed has set that apply to every unit, every level, and every screen, not to
one file. Each one carries the date it was set and where it came from, so a later
builder can check the rule rather than the summary.

## No rewrite exercises, ever

Set 14 December 2026, relayed by the coordinating agent from Ahmed with the book's
present perfect pages. In his words: the rewrite-the-sentence-using-the-word-in-
brackets items that fill the book's *Got it* sections are to be avoided completely.

That is a rule about the whole app, not only B1. It shapes every grammar point's
practice: a learner is never handed a sentence and told to transform it to fit a word
in brackets.

What the app does instead, and what those exercise kinds are for:

| kind | what the learner does |
| --- | --- |
| `choice` | picks the right form from four options |
| `fix` | sees one wrong sentence and writes it correctly — correction, not a bracketed transformation |
| `order` | builds the sentence from shuffled tokens |
| `say` | is given the moment in Arabic and says the English sentence aloud |
| `answer` | picks the short answer to a question — *Was she at home?* against four replies |

`tests/exercise_kind_test.py` holds this: it fails if a kind appears that is not one of
the five above, and it fails if any exercise text asks for a rewrite or carries a
bracketed prompt.

If `fix` is also to go — it is the closest of the five to a rewrite — that is Ahmed's
call, and the rule above is written to his exact words rather than widened by guesswork.

## Where these rules are enforced

A rule that lives only in prose gets broken by the next person in a hurry. Each rule
here names the test that fails when it is broken, or says plainly that no test holds it
yet.

- No rewrite exercises: `tests/exercise_kind_test.py`.

## Nothing is reproduced from a source

Set 14 December 2026, in Ahmed's words: "خلي المواضيع مختلفه عشان حقوق الملكية متنساش ده". Every
sentence the app teaches is written here, by us.

What may be taken from a book, a website or a video: **the level, the word, and the order of the
grammar.** Nothing else. In particular none of these may be reproduced, whole or in part:

- a text or a dialogue, including a transcript of a video or a listening script;
- an exercise item, a question, or a set of options;
- a definition, a gloss, or an example sentence;
- a topic taken whole from one source.

A topic may be ours while its subject appears in ten courses: food is not anyone's property, but
"Unit 4: Food, page 32, the dialogue at the market" is. The test is whether a sentence could be
traced back to one source, not whether a subject is shared.

Where this bites in practice: a course's unit list is read for order and register and then closed.
A video watched for how a natural B1 exchange sounds is closed after the shape is noted, and the
text is written from scratch afterwards.

### What holds it

`tests/plagiarism_test.py` cuts every English sentence the app ships into seven-word shingles, and
does the same to every reference document in the workspace that carries a text layer, then fails
when a run appears in both. Seven words is the shortest run that is a phrase rather than an
accident of grammar; a shorter one would flag "I have been to" and be useless.

The limit, said plainly: a scanned book has no text layer and cannot be compared, and a video or a
website is not in the workspace at all. The check covers what is in front of it and guarantees
nothing about what is not. The rule is the guarantee; this is the tripwire.

## Where a word may come from

Set 14 December 2026, in Ahmed's words: "أهم حاجة نجيب النصوص والكلمات من مصادر رسمية
موثوقة وقوية زي أكسفورد أو كامبريدج، وفي نفس الوقت نحافظ على موضوع حقوق الملكية".

A B1 headword is taught only if both published lists put it at B1 or below:

- the **Cambridge B1 Preliminary Vocabulary List** (August 2025) carries it, which
  is how every B1 word is chosen; and
- the **Oxford 3000 / Oxford 5000 by CEFR level** gives it A1, A2 or B1.

Where the two disagree, the word may still be taught, but only as a named
exception in `docs/sources/word-levels.json` with the reason beside it, because a
disagreement between two published level judgements is a fact about the word and
not something to average away. `tests/word_levels.py` holds the line.

The band, for a B2 unit, is the unit's level or below: a card may be A1, A2, B1 or B2,
and what makes a unit a B2 unit is its B2 cards, not the band of every card. Set 16
December 2026, in Ahmed's words, after a count against the Oxford list found 128 cards
at A1 or A2 in the 40 B2 units: the rule was always this, and the unit reports were what
disagreed with it, every one of them asserting a B1 and B2 split with no A1 or A2.
So the per-unit level accounting is produced by a check from this list and the spine and
prints the counts it asserts, A1 and A2 included.

C1 words are tolerated the same way, as stretch where a unit needs them: 220 cards are C1 in the Oxford 5000, Ahmed decided on 16 December 2026 to leave them
where they are rather than replace them, and the check prints the count so nobody has
to argue it. The list itself is docs/b2/c1-cards.tsv, kept as the seed for a future C1
level and not as a debt.

A number in a report that no check produces is a claim, and a claim is not a record.

What the two sources give us is the level, the word and the order of the grammar.
Never their sentences, dialogues, exercises, definitions or example lines. That is
what the originality rule above protects, and `tests/plagiarism_test.py` measures.

## Two answers that are both right

Set 14 December 2026, after Ahmed found it on his own phone: "ما هو أهلًا زي مرحبًا".
The question offered hello with both مرحبًا and أهلًا, so a learner who picked the
other correct answer was marked wrong.

The rules, in his terms:

- **No question may have two options that are both correct answers.** A learner who
  picks the other right answer must never be marked wrong.
- **A distractor has to be wrong for a reason you can say out loud.** "Some is also
  fine in 'Do you have ___ water?'" is a reason the distractor fails; so is a
  pronoun question whose prompt does not fix the gender, and so is a gap where
  "and" and "but" both read.

How it is held:

- the distractors a screen draws are chosen through `src/meaning.ts`, which knows
  the words that share a meaning (`hello`/`hi`, `bye`/`goodbye`, `من فضلك`/`لو سمحت`)
  and skips a candidate whose meaning matches the key's;
- `tests/two_correct_test.py` dumps every option set the screens can show, from the
  screens' own builders, and fails on two options that mean the same thing. It is
  proven able to fail by a planted pair;
- a sentence-level ambiguity - a gap where two options are both grammatical - cannot
  be judged by a string check, so it is read by a person, and the fix is to replace
  the distractor rather than the prompt unless the prompt is what makes it ambiguous.

## English answers build left to right

Set 14 December 2026, in his words: "الترتيب يتكتب من الشمال، يبقى من الشمال الكلمة
تظهر في الشمال مش اليمين".

An English sentence inside the Arabic page runs left to right. The answer row of a
word-order exercise carries `dir="ltr"` on the row itself - not on the tiles, not
per screen - and the first tile tapped lands in the leftmost slot. The tile set is
exactly the answer's words, one word per tile, so nothing the learner cannot move
sits inside a tile.

## One tile, one meaning

Set earlier, and applied again on 14 December 2026 to twelve glosses: a word tile
carries one meaning, because a beginner cannot hold آسف / معذرة on one card. Where
Arabic splits one English word into two relations (`uncle` = عم أو خال) the tile
says so in words; the second sense of a word that has two lives goes on the word
card as a note, not on the tile.

## A gloss with no word to point at

Set 14 December 2026, after reading all 905 A1 and A2 glosses against their
examples. One gloss in 905 was a wrong pairing (`somebody` glossed `أحدهم`, "one of
them", which needs an antecedent the card never gives), and the two other cards
that were teaching the wrong thing had the same shape: `it` glossed with a grammar
label while its example was the weather use, and `free` carrying two senses.

The pattern: every fault sat on a headword with no single Arabic equivalent - a
pronoun, an indefinite, an adjective Arabic splits in two. Those cards get a
description instead of a meaning, and a description drifts.

The rule: when a headword has no one-word Arabic equivalent, the card still carries
a **meaning** and an **example that shows the same job**, never a grammar label.
`it` is "ضمير يعود على شيء" with "Where is my book? It is on the table.", not
"ضمير لغير العاقل" with a sentence about the weather. These are the cards to
re-read whenever a unit changes.

## Duplicates (decided 14 December, after unit nine's review)

A repeat is a fault only when it is the same speaker in the same scene saying
the same thing twice. Cross-unit repetition of a function line is not a finding:
"And then?" and "What did you say?" belong in every conversation, and changing
them buys nothing. Do not report those, and do not change them.

Two things that look like repeats and are not: a grammar point's `example` field
repeating the first entry of its `examples` list, which every unit has done since
unit one and which the card renders as one line, and a line the same speaker says
twice in a scene for a reason.

## English inside Arabic (decided 14 December)

An English run of two words or more goes on its own line, in every card in every
unit. `Mixed` in src/bidi.tsx turns a newline into a line break, so the data
carries the break: put `\n` before and after the run.

A single English word stays inline. In "نستخدم said أو told" the English word is
what the Arabic sentence is about, and breaking it out leaves the sentence in
pieces. The threshold is two words, and it is not to be re-litigated on the next
pass.

Fields that take breaks: rule_ar, common_mistake_ar, why, prompt_ar, tip.
Fields that must never take one, because they are chips, titles or recorded
text: title_ar, title_en, frame, when_ar, ar, ex_en, ex_ar, scene_ar, goal_ar.

## One headword may hold two senses, two headwords may never share one gloss

Decided 14 December, on the user's own instruction.

A headword with two common senses carries both on its tile: the primary gloss in
`ar` and the second sense in `note_ar`, as light does with ضوء and النور. What is
forbidden is two different headwords whose glosses are the same word, because
then two tiles teach one meaning and the learner cannot tell what the difference
is. The check reads headwords, not glosses: `tests/gloss_unique_test.py` fails
when two headwords share a primary gloss and the pair is not listed in
`docs/gloss-synonyms.md`.

A second sense in `note_ar` does not count as a claim by the headword, so a note
may name a sense another headword owns only when that is what the sentence in
front of the learner means. Where it can be avoided, it is avoided: light carries
النور rather than المصباح, because lamp owns مصباح.

## The meaning is a translation layer, not a field on the card

Set 15 December 2026, after Ahmed's voice note on the B2 gloss ruling: the person
learning English may not speak Arabic at all, so the Arabic is one language of the
meaning and not part of the card. English must be right and the written Arabic must
be right; that is the whole requirement.

So a card carries its English and an id. The meaning lives in a language file keyed
by that id: `src/data/lang/<lang>/<unit>.ts`, Arabic first. The data index merges the
file for the active language, so the screens keep reading one field and adding a
second language is adding a file rather than migrating every card.

U2 onward are built this way. A1 to B1 still carry `ar` on the card, and moving them
is part of the interface-language work, not a content rewrite.

## A gloss is the word, or the pair is declared

Set 17 December 2026, on Ahmed's correction after the C1U6 build. Where the natural
Arabic word for a card is the word an earlier card already carries, the pair is
declared in `docs/gloss-synonyms.md` and the natural word stays. A phrase built to
keep two glosses apart is not a gloss: it describes the word instead of being it, and
a learner who meets the description will not use the word.

fragile is the case that settled it. هشّ is what an Arabic speaker says for fragile;
قابل للانكسار is a description of it. The first teaches the word, the second teaches
about the word. audit as مراجعة الحسابات is the other kind of change and stays,
because it is better Arabic for the audit this unit is about than تدقيق was.

So the test is not "are the glosses different" but "is this the word a person would
say". When the answer is yes and it collides, declare the pair.

## A rule must agree with the lines printed under it

Set 17 December 2026, on the English reader's findings for units 5 and 6. Three of the
eight findings were a rule, or the note under a bad line, that does not survive being
read against the box's own examples: C1G5 printed the inversion formula with the
participle before the subject over an example that has the subject first, C1U5-P1 said
cut back on takes no passive, C1U6-P1 limited the subject to the plan or the budget
over its own imperative example.

`tests/rule_example_test.py` holds the part a machine can: every English sentence a
rule prints is one the box prints, and no rule prints a line the box marks wrong. The
rest is the reader's, and a reader goes over every pair of units.

## Writing a unit's exam file: two things that will bite you

**No comment in an exam file may contain an equals sign followed by a space.** The content
checks find a unit's exam array by the first `= ` in the file and parse everything after it as
JSON, so a header line like `(1 = D20 the time, 2 = D11 the train ticket)` puts the first one
inside the comment and `listen_length_test` dies with a `JSONDecodeError` rather than telling you
what is wrong. Unit 3's paper hit this on 27 December 2026 and unit 2's header carried both the
equals signs and stale listening numbers from before the A1 remap. Write the placements out in
words: `place 1 is D20 the time`.

**An exam's `listenIndex` counts through `UNIT_TEXTS` for its unit.** If a listening moves
between units, every exam that asks about the units it left or joined has to be re-pointed, and
the prompt text ("In Listening 3, ...") has to move with it. The remap of 27 December changed
five A1 lists and two papers needed re-pointing.

## The level bar does not switch screens

Worth knowing before you write a check against it. Tapping a level in the bar loads that
level's bank if it is not in memory and then scrolls the one continuous path to that level's
units. It does not swap one screen for another, and the highlight stays on the learner's
placement rather than the level being viewed - so a bar reading B2 while A2's units are on
screen is correct, not a bug. A check written as "tap A2, then assert the screen is A2's" will
fail against an app that is working; assert the load and the drawing instead.

**An exam file in `src/data` that the build has not been told about makes the count sweep fail.** On
27 December 2026 this happened twice - unit 5's paper and then unit 9's - and both times the failure
read like flakiness: `exam_count_test` reported "an exam does not hold thirteen items on every build"
for ranges that had passed minutes earlier. The cause is that a unit's exam file declares its shape
while `EXAM_UNITS` and `STORED_EXAMS` decide whether the app uses it, so a file sitting there unwired
is a unit whose declared shape and built shape disagree. If you need to run checks on a paper that is
not approved yet, either wire it for the run and take it out again, or do not put it in `src/data`
while a gate is running. Do not read the message as memory pressure.
