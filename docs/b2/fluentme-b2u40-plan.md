# B2U40 plan | إنقاذ مشروع متعثّر (Propose a project turnaround)

From the spine (`docs/b2/b2-spine.md` row 40, the last row of the level):
- Grammar: **despite / in spite of + noun or -ing** for concession.
- Pattern box (1): **hold in**.
- Full phrasal-verb cards (3): **take away**, **give up**, **turn around**.
- Listening situations (3): Review, Reset, Debrief.
- Single words: 30, so 33 cards in total.

The spine lists two items in its box column (`hold in, take away`) and two in its
card column (`give up, turn around`). This plan keeps the reading used for U38 and
U39: one box plus three cards, which lands the unit on the spine's 33 and leaves
nothing the spine names untaught. `spine_accounting` checks exactly that.

## Selection
30 singles in `fluentme-b2u40-words.tsv`, every one carried by CEFR-J at B1 or B2:
**15 B2 and 15 B1, no A2 and no A1.** With the three phrasal cards the unit is
18 B2 and 15 B1 of 33.

The field was widened before the list was written. A project going wrong is not
only its budget: it is the thing in the way and the promise that was too big, the
reporting that hides a bad week, the smaller plan that can still be kept, the team
that has to change without calling it a failure, and the hour afterwards when
everybody says what actually happened. Three probes over those angles returned 44
free B1/B2 headwords; 30 are here.

Words the situation wanted that CEFR-J does not carry, or that earlier units spent:
milestone, deliverable, stakeholder, contingency, bottleneck, overrun, postpone,
prioritise, morale.

One swap after the list was written: **cooperation** was card 30 and the stress gate
refused it before any clip existed (the model puts the primary stress on syllable 2,
the dictionary on syllable 4 for the noun), so card 30 is **assure** instead, with the
two D215 lines that used cooperation rewritten around it. **ensure** was card 31 and its
word clip hears as "unsure" (a vowel the learner would hear wrong, not notation), so
card 31 is **resist** and the two D215 lines that used ensure were rewritten. **assure**
replaced cooperation, then its own word clip heard as "ashore" (a different vowel and a
different word), so card 30 is **aim** and the two D215 lines were rewritten again.

## Sections
Five, 7/7/7/6/6, 33 cards. Numbers are draft card numbers; 7, 14 and 21 are the
three phrasal cards and are not in the words file.

1. `المراجعة` (1-7): obstacle, scope, standstill, uncertainty, unclear, vague, **take away**
2. `التشخيص` (8-14): ambiguous, honestly, transparent, measurement, quantify, concerned, **give up**
3. `إعادة التخطيط` (15-21): trim, shrink, adjustment, extension, sustain, realistic, **turn around**
4. `الفريق` (22-27): efficient, lean, adaptable, cautious, stubborn, cooperative
5. `الجلسة الختامية` (28-33): implement, execute, aim, resist, straightforward, endorse

`take away` is what the review leaves you with, `give up` is what the plan must not
do and sometimes should, and `turn around` is the outcome the unit is named for. The
box is `hold in`, the thing a team does with the bad week until the review.

## Scripts
Three, written around this list and not before it: 20/21/22 turns, every card spoken
at least once, one voice per line, every line distinct, and `card_context_test` holds
the unit at zero unmet with no baseline row.

## Checks this unit has to pass
`b2u40_pilot_test`, `card_context_test` (zero unmet), `audio_inputs_test`,
`listen_quote_test`, `option_sets_test`, `bank_test`, the stress gate before any clip
exists, `word_asr_exceptions_test`, `times_rule_test`, `transcript_cache_test`,
`spine_accounting_test`, and the served-bytes evidence log.

## Note for the last unit of the level
U40 closes B2. After it lands, the two open process items are the allowance report
beside the exception count (with the six columns, and a failure for any row that
cannot name the differing phonemes) and the audit of the 79 existing allowance rows,
which opens the end-of-level sweep along with the coverage gap in the first eighteen
units.
