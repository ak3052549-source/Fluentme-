# C1 unit 20: مناقشة سياسة صحية / Debating public health policy

Written before the unit's content, and updated as each part commits.

- Theme in both languages: مناقشة سياسة صحية / Debating public health policy.
- Learner goal: debate a public health policy: say who it protects and who pays for it, separate what should have been done from what was possible, and say what you will watch once it starts.
- 35 cards in five sections of seven, 20 C1, 12 B2 and 3 phrasal. The words this theme wants first (policy, risk, evidence, vaccine, outbreak) are already cards in earlier units, so the C1 rows are the ones the pool still holds that a health debate can carry: epidemic, immunity, infect, infectious, pharmaceutical, protective, tobacco, taxpayer, cooperate, alongside, reside, residential, retreat, outsider, insider, fundraising, devastate, inequality, literacy, ward. The B2 rows are vaccinate, vaccination, immune, obesity, healthcare, medication, pill, nursing, disorder, diabetes, depression, testing. The phrasal cards are scale up, pass on and put down, and the first two carry the pattern boxes.
- Five sections of seven: من تحمي السياسة، من يدفع، ما كان ينبغي فعله، ما كان ممكنًا، ما نراقبه بعد التنفيذ.
- Grammar box C1G20: past obligation and regret (should have, were to have), with three forms and three exercises that are not the box's own lines.
- Two pattern boxes from the unit's own phrasal cards, scale up and pass on, each opening on its own card's good line, with a bad line that is a real error.
- Three dialogues of twenty lines, D273 to D275, English and Arabic on every line. No dialogue line may reuse a card's example sentence: every target word appears in a sentence written for the dialogue, and tests/dialogue_reuse_test.py is in the gate from unit 19 onward, so a regression fails the build rather than being found by a reader.
- A thirteen-item exam: five word, three grammar, two pattern, three listening, with the five word items one per section, none of them reprinting a card example, a grammar exercise, a form line or a dialogue line.

## What the checks will be asked before the commit

`tests/exercise_reuse_test.py`, `exam_reuse_test` (cards, exercises, form lines and dialogue lines), `exam_section_test`, `card_dialogue_echo_test`, `imperative_match_test`, `field_language_test`, `dialogue_reuse_test` and `arabic_address_test`. Every old string a batch replaces is grepped across the unit before the commit, and the counts go in the commit message.
