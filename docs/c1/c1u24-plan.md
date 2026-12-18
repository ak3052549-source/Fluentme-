# C1 unit 24: إقناع متشكّك / Persuading a sceptic

Written before the unit's content, and updated as each part commits.

- Theme in both languages: إقناع متشكّك / Persuading a sceptic.
- Learner goal: persuade someone who does not believe you: start from what they already accept, give the evidence before the opinion, say what would persuade you if you were in their place, and name what does not persuade.
- 35 cards in five sections of seven, 20 C1, 12 B2 and 3 phrasal. The pool is drawn from every unit file at every level, and every headword was checked against the whole tree before it was written; `tests/card_headword_unique_test.py` is in the gate. The words this theme wants first (evidence, proof, reason, argument, doubt, claim, assumption, bias, sceptical, plausible) are already cards, so the rows here are the ones the tree still holds: conceive, characterize, doctrine, boundary, humble, hint, correlate, complexity, cognitive, consciousness, intensity, intensify, evoke, heighten, intriguing, instinct, intervene, irony, intimate, just. The B2 rows are illusion, psychological, interact, thesis, puzzle, seminar, genius, spectator, creativity, dare, scholarship, intellectual. The phrasal cards are spell out, boil down to and point out; the first two carry the pattern boxes.
- Five sections of seven: ما يقبله الطرف الآخر، الدليل قبل الرأي، ما يقلق المتشكك، ما يقنعك لو كنت مكانه، ما لا يقنع.
- Grammar box C1G24: rhetorical conditionals (If you consider ..., If we accept ...), with four forms and three exercises that are not the box's own lines.
- Two pattern boxes from the unit's own phrasal cards, spell out and boil down to, each opening on its own card's good line, with a bad line that is a real error.
- Three dialogues of twenty lines, D285 to D287, English and Arabic on every line. No dialogue line may share a run of six consecutive words with a card example, a grammar form line, a grammar exercise option or a pattern-box line, with person words normalised first.
- A thirteen-item exam: five word, three grammar, two pattern, three listening, with the five word items one per section, none of them reprinting a card example, a grammar exercise, a form line or a dialogue line.

## What the checks will be asked before the commit

`tests/exercise_reuse_test.py`, `exam_reuse_test`, `exam_section_test`, `card_dialogue_echo_test`, `imperative_match_test`, `field_language_test`, `dialogue_reuse_test`, `exam_quote_test`, `arabic_address_test`, `listen_length_test` and `plagiarism_test`. Every old string a batch replaces is grepped across the unit before the commit.
