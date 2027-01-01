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

### Eleven more B2-only checks, found 23 December

A re-audit while widening `tests/check_grammar_words.py` found ten test files that read B2 and
nothing else. Each one builds its paths from the level's own naming and iterates B2's forty units,
or reads a B2-only worklist:

| check | how it is wired to B2 |
|---|---|
| headword_in_dialogue_test | `b2u%d` prefixes |
| option_sets_test | `B2U%d_GRAMMAR`, `range(1, 41)` |
| pattern_discrimination_test | `b2u%dexam.ts`, `range(1, 41)` |
| pattern_target_test | `b2u%d` files |
| reason_matches_item_test | `b2u%d` files |
| reason_scope_test | `b2u%dexam.ts`, `b2u%ddialogues.ts`, `range(1, 41)` |
| unit_identity_test | `b2u%d` files |
| unit_levels_test | B2-heavy, no C2 at all |
| vocab_render_test | `b2u%d` files |
| word_item_fresh_test | `b2u%d.ts`, `range(1, 41)` |

`grammar_shape_test` was in the first draft of this list and is not in it: it globs `*grammar.ts`
now and its docstring records that it walked `range(1, 41)` over `b2u%dgrammar.ts` until 20 December
2026. It is the one of the group already widened, and the pattern to copy for the other ten.

Only eight of the suite's 216 test files iterate levels at all. So a green run of any of the eleven
above is a statement about B2 and about nothing else, and five levels have no content-shape check
of this kind. The first widening will be red on real content at a level nobody has looked at, which
is the point of doing it: widen the check, record its count, then fix the class in a separate commit.

The count of known scoped checks is therefore 42 from the first audit plus these ten. The honest
headline is that the gate's coverage is a third of what a green line suggests.

### The English Grammar Profile capture limit, measured 23 December

`docs/egp/egp-captured-654.json` holds 654 of the Profile's 1,222 entries with their levels. The
rest do not come out of the page: with Display set to All the results group renders about 654 rows
and unrenders rows behind you, so further scrolling returns nothing new; with Display set to 100 it
pages thirteen times but renders only about 55 rows per page, which is worse; and Download XLSX
lands on the browser's disk, out of reach. A1 (87 entries) and A2 (191) are complete enough to
answer the band question that started this; the missing rows are B1 and above, which only affect
the "listed at this level but not taught" column above A2.

### Two faults in a check, found by widening it, 23 December

Widening `tests/check_grammar_words.py` from the A1 cards to every grammar card in the tree exposed
two faults in the check itself, both the same class as the scope faults above: a check that reads
the wrong set and reports a green line about it.

The first: the card reader assumed a field order (`id`, `order`, `level`, `unit`). A2 and A1 write
that order; B2, C1 and C2 write `id`, `unit`, `level`, `order`. So the check silently read 84 cards
and never saw B2 and above, and reported zero failures over them. It now finds every `"id"` and
reads the fields from its own chunk, whatever order they are written in: 176 cards.

The second: B2 and above list word ids in `words_used` (`b2u10-1`), not headwords. Read as words,
all 79 of them were "untaught vocabulary" - a check that would have demanded a rewrite of correct
cards. It now resolves an id against the bank's own headword before judging it.

With both fixed: 176 cards, 0 failures, 112 words skipped as closed class or the card's own target
forms. The lesson is the same one the scope audit keeps teaching - a check is only as honest as the
set it reads, and it will report green over the set it cannot see.

### A scripted edit across 115 files, 23 December

The script that derived `words_used` for the cards that lacked it re-serialised each grammar array and
indented it four spaces inside the export. The arrays were still valid TypeScript and the type checker
and the build both passed, but eleven pilot tests parse those files with `json.JSONDecoder().raw_decode`
from `content.index('= ') + 2`, which lands on the first space of the new indentation and fails. The
gate caught it in slice 115-202, and all 115 grammar files were normalised back to `= [`.

The lesson is not "do not script edits", it is that a scripted edit across 115 files that changes
whitespace is a scripted edit that can break a parser nobody was thinking about, and the only reason
it was caught is that the tests read the files the same way the app does.

The same pass also produced a real content finding, found by `card_context_test` and not by any
grammar check: moving fourteen cards out of A1 left three A1 words with no context outside their own
drill - u2 `child` and `birthday` (from G16 irregular plurals and G23 question words) and u4 `milk`
(from G30 some/any). A committed change that looked clean at the grammar level had left a hole three
cards deep. The fix belongs in those units' own material, in sentences that need the word, not in a
baseline that records the gap.
## A check that cannot finish is a check that is not read

The worst fault in this gate was not a check reading the wrong set. It was a check that could not be
run to its own summary line, and a green being inferred from the silence where that line should have
been. `exam_key_spread_test` was added in `f4399dad` on 21 December 2026 at 13:42. Sixty-nine commits
landed between it and `6a1b12dd`, and seventy-one before the fix that followed, and for all of them
the check was failing: three B1 unit files had every exam key at one index, and the four A2 files
written on the night of 22 December had the same fault from their first draft. Every one of those
commits was made over a red check, because the slice that holds the check also holds the slowest
tests in the gate and every run of it was cut by the shell call limit. A cut run prints no summary
line, and a run with no summary line was read as a pass.

The lesson for whoever builds the next gate: a check whose runtime does not fit the harness is not a
check with a slow runtime, it is a check that has been switched off without anyone deciding to switch
it off. The fix is the same at both levels - slice it and require its own summary line from every
slice, naming what that slice read. `exam_count_test` is now eight slices by unit range in
`scripts/check_content.sh`, each printing the units it covered, for exactly this reason: one process
over 124 units at twenty builds each could never print a summary inside a call, so for as long as it
stood as one entry the gate's real coverage was 208 checks, not 209, and nobody could see which one
was missing.
## The B2-only sweep, first pass: three widened, one left alone

Three of the ten checks listed as B2-only above now read every level, and one was left alone on
purpose. The numbers are the checks' own output.

| check | before | after | what the widening did |
|---|---|---|---|
| `pattern_discrimination_test` | `b2u*exam.ts`, 40 units | every exam file, 98 units | green; **it was not in the gate at all**, so it is now added - a check outside the gate is one nobody reads |
| `pattern_target_test` | `b2u*exam.ts`, 40 units | every exam file, 98 units | green, and it forced the C2 band's rule to be named: C2's pattern items are discourse markers taught in the unit's own notes, not cards, so 24 units are judged on "the unit's material carries the target" and 74 on "the target is a phrasal-verb card". Four C2 targets are fragments of the answer sentence (`the men farming that land`, `had the summary rewritten`, `as if the ward were`, `rarely does a briefing`) and cannot be taught in either sense; they are recorded in `docs/pattern-target-backlog.tsv` |
| `reason_matches_item_test` | `b2u*exam.ts`, 520 items | every exam file, 1,274 items | green, and it needed a second key: C1 and C2 write their grammar and pattern stems in `q`, not `prompt`, so a check reading `prompt` alone reads those two bands as items with no question |

`reason_scope_test` is not widened, and it is worth saying why plainly. It is **not in the gate**. Run
at HEAD over its own B2 set it reports 163 reasons, not zero: its rule flags any content word a reason
shares with the unit's dialogue, and ordinary definition vocabulary - *price*, *thing* - is in the
dialogue. That rule cannot separate the fault it was written for from the way a definition is worded,
which is the same reason `option_shape_test` dropped its third rule rather than ship a check that
flags correct-by-design content. Widening it would have multiplied a number nobody trusts. It needs a
rule that names the fault's own signature before it can be trusted, let alone widened or gated.

The six still B2-only: `option_sets_test` (needs its baseline extended per level), `unit_levels_test`,
`word_item_fresh_test`, `unit_identity_test`, `vocab_render_test`, `headword_in_dialogue_test` (its list
is curated per level, so widening means building that list for five more bands, not editing a glob).

### word_item_fresh_test, measured before widening

The rule is sound and the widening is not mechanical, so it was measured first and left B2-only.

Its question is whether a word item is its own card's example with the word blanked, scored 0.85 and
above. Measured across every unit with an exam file, over 530 word items:

| band | word items | highest score | 95th percentile | at or above 0.85 |
|---|---|---|---|---|
| B2 | 239 | 0.794 | 0.590 | 0 |
| C1 | 167 | 0.847 | 0.732 | 0 |
| C2 | 102 | 1.000 | 1.000 | **74** |

C2's word items are its cards' examples. The 95th percentile is 1.000, which means most of them are the
card sentence character for character with the word taken out - the exact fault this check was written
for, in 72 per cent of C2's word items. That is a content pass on one band, not an edit to a glob, and
it is the largest single finding of the scope sweep so far.

Two things have to be settled before this check can read the whole tree:

  * the shared-sentence rule compares prompts, and C1 and C2 write "Which sentence is correct?" on every
    grammar item, so widening as it stands reports 26 pairs of items that ask the same generic
    instruction rather than the same sentence;
  * 22 word items have a key that is no card in their unit (`b2u32` *Loyalty*, `c1u2` *albeit briefly*),
    which the check reports as a failure and which may be a multiword card or a real gap.

Both are rule work, not scope work. The measurement above is the finding; the widening follows once the
two rules can tell a fault from a generic prompt.

## arabic_address_test took a global cast as fact, and reported the text as the fault

The check resolves who is addressed from the voice map: A and C are women, B is a man, in every
dialogue of every level. On that premise its 22 findings across eight B1 and B2 units were faults.
They are not. B1U5's D81 is a student and his guide, and B1U6's D86 is two friends; in both, A speaks
about himself in the masculine - "أنا جيد في الأدب", "أنا خائف منه" - and B addresses him in the
masculine, "اجلس. تبدو شاحبًا". Across every level the count is 431 masculine self-references by A and
not one feminine: A2 34, B1 53, B2 158, C1 113, C2 73. The text writes A as a man everywhere, and the
map says A is a woman everywhere. The 22 findings are withdrawn.

What that costs and what it means:

  * the audio is affected, not the Arabic: the dialogue clips are synthesised from each line's English
    (`line['en']`, Kokoro `lang='en-us'`), so what a learner hears is a woman's voice reading "I'm good
    at literature" for a character the scene and the Arabic both make a man. No Arabic is synthesised
    anywhere in the pipeline.
  * the cast is recorded per dialogue and speaker in `docs/b2/voice-cast.tsv`, 266 rows, derived from
    each speaker's own lines and then from the scene, with the text winning where the two disagree.
    `scripts/generate_dialogue_audio.py` already reads that file, so regenerating the audio follows the
    cast. Nothing is regenerated yet: the content fixes change these lines and the audio batch comes
    after them.
  * the check still reads the global map. Wiring it to the cast file is a separate change: done
    naively it moves the findings from B1 and B2 to C1, where the addressee is a woman in the text, and
    that has to be decided rather than discovered. Until then its green means nothing on this axis and
    its 22 findings are not content faults.
  * `docs/b2/voice-exceptions.tsv` is a patch over a global map. Once the cast is per dialogue it is
    either folded into `voice-cast.tsv` or deleted; that is the same change.

## The gender counters were wrong, and the axis is read by a person now

Three numbers were produced for this axis in one evening - 55, then 266, then 59 - and all three were
artefacts of the same two faults in the measuring script, not of the data. The scene parser read any
feminine noun as a person, so b1u1's "جائزة" (a prize) made it report a woman in a scene that names
nobody; and it did not read singular masculine person-nouns at all, so b1u4's "مسافر ... وصاحبة البيت"
made A a woman when A is the traveller. On top of that the adjective list matched ordinary words used
about things - جيد, متأخر, صغير, مسؤول - and reported them as first-person self-reference.

Reading the units by hand found no line that contradicts its scene in b1u1, b1u4 or c1u18, and the one
shape that can only be a contradiction once the scene is right - a dialogue where a speaker is addressed
with a feminine imperative and also uses a masculine first-person form - turned up 29 dialogues across
B2, C1 and C2, of which every one read consistent: b2u3's A is دينا and her own forms are feminine, and
the feminine imperative addressed to her agrees; the flagged "self" lines were adverbs like جيدًا and
متأخرًا, not gender at all.

So this axis is not counted, it is read. A counter that reads a prize as a person will keep producing
numbers that somebody sizes work on, and this one did: it was behind a recommendation to sweep 42 units.
Where it is still useful is as a pointer - it narrows 345 dialogues to the 29 that can be a
contradiction - and that is the only use it should be put to.

One thing the reading did settle, and the cast now records it: C1's A is a woman. Its scenes name her
with زميلة, محلّلة, مديرة, مسؤولة, رئيسة, مشرفة, باحثة, مذيعة, صحفية, and every feminine imperative
addressed to her is correct. The cast file had A as a man there because it was derived from the
self-references; the scene wins, and 24 C1 rows now carry a woman's voice.

## word_item_fresh: the rule was the fault, and eight prompts were copies

`word_item_fresh_test` was red since it was written, and the reason was not the
content: it looked for a card by comparing the whole card line against the
item's key, so a card whose `en` carried an inflection ("render" against a key
of "renders") was never found, and every item with a resolvable key counted as a
copy. The test also crashed on the exam file paths it was given. It was fixed in
three places: `card_for()` resolves a key through `word_forms.base_of`, through a
card whose parts all appear in the key, and through the key's `-s` form;
`sentence_asked()` reads the sentence an item actually asks about; and the glob
was widened to `U.paths('exam')` so the rule runs on every level rather than C2
alone. The test now runs and is in the gate.

What it found when it ran:

- 8 word items whose prompt was their own card's example verbatim (ratio 1.00,
  or 0.94 for c2u11 item 5): c2u1 items 3 and 4, c2u11 item 5, c2u15 items 3
  and 5, c2u19 item 5, c2u20 item 5, c2u23 item 3. All eight prompts were
  rewritten as new sentences that keep the key and the four options, so the
  option sets, the key's index and the distractors are untouched.
- 1 pair of items asking the same sentence: c2u16 items 6 and 10 both keyed on
  "the work done, she counted the trays and left." Item 10's option now reads
  "… and left early.", which keeps the participle clause the item tests.
- 11 word items whose key is no card in their own unit (b2u32 item 4, c2u5
  items 2 and 4, c2u6 items 4 and 5, c2u7 items 4 and 5, c2u8 items 4 and 5,
  c2u9 items 4 and 5). These are not this check's finding: with no card in the
  unit there is no example to copy. Whether an item may test a word its unit
  does not teach is `exam_section_test`'s question, and the test now prints the
  count as a note instead of failing on it. The 22 unresolved keys the first
  run reported were mostly the resolver's own fault; 10 resolved once the
  inflection and particle cases were handled.

The backlog that this lowers: `docs/exam-reuse-backlog.tsv` C2U1 7→5, C2U11
6→5, C2U15 9→7, C2U19 9→8, C2U20 9→8, C2U23 4→3, for 237 findings to 229.

Open question for the parent, not settled here: c2u11 item 5 teaches "spawns"
and its card teaches "spawn exceptions". If the item cannot be answered without
knowing that collocation rather than the word alone, the collocation is what
the course has to teach, as a card of its own.

## Slice sizes that fit a call

Two checks are slow enough that the slice containing them gets cut and read as
green. Measured on 23 December 2026, on this tree:

- `two_correct_test` (index 8) reads 10,600 option sets and takes 90 seconds by
  itself. The rest of 6-10 is under two seconds each, so 6-10 only finishes as
  6-7, then 8 alone, then 9-10.
- `exam_count_test` (indices 28-35, eight unit ranges) is not uniform: the
  ranges up to index 31 finish in about nine seconds each, but @86-102 takes 104
  seconds and @103-119 takes 89. So 28-31 runs in one call, and 32, 33, 34 and
  35 each need their own call. Reading the 28-35 summary from a cut run is how a
  red range passes as green.

Everything else is fast: 1-5 in 25 seconds, 11-27 in 70, 36-211 in 42 (the gate has 211 checks since exam_wiring_test was added).


## An authored exam the app never read

C1's 34 exam files and C2's 24 were written, edited and committed across five
commits, and every content check read them directly and went green. The app
never imported one of them. `src/UnitExam.tsx` looked up exam data in a chain of
40 if-statements naming only B2, so a C1 or C2 learner who tapped "امتحان
الوحدة" sat an exam generated on the fly from that unit's own words and
dialogues, and `App.tsx` committed the unit as passed on the strength of it.
Neither the empty-looking count nor the green gate could show this, because a
content check reads the file and the app reads the import.

The fix, in three parts:

- The 40-branch chain is a map, `STORED_EXAMS`, keyed by unit id, holding all
  98 authored exams (B2 40, C1 34, C2 24).
- `src/examUnits.ts` holds the one list of units that have an authored exam, and
  `hasExam()` is the only thing the button and the screen ask. A unit with no
  exam data is not offered the button and cannot have a result committed.
- `tests/exam_wiring_test.py` is in the gate. It fails when a file exists that
  the list does not name, when the list names a unit with no file, when the list
  and the map disagree, and when either guard in `App.tsx` goes missing. It was
  checked against a broken tree: removing one map entry makes it fail by name.

A1, A2 and B1 have no exam data of any kind, so their button is gone until the
product decision on level exams reaches them.

## Retired checks

| check | retired | why |
|---|---|---|
| `tests/c1_coverage_test.py` | 26 December 2026 | Its word pool was a publisher's C1 word list held in `docs/sources/oxford-5000-bands.tsv`. That file is out of the tree under the rule that nothing of a publisher's list is kept, and the course has no C1 word plan of its own, so the check measured coverage against something we cannot hold. Pointing it at the course's own C1 cards would be circular - a list checked against itself - which is worse than no check. It is retired rather than re-pointed, and the C1 cards are still covered by every check that reads them as cards. |

## A guard that can pass on an empty set must assert its own denominator

Written 1 January 2027, after a patcher's item-count guard compared zero with zero and let an exam
item be deleted.

The guard counted item boundaries with a regex for `\n{\n`. The file it was editing indents its items
by four spaces, so the regex matched nothing, before and after: `0 == 0` passed, the item went, and
the loss was found at the gate by `b2u16_pilot_test`'s `len(exam) == 13` rather than at the edit.

The same species as the tokeniser that split on diacritics and the reuse scan that compared strings
after folding nothing: the instrument returned a number, and the number meant nothing. Three rules
come out of it, and they apply to every check and every edit script in this repo:

1. **Assert the denominator.** A count that can be zero because the thing was not found is not a
   count. `assert len(items) == 13` before the edit, not `assert after == before`. If the guard cannot
   say how many it expected, it cannot say whether the edit was safe.
2. **Find a block's end by its own terminator, not by layout.** An options array in these files may
   end `],` on a line of its own or on the last option's line. The end is the first line ending in
   `],` after the opening, whatever its indentation - one function, used everywhere, rather than a
   rule to remember.
3. **Re-load and re-count after every single edit.** Not once at the end of a batch: the edit that
   breaks the file is the one that has to fail.

And for undo: `git checkout -- <file>` restores from the index, so it brings back a staged change;
`git checkout HEAD -- <file>` is what undoes one. Learned the expensive way on the same file.
