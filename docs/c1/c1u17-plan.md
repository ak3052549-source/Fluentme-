# C1 unit 17: التعامل مع شكوى رسمية / Handling a formal complaint

Written before the unit's content, and updated as each part commits.

- Theme in both languages: التعامل مع شكوى رسمية / Handling a formal complaint.
- Learner goal: handle a formal complaint: fix the facts by date, separate what was asked for from what is owed, and say when a reply counts as late.
- 35 cards in five sections of seven, 20 C1, 12 B2 and 3 phrasal. The words this theme wants first (complaint, respond, refund, deadline, apology, remedy) are already cards in earlier units, so the C1 rows are the ones the pool still holds that a formal letter can carry: administrator, occurrence, notification, corresponding, memo, personnel, contractor, solicitor, authorize, proceedings, ruling, investigator, remainder, removal, retrieve, efficiency, enquire, interfere, endeavour, regulatory. The B2 rows are annually, formerly, asset, automatic, automatically, convenience, instantly, permanently, severely, altogether, unfold, delete. The phrasal cards are look into, sort out and put right, and the first two carry the pattern boxes.
- Five sections of seven: الوقائع بالتاريخ، من كتب ومن يمثّل، ما طُلب وما هو مستحق، متى يكون الردّ متأخرًا، الصياغة الرسمية.
- Grammar box C1G17: the impersonal passive in formal writing (it is understood that, the matter was referred), with three forms and three exercises that are not the box's own lines.
- Two pattern boxes from the unit's own phrasal cards, look into and sort out, each opening on its own card's good line, with a bad line that is a real error.
- Three dialogues of twenty lines, D264 to D266, English and Arabic on every line, written against tests/arabic_address_test.py, whose limits are named in the commit: it checks the gender of the address, not its number, not a pronoun attached to a verb, and it can read a first-person verb as an imperative.
- A thirteen-item exam: five word, three grammar, two pattern, three listening, with the five word items one per section and none of them reprinting a card example, a grammar exercise or a form line.

## What the checks will be asked before the commit

`tests/exercise_reuse_test.py`, `exam_reuse_test`, `exam_section_test`, `card_dialogue_echo_test`, `imperative_match_test` and `arabic_address_test`, all of which ask `tests/unit_files.py` which units exist. The echo check cannot see a paraphrase, so every string this unit replaces is also grepped by hand before the commit.
