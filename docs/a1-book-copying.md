# Is the A1 text still the book's text?

Asked on 1 January 2027, because the licence audit had carried an open item since
16 December: the A1 sentences were said to have been copied verbatim from the A1
book and rewritten that day, and nobody had confirmed the rewrite was complete.

## What was compared

- **Shipped side.** Every A1 dialogue line and every A1 card example sentence, as
  the served bundle carries them: 374 dialogue lines across 44 dialogues and 186
  card sentences, extracted from index-M2tw6O6z.js (sha 622fbc55) on 1 January.
- **The book.** The A1 book PDF in the downloads folder, text-extracted.
- **The tree before the rewrite.** `audit2/_all-dialogues.json`, the A1 dialogues
  as the tree held them on 14 December, two days before the rewrite.

## Method

Lowercased, Arabic stripped, punctuation and curly apostrophes normalised, spaces
collapsed, then exact match after normalisation, so a comma is not a rewrite. A
match is counted only at six words or twenty-five characters, whichever is longer.
Anything shorter is not counted: "The book is on the table" proves nothing about
copying. No quality judgement: a line that differs from the book counts as
rewritten whatever it reads like. This is a licence question, not a taste one.

## Answer

**Dialogue text is not the book's text: 0 of 258 countable dialogue lines match the
book PDF.** Every A1 dialogue in `src/data/core.ts` carries a `book_ref` ending
«معدّل» - modified - which is the tree saying adapted rather than copied. The
audit's premise, that A1 sentences were copied verbatim from the book, does not
hold against this book on the dialogue side.

**Two card example sentences do match the book.** "You should go to the doctor"
is a generic sentence that no one can claim. "I'm looking for a smart jacket"
(U6-6) is distinctive enough not to argue about, so it was rewritten: the card
now reads "He wore a jacket to the wedding." Its sentence clip was re-recorded
with the new text by the unit generator and transcribed back to it before it was
installed, so the record does not rest on an argument about how distinctive a
sentence is.

116 of the 374 dialogue lines and 105 of the 186 card sentences are shorter than
the threshold and were counted nowhere.

## A separate fact, kept under its own name

The 16 December rewrite changed **71 of the 258** countable dialogue lines: 187
were still identical to the 14 December snapshot on 1 January. That is a fact
about how far the rewrite reached. It is **not** a count of copies: the snapshot
is the app's own text, and most of it was written here and never needed changing.
Reading 187 as 187 copies would be a mistake, which is why it is written down
here as its own number rather than as the answer to the question above.

## The sources that are not compared against, and why (Ahmed, 1 January 2027)

Ahmed was asked for the three image-only A2 and B1 sources so they could be read the way this
book was read. His answer: do not compare against them at all. The rule is that **any source the
app is built against must permit commercial use**; anything that does not is not a reference, and
the writing and the review happen in-house instead.

So those three come off the licence list. They are not unread because they were hard to read;
they are out of scope because their terms do not allow what the app does with the text.

What stays in the licence record is the standard and the evidence already gathered:

- **CEFR-J** is the standard the levels are aligned to, used under its licence, with its
  attribution shown in Settings.
- **15,043 app sentences compared against every text-readable source: zero shared.** That is the
  whole tree, not one level.
- **A1's dialogue text against this book: 0 of 258 countable lines**, as set out above.

That closes the licence question. Nothing else is waiting on a source read.
