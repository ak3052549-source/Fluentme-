# C1 unit 19: الدفاع عن قرار إداري / Arguing an administrative decision

Written before the unit's content, and updated as each part commits.

- Theme in both languages: الدفاع عن قرار إداري / Arguing an administrative decision.
- Learner goal: argue a decision: give the ground it was built on, say what would have happened had it not been taken, and name the condition that reopens it.
- 35 cards in five sections of seven, 20 C1, 12 B2 and 3 phrasal. The words this theme wants first (decision, grounds, uphold, review, appeal) are already cards in earlier units, so the C1 rows are the ones the pool still holds that a decision defence can carry: administer, appealing, attain, behalf, cease, consecutive, continually, coincide, dependence, devise, dictate, dissolve, enact, ensue, exclusively, inhibit, persist, solely, suspension, terminate. The B2 rows are bound, comprise, firm, greatly, reckon, relieve, defender, besides, terminal, trading, somehow, whoever. The phrasal cards are stick to, hold to and weigh against, and the first two carry the pattern boxes.
- Five sections of seven: السند الذي بُني عليه، ما كان سيحدث لولاه، الشرط الذي يعيد النظر، من يحمل التكلفة، الصياغة أمام المجلس.
- Grammar box C1G19: should + inversion (Should you need ...), with three forms and three exercises that are not the box's own lines.
- Two pattern boxes from the unit's own phrasal cards, stick to and hold to, each opening on its own card's good line, with a bad line that is a real error.
- Three dialogues of twenty lines, D270 to D272, English and Arabic on every line. **No dialogue line may reuse a card's example sentence**: every target word appears in a sentence written for the dialogue. This rule starts here and applies to every unit after it; units 1 to 18 are fixed in one pass later.
- A thirteen-item exam: five word, three grammar, two pattern, three listening, with the five word items one per section, none of them reprinting a card example, a grammar exercise, a form line or a dialogue line.

## What the checks will be asked before the commit

`tests/exercise_reuse_test.py`, `exam_reuse_test` (which reads cards, exercises, form lines and dialogue lines), `exam_section_test`, `card_dialogue_echo_test`, `imperative_match_test`, `field_language_test` and `arabic_address_test`. Every old string a batch replaces is grepped across the unit before the commit, and the counts go in the commit message.
