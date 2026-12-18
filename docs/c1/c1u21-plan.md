# C1 unit 21: تحليل حملة إعلانية / Analysing an ad campaign

Written before the unit's content, and updated as each part commits.

- Theme in both languages: تحليل حملة إعلانية / Analysing an ad campaign.
- Learner goal: take a campaign apart: name the promise it sells, the audience it leaves out, the fact it softens, and how you would check it before believing it.
- 35 cards in five sections of seven, 20 C1, 12 B2 and 3 phrasal. The obvious words for this theme (advertise, advertising, advertisement, marketing, brand, audience, campaign, consumer, claim, media) are already cards in earlier units, so the rows here are the ones the pool still holds that an ad analysis can carry: exaggerate, misleading, manipulate, endorse, loyalty, premium, merchant, vendor, imagery, marketplace, proclaim, purely, regulator, subscription, suppress, trademark, viral, vulnerability, buzz, engagement. The B2 rows are slogan, logo, caption, placement, consumption, promotion, refund, genuine, fake, exploit, loyal, footprint. The phrasal cards are cash in on, play on and water down; the first two carry the pattern boxes.
- Five sections of seven: ما تبيعه الحملة، من تستبعده، ما تخففه، لماذا تنجح، كيف تتحقق منها.
- Grammar box C1G21: inversion after so and such (So effective was the slogan that..., Such was the reach that...), with three forms and three exercises that are not the box's own lines.
- Two pattern boxes from the unit's own phrasal cards, cash in on and play on, each opening on its own card's good line, with a bad line that is a real error.
- Three dialogues of twenty lines, D276 to D278, English and Arabic on every line. No dialogue line may reuse a card's example sentence: every target word appears in a sentence written for the dialogue, and tests/dialogue_reuse_test.py is in the gate, so a regression fails the build rather than being found by a reader.
- A thirteen-item exam: five word, three grammar, two pattern, three listening, with the five word items one per section, none of them reprinting a card example, a grammar exercise, a form line or a dialogue line.

## What the checks will be asked before the commit

`tests/exercise_reuse_test.py`, `exam_reuse_test` (cards, exercises, form lines and dialogue lines), `exam_section_test`, `card_dialogue_echo_test`, `imperative_match_test`, `field_language_test`, `dialogue_reuse_test` and `arabic_address_test`. Every old string a batch replaces is grepped across the unit before the commit, and the counts go in the commit message.

## The word pool, and the mistake that produced it

The pool for this unit is drawn from every unit file at every level, A2, B2 and C1, not
from the C1 files alone. The first pass grepped only `c1u*.ts`, so seventeen headwords
that B2 or A2 already teaches looked free, the bank dropped them and the unit stood at
eighteen cards. `tests/card_headword_unique_test.py` names the clash, and it is now in
`scripts/check_content.sh`, because a check that exists and is not run is the same as no
check.
