# B2U37 plan | مقارنة شروط تأمين المنزل (Compare home-insurance terms)

From the spine (/tmp/fluentme-b2-spine.md row 37):
- Grammar: **report negative instructions** with told + object + not to.
- Pattern box (1): **break in**.
- Full phrasal-verb cards (3): **fall in**, **lock in**, **go over**.
- Listening situations (3): Quote, Storm, Claim.
- Single words: 30, so 33 cards in total.

## Selection
30 singles in `fluentme-b2u37-words.tsv`, every one carried by CEFR-J at B1 or B2:
**12 B2 and 18 B1, no A2 and no A1.** With the three phrasal cards the unit is
15 B2 and 18 B1 of 33.

The field was widened before the list was written, twice. Home insurance is not the
policy: it is the quote and the comparison, the weather that does the damage, the
tradesman who repairs it, the parts of a house that fail, and the claim with the
documents behind it. Two probes returned 16 then 34 free B1/B2 headwords across those
angles; 30 of them are here.

Words the situation wanted that CEFR-J does not carry, or that earlier units spent:
premium, policy, cover, quote, assessor, subsidence, gale, ombudsman, landlord,
mortgage, leak, mould, guarantee.

## Sections
Five, 7/6/7/7/6, 33 cards. Numbers are draft card numbers; 7, 13 and 29 are the three
phrasal cards and are not in the words file.

1. `العرض` (1-7): excess, exclusion, declaration, comparison, decline, maintenance, **go over**
2. `العاصفة` (8-13): hail, lightning, thunder, burst, frost, **fall in**
3. `الإصلاح` (14-21): plumber, electrician, builder, assemble, remove, tile, nail
4. `البيت` (22-28): chimney, shed, hedge, landing, damp, concrete, foundation
5. `المطالبة` (29-34): theft, intruder, deed, caution, sue, **lock in**

`go over` is the reading of a document with someone, `fall in` is a roof or a wall
going down, and `lock in` is a price or a person kept where they are; the box is
`break in`, which is what the alarm is for.

## Scripts
The three scripts are written around this list and not before it: every card is
spoken at least once, and `card_context_test` holds the unit at zero unmet with no
baseline row.

## Checks this unit has to pass
`b2u37_pilot_test`, `card_context_test` (zero unmet), `audio_inputs_test`,
`listen_quote_test` for both the unit exam and the `src/listening.ts` questions,
`option_sets_test`, `bank_test`, the stress gate before any clip exists,
`word_asr_exceptions_test`, and the served-bytes evidence log.
