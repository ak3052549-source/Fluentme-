# C1 unit 23: وصف تغيّر ثقافي / Describing cultural change

Written before the unit's content, and updated as each part commits.

- Theme in both languages: وصف تغيّر ثقافي / Describing cultural change.
- Learner goal: describe how a custom changed: say what people used to do and what they are used to now, separate what changed slowly from what changed suddenly, and say who gained from the change and who lost.
- 35 cards in five sections of seven, 20 C1, 12 B2 and 3 phrasal. The pool is drawn from every unit file at every level, A2, B2 and C1, and every headword was checked against the whole tree before it was written; `tests/card_headword_unique_test.py` is in the gate. The obvious words for this theme (culture, tradition, custom, generation, habit, heritage, festival, village, community) are already cards, so the rows here are the ones the tree still holds: ritual, worship, sacred, harvest, seasonal, funeral, preservation, revival, mainstream, outlook, sentiment, rebellion, pioneer, portray, symbolic, liberal, secular, indigenous, unify, spectrum. The B2 rows are opera, ethnic, tribe, civilization, inhabitant, nowadays, inherit, historian, exotic, mosque, parade, scholar. The phrasal cards are die out, pass down and hold on to; the first two carry the pattern boxes.
- Five sections of seven: ما كان الناس يفعلونه، ما تغيّر ببطء، ما تغيّر فجأة، من كسب ومن خسر، ما بقي وما اندثر.
- Grammar box C1G23: be used to + -ing against used to + infinitive, with four forms and three exercises that are not the box's own lines.
- Two pattern boxes from the unit's own phrasal cards, die out and pass down, each opening on its own card's good line, with a bad line that is a real error.
- Three dialogues of twenty lines, D282 to D284, English and Arabic on every line. No dialogue line may share a run of six consecutive words with a card example, a grammar form line or a grammar exercise option, with the person words normalised first; `tests/dialogue_reuse_test.py` enforces it.
- A thirteen-item exam: five word, three grammar, two pattern, three listening, with the five word items one per section, none of them reprinting a card example, a grammar exercise, a form line or a dialogue line.

## What the checks will be asked before the commit

`tests/exercise_reuse_test.py`, `exam_reuse_test`, `exam_section_test`, `card_dialogue_echo_test`, `imperative_match_test`, `field_language_test`, `dialogue_reuse_test`, `exam_quote_test`, `arabic_address_test` and `plagiarism_test`. Every old string a batch replaces is grepped across the unit before the commit.
