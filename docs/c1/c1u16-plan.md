# C1 unit 16: تقييم أداء زميل / Evaluating a colleague

Written before the unit's content, and updated as each part commits.

- Theme in both languages: تقييم أداء زميل / Evaluating a colleague.
- Learner goal: evaluate a colleague: describe the behaviour rather than the person, give the example that can be checked, and say exactly what you expect next month.
- 35 cards in five sections of seven, 20 C1, 12 B2 and 3 phrasal. The evaluation words this unit would want first (feedback, appraisal, initiative, accountability, competence) are already cards in earlier units, so the C1 rows here are the ones the pool still holds that a review conversation can carry: accomplishment, contributor, reliability, delegation, oversee, productivity, willingness, counterpart, coordinator, follow-up, decision-making, handling, meaningful, generic, striking, subtle, stark, harsh, indicator, sensitivity. The B2 rows fill the general-purpose words the same conversation reaches for: expertise, efficiently, outstanding, modest, trait, interaction, genuinely, dramatically, passionate, innovative, lately, shortly. The phrasal cards are run through, weigh up and step in, and the first two carry the pattern boxes.
- Five sections of seven: السلوك لا الشخص، المثال الذي يمكن التحقّق منه، ما تحسّن وما لم يتحسّن، ما تتوقّعه الشهر القادم، كيف تقولها فتُسمع.
- Grammar box C1G16: adjective + that-clause and it + adjective + to, with three forms and three exercises on sentences that do not repeat the box and are not its form lines.
- Two pattern boxes from the unit's own phrasal cards, run through and weigh up, each opening on its own card's good line, with a bad line that is a real error.
- Three dialogues of twenty lines, D261 to D263, English and Arabic on every line, written against tests/arabic_address_test.py so every imperative agrees with the person addressed, and against the number and pronoun gaps that test does not cover.
- A thirteen-item exam: five word, three grammar, two pattern, three listening, with the five word items one per section and none of them reprinting a card example, a grammar exercise or a form line.

## What the checks will be asked before the commit

`tests/exercise_reuse_test.py` (the box against its own exercises), `exam_reuse_test`, `exam_section_test`, `card_dialogue_echo_test` and `arabic_address_test`, all of which now ask `tests/unit_files.py` which units exist rather than carrying a number. The echo check cannot see a paraphrase, so the old strings are also grepped by hand before the commit.
