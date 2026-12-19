# The unit contract: where every piece of a unit has to live

Written after C2 unit 1, because three of its parts were wired into the places I knew about
and the machine read a fourth. This is the checklist, not an explanation: for each part, the
file the build reads it from, the shape it expects, and the check that goes red when it is
missing or wrong. A unit is not ready for the gate until every row is satisfied.

| part | file the build reads | shape it expects | what goes red |
|---|---|---|---|
| Cards | `src/data/<unit>.ts` | `export const <UNIT> = [...]` of `{id, unit, en, ar, pos, sense, ex_en, ex_ar, section, src}`, ids `<UNIT>-n`, five sections of seven | `bank_test`, `gloss_unique_test`, `card_context_test`, the unit's pilot test |
| Unit object | `src/data/<unit>.ts` | `export const <UNIT>_UNIT = {id, level, title_ar, title_en, goal_ar, goal_en, vocab_ids, sections[]}` | the pilot test, `index.ts` compile |
| Pattern boxes | `src/data/<unit>.ts` | `export const <UNIT>_PATTERNS = [...]` with `id, unit, frame, title_ar, en, ar, when_ar, examples[{en, ok}]` | `card_context_test` (a pattern example is a home for a card) |
| Grammar | `src/data/<unit>grammar.ts` | `export const <UNIT>_GRAMMAR = [...]` with `id, unit, level, order, guide_before_practice, title_ar, title_en, rule_ar, pattern, pattern_ar, forms[], examples[], example, common_mistake_ar, words_used, exercises[], quiz_ids` | `card_context_test`, `optpos_test`, the pilot test |
| Dialogues | `src/data/<unit>dialogues.ts` | `export const <UNIT>_DIALOGUES = [...]` of `{id, title_ar, title_en, scene_ar, book_ref, lines[{who, en, ar}]}`, twenty lines, speakers alternating | `dialogue_arabic_pairing_test`, `dialogue_reuse_test`, `dialogue_selfrepeat_test`, `arabic_address_test`, `card_context_test`, the pilot test |
| Exam | `src/data/<unit>exam.ts` | `export const <UNIT>_EXAM = [...]`, thirteen items in the 5/3/2/3 shape; a pattern item needs `target`; a listening item needs `listenIndex` | `exam_quote_test`, `exam_reuse_test`, `exam_count_test`, the pilot test |
| Listening questions | `src/listening.ts`, `LISTEN_QUESTIONS[dialogueId]` | a list of `{q, options[4], answer, why}`, one per dialogue at least | `listen_quote_test`, `exam_count_test` |
| Dialogue audio registry | `src/listenAudio.ts`, `DLG_AUDIO[id]` and the timing map | a static import of `./assets/listen/<id>.mp3` and `<id>.json`, one row in each map | `exam_count_test` only: without it the builder silently drops the audio items and the exam shrinks to ten |
| Listening cast | `src/listening.ts`, `LISTEN_ROLES[id]` | `{a: '<speaker in Arabic>', b: '<speaker in Arabic>'}` for every speaker in the dialogue | `dialogue_parity_test`: "no speakers declared in LISTEN_ROLES" |
| Dialogue audio files | `src/assets/listen/<id>.mp3` and `.json` | produced by `generate_dialogue_audio.py` then `assemble_dialogue.py`; the json carries per-line start times | `listen_length_test`, `audio_inputs_test` |
| Unit audio key | `audio/<unit>/inputs.sha256` | written by `unit_audio_key.py` after the audio is final | `audio_inputs_test` (unstamped unit) |
| Word and sentence clips | `public/wordaudio/<CARD>-natural.mp3`, `-slow.mp3`, `<CARD>S-n-sentence.mp3`, manifest and ledger under `audio/<unit>/` | produced by `generate_unit_audio.py` then `install_unit_clips.py`; a noun card whose stress the generator gets wrong needs a row in `audio/phoneme-exceptions.tsv` | `audio_inputs_test`, the pilot test's clip count |
| Drill | `public/drill/<UNIT>.mp3` and the `DRILL` block in `src/data/drill.ts` | written by `install_unit_clips.py`, which measures the track and patches both places | the pilot test, `drill` manifest check |
| Pathmap | `src/pathmap.ts`, `UNIT_DIALOGUE[unit]` and `UNIT_TEXTS[unit]` | the unit's first dialogue id, and the list of its dialogues in hearing order | the pilot test's "pathmap is not wired" |
| Arabic layer | `src/data/lang/ar/<unit>.ts` | `export const <UNIT>_AR: Record<string, string>` keyed by card id, and the card's `ex_ar` must show that gloss | `bank_test` (an example that does not show its gloss) |
| Index wiring | `src/data/index.ts` | the four imports, the card array entry, the `AR_FILES` entry, and the unit, grammar, dialogues and phrases arrays | the compile in `listen_quote_test` and `optpos_test` |
| Build order | this file, as a rule for the writing | **cards first, then the scenes written to carry them.** A dialogue drafted before its cards gives fifteen to seventeen of them a line afterwards, which is what units 9, 10 and 11 each did. The scenes are written against the card list, so the first pass of `card_context_test` has nothing to say |
| A role card must be spoken | the unit's dialogue files | a card whose headword names **what a person is** rather than what they do is met when someone says it to them or introduces them by it: "Councillor, the order came from your office." A scene that calls the same person "your office" leaves the card unspoken, which is how unit 12's first pass missed `councillor` and nothing else. Titles, jobs and relationships all have this shape |
| The address pass is written with the line | the unit's dialogue files | agreement is written as the Arabic line is written, not checked after the scene exists. A scene written first and made to agree afterwards produces one imperative that does not match the addressee and one the check cannot read at all - unit 12's D351:20 and its neighbour. The build order is about vocabulary and this is about the Arabic layer: two habits that fail in different ways |
| C2 word basis | `docs/c2/c2-word-basis.md`, and the unit plan's word table | every C2 headword is the level's own judgement, not a list's band, and carries the reason it is C2: (1) absent from Oxford 5000 at every band, checked by name; (2) it names something the unit's task needs and the everyday word loses part of it; (3) the everyday word is one the course has already taught, so the C2 word is precision rather than a synonym swap; (4) free in the tree by `scripts/pool_query.py`. No external list is distributed with the course and no band is attributed to one, so nothing under a C2 word has to be licensed if the app is sold | `pool_query.py --check` on every pick, and the unit plan's source note |
| Pilot test | `tests/<unit>_pilot_test.py` | copied from the previous level's first unit and adapted: the unit's own ids, its dialogue ids, and its level for the "already taught" check | itself, and the gate |

## The two traps this contract exists for

1. **A missing audio registry does not fail loudly.** `exam_count_test` is the only check that
   sees it, and what it reports is a ten-item exam, not a missing import. If the exam comes
   back short, look at `DLG_AUDIO` first.
2. **A gloss change moves three things.** The Arabic layer, the Arabic example that has to
   show it, and the look-alike check against every other card in the tree. Change one gloss
   and run `gloss_unique_test` and `bank_test` in the same pass.

## Why the C2 words carry no list

EVP was the first candidate for a C2 band and it was dropped: its terms allow free
consultation for teaching and research and forbid commercial use, so a band taken from it would
put a licence question under every C2 word in a product that may be sold. The rule the level
runs on instead is the four-point criterion in the table above: no list, a stated reason per
word, and the reason recorded as the level's judgement. `docs/c2/c2-word-basis.md` holds the
criterion and the worked ten-word example.
