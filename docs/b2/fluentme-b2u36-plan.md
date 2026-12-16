# B2U36 plan | التصرّف عند نشوب حريق (Describe precaution and response)

From the spine (/tmp/fluentme-b2-spine.md row 36):
- Grammar: **in case + present clause** for a precaution.
- Pattern box (1): **get out**.
- Full phrasal-verb cards (3): **break out**, **cut off**, **step up**.
- Listening situations (3): Alarm, Evacuation, Briefing.
- Single words: 29, so 32 cards in total.

## Selection
29 singles in `fluentme-b2u36-words.tsv`, every one carried by CEFR-J at B1 or B2:
**13 B2 and 16 B1, no A2 and no A1.** With the three phrasal cards the unit is
16 B2 and 16 B1 of 32.

The field was widened before the list was written. A fire is not only the fire: it is
the hazard nobody moved, the sign on the door, the alarm and who is on the other end
of it, the stairwell and who keeps it calm, the equipment and the people who use it,
and what is left afterwards and who writes the report. One probe of the licensed list
across those angles returned exactly 29 free B1/B2 headwords, which is the number the
spine asks for as singles. There is no slack in this unit: if the stress gate refuses
one, the replacement has to come from the same probe.

Words the situation wanted that CEFR-J does not carry, or that earlier units spent:
extinguisher, smoke, alarm, drill, evacuation, corridor, stairwell, siren, casualty,
precaution, flammable.

## Sections
Five, 7/6/7/6/6, 32 cards. Numbers are draft card numbers; 7, 13 and 21 are the three
phrasal cards and are not in the words file.

1. `الوقاية` (1-7): hazard, hazardous, risky, prevention, protect, chip, **step up**
2. `الإنذار` (8-13): blaze, flame, spark, melt, patrol, **break out**
3. `الإخلاء` (14-20): calmly, yell, choke, collapse, basement, cellar, **cut off**
4. `الفريق` (21-26): firefighter, helmet, ladder, oxygen, operator, estate
5. `البقايا` (27-32): ash, rubble, debris, sand, survivor, victim

## Scripts
The three scripts are written around this list and not before it: every card is
spoken at least once, and `card_context_test` holds the unit at zero unmet with no
baseline row.

## Checks this unit has to pass
`b2u36_pilot_test`, `card_context_test` (zero unmet), `audio_inputs_test`,
`listen_quote_test` for both the unit exam and the `src/listening.ts` questions,
`option_sets_test` (no shared option set between practice and exam), `bank_test`,
the stress gate before any clip exists, `word_asr_exceptions_test`, and the
served-bytes evidence log.
