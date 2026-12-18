# C1 unit 25: كتابة مراجعة نقدية / Writing a critical review

Written before the unit's content, and updated as each part commits.

- Theme in both languages: كتابة مراجعة نقدية / Writing a critical review.
- Learner goal: review a work: describe what it does, say who it suits, name its weakness without cancelling its value, and say what is worth asking about it.
- 35 cards in five sections of seven, 20 C1, 12 B2 and 3 phrasal. The pool is drawn from every unit file at every level, and every headword was checked against the whole tree before it was written; `tests/card_headword_unique_test.py` is in the gate. The vocabulary of criticism itself (review, critic, critique, flaw, merit, weakness, strength, evidence, argument, thesis, scholarship, scholarship, plagiarism) is already cards, so the rows here are the ones the tree still holds: aesthetic, composition, depict, canvas, verse, melody, glimpse, excellence, superb, terrific, glorious, vibrant, crude, harmony, echo, charm, charming, tremendous, domain, formula. The B2 rows are magnificent, gorgeous, comic, tragic, moving, terrify, romance, fantasy, lyric, wisdom, fabulous, spectacular. The phrasal cards are live up to, fall flat and get across; the first two carry the pattern boxes.
- Two words are here for band rather than for the subject, and this note is the record of it: formula and domain are in the verdict section because nothing closer to a critical verdict was still free. If a reader finds them out of place, the fault is the pool's and not the theme's, and the fix is a swap, not a rewrite of the unit.
- Five sections of seven: ما يفعله العمل، ما يجيده، ما يضعف فيه، من يناسبه، الحكم.
- Grammar box C1G25: evaluative it-clauses (it is worth asking whether), with four forms and three exercises that are not the box's own lines.
- Two pattern boxes from the unit's own phrasal cards, live up to and fall flat, each opening on its own card's good line, with a bad line that is a real error.
- Three dialogues of twenty lines, D288 to D290, English and Arabic on every line. No dialogue line may share a run of six consecutive words with a card example, a grammar form line, a grammar exercise option or a pattern-box line, with person words normalised first.
- A thirteen-item exam: five word, three grammar, two pattern, three listening, with the five word items one per section, none of them reprinting a card example, a grammar exercise, a form line or a dialogue line.

## What the checks will be asked before the commit

`tests/exercise_reuse_test.py`, `exam_reuse_test`, `exam_section_test`, `card_dialogue_echo_test`, `imperative_match_test`, `field_language_test`, `dialogue_reuse_test`, `exam_quote_test`, `arabic_address_test`, `listen_length_test` and `plagiarism_test`. Every old string a batch replaces is grepped across the unit before the commit.
