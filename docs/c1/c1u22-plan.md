# C1 unit 22: تقييم أداء حكومي / Assessing a government's performance

Written before the unit's content, and updated as each part commits.

- Theme in both languages: تقييم أداء حكومي / Assessing a government's performance.
- Learner goal: assess a government against its own promise rather than its own speech: say what was measured, whose situation improved and whose did not, which figure deserves trust, and what verdict the record supports.
- 35 cards in five sections of seven, 20 C1, 12 B2 and 3 phrasal. The pool is drawn from every unit file at every level, A2, B2 and C1, not from the C1 files alone: the unit 21 pass picked from C1 only and had to replace seventeen cards. Every headword here was checked against the whole tree before it was written, and `tests/card_headword_unique_test.py` is in `scripts/check_content.sh`. The obvious words for this theme (policy, budget, reform, tax, spending, audit, statistics, transparency, accountability, council, parliament, opposition) are already cards in earlier units, so the rows here are the ones the tree still holds that a performance assessment can carry: legislation, unveil, presidency, ministry, poll, methodology, systematic, versus, prosperity, thrive, worsen, municipal, provincial, legacy, prosecution, sovereignty, stimulus, sustainability, tenure, regime. The B2 rows are democracy, democratic, headquarters, economist, federal, jury, recession, innovation, infrastructure, governor, voting, universal. The phrasal cards are deliver on, fall short and claw back; the first two carry the pattern boxes.
- Five sections of seven: الوعد والبرنامج، ما قيس فعلًا، من تحسّنت حاله، الرقم الذي يستحق الثقة، الحكم.
- Grammar box C1G22: relative clauses with whose and of which (the district whose clinic closed; the figures, of which only two were audited), with three forms and three exercises that are not the box's own lines.
- Two pattern boxes from the unit's own phrasal cards, deliver on and fall short, each opening on its own card's good line, with a bad line that is a real error.
- Three dialogues of twenty lines, D279 to D281, English and Arabic on every line. No dialogue line may share a run of six consecutive words with a card example, a grammar form line or a grammar exercise option; `tests/dialogue_reuse_test.py` enforces it from unit 20.
- A thirteen-item exam: five word, three grammar, two pattern, three listening, with the five word items one per section, none of them reprinting a card example, a grammar exercise, a form line or a dialogue line.

## What the checks will be asked before the commit

`tests/exercise_reuse_test.py`, `exam_reuse_test` (cards, exercises, form lines and dialogue lines), `exam_section_test`, `card_dialogue_echo_test`, `imperative_match_test`, `field_language_test`, `dialogue_reuse_test`, `exam_quote_test` and `arabic_address_test`. Every old string a batch replaces is grepped across the unit before the commit, and the counts go in the commit message.
