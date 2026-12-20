# How a C2 word earns its place

No external list is distributed with this course, and no band is attributed to one. The C1 and
below words stand on Oxford 5000, which Ahmed named; the C2 words stand on the level's own
judgement, and every one carries the reason it is C2.

## The criterion, applied to every C2 pick

1. **Absent from Oxford 5000 at every band**, checked by name against
   `docs/sources/oxford-5000-bands.tsv`.
2. **It names something the unit's task needs**, and the everyday word for it loses part of the
   meaning. The reason recorded for a word must say what the everyday word loses.
3. **The everyday word is already taught** by the course, so the C2 word is precision rather
   than a synonym swap.
4. **Free in the tree**, checked by `scripts/pool_query.py --check`, like every other pick.

The reason is written per word in the unit plan's word table and labelled as the level's
judgement. A word whose band would only be defensible by pointing at a list does not go in.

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
