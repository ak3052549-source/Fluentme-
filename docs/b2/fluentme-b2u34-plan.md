# B2U34 plan | البحث عن ممتلكات ضائعة (Look for lost property)

From the spine (/tmp/fluentme-b2-spine.md row 34):
- Grammar: **worth + -ing** — the value of an action, not the value of a thing.
- Pattern box (1): **give back**.
- Full phrasal-verb cards (2): **get back**, **get away**.
- Listening situations (3): Reception, Kennel, Return.
- Single words: 31, so 33 cards in total.

## Rework: the first list was too small a field

The first build (commit 6606022) shipped 6 B2, 11 B1, 11 A2, 3 A1. That was sent
back, and rightly: fourteen of thirty-three cards at A1/A2 is an A2 unit with six
B2 words in it, and the rule is that the theme bends to the list, never the list to
the theme. The first list had treated "lost property" as the field of a lost-property
desk — counter, form, shelf, kennel, collar — which is a small field and was spent
long ago.

The situation is much wider than its furniture: reporting the loss, describing the
item, proving it is yours, waiting, being told no, claiming, compensating, being
careless, being honest, being doubted, and the theft that turns a loss into a case.
That is where the B1 and B2 vocabulary actually is.

Measured today, with the used set rebuilt by reading every `en` field in `src/data`:
**3,400 CEFR-J headwords at B1 or B2 are still untaught.** (My earlier figure was
3,586; I cannot reproduce it exactly with today's method, so the number quoted here
is the one this file can stand behind. Either figure is more than ten times what the
eight remaining units need.) A fifty-word probe across the widened angles returned
46 free B1/B2 headwords, of which 31 are in this unit.

## Selection

31 singles in `fluentme-b2u34-words.tsv`, every one carried by CEFR-J at B1 or B2:
**18 B2 and 13 B1, no A2 and no A1.** With the two phrasal cards the unit is
19 B2 and 14 B1 of 33.

The words this situation wanted and CEFR-J does not carry, so they are not cards:
enquiry, distinctive, reassure, handover, unclaimed, belongings (spent in an earlier
unit), kennel, microchip, strays, lost-and-found.

## Sections

Five, 7/7/7/6/6, 33 cards. Numbers are draft card numbers; 27 and 33 are the two
phrasal cards and are not in the words file.

1. `الاستقبال` (1-7): circumstance, burden, dilemma, deserve, disappoint, exception, eventually
2. `الوصف` (8-14): identical, delicate, flawless, fasten, inscribe, identification, neglect
3. `الشك` (15-21): suspicion, suspect, deceive, confess, confession, embarrassment, clumsy
4. `السرقة` (22-27): burglar, burglary, shoplifting, chase, flee, **get away**
5. `العودة` (28-33): reclaim, abandoned, vanish, linger, impatiently, **get back**

`reclaim` is يستردّ and `get back` is يستعيد: the first is the formal asking-back at a
desk, the second is having the thing in your hand again. They are two cards because
the scripts use both, and their glosses differ.

## What stays and what changes

Stays: the situation, the grammar point (B2G34, worth + -ing), the box (give back),
and the three scripts D195/D196/D197 as recorded — 20/21/22 turns, 63 lines, already
verified. A listening script may use words that are not cards; it is not a vocabulary
list.

Changes: all 33 cards and their 99 clips, the Arabic glosses, the six vocabulary items
in the exam (the grammar, pattern and listening items are unaffected), and the section
titles. The exam's vocabulary items must answer with a card this unit teaches, which is
the check that caught the old build still asking about `detail`.

After the rebuild, check how many of the new cards actually appear in the three scripts.
If a card never appears anywhere in the unit's listening or reading, it is a card the
learner meets once and forgets, and the line should be rewritten and only that line
re-recorded.

## Checks this unit has to pass

The standing chain: `b2u34_pilot_test` (identity, counts, glosses, exam, clips, ledger),
`bank_test`, the stress gate before any clip exists, `vocab_render_test` for a headword
colliding under the app's own key, and the served-bytes evidence log with sha256 against
the ledger.
