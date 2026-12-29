# The four checks waiting for the gate

Four checks exist as tests but are not in `scripts/check_content.sh` yet. They go
in together, in the commit that makes the last one green, and not before: a check
that is wired while it is red stops every unit behind it, and a check wired one
at a time makes the gate's history unreadable.

| test | state | what it finds today |
| --- | --- | --- |
| `tests/arabic_address_test.py` | red | 35 findings in units 1 to 12, after it stopped naming hamza-initial forms it cannot tell from the first person |
| `tests/exam_section_test.py` | red | 44 sections with no one-per-section word item in units 1 to 12 |
| prompt/q coverage (not yet a test) | red | 150 items in units 10 to 13, 670 tree-wide |
| mood against the English (not yet a test) | to build | the imperative check compares a card with its box, so C1U17-34 and P2 agree while both are wrong: imperative English, indicative Arabic. A check has to compare the Arabic mood with the English, not the two Arabic lines with each other. Named by the reader on unit 17; not to be built before the backlog pass. |
| `tests/dialogue_reuse_test.py` | in the gate from unit 19 onward | the dialogue rule: no line may contain a card's example sentence. Units 1 to 18 break it 352 times and are the one-pass worklist; it is run with the unit numbers on the command line so only the units written to the rule fail. |
| `tests/field_language_test.py` | green tree-wide | built after unit 17 shipped eight cards with an Arabic sentence in their English example; proved red by putting one back |
| `tests/imperative_match_test.py` | green tree-wide | found 6 on its first run: C1U16's three phrasal cards and C1U5, C1U6 and C1U14 printing one English line two ways in Arabic |
| `tests/exercise_reuse_test.py` | green tree-wide | found 3 on its first run: C1U15 exercises 2 and 3, and C1U8 exercise 2, which no reader had seen |

Until each is wired, every unit runs all four by hand before its commit.

One lesson from the same week, kept here because it is the fourth time: a check
that names its units by hand stops at the last unit the writer remembered. The
exam reuse check walked range(1, 14), the dialogue echo check range(1, 13), and
both stayed silent about the units after them until a reader found the fault
first. `tests/unit_files.py` is now the one place that decides which units exist,
and the echo, exam reuse and exam section checks all ask it.

The fourth one is here because of unit 15. Its exercises 2 and 3 reprinted the
box's own form lines and the exam reuse check called the unit clean: that check
compares exam items with the practice, never the practice with itself. The pass
that cleaned units 1 to 12 was a pass, so the first new unit wrote the fault
again. It also found a fault in unit 8 that the readers had passed.

## The comparison beats the reading, counted

Five times tonight a mechanical comparison found a stale or wrong line that two
readers and the writer had all passed: the exam reuse check on units 13 to 15, the
echo check after it learned to read every unit (14 lines), the exercise check on
unit 8, the imperative check on units 5, 6 and 14, and the dialogue-quote
comparison on units 10, 11 and 17. That is the argument for building the checks,
and the reason none of them stays unwired past the backlog pass.

A sixth catcher sits outside the gate because it is a habit, not a check: at the
end of every batch, grep the whole unit for each old string the batch replaced and
treat any non-zero count as a line that was missed. It has beaten the checks five
times.

## The two reuse checks, tightened, and what they now find before unit 20

Containment was too weak a question. Unit 20 shipped four dialogue lines and four
exam stems that were a unit sentence with one word swapped or one clause added,
and both checks were green on them: `x in y` fails the moment a word inside the
sentence changes. Both checks now also ask whether the line shares a run of six or
more consecutive words with a sentence the unit already prints, and
`dialogue_reuse_test` now counts the grammar box's form lines and every grammar
exercise option as sources, not only card examples.

Enforced from unit 20. Units 1 to 19 are measured, not repaired here: the one-pass
fix for units 1 to 18 is already owed, and the same fix now covers unit 19, because
rewriting those lines twice would put a green unit at risk twice for one fault.

| unit | dialogue lines built from a unit sentence | exam items sharing a sentence with the practice |
| --- | --- | --- |
| C1U1 | 2 | 4 |
| C1U2 | 16 | 3 |
| C1U3 | 18 | 5 |
| C1U4 | 25 | 1 |
| C1U5 | 28 | 2 |
| C1U6 | 35 | 1 |
| C1U7 | 7 | 0 |
| C1U8 | 21 | 3 |
| C1U9 | 17 | 2 |
| C1U10 | 30 | 4 |
| C1U11 | 34 | 5 |
| C1U12 | 37 | 3 |
| C1U13 | 25 | 4 |
| C1U14 | 26 | 3 |
| C1U15 | 31 | 0 |
| C1U16 | 26 | 1 |
| C1U17 | 19 | 2 |
| C1U18 | 35 | 3 |
| C1U19 | 13 | 4 |
| **total** | **445** | **50** |

Unit 20 itself is clean on both, after ten dialogue lines were rewritten to the
tightened rule. The counts above are what the pass has to work through; the
measurement is repeatable with `python3 tests/dialogue_reuse_test.py` and
`python3 tests/exam_reuse_test.py`, which print a known count per unit below the
threshold and fail above it.

## Sixth item, measured 18 December 2026: pattern_pool_test

`tests/pattern_pool_test.py` stays out of the gate because it builds ten times and takes
about twenty seconds, but it is not green and its count belongs here so the one-pass fix sees
it: **780 pattern items come from another unit, and 400 prompts are asked twice inside one
exam**, across all 86 units. Unit 20's own line is the "Which sentence is correct?" prompt that
every grammar item shares, which is by design, so the fix has to separate the design from the
fault before it changes anything.

## The allowances the gate now carries, per unit, 18 December 2026

Four checks went into `scripts/check_content.sh` today: `exercise_reuse_test`,
`field_language_test`, `imperative_match_test` and `exam_section_test`, and the address
check learned to read the scene. Two of them cannot be green on the tree as it stands, so
they carry an allowance. It is per unit, it is this list, and it is the only place it
lives: a listed unit may not go over its number, and a unit that is not listed has no
allowance at all. Units 22 and up are enforced from their first commit.

### `exam_section_test`: sections without exactly one word item

| unit | findings allowed |
| --- | --- |
| C1U1 | 2 |
| C1U2 | 3 |
| C1U3 | 2 |
| C1U4 | 3 |
| C1U5 | 5 |
| C1U6 | 3 |
| C1U7 | 2 |
| C1U8 | 5 |
| C1U9 | 4 |
| C1U10 | 6 |
| C1U11 | 6 |
| C1U12 | 3 |

Total 44, which is the count this file has carried since the check was written.

### `arabic_address_test`: lines addressing the wrong gender, now that the scene is read

| unit | findings allowed |
| --- | --- |
| C1U4 | 2 |
| C1U6 | 6 |
| C1U8 | 4 |

### The B2 findings from the same check, counted and not fixed

The scene reading also found 24 lines below C1. They are not this pass's work and are not
fixed; they are here so they are counted instead of living in a message.

| unit | findings |
| --- | --- |
| B1U4 | 3 |
| B1U5 | 8 |
| B1U6 | 4 |
| B1U7 | 4 |
| B1U8 | 1 |
| B1U9 | 1 |
| B2U9 | 1 |
| B2U19 | 2 |

### Not wired, and why

`plagiarism_test` stays out until its report is in. `dialogue_cast_test`,
`pattern_discrimination_test`, `reason_scope_test`, `listen_test`, `drill_test`,
`manifest_bank_test`, `export_parse_test`, `install_manifest_shape_test`,
`merge_sig_test`, `seed_test`, `daycount_test`, `a2_level_test` and `b1_level_test` answer
questions nothing has been bitten by yet, and the list stops growing here.

### The address check now sees a word with a conjunction in front

The check compared whole tokens, so فابدأ never equalled ابدأ and unit 22's two imperatives
went unseen while unit 21's bare انظر was caught. It now offers each token without a leading
و, ف, ثم or ل, and only when the letter after the prefix carries no damma, because وقد وُضع is
a passive and not the imperative ضع. Re-measured with that in place, the allowances above are
the true counts, not the ones the blind check reported: C1U6 8 (was 6), C1U11 2 (new),
B2U5 1 (new), B1U7 3 (was 4), B2U19 0 (was 2). Proved red on unit 22's D279:2 before the line
was fixed.

### `exam_reuse_test` now counts the pattern boxes as sources

The boxes were excluded on the argument that a pattern item keys on the box's own good line by
design. Two readers then found the correct option was the box's model sentence word for word,
so the exclusion was wrong: an answer printed on the page above the item is the fault, whatever
the item's shape. Every `en` string in a unit's pattern block is now a source, good line and bad
line alike, read as text because older units write those objects with bare keys.

| unit | findings allowed |
| --- | --- |
| C1U20 | 2 |

Those two are item 9 and item 10, which key on their boxes' model sentences. Units 1 to 19 are
counted as known, as before. Unit 21 and unit 23 were rewritten and are at zero.

## The dialogue criterion for the pass

Added on the parent's instruction after the unit 28 read, and it applies to every unit, not
only the later ones: a dialogue line must answer the line before it, and no line may exist only
to carry a card. The failure is visible in D297 to D299, where a yes/no question is answered
"Twice", an either/or question is answered "Both" and then abandoned, and three lines in D296
were written to put ballet, balloon, bat and bay into the text and have no other work to do.

The pass rewrites dialogue lines that fail either half of the test. It is a reading criterion,
not a check: nothing in the gate can tell whether a line answers the one before it.

## Units that went through the pass with nothing to fix

C1U24, 2026-12-18. Every check green, the three scripts read line by line against the
criterion with no line failing it, the grammar box's wrong options wrong in the form itself,
and no exam item keying on a card or an exercise. Nothing was changed, so this entry is the
unit's record for the pass.

C1U32, 2026-12-18. Every check green, the three scripts read line by line against the criterion with
no line failing it, the grammar box's wrong options wrong in the form itself, and no exam item keying
on a card or an exercise. Nothing was changed, so this entry is the unit's record for the pass.

## B2U2: one address finding, allowed 1 on 29 December 2026

D99 line 10 addresses a man with «انظري» instead of «انظر» («انظري إلى الأعلى: الأثر فوق
الحمّام على السقف...»). It surfaced when speaker_gender_test's role map began reading the
label rows written with the r/d keys: before that widening, D99's labels were invisible and
the check fell back to the letter's default voice, so the line read as addressed to a woman.
It is a real fault and it is on the list to fix, not to keep: the allowance is 1 and the row
goes when the line is corrected.
