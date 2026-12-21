# C2 level report | 21 December 2026

Written at the close of the rebuild of units 1 to 14, on main's instruction of 21 December.

## The bands file, stated first

`docs/sources/oxford-5000-bands.tsv` carries **two bands only: B2 (699 rows) and C1 (1,295 rows)**. It has no C2
band. Two consequences follow, and they govern every number below:

- "zero cards in the Oxford C2 band" is a fact about the file, not about a unit. It is never reported as a
  shortfall here.
- a card **absent from the file at every band is above the list's ceiling**. That is the negative check passing,
  and it is what "above B2" has meant in every unit of this rebuild.

The thin number is **positive attestation** - how many cards a C2-specific list carries - and that is a statement
about our evidence, not about the words.

## The level

24 units, **797 cards**. Fourteen are rebuilt (447 cards); ten are not (350 cards, all 35).

| unit | cards | unit | cards |
|---|---|---|---|
| 1 | 35 | 8 | 28 |
| 2 | 35 | 9 | 31 |
| 3 | 35 | 10 | 32 |
| 4 | 34 | 11 | 31 |
| 5 | 31 | 12 | 31 |
| 6 | 29 | 13 | 31 |
| 7 | 29 | 14 | 35 |

Every unit that lost cards lost them for a stated reason, recorded in `docs/c2/c2-reshape-map.md`.

## The four-part ground

The four-part form (strong / weak / read ground / above the list) was introduced at unit 9 on main's instruction,
so it covers units 9 to 14 - 191 cards:

| unit | strong | weak | read ground | above the list | cards |
|---|---|---|---|---|---|
| 9 | 8 | 0 | 0 | 23 | 31 |
| 10 | 1 | 7 | 0 | 24 | 32 |
| 11 | 2 | 6 | 0 | 23 | 31 |
| 12 | 0 | 0 | 3 | 28 | 31 |
| 13 | 4 | 0 | 11 | 16 | 31 |
| 14 | 1 | 0 | 27 | 7 | 35 |
| **total** | **16** | **13** | **41** | **121** | **191** |

For the level as a whole, the attestation pass of 21 December covered every card that rested on a single general
source - 172 cards - against seven published lists: **11 strong, 30 weak, 131 with no attestation beyond the
general source**. That pass is in `docs/c2/c2-ground-attestation.tsv`; the 25-card audit of the 131 is in
`docs/c2/c2-read-ground-audit.tsv`.

Units 1 to 8 were reported before the four-part form existed, in their own unit reports; they are not re-derived
here, and that is stated rather than papered over.

## The finding: the list was never the standard

Unit 14 is the clearest case the level has. Twenty-seven of its thirty-five cards are above the Oxford 5000
entirely, one is at the C1 band, seven are idioms and phrasal verbs judged by their own tests, and none is at B2
or below. Exactly one card - custodian - is carried by a C2-specific list.

That is not a weak unit. It is a unit about money held in trust, and the vocabulary of money held in trust sits
above the list's ceiling, which is where a C2 unit should be. What is thin is our evidence, not the words, and the
read ground is what carries them. The level's standard has been the read since the night this started; unit 14 is
the unit where that is least deniable.

## Still open

- **Seven C1 headwords are still written the American way** in a level that writes -ise: realization (C1U15-12),
  authorize (C1U17-11), civilization (C1U23-19), characterize (C1U24-2), maximize (C1U27-17), minimize
  (C1U27-18), globalization (C1U30-26). `docs/c2/headword-ise-backlog.tsv` may only shrink. Main's order: after
  units 13 and 14, as its own commit with its own report, each headword re-recorded and each example checked to
  read naturally with the British spelling.
- **The conflict vocabulary is a recorded gap.** Eight armed-conflict words left unit 13 and are taught nowhere
  else in the tree; six near-equivalents remain. Recorded in the map with the question left to Ahmed.
- **The exam-key sweep has not touched A2, B1 or C1.** 48 items in A2, 66 in B1 and 543 in C1 all sit at index 0.
  The app shuffles at render, so nothing is gameable today, but the data is wrong. `docs/exam-key-backlog.tsv`
  lists 177 units and may only shrink. Awaiting Ahmed's decision; the sweep is designed to prove, for every item,
  that the option set is identical and that the string the key pointed at is still the key.
- **C2 units 15 to 24 are not rebuilt** and still carry the pre-rebuild cards.
- **41 axis-one widenings** remain deferred by main's order.
