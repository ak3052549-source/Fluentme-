# What each check reads

Audit run on 20 December 2026 after the C2 read found `grammar_shape_test` reading `b2u*grammar.ts` and
therefore never opening a C2 box. One row per check that reads a subset of the levels rather than all of
them, with the pattern it uses and what the pattern leaves out. Nothing here is fixed yet.

| check | scope pattern | what it covers | what it therefore misses |
|---|---|---|---|
| `tests/grammar_shape_test.py` | range(1, 41) + 'b2u%dgrammar.ts' | B2 only | C2's 33 grammar items whose key is the box's own example, and every C1 box; the key-repeats-the-box fault |
| `tests/grammar_rule_example_test.py` | glob 'b2u*grammar.ts' | B2 only | every C1 and C2 grammar box; a rule that prints a sentence the box does not. **Widened 20 December 2026** to every grammar file through `unit_files`, 115 of them, and it found five boxes on its first run, all in C1 and C2: `docs/grammar-rule-backlog.tsv` |
| `tests/example_shows_headword_test.py` | glob 'b2u*.ts' | B2 only | every C1 and C2 card's English example |
| `tests/option_shape_test.py` | glob 'b2u*exam.ts' | B2 only | every C1 and C2 exam's option shapes |
| `tests/pattern_target_test.py` | range(1, 41) + 'b2u%dexam.ts' | B2 only | every C1 and C2 pattern item's target |
| `tests/pattern_discrimination_test.py` | range(1, 41) + 'b2u%dexam.ts' | B2 only | C1 and C2 pattern distractors |
| `tests/option_sets_test.py` | range(1, 41) + 'b2u%dgrammar.ts' / exam | B2 only | C1 and C2 exercise option sets |
| `tests/reason_matches_item_test.py` | range(1, 41) | B2 only | C1 and C2 reasons |
| `tests/reason_scope_test.py` | range(1, 41) + 'b2u%d.ts' / dialogues | B2 only | C1 and C2 reason scope |
| `tests/schema_shape_test.py` | range(1, 41) + 'b2u%d.ts' / exam | B2 only | C1 and C2 card and item shape |
| `tests/sense_selfcontained_test.py` | range(1, 41) + 'b2u%d.ts' | B2 only | C1 and C2 sense lines |
| `tests/sense_comment_test.py` | re.match 'b2u\d\d\.ts$' | B2 only (and only two-digit units, so B2U1 to B2U9 are missed as well) | C1, C2, and the first nine B2 units |
| `tests/colloquial_test.py` | range(1, 41) + 'b2u%d.ts' / dialogues | B2 only | C1 and C2 register lapses |
| `tests/shadda_test.py` | range(1, 41) + 'b2u%d.ts' / dialogues | B2 only | C1 and C2 shadda cases |
| `tests/term_consistency_test.py` | range(1, 41) + 'b2u%d.ts' / dialogues / exam | B2 only | C1 and C2 term consistency |
| `tests/unit_levels_test.py` | range(1, 41) + 'b2u%d' | B2 only | C1 and C2 band labels, which is the re-base's own subject |
| `tests/word_item_fresh_test.py` | range(1, 41) + 'b2u%d' | B2 only | C1 and C2 word items |
| `tests/listening_names_test.py` | range(1, 41) + 'b2u%d' | B2 only | C1 and C2 listening names |
| `tests/arabic_subject_test.py` | range(1, 41) + 'b2u%ddialogues.ts' | B2 only | C1 and C2 Arabic subject/voice |
| `tests/arabic_numerals_test.py` | range(1, 41) + 'b2u%d*' | B2 only | C1 and C2 numerals |
| `tests/arabic_time_expression_test.py` | range(1, 41) + 'b2u%d*' | B2 only | C1 and C2 time expressions |
| `tests/card_line_arabic_test.py` | range(1, 41) + 'b2u%d' | B2 only | C1 and C2 card-line Arabic |
| `tests/addressee_visible_test.py` | range(1, 41) + 'b2u%ddialogues.ts' | B2 only | C1 and C2 addressee visibility |
| `tests/gloss_collision_test.py` | range(1, 41) + LANG 'b2u%d.ts' | B2 only (C2 units pass only because the same collision is checked by gloss_unique_test) | the Arabic layer of C1 and C2 |
| `tests/headword_in_dialogue_test.py` | 'b2u%sdialogues.ts' | B2 only | C1 and C2 headwords in dialogue |
| `tests/unit_identity_test.py` | 'b2u%d.ts' / dialogues / exam | B2 only | C1 and C2 unit identity |
| `tests/speaker_gender_test.py` | range(1, 41) + 'b2u%ddialogues.ts' (plus an all-file glob in one function) | B2 only for the per-unit pass | C1 and C2 speaker gender |
| `tests/arabic_carry_test.py` | glob 'c1u*.ts' + lang | C1 only | C2 and B2 |
| `tests/dialogue_reuse_test.py` | glob 'c1u*dialogues.ts' + unit_files | C1 only | B2 and C2 dialogue reuse |
| `tests/dialogue_selfrepeat_test.py` | glob 'c1u*dialogues.ts' | C1 only | B2 and C2 repeated pairs |
| `tests/exam_order_test.py` | glob 'c1u*exam.ts' | C1 only | B2 and C2 exam order |
| `tests/exam_reuse_test.py` | glob 'c1u*grammar.ts' / exam via unit_files | C1 only | B2 and C2 exam reuse |
| `tests/exam_section_test.py` | unit_files (c1) | C1 only | B2 and C2 section coverage |
| `tests/exercise_reuse_test.py` | glob 'c1u*grammar.ts' | C1 only | B2 and C2 exercise reuse |
| `tests/imperative_match_test.py` | glob 'c1u*patterns.ts' | C1 only | B2 and C2 patterns |
| `tests/month_case_test.py` | glob 'c1u*.ts' | C1 only | B2 and C2 |
| `tests/packet_exam_test.py` | glob 'c1u*exam.ts' | C1 only | B2 and C2 exams |
| `tests/unit_blocks_test.py` | glob 'c1u*.ts' | C1 only | B2 and C2 unit blocks |
| `tests/word_stem_blank_test.py` | glob 'c1u*exam.ts' | C1 only | B2 and C2 stem blanks |
| `tests/unit_files.py` | glob 'c1u*.ts' | C1 only, and it is the shared registry | every check that asks unit_files which units exist (exam_section, exam_reuse, dialogue_reuse, card_dialogue_echo) is therefore C1-only by inheritance |
| `tests/card_dialogue_echo_test.py` | c1u range + unit_files | C1 only | B2 and C2 echo lines |
| `tests/tool_shape_test.py` | U1-9, A2U1-8, B1U1-9, B2U1, B2U2 | the app-level tool shape stops at B2U2 | nothing beyond B2U2 is checked for the tool shape at all |
| `tests/a2_level_test.py / b1_level_test.py / a2_review.py` | A2 or B1 only | by design, a level test | nothing, if the intent is one per level; no C1 or C2 equivalent exists |
| `tests/plagiarism_test.py` | glob 'src/data/b1*.ts' | B1 only for the app side of the comparison | the comparison's app side is B1 text only |
| `tests/word_audio_test.py / scripts/manifest_words.py / scripts/walk_words.py` | explicit list: topics, u1-9, a2u*, b1u*, b2u*, c1u*, c2u* | explicit lists, not globs | a new level would be missed silently; the lists happen to be current |

## The one line the next person needs

**Every widening so far has found something.** Three of the four things widened on 20 December 2026
found faults on their first run — `unit_files.py` (whose consumers each named C1), `grammar_shape_test`
(55 repeated keys and 58 boxes over their baseline), and `dialogue_reuse_test` (81 whole copies) — not
because the tree was bad, but because a check scoped to one level has never been asked the question.
The fourth, `grammar_rule_example_test`, read B2's 40 boxes and now reads all 115 grammar files: it
found five boxes whose three copies of their own examples disagree with each other, two of them in a
box no check had ever opened. Four widenings, four findings.
Before writing a loop over one level's files, write the loop over the tree.

A baseline file has the same fault in a different shape: a coverage baseline whose keys do not cover the
tree says "clean" about every key it never listed, which is what `docs/b2/grammar-form-shared.tsv` did for
every C1 and C2 box until today. `tests/baseline_coverage_test.py` now derives the keys the tree implies
for every coverage baseline and fails on a key the file does not carry. Six other files are listed in it
as backlogs or term lists, with the reason, so the difference between "a row per unit" and "a row per
finding" is visible rather than assumed.

## The second axis, and the rule it produced

The first axis asked which levels a check reads. The second asks which file types it reads, and it
found five gaps. Two of them are the same fault in different clothes: `grammar_shape_test` read every
level and still never opened a pattern box, because pattern boxes are not grammar files. They live in
the unit card file as `C2UN_PATTERNS`, and their exercises are the exam's pattern items.

| check | file types it opens | file types the data lives in | the gap |
|---|---|---|---|
| `tests/grammar_shape_test.py` | `*grammar.ts` | grammar boxes in `*grammar.ts`; pattern boxes in `*uN.ts` with exercises in `*exam.ts` | 20 C2 pattern keys repeat their own box; recorded in `docs/pattern-key-backlog.tsv` |
| `tests/exercise_reuse_test.py` | `c1u*grammar.ts` | grammar boxes in `*grammar.ts`; pattern exercises in `*exam.ts` | pattern exercise reuse is checked nowhere |
| `tests/imperative_match_test.py` | `c1u*patterns.ts` (zero files) and `c1u[0-9]*.ts` | boxes in `*uN.ts` | the first glob named a file type that has never existed; half the check was dead and read as a pass |
| `tests/gloss_collision_test.py` | the Arabic layer, `lang/ar/*uN.ts` | the layer where it exists (B2 39 of 40, C1 34, C2 24); inline in the card file for A2 and B1, and for b2u1 | A2 and B1 have never been collision-checked; b2u1 is skipped, and the check's own output says so |
| every reason and quote check | `*exam.ts` reasons compared to `*dialogues.ts` | reasons also quote box examples from `*grammar.ts` and `*uN.ts` | a reason that copies a box example is compared to nothing |

**The rule.** A glob that matches nothing has not run. `tests/glob_scope_test.py` resolves every literal
glob in every check against the tree and fails on one that matches no file; globs built at run time or
resolved against a changed directory are counted and printed, so the difference between "checked" and
"not checkable" is visible rather than assumed. Before adding a glob to a check, run it and look at what
it matched. Zero matches is a check that will pass for the rest of its life.

**A class the read owns, decided 20 December 2026.** A reason that paraphrases its card's sense line is
not a copy any string check can hold to account. There are 292 quoting reasons in the tree and every one
is a listening item; the other reasons quote nothing, and 222 of them sit between 0.75 and 0.99 similar to
some card's sense, which is exactly what a well-written reason looks like. A similarity-margin check was
considered and refused: it would fail every good reason and teach the writer to pad, and padding is what
the gloss rule exists to stop. So this class stays with the read, with the sense line and the reason read
side by side by something that can tell which of the two is wrong, and it is the reason the read is not
shortened.

The same decision covers the read's Arabic-syntax class: a calque, English word order carried across, a
preposition the verb does not take, a comparison turned backwards. That class gets no check either, because it
needs parsing rather than matching, and a check that guessed from surface shape would be wrong more often
than right. A written decision not to automate something is worth as much as a check, because the next
person will otherwise try.

## The three shapes the C2 read swept for, and what each found

Written on 20 December 2026, at the end of the read, so that the next round knows which of these is a
check and which is a judgement.

**"Then" rendered as ثم where it concludes rather than sequences.** Eleven lines in the tree begin
with ثم where the English begins with Then. Read one at a time, ten are genuine sequence and one was
a consequence: c1u21's D276.18 now reads إذن. There is no rule here worth writing, because the same
word is right in ten of the eleven.

**إذن followed by a noun in the accusative with no verb.** Two instances in the whole tree, both found
by the read (unit 11's D350.11 and unit 15's D362.5) and both fixed. Swept across every card example
and every dialogue line: zero remain. A check would find nothing now, and it found nothing before the
read either, because the shape needs parsing rather than matching.

**The gloss carried whole into the sentence.** This was the read's dominant class, in one form or
another in most of the twenty-four units. It is not one shape: sometimes the gloss is a phrase where
a word belongs, sometimes a calque, sometimes a definition after a colon, sometimes a noun where the
card teaches a verb. The last of those became tests/verb_gloss_test.py. The rest is the read's, and
the read is why it is now small.


## The third axis: a check written for vocalized Arabic

Added 22 December 2026, after `addressee_visible_test` reported 191 dialogues as silent that
were not. The first axis asked which levels a check reads; the second asked which file types.
This one asks whether a check's pattern can see unvocalized text at all.

The tree is deliberately unvocalized. The rule approved on 14 December 2026 is that a diacritic
goes only on a word that would otherwise be ambiguous, so a mostly bare page with marks on the
hard cases is what the app is meant to look like. Measured on every card file, share of Arabic
words carrying each mark:

| level | Arabic words | with shadda | with harakat |
|---|---|---|---|
| A1 | 1,182 | 1.3% | 3.3% |
| A2 | 3,795 | 2.5% | 3.6% |
| B1 | 4,018 | 3.3% | 4.2% |
| B2 | 16,050 | 5.0% | 4.6% |
| C1 | 14,565 | 5.7% | 5.5% |
| C2 | 12,268 | 5.4% | 6.6% |

No level is vocalized and no level is bare; all six sit between 1% and 7% on either mark. So a
pattern that needs a vocalized form does not measure one level differently from another, it
measures almost nothing everywhere.

The checks that depend on vocalization today, and what each misses:

| check | the dependency | what it misses |
|---|---|---|
| `tests/speaker_gender_test.py` | `FEM_ADDRESS`, `MASC_ADDRESS` list vocalized forms: أنتِ، كتبتِ، عليكَ، لكَ، لديكَ | an unvocalized ـك suffix, an unvocalized imperative, and every plural or dual address; this is the source of the 191 false "silent" dialogues |
| `tests/addressee_visible_test.py` | imports those same patterns | the same |
| `tests/arabic_carry_test.py` | a literal تكبّد | a line that writes تكبد without the shadda |
| `tests/rule_example_test.py` | تُستعمل with its damma | the same verb written تستعمل |
| `tests/num_test.py` | MONEY_AR lists the tanwin forms first: دولارًا، جنيهًا | nothing today, because bare forms are in the same alternation, but the pattern reads as if the vocalized form were the norm |
| `tests/arabic_subject_test.py` | يتمّ with its shadda as one alternative | nothing, because يتم is also listed |
| `tests/arabic_time_expression_test.py` | الحادية and the like inside HOUR | a bare الحاديه spelling, and any hour written without the ordinal |
| `tests/prefer_shadda_test.py` | it is about shadda | nothing: the dependency is the subject of the check |

The rule that follows, for whoever writes the next Arabic check: write the pattern against the
bare form, and treat the vocalized form as an extra alternative it can use when the text carries
it, never as the thing the pattern depends on. A pattern that only matches vocalized text is a
check that is green because the tree is bare.

**One limit that cannot be widened away, found while fixing `addressee_visible_test`.** Stripping
the marks from both the text and the pattern does not recover the information, because for most
address forms the gender was only ever in the marks: أنتَ and أنتِ are the same three letters, and
كتبتَ and كتبتِ are the same five. A check that matched the bare form of those would report every
address as masculine, which is worse than reporting nothing.

What does survive in the letters is a smaller set - feminine plural ـكن against masculine ـكم,
feminine plural verbs تفعلن against تفعلون, the feminine singular imperative اكتبي against اكتب -
but "recoverable" turned out to be too strong a word for most of it, and the measurement below
is why. In the dialogue tree, 218 tokens end in كن and only 84 of them are address forms: لكن 62,
يمكن 48 and يكن 44 between them outnumber every pronoun. A pattern on the bare ending would cry
wolf on the commonest words in the language, which is the failure the imperatives file warns
about. Only the forms with a distinctive shape, like the feminine imperative اكتبي, are safe, and
those the curated pairs already cover.

So the fix for this check is to add that set and to say in its own docstring what it cannot see,
rather than to widen a pattern until the number goes green. The rest of the class stays with the
read, like the Arabic-syntax class above, and for the same reason: it needs a reader who can tell
which of two readings the line intends, not a pattern that can only see what is written.

One instance of the same fault on the writing side, recorded because it happened in this audit:
the first measurement of the table above said 0.1% per level, because the word regex matched only
the bare letters `[\u0621-\u064A]+` and left the marks outside the match, so a mark was only ever
seen at the start of a word. The number was wrong in the direction that flatters the check. The
table above is measured on the full Arabic run including marks.


### The dual and plural address, measured rather than ruled

Written 22 December 2026, after two attempts at a check for it were withdrawn.

The first attempt ruled that a cast the scene declares dual or plural may not be given a singular
imperative. It reported ten faults and every one was correct Arabic: D288's scene is two women
critics, and one says ابدئي to the other - a dual cast is addressed one person at a time, which is
what a two-speaker dialogue does throughout. The rule was false, not the tree.

So the class was measured instead. Every dual and plural imperative shape that can be derived from
the curated pairs was looked for across all 108 dialogue files, and each occurrence was read:

- 9 occurrences.
- 5 are not verbs at all: سجلًا and سجلين and قولًا are nouns, and they appear only because the
  feminine imperative سجلي derives سجلين, which is also "two records".
- 4 are real plural verbs, and all four are correct where they stand: D109.15 and D203.1 are a
  plural imperative given to a room (ادخلوا بهدوء, اجلسوا وسأقول لكم), and D95.40 and D329.9 are
  third-person perfect (وضعوا العنوان, وأرسلوا بريدًا) rather than imperatives at all.

Zero faults. The list is short enough to read whenever a dialogue is added, and that is the right
treatment for it: a measurement that cannot cry wolf, not a rule over every imperative.

The pronoun half of the same reader finding is covered elsewhere: a pronoun attached to a verb that
refers to the addressee is ـكَ or ـكِ, which the address patterns see. What is left open is only a
line that addresses both people at once, and no such line exists in the tree today.


### What the 115 unaddressed scenes are, and why they are not a job

Written 22 December 2026, after addressee_visible_test was rebuilt on the curated pairs (a633a69f)
and the first run put 115 of 324 scenes in the "no address a reader can see" column.

That column is an observation, not a backlog, and the number is allowed to stay where it is.

The reason is what the scenes are. A question-and-answer scene addresses its reader through the
question - من أين أنت؟ asks the other person directly - and the curated pairs are imperatives, so
that address is invisible to the instrument without being absent from the page. Nobody's gender is
at stake in those scenes either: the thing the check was built to catch is a line that points at a
person whose sex the reader cannot tell, and a question that names no sex does not do that. Turning
the 115 into a must-shrink-to-zero list would rewrite correct scenes and re-record their audio to
satisfy a measurement, which is the opposite of what the check is for.

So the gate asserts the narrow claim - every dialogue addresses someone at least once, in a form
this tree can detect - and the wide count is printed by the audit with its number.

### A gap left open on purpose

The narrow case that would cost a reader something is a scene that contains a command the curated
pairs do not know, and shows no address anywhere. That question is real, and it is not answered by
this check, because the instrument for "shows an address" is the same curated list: a scene holding
one of those imperatives has a detectable address by construction, so the count comes out at zero
as a tautology rather than a measurement.

Answering it honestly needs a different instrument on the imperative side - a candidate list of
command shapes derived from the tree and then read, the way the dual and plural imperatives were -
and that is a reading pass with its own review, not a widening. It is left here deliberately, behind
the content faults and the audio batch, which are things a learner would notice first. If the rest
closes early it can be taken up then; it should not be relitigated as an oversight.


### The two exam shapes are a design split, not a backlog

Written 22 December 2026, when exam_order_test was widened from C1 to every exam file (6ab4e293).

The tree builds its exams in two shapes. C1 and C2 read 5 word, 3 grammar, 2 pattern, 3 listening
in all 58 of their files; B2 reads 6 word, 2 grammar, 2 pattern, 3 listening in all 40 of its own.
Both total thirteen items. The only difference is whether the extra item is a vocabulary item or a
grammar one.

That is a level's design, and it is not to be opened as a backlog. Forty files with one shape and
fifty-eight with another, each identical inside its level, is not forty accidents; rewriting B2's
exams to match C1 would be content work with no learner benefit and a re-record behind it. The
check asserts the order of the four sections and that none is missing, which is the fault unit 1
actually had - a grammar item after the listening items - and it prints both shapes with their file
counts so the split stays visible.

A check that pins one level's item counts is asking the wrong question of every other level.

### Reader packet coverage and C2's post-fix review

`packet_exam_test.py` checks real formatted output from the B2 and C1 reader-packet builders.
The widening checked 74 of 98 exam files (962 items) and found no missing stems, missing
items, wrong kinds or wrong item numbers. There is no C2 reader-packet builder in this sweep,
so 24 of 98 exam files are not packet-checked. This is a limit of the check, not a pass for C2.

The C2 read closed on 20 December at `06fcd8de`, with whole-unit entries for all 24 units in
`docs/c2/review-findings.tsv` and follow-up sweeps recorded at `73b6b39c`. The review read the app's
source exports directly. It did not test a separately formatted packet. After the C2 content fixes,
produce the same formatted reader view as B2 and C1 for all 24 C2 units at the post-fix revision,
and read C2 from that view. Do not treat that post-fix reading as a new automated check or a reason
to rerun the read before the content that will be reviewed has settled.
