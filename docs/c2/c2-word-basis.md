# How a C2 word earns its place

No external list is distributed with this course, and no band is attributed to one. The C1 and
below words stand on Oxford 5000, which Ahmed named; the C2 words stand on the level's own
judgement, and every one carries the reason it is C2.

## The criterion, applied to every C2 pick

Corrected on 21 December 2026, because the version that stood here was the test Ahmed rejected on 20 December
and it had crept back in as one condition among four.

1. **A C2-specific source carries it.** The positive evidence is membership in a list that is specifically a C2
   list: a Cambridge or Oxford C2/proficiency list, or a recognised C2 exam-prep list. Absence from a general
   list is not evidence of a level, and a word can be missing from Oxford 5000 and still be B1.
2. **It is absent from Oxford 5000 at every band**, checked by name against
   `docs/sources/oxford-5000-bands.tsv`. This is the negative check only: it keeps an everyday word out. It is
   not what puts a word in.
3. **It names something the unit's task needs**, and the everyday word for it loses part of the meaning. The
   reason recorded for a word must say what the everyday word loses.
4. **The everyday word is already taught** by the course, so the C2 word is precision rather than a synonym swap.
5. **Free in the tree**, checked by `scripts/pool_query.py --check`, like every other pick.

The reason is written per word in the unit plan's word table and labelled as the level's judgement. A word whose
band would only be defensible by pointing at a general ESL list does not go in.

What the old wording got wrong is worth keeping written down, because it looked rigorous: four conditions, of
which three - names what the task needs, the everyday word is taught, free in the tree - are satisfiable by any
word once you have decided to use it. The conjunction read as a test and functioned as absence alone, which is
how 188 cards came to sit in a C2 level at B1 and B2.

## What the pool's sources actually are

Checked on 21 December 2026, on main's question about two of unit 9's words. `docs/c2/c2-word-list.tsv` holds
2,262 rows, and every row's source column names one of three sites:

| source | rows | what it is |
|---|---|---|
| esl-lounge | 1,948 | a general ESL site with level-tagged vocabulary pages, not a C2 authority |
| mocktests | 288 | unnamed in the list; no provenance recorded |
| engxam | 137 | a Cambridge C2 Proficiency exam-prep site, which is the only one of the three that is specifically C2 |

So 137 of 2,262 rows currently rest on a source that meets the corrected criterion, and 2,125 rest on a general
ESL site or on a source with no recorded provenance. No Cambridge or Oxford C2 list is in the tree. This is not
a unit's problem and it is not fixed by rebuilding a unit: it is a level-wide question, and it is recorded here
so the next plan does not discover it again. Until it is decided, a rebuilt unit's rows must name the source
they actually have, and a row whose only source is general is reported as such in the unit's report rather than
counted as carried.

## Worked example: ten words and why each is C2

Checked on 19 December 2026: all ten absent from Oxford 5000 at every band, all ten free in the
tree.

| word | what the everyday word loses |
|---|---|
| malfeasance | wrong doing by someone in public office; crime and fault lose that it is a breach of office |
| embezzle | taking money that was entrusted to you; steal loses the trust that makes it embezzlement |
| pecuniary | to do with money, in legal and formal prose; financial cannot carry the register |
| disburse | paying out from a sum you hold; pay does not give the direction of the payment |
| misappropriate | using funds for a purpose they were not given for; the money was lawfully held, so steal is wrong |
| kickback | a secret payment for a favour; no single-word everyday equivalent |
| comptroller | the officer who controls the accounts; neither the spelling nor the role is transparent from the parts |
| restitution | returning what was taken, as a legal obligation; refund is not an obligation |
| forfeiture | losing property as a penalty; the noun is not derivable in use from forfeit |
| insolvency | the state of being unable to pay debts; the adjective does not carry the legal sense of the noun |

## What was rejected, and why

**English Vocabulary Profile (EVP)**, Cambridge University Press and Cambridge English, at
englishprofile.org. It gives the CEFR level of a word, phrase, phrasal verb or idiom, per
meaning, A1 to C2, and Cambridge's own page says it is made available "free of charge to
teachers and educationalists around the world". Its Terms of Use, quoted on that page, "do not
allow other organisations to promote commercial materials as 'English Profile informed' or
allow the use of the English Vocabulary Profile for commercial purposes". That is a licence
question under every C2 word in an app that may be sold, so it is not used: no band is taken
from it, nothing is reproduced from it, and no unit is built on it.

## The gloss budget, and the rule for the next level

Written on 20 December 2026, out of the C2 read. Every card's Arabic gloss must be distinct from
every other card's in the tree: no two equal once the diacritics are stripped, and none built on
another's first word. `tests/gloss_unique_test.py` enforces it, and the read hit the rule eleven
times while glossing five verbs in unit 22.

What was already spent, from the attempts recorded in `docs/c2/review-findings.tsv`:

| Arabic | already the gloss for |
|---|---|
| يردّ | pay back (C2U14-34) |
| يراوغ | equivocate (C2U15-8) |
| يعلق | hook (C1U31-20) |
| يُظهر | appear (C2U7-14) |
| يكشف | disclose (C1U4-7) |
| يصوغ | formulate (C1U3-3) |
| ينشر | publish (C1U9) |
| يُصدر | issue (C1U19) |
| يخالف | contradict (C1U26) |
| يُعلن | proclaim (C1U21-2) |
| يبلغ | live up to (C1U25-33) |
| ينقل | carry over (C1U18-14) and convey (C1U2-13) |
| بالضبط | exactly (A2U8) |
| صريح | outspoken (C1U1) |
| مجرّد | mere (C2U1-1) |
| المرتقب | prospective (C2U4-23) |
| تراجع | retreat (C1U20-15) |
| متكرّر | frequent (C1U13-28) |

**The rule.** A new level's word list is planned against every level below it, not unit by unit.
Each new card's gloss is chosen with the whole bank in view, and the obvious Arabic for a word is
checked for availability before the card is written rather than after. A level planned unit by unit
runs out of distinct Arabic somewhere in the middle, and the last units get second-best words doing
a job: يقلب for ask back, يتذرّع for quibble and يُبرز for expose are all second-best for that
reason.

The CEFR-J re-base does not re-open any of this. The label follows the card, never the reverse: no
card changes unit, and no gloss is reopened by a band decision.

## The re-base against the CEFR-J Wordlist 1.6

Done on 20 December 2026, after the read, from the official file and nothing else: *The CEFR-J
Wordlist Version 1.6*, compiled by Yukio Tono, Tokyo University of Foreign Studies, downloaded from
https://cefr-j.org/data/CEFRJ_wordlist_ver1.6.zip on that date. The list is the Tono Laboratory's
copyright and may be used in research and in commercial work with the citation, which is why it is
used here where the English Vocabulary Profile was not.

**What it can say, and what it cannot.** The list covers A1 to B2 and stops there. A headword that is
absent from it is above the list's ceiling, not below its floor, so absence is evidence that a card is
not a school-textbook word and is not proof of C2: the C2 claim still rests on the reason written for
each word, as it did before. A headword that is present is a word CEFR-J places at B1 or B2, and that
is the number worth looking at, because those are the cards whose level the list argues against.

**The count, per unit**, recorded per card in `docs/c2/c2-bands.tsv` by `scripts/cefrj_bands.py`:

| unit | cards | above B2 | listed at |
|---|---|---|---|
| C2U1 | 35 | 17 | A2 2 B1 12 B2 4 |
| C2U2 | 35 | 13 | A2 5 B1 8 B2 9 |
| C2U3 | 35 | 14 | A1 4 A2 7 B1 7 B2 3 |
| C2U4 | 35 | 16 | A1 3 A2 11 B1 2 B2 3 |
| C2U5 | 35 | 13 | A2 7 B1 9 B2 6 |
| C2U6 | 35 | 15 | A1 2 A2 9 B1 3 B2 6 |
| C2U7 | 35 | 9 | A1 3 A2 5 B1 14 B2 4 |
| C2U8 | 35 | 15 | A1 2 A2 7 B1 8 B2 3 |
| C2U9 | 35 | 16 | A2 1 B1 11 B2 7 |
| C2U10 | 35 | 15 | A2 4 B1 8 B2 8 |
| C2U11 | 35 | 16 | A2 2 B1 10 B2 7 |
| C2U12 | 35 | 20 | A1 1 A2 1 B1 4 B2 9 |
| C2U13 | 35 | 18 | A1 2 A2 3 B1 3 B2 9 |
| C2U14 | 35 | 21 | A2 2 B1 7 B2 5 |
| C2U15 | 35 | 33 | B1 1 B2 1 |
| C2U16 | 35 | 33 | B1 1 B2 1 |
| C2U17 | 35 | 35 | - |
| C2U18 | 35 | 33 | B2 2 |
| C2U19 | 35 | 34 | B2 1 |
| C2U20 | 35 | 34 | B2 1 |
| C2U21 | 35 | 30 | A2 1 B1 2 B2 2 |
| C2U22 | 35 | 33 | B1 1 B2 1 |
| C2U23 | 35 | 34 | B2 1 |
| C2U24 | 35 | 34 | B2 1 |
| all 24 units | 840 | 551 | 289 listed |

**What the shape says.** Units 1 to 14 hold between 9 and 21 above-B2 cards out of 35; units 15 to 24
hold between 30 and 35, and unit 17 is 35 of 35. The early units lean on words CEFR-J places at A2 and
B1, and the late units do not. That is consistent with what the read found: the early units were built
while the level's word policy was still being worked out, and the late ones after it settled.

**The 195 the list puts below the ceiling are being read, not argued with.** A banded headword is not a
verdict on a card: the list bands a word and the card teaches a sense. So the 195 cards the list places
at A1, A2 and B1 are read one at a time against one question, does this teach something a learner who
finished C1 does not already have, and `docs/c2/c2-band-read.tsv` carries the verdict and the reason
for each. All 195 are read: 7 pass and 188 fail, and the class column says which kind of fail, because
the repair differs. A pass says why the headword's band is not the card's; a fail is a card the level
should not be teaching, and it is recorded with its unit before anything is replaced.

**The rule the re-base keeps.** The band is recorded, never applied. No card changes unit and no gloss
is re-opened by a band decision, because the label follows the card and never the reverse. Every
affected unit's report states its own above-B2 count and none of them claims zero. The re-base also
introduces no new instance of the read's class 3, a noun gloss on a verb card: `tests/verb_gloss_test.py`
runs over every level, so a relabelled card that carried one would fail the gate.
