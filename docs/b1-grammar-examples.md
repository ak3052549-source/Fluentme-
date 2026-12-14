# B1 grammar examples that do not use their unit's words

Measured on 14 December 2026 from the compiled data module, not from the source text:
each point's example sentences were compared, by word stem, with the words its own unit
teaches. Twelve points share no word with their unit. One of them, B1G19, was rewritten
that evening and its examples now use *journey*; it appears here because the card's
`example` field still carries the older line, so the check reads the card rather than
the rewrite.

The rule they are being rewritten to: an example belongs to the unit it sits in, so the
sentence a learner reads while meeting a tense is a sentence they could say with the
words they have just been given.

| point | unit | heading |
| --- | --- | --- |
| B1G3 | B1U2 | used to: العادات القديمة |
| B1G4 | B1U2 | used to أم الماضي البسيط؟ |
| B1G6 | B1U3 | stop -ing أم stop to؟ |
| B1G7 | B1U4 | المضارع التام المستمر |
| B1G8 | B1U4 | السؤال القصير في آخر الجملة |
| B1G14 | B1U7 | must و mustn't و have to و don't have to |
| B1G15 | B1U8 | الشرط الثاني: if مع الماضي و would |
| B1G16 | B1U8 | الماضي التام: had مع التصريف الثالث |
| B1G17 | B1U9 | الكلام المنقول: said و told والزمن يرجع خطوة |
| B1G18 | B1U9 | السؤال المنقول: asked و if وترتيب الجملة |
| B1G19 | B1U1 | been و gone (card field only, the examples are rewritten) |
| B1G20 | B1U4 | ما تمّ وما زال يجري |

Grammar examples are spoken by the device through `speak()`, so rewriting one needs no
new clip. A word example does: its sentence is a recorded file, and text without its
clip is a card that shows one sentence and plays another.

## Resolved, 14 December, after the U2-U9 batch

All eleven are on their own units' words now, and `tests/level_audit.py B1` reads 20 grammar
points with no fault. What each card says now, first example:

| point | unit | first example |
| --- | --- | --- |
| B1G3 | B1U2 | I used to keep my room tidy. |
| B1G4 | B1U2 | I used to walk to the factory every day. |
| B1G6 | B1U3 | I stopped working for that company. |
| B1G7 | B1U4 | I have been waiting at the gate since six. |
| B1G8 | B1U4 | The flight is delayed, isn't it? |
| B1G14 | B1U7 | You mustn't press this button. |
| B1G15 | B1U8 | If I had a choice, I would remain here. |
| B1G16 | B1U8 | The previous plan had failed before we began. |
| B1G17 | B1U9 | She told me that the issue was urgent. |
| B1G18 | B1U9 | He asked me if the enquiry was urgent. |
| B1G19 | B1U1 | She has been to the competition. She is back now. |
| B1G20 | B1U4 | I have delivered the parcel. |

Each rewrite moved the whole card with the example: `forms`, the `example` field, the rule's
own inline sentences and the mistake pair, because the mistake pair quotes the sentence. The
cards' exercise items keep their own sentences; they are graded questions on the same
construction, not the sentence the card teaches, and changing one means changing its tokens,
its accepted answers and its explanation together.

Two more things this pass settled. The audit's own checks five and six were printing `1 read`
because they counted a test's exit status rather than the rows it read; they now print the
denominator the test itself reports, 338 exam items and 90 pattern rows for B1. And B1G19 was
listed here as already rewritten while the card still said Alexandria and Rome: it had not been.
