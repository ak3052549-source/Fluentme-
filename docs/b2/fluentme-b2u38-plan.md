# B2U38 plan | تنسيق نزهة خارج المدينة (Coordinate an excursion)

From the spine (/tmp/fluentme-b2-spine.md row 38):
- Grammar: **need + -ing** with passive meaning (the route needs checking).
- Pattern box (1): **go out**.
- Full phrasal-verb cards (3): **get in**, **come along**, **show up**.
- Listening situations (3): Departure, Pickup, Arrival.
- Single words: 30, so 33 cards in total.

## Selection
30 singles in `fluentme-b2u38-words.tsv`, every one carried by CEFR-J at B1 or B2:
**8 B2 and 22 B1, no A2 and no A1.** With the three phrasal cards the unit is
11 B2 and 22 B1 of 33.

The field was widened before the list was written, twice. An excursion is not the
route: it is the choice and the argument about it, the road and what it charges, the
place at the end of the walk, the day itself and what everybody forgot to pack, and
the way people say goodbye. Two probes returned 20 then 21 free B1/B2 headwords
across those angles; 30 of them are here.

Words the situation wanted that CEFR-J does not carry, or that earlier units spent:
itinerary, rendezvous, detour, sunscreen, blister, litter, backpack, rucksack,
landmark, signpost, convoy, minibus.

## Sections
Five, 7/6/7/6/7, 33 cards. Numbers are draft card numbers; 7, 13 and 21 are the three
phrasal cards and are not in the words file.

1. `التخطيط` (1-7): option, disagreement, enthusiastic, brochure, forecast, instruct, **come along**
2. `الطريق` (8-13): trail, steep, mile, toll, carpool, **get in**
3. `المكان` (14-20): viewpoint, cliff, stream, pond, wildlife, outskirts, muddy
4. `اليوم` (21-26): freezing, thirst, hunger, tiring, packing, unpack
5. `العودة` (27-33): stopover, refresh, fetch, farewell, handshake, slip, **show up**

`get in` is the car, `come along` is the invitation, and `show up` is arriving without
having said you would; the box is `go out`, which is the whole day in two words.

## Scripts
The three scripts are written around this list and not before it: every card is
spoken at least once, and `card_context_test` holds the unit at zero unmet with no
baseline row.

## Checks this unit has to pass
`b2u38_pilot_test`, `card_context_test` (zero unmet), `audio_inputs_test`,
`listen_quote_test` for both the unit exam and the `src/listening.ts` questions,
`option_sets_test`, `bank_test`, the stress gate before any clip exists,
`word_asr_exceptions_test`, and the served-bytes evidence log.
