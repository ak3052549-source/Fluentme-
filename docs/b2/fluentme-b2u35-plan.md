# B2U35 plan | إعداد وجبة جماعية (Coordinate a shared meal)

From the spine (/tmp/fluentme-b2-spine.md row 35):
- Grammar: **quantifier scope** — not all + plural noun versus none of.
- Pattern box (1): **take out**.
- Full phrasal-verb cards (2): **get together**, **make up**.
- Listening situations (3): Menu, Kitchen, Serving.
- Single words: 31, so 33 cards in total.

## Selection
31 singles in `fluentme-b2u35-words.tsv`, every one carried by CEFR-J at B1 or B2:
**12 B2 and 19 B1, no A2 and no A1.** With the two phrasal cards the unit is
14 B2 and 19 B1 of 33.

The field was widened before the list was written, not after: a meal for a group is
not the kitchen. It is the invitation and who does what, the list and how much to
buy, the cooking and who is early enough to be given the peeling, the table and what
guests say about the food, and the clearing up and what happens to the rest of it.
Two probes of the licensed list across those five angles returned 40 free B1/B2
headwords; 31 are here.

Words the situation wanted that CEFR-J does not carry, so they are not cards:
leftovers, portion, takeaway, allergy, vegetarian, cutlery, crockery, dishwasher.

## Sections
Five, 7/7/7/6/6, 33 cards. Numbers are draft card numbers; 7 and 14 are the two
phrasal cards and are not in the words file.

1. `الدعوة` (1-7): hospitality, courtesy, appetite, assign, assignment, contribution, **get together**
2. `القائمة` (8-14): recipe, ingredient, sufficient, insufficient, abundance, rough, **make up**
3. `المطبخ` (15-21): chop, peel, stir, mixture, mash, squeeze, stew
4. `التقديم` (22-27): tablecloth, compliment, disgusting, tasty, salty, sour
5. `البقايا` (28-33): bin, recycling, disposal, loaf, bunch, dozen

`get together` is the people, `make up` is the list or the number: the second takes
an object and the first does not, and the box in this unit is `take out`, which is
what you do with the food or the rubbish, not with the guests.

## Scripts
The three scripts are written around this list, not before it: every card is spoken
at least once in the unit, and `card_context_test` holds the unit at zero unmet with
no baseline row. This is the rule the level now runs on, and U34 is the reason.

## Checks this unit has to pass
`b2u35_pilot_test`, `card_context_test` (zero unmet), `audio_inputs_test` (the audio
stamped to these cards and these script lines), `listen_quote_test` for both the unit
exam's listening items and the `src/listening.ts` questions, `bank_test`, the stress
gate before any clip exists, and the served-bytes evidence log.
