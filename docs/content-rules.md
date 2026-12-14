# Content rules for the whole app

Rules Ahmed has set that apply to every unit, every level, and every screen, not to
one file. Each one carries the date it was set and where it came from, so a later
builder can check the rule rather than the summary.

## No rewrite exercises, ever

Set 14 December 2026, relayed by the coordinating agent from Ahmed with the book's
present perfect pages. In his words: the rewrite-the-sentence-using-the-word-in-
brackets items that fill the book's *Got it* sections are to be avoided completely.

That is a rule about the whole app, not only B1. It shapes every grammar point's
practice: a learner is never handed a sentence and told to transform it to fit a word
in brackets.

What the app does instead, and what those exercise kinds are for:

| kind | what the learner does |
| --- | --- |
| `choice` | picks the right form from four options |
| `fix` | sees one wrong sentence and writes it correctly — correction, not a bracketed transformation |
| `order` | builds the sentence from shuffled tokens |
| `say` | is given the moment in Arabic and says the English sentence aloud |
| `answer` | picks the short answer to a question — *Was she at home?* against four replies |

`tests/exercise_kind_test.py` holds this: it fails if a kind appears that is not one of
the five above, and it fails if any exercise text asks for a rewrite or carries a
bracketed prompt.

If `fix` is also to go — it is the closest of the five to a rewrite — that is Ahmed's
call, and the rule above is written to his exact words rather than widened by guesswork.

## Where these rules are enforced

A rule that lives only in prose gets broken by the next person in a hurry. Each rule
here names the test that fails when it is broken, or says plainly that no test holds it
yet.

- No rewrite exercises: `tests/exercise_kind_test.py`.

## Nothing is reproduced from a source

Set 14 December 2026, in Ahmed's words: "خلي المواضيع مختلفه عشان حقوق الملكية متنساش ده". Every
sentence the app teaches is written here, by us.

What may be taken from a book, a website or a video: **the level, the word, and the order of the
grammar.** Nothing else. In particular none of these may be reproduced, whole or in part:

- a text or a dialogue, including a transcript of a video or a listening script;
- an exercise item, a question, or a set of options;
- a definition, a gloss, or an example sentence;
- a topic taken whole from one source.

A topic may be ours while its subject appears in ten courses: food is not anyone's property, but
"Unit 4: Food, page 32, the dialogue at the market" is. The test is whether a sentence could be
traced back to one source, not whether a subject is shared.

Where this bites in practice: a course's unit list is read for order and register and then closed.
A video watched for how a natural B1 exchange sounds is closed after the shape is noted, and the
text is written from scratch afterwards.

### What holds it

`tests/plagiarism_test.py` cuts every English sentence the app ships into seven-word shingles, and
does the same to every reference document in the workspace that carries a text layer, then fails
when a run appears in both. Seven words is the shortest run that is a phrase rather than an
accident of grammar; a shorter one would flag "I have been to" and be useless.

The limit, said plainly: a scanned book has no text layer and cannot be compared, and a video or a
website is not in the workspace at all. The check covers what is in front of it and guarantees
nothing about what is not. The rule is the guarantee; this is the tripwire.
