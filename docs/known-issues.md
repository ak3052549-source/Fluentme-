# Noticed, not fixed

A running list of what a review pass saw and did not change, with the reason and
the size of the job. Fixed faults are not kept here; git has them.

## Open

1. **`npx tsc --noEmit` reports four errors that predate the B1 work.**
   `src/Learn.tsx:508` reads `.total` on the offline-audio cache object, and
   `src/progress.ts:55,66` assign `Progress | null` to `Progress`. The app still
   builds and ships because vite does not typecheck. Not fixed here because the
   Learn.tsx one needs a decision about what that screen shows while the cache is
   half built, which is a design question rather than a typo.

2. **`tests/check_word_clips.py` did not know the current word list.** FIXED 14
   December 2026: it reads the app's own bank now (`--unit B1U3` for one unit) and
   takes its expected files from that unit's clip manifest when one exists, so it
   cannot pass clips it never looked at. Its first run on real audio found three
   words in B1 U2 that need re-recording (see 7).

3. **`tests/walk_words.py` counts 957 controls on the shelf against 747 rows in
   the data.** Not fixed: it counts the picture shelf differently from the silent
   shelf, and deciding which number is right is a UI question, not a data one.

4. **`tests/manifest_words.py` lists `U2-19 how old` under U2 as a phrase row.**
   Not fixed: it may be a phrase that belongs in the bank or a row that should be
   dropped, and only the A1 U2 content decision settles it.

5. **The grammar order is not yet checked against the Cambridge English Grammar
   Profile.** The ten-unit order stands on the Cambridge B1 syllabus and on the
   photographed present-perfect pages, but the Profile itself is an interactive
   database, and the only ways to read it here are its own interface or a
   third-party mirror. Not done from a secondary source on purpose: a level
   claim taken from a blog is worse than no claim. Its own job.

6. **A voice reads "Did you use to ...?" as "Did you used to ...".** Measured in
   unit two: the plain spelling came out 40 ms from the wrong spelling, so the
   audio modelled the mistake the unit corrects. The five question-form lines in
   B1 U2 were re-recorded with a pronunciation direction, and
   `scripts/make_clip_manifest.py` now writes that direction into the manifest
   for any line where the written "use" is spoken as the noun, so a re-record
   carries the fix. Checked every other unit: no A1, A2 or B1 U1 line has the
   form, and no word example does either. A unit that adds it later gets the
   direction automatically.

8. **A stem that names something the screen does not show.** B1's level paper,
   item 33, asks "Which sentence gives the intended purpose of the instruction?"
   and nothing on the screen is an instruction. The learner has to answer about a
   thing that is not there. This is the same family as an item whose key cannot be
   reached from its own screen, and it is harder to see: the missing thing is
   abstract rather than a noun the stem forgot to supply, so a check that looks for
   a noun cannot find it. Found by the walker on 28 December, left as a named
   issue rather than a one-line change because the fix is a rewrite of the item and
   the value is in recognising the shape next time.

## Fixed during a review pass, for the record

- **A2 U8 named a returning word its texts never say** (`T22-22 start`, not in
  D66–D68). It shipped in a level that had already been passed. Swapped for a
  word the texts do say, and the returning test now walks every unit instead of
  A2U1–A2U7.
- **The marathon's level tabs named A2 twice**, so B1 was unreachable by name.
- **The returning block's heading said "كلمات من A1"** for every unit, though a
  B1 unit's list draws on A1 and A2. It now names the levels the list uses.
- **`tests/listen_test.py` found dialogue files from a hand-written list**, so it
  had never checked B1's three texts. It now finds them.
- **Fifteen timing sidecars carried three different speaker vocabularies**
  (`01`…, `Charon`/`Leda`, `A`/`D`/`R`). Normalised to the app's own `A`/`B`, and
  the marathon reads speakers from the dialogue data regardless of the sidecar.

7. **The clip checker produced three false faults in B1 U2, and was wrong in the
   direction of a re-record.** 14 December 2026. It named habit, routine and
   custom; the files are fine. Three faults, all in the instrument:
   it compared *speech spans* between takes instead of file durations, and a
   span depends on a threshold; its threshold was the clip's own peak minus
   25 dB, so the soft consonants of a stretched take fell below the line and the
   slow take measured shorter than the natural one; and it counted the two-frame
   onset blip every mp3 here carries as the start of speech, which turned the
   slow clip's 0.28 s of leading pad into an "internal gap". Measured properly,
   slow is 1.33-1.35 times the natural take in all three words, exactly the 0.8
   speed factor, and no gap exists.
   Now: durations for the slow/natural comparison, an 80 ms minimum speech run,
   a 250 ms gap floor for a single word (a stop closure is real silence 100-200 ms
   long), and the boundary sample for the click test, because a word can reach a
   third of full scale within 3 ms with no click. `tests/clip_check_selftest.py`
   plants five faults and two clips that are merely hard to measure, and fails if
   the checker misses a planted one or flags a clean one.
   State after the fix: 977 of 1,013 words pass. The 36 that do not are B1 U3's,
   whose clips have not been recorded yet. The worst cut in the whole bank lands
   on a sample at 0.074 of full scale, so no clip clicks.

## A zero has to say what it counted

Three checks in one evening reported nothing wrong while seeing a fraction of the data:
a scan that parsed 108 of 321 word rows because half the units write a word across
several lines, a pattern test that had passed for weeks until a draw hit the pair it
could not see, and a listening quote check whose failures were real but rare. So a
check that reports a count of zero prints the number of rows it read next to the zero,
and a reader can tell "nothing is wrong" from "nothing was looked at". Any check in
this repo that cannot print its own denominator is not finished.

## Audit notes

- **"Reading zero, there are no passages in the app" was wrong.** The check looked at what the app imports, not at what exists. `src/data/placementReading.ts` has held nine passages all along; nothing imports it, so a search for reading content that follows the import graph reports nothing. Search the repo for the file, not only for its users.

## The 166-227 slice failed once and would not do it again

On 29 December at 01:08 the commit gate reported `half 166-227: FAILED`, and the
commit was refused, which is the right outcome. The slice then passed ten times
in a row: twice through `scripts/commit.sh`, and eight times running
`bash scripts/gate_half.sh 166 227` alone, at 01:10, 01:11, 01:18 (four runs) and
01:20 (four runs). The failing check was never identified.

It could not be identified because `gate_half.sh` and `check_content.sh` wrote one
log per test at `/tmp/content-<test>.log` and overwrote it on every run, so the
next run replaced the evidence before anyone could read it. Both scripts now keep
a log directory per run (`/tmp/content-logs/<stamp>-<pid>-<slice>/`), keep the ten
newest runs, and print the failing test's log path.

The likeliest mechanism, and the one worth suspecting first if it happens again: a
shell call is killed at its time limit but the tests it started keep running, so
the next gate run starts while the first is still going. Two runs then share
`/tmp` and the build directory. Both scripts now take `/tmp/gate-run.lock` with
`flock -w 600` for the length of a run, so an overlapping run waits instead of
colliding. That is a plausible mechanism, not a confirmed cause.

If it recurs: read the run's log directory, and note the exact slice, the time,
and whether anything else was running.

**Found, at 01:24, on the second failure.** The check that fails is
`level_exam_test`, on B2: "40 items over 40 units, 1 unit(s) not asked about". The
level paper is assembled at run time with `Math.random` (`src/LevelExam.tsx`, the
`shuffle` at line 51, used to order units at line 186), so which units a paper
asks about changes from build to build. B2 has exactly 40 units and the paper
draws 40 items, so a draw that gives one unit two items leaves another unasked -
often enough to fail the check, rarely enough to look like a ghost. This is not a
test flake: the same tree really does produce a B2 paper that never asks about one
of its units. The fix is to make the unit order round-robin so every unit is asked
about before any unit is asked twice; until then the gate can go red on any run,
and the red is honest.

**Fixed at 01:32.** Reproduced on the first try once the test printed which units:
B2U39 and C1U28, both units that can supply only one kind of item, losing their
one budget to units earlier in the shuffle. The first pass now orders the units
fewest-sections-first, the same rule the sections already use among themselves,
and the wrap pass offers an unasked unit before a unit asked twice. Twelve
consecutive builds after the change ask about every unit; the same test failed on
the first build before it.

## A unit exam is the same paper every time

`buildItems` returns the stored exam for every unit in `EXAM_UNITS`, and the only
thing that changes between two attempts is the order of the options. So a learner
who retakes a unit exam sees the same items, and a grammar row or a recording the
paper does not ask about is never asked about, however many attempts are made.

The level paper is the opposite: it is assembled per build, which is how B2U39 and
C1U28 went unasked until the paper's unit order was fixed.

This is a limitation, not a fault to fix now. Two things would change it, and both
are product changes rather than repairs: a `pointId` on each stored exam item, so
coverage can be measured and gaps filled, or drawing a unit's exam from a pool
instead of a fixed array. Neither has been asked for.

## A killed gate leaves vite's command lock behind (29 December)

`scripts/commit.sh` was killed by a run limit three times in a row during the walk phase.
Every later attempt failed with `build failed` / `the full seed failed` while `npm run build`
in the repo succeeded in nine seconds. The cause is not the build: a killed `vite build`
leaves `node_modules/.vite/lock` behind, and the next build inside the walk refuses to
start while another command holds it. The trace names `scanCommandLocks` and
`createCommandLock`.

Before believing a walk build failure on a tree that builds clean, check:

    ls node_modules/.vite/lock          # a directory, not a file
    rm -rf node_modules/.vite/lock

The zombies a killed run leaves (`ps -eo cmd | grep '[v]ite'` shows them as `<defunct>`)
hold nothing; deleting the lock directory is enough.

## The dialogue audio is recorded from the English line, not the Arabic

`scripts/generate_dialogue_audio.py` reads the `en` field of each dialogue line and records
that. `sources.json` beside the clips records the exact text that made each clip, and for a
dialogue line it is the English sentence: D198 line 6 records "Double it and accept that
something will be insufficient" for a clip whose Arabic is «ضاعفيها واقبلي…».

So an Arabic-only edit moves no audio at all. Editing the Arabic and re-running the recorder
produces a clip byte-identical to the one already deployed, which reads as "the recast did
nothing" until you look at `sources.json`. A re-record is needed only when the English line
changes, or when the voice changes (the cast file).

Two nights of fixes assumed the opposite. Check `sources.json` before recording anything:
if the English is unchanged, the Arabic edit is a text fix and the audio is already right.

## A listen item's reveal quote has to be a line of the clip it plays

Found and closed on 30 December. Thirty-five listen items showed the learner a reveal quote -
the line the app prints after an answer - that is not a line of the dialogue the item plays.
The quote had been written for a version of the dialogue that is not in the tree: D333's said
"the drop in one unit" where the clip says "average spend per visit", D336's said "could not
make out a face" where the clip says "the handwriting", D355 asked what a tsunami took in a
clip about a clinic promise.

The class is not the quote alone. Twelve of the thirty-five had a question the clip cannot
answer at all, and one had a wrong key: D314 asked who finished the archive request, the clip
answers "a clerk in the second office", and the key said "Her mother", which belongs to the
previous question.

Why nothing caught it: every earlier check read the item, or the dialogue, and never compared
the two. `scripts/key_grounded_scan.py` now resolves each listen item to its clip by name - a
row by the dialogue id it sits under in `src/listening.ts`, an exam item by its listenIndex,
the same rule `LevelExam.tsx` uses - and asks whether the reveal quote is a line of that clip.
All 1139 items are read; 57 level-paper items cannot be resolved that way and are printed as
unresolved rather than skipped. It runs in `scripts/instruments.py` as a candidate.

The rule for anyone writing a listen item: the quote must resolve to a line the learner hears,
and the key must be answerable from that clip alone. If the question no longer fits the
dialogue, rewrite the question; do not keep a good question against a clip that has moved.

## The exam's order changed on 30 December, on purpose

`buildItems` shuffled with `Math.random`, so every load dealt a different order. It is seeded
from the unit id now, which is what makes a saved exam position mean a saved question, and what
lets two learners comparing an exam sit the same one. The visible effect is that every unit's
exam order is different from the one learners saw before this date, once. It is not a regression
and re-seeding it to get the old order back is not possible: that order was never recorded.

## A lesson record is not stale because its level has not loaded yet

A level's vocabulary is fetched on demand, so at boot only the learner's own level is in the bank.
`migrateLessons()` decided staleness against the lessons `buildLessons()` could build *at that
moment*, so on a reload every record for an unloaded level looked stale, and the next save wrote
the loss down: C1 unit 5's five finished nodes vanished from the count while their rows still read
done. `unitsWithWords()` now answers which units are readable, and a record for any other unit is
kept untouched.

## A unit that teaches no grammar can still be tested on a construction it never presents

C1 unit 6 has no grammar row at all - `src/data/c1u6grammar.ts` exists and holds nothing - and its
exam is the stored file: five word items, two pattern items, three listen items, ten in all. The
two pattern items (6 and 7) ask about phrasal-verb object placement: «The schedule expects two
extra nights and has room for them» and «A letter in March would have prevented the problem».
Nothing in the unit presents that construction: not the grammar file, not the unit's 43 word
records, not its three dialogues.

So the item's tag was not the problem and the grammar scan was looking in the wrong place. What is
missing is a per-unit presentation index - what a unit presents and where - joined against what its
exam tests, whatever the item is tagged.

CORRECTION, 30 December, after building that index. The sentence above - «Nothing in the unit
presents that construction» - is wrong. C1U6 carries two phrases, and they are exactly the two
constructions its pattern items ask about: «The plan allows for one delay and not two.» (allow for)
and «A letter in March would have headed off the whole problem.» (head off). What the unit does not
carry is a grammar row, so it shows the construction in a phrase and never explains where the object
goes. The exam asks the learner to choose between two placements of a pattern he has met as a
sentence and never as a rule. That is a presentation-depth fault, not a missing construction, and
`scripts/presentation_scan.py` counts the latter and not the former.

## A locked unit's rows used to open

The «كلمات الوحدة» row had no gate at all and the grammar rows started open, because stepGate
begins with `above = true`. Only the lesson circles were properly shut. Every step row now carries
the unit gate: disabled while the unit is not open, unless that row is already done.

## A gap-fill item whose key cannot stand in its own blank

C1 unit 7's exam item 1 read «Nobody has priced the ___ of a second delay, and the board has not
asked» and keyed «decisive», so the app marked the learner wrong and then showed him its own key
turning the sentence into «Nobody has priced the decisive of a second delay». The blank follows
«the» and is followed by «of», where only a noun stands; all four options - interim, balanced,
decisive, hostile - are adjectives, so no answer was winnable. The item now reads «The ruling was
___: the board settled the matter in one meeting and left no room to appeal», where all four fit
grammatically and only «decisive» fits the sense the `why` line gives.

`scripts/gapfill_pos_scan.py` reads every gap-fill item in the tree - 994 of them: 706 stored exam
items, 260 grammar exercises, 28 quiz items - and asks whether the keyed word can stand in the
blank, from the words on either side and the word bank's own `pos` field. It reports 255 slots it
can judge, 5 keyed words its tags reject, and 1 where no option fits. Four of the five are correct
English whose bank tag is incomplete - «on the left of the street», «the yield was down», «the
warm-up at the start», «to the mainstream», «the bereaved were taken» - so the tree holds one
defect of this class, not forty: this was a rewrite that put an adjective into a sentence written
for a noun, not a builder that does it everywhere.

The scan cannot see a slot whose requirement comes from further away than the neighbouring words,
and it cannot tell a typo from a builder fault; it says so in its own header.

## What the gap-fill scan actually told us

One item, not a builder bug. 994 gap-fill items in the tree, 248 slots the scan can judge from the
words on either side, and exactly one item whose key could not stand in its blank: C1 unit 7's
item 1. Four more were flagged first and each turned out to be the exam asking for a part of
speech the unit never teaches, not the word bank being wrong - U8's «left» (unit teaches «Turn
left», item asked for the noun), B2U17's «yield» (verb taught, noun asked), B2U31's «warm up»
(verb taught, noun asked). Those three items are rewritten to the sense the unit presents, the
way C1U7's was. C1U23's «mainstream» is the one genuine tag error: its gloss is «التيار السائد», a
noun phrase, and its tag said adjective; the tag now says noun.

So this was a typo a learner found, invisible to every machine check until now: nothing in the
gate read a blank and the word on either side of it. `tests/gapfill_pos_test.py` now does, on
every commit, with no list of accepted faults.

A tag is not invisible: `pos` is rendered on the word card (Dictionary, Screens, Topics) and it
picks the distractor pool (types.ts, Learn.tsx). Retagging a word to silence a check would have
changed what the learner reads and which words come up as wrong options - which is why the three
items were rewritten instead.

## A word-order item that accepts one correct order and rejects another

C1 unit 11's lesson 2, item 3 asks for «One faction in the party briefs one paper only». A learner
built «One faction in the party briefs only one paper.» and was marked wrong. Both are correct
English and mean the same thing. An accepted-alternatives list only covers the items someone
remembered to give one to, so the class has to be found rather than waited for:
`scripts/order_alternatives_scan.py` reads all 1153 word-order items in the tree and flags the ones
carrying a chip English lets float.

Counted before fixing: 13 candidates under the rules that can be trusted - a quantifier as the last
word (2), an adverb opening the sentence (8), an adverb closing it (3). Reading them, about half
take a second order cleanly and five are sentence adverbs («Admittedly», «Alternatively»,
«Fortunately», «Presumably», «Roughly») whose move changes the register more than the meaning.
Five items now name their alternative in `ex_en_alt`, which is the shape the builder already reads:
A2U7 («Suddenly the lights went off» / «The lights went off suddenly»), B2U34, C1U11, C1U18, C2U14.
Naming beats rewriting: a rewrite removes the evidence that another order was correct, an
alternative keeps the lesson.

A false rejection teaches a learner that correct English was wrong, which is the one thing a
language app must never do - and it costs more than the mark: the wrong answer adds a retry item, so
the counter moves and the score card reads «٦ من ٧ صح من أول محاولة» for a row where he made no
mistake.

**The class is generated, not authored.** 1065 of the 1153 items come from the lesson builder, which
turns a word record's `ex_en` into chips. To name a second order by itself the builder would have to
know, for every chip, its part of speech AND which positions English allows for that part of speech
in that sentence - a quantifier's scope, a sentence adverb's mobility, a phrasal verb's
separability. It has none of that, and the word bank's `pos` is a single tag for a word that often
has two uses. So the honest limit is: the builder cannot get this right, and a human reads the
generated set. The scan is what makes that reading finite.

**Left as a reading list, not a queue:** 43 further candidates come from a particle rule (verb +
particle + determiner, the «wrote off the debt» / «wrote the debt off» shape). After two
tightenings it still cannot tell a phrasal verb whose particle moves from a prepositional verb whose
particle does not («fall out over the rota», «back down on the penalty»). Those 43 are read before
anything is decided about them.

## The C1U6 shape is common: 38 units present the phrase and never state the rule

Built from the presentation index: 124 units have pattern items in their exam, and 38 of them have
phrases and no grammar row at all - B2 10, C1 16, C2 12. C1U6 is not an outlier; it is the shape of
a third of the book above B1. Each of those units shows a construction inside a phrase, asks the
learner to choose between two orders of it, and never states the rule that decides.

These are the same 38 empty-grammar units Ahmed ruled on twice: on 24 December, when the grammar
moves left 43 of 125 units without a grammar screen and he took that over the alternative, and again
on 30 December, when he was asked directly whether every unit should carry grammar and said leave
them as they are and carry on.

So this is a DELIBERATE GAP, and it is written down so nobody "fixes" it. The 38 - B2 10, C1 16, C2
12 - present a construction inside a phrase and test it by choosing between two orders of it, without
ever stating the rule. One line in each grammar row would close it, and nothing else in the tree
would have to move, if he ever changes his mind. A known and priced gap is worth more than a silent
one.

## The particle rule, after reading all 43

The 43 particle candidates were read. About a dozen were prepositions a verb selects - «presides over
the meeting», «came through the surgery», «work through the sequence», «fall out over the rota» -
whose object cannot move at all, and the rule was catching them because over, through, around and
along were in the particle list. A further group already had its object before the particle with a
second object after it («cut twenty minutes off the delivery»). Both are now excluded: the particle
list is up, off, out, down, away, back, and the word before the particle has to be tagged as a verb.
What is left is 7 items, and all 7 are genuine: «Make up the list» / «Make the list up», «Weigh up
the two accounts», «Leave out the story», «Chase up the answer», «play down a delay», «give up the
second launch», «live down the week».

That 7 is a floor, not a count of the class: the rule needs the bank to tag the word before the
particle as a verb, and an inflected form the bank does not hold («switches», «ironed», «clawed»)
fails that test. So the class is larger than 7 and this rule is not the instrument that will count
it - it is the instrument that proves the shape exists.

## Where the Arabic models an order the app rejects

C1 unit 12's lesson 4, item 3: «بقي اسمان في الملف عن غير قصد». The accepted English was «Two names
were accidentally left in the file.»; a learner built «Two names were left in the file
accidentally.» and was marked wrong. The Arabic puts the adverbial at the end, so the learner who
read the prompt and followed it was punished for reading carefully. That is worse than a coin flip:
a coin flip is not the app's fault.

The item now accepts both orders. The rule was widened with it: an adverb of manner or a time
adverbial can close an English clause as naturally as it can sit inside it, and the Arabic prompt
will often model the closing position.

The widened rule is not yet trustworthy, and this is why: of 29 items it flags, about six are real -
«patiently explained it» / «explained it patiently», «accidentally left» / «left accidentally»,
«readily agreed» / «agreed readily», «continually changed» / «changed continually», «answered
repeatedly» / «asked repeatedly». The rest are adverbs that modify the word beside them and cannot
move at all («considerably larger», «purely emotional», «newly created», «utterly faithful»), or -ly
words that are adjectives («elderly audience»). The discriminator needed is whether the adverb
modifies the VERB, and that needs a verb tag on participles, which the bank does not reliably give:
it tags «left» as a direction, not a verb.

## The presentation index, with numbers that hold

1519 exam items, joined to what each unit presents:

  word      689 items - 4 whose word no unit teaches, 16 whose word belongs to ANOTHER unit
            (C2U5's exam asks «ostensible» and «accumulation», both C2U1's, and «purports», which is
            in no unit at all)
  grammar   210 items - 0 testing a point their unit does not have, and 148 carrying NO point id at
            all, so nothing can join them to a presentation. Unmapped is not mismatched and the
            scan says which.
  pattern   248 items - 33 whose keyed sentence shares no two-word run with anything the unit says,
            all but two of them full sentences; 9 more borrow another unit's phrase, which the
            builder is allowed to do.
  listen    372 items - 0 whose recording is not the unit's own.

Two rules had to be fixed before those numbers meant anything. The full stop-word list ate «did you»
and «see the», which are the words two sentences about the same moment share, and reported 49
pattern gaps where there are 33. And the word check now names the unit a borrowed word belongs to
rather than lumping it with a word no unit teaches.

## The reuse check was blind to the items the builder makes

C1 unit 12's exam item 7 asked «Which sentence is correct?» with C1G37's own practice sentence as the
key and its three distractors beside it. No stored exam file contains that item: balanceGrammar()
(src/UnitExam.tsx) replaces a repeated grammar item with a point's own exercise - prompt, options,
answer and why - at run time, so the item exists only in the built exam. exam_reuse_test compares the
STORED files against the unit's practice and passed, 188 findings all in its backlog.

Widened to the built items: 62 grammar items in built exams carry a point id, and 25 of them are a
practice exercise copied whole, in 17 units. The 25 are recorded in docs/generated-reuse-backlog.tsv,
which may only shrink, the same rule the stored-file check uses.

This paragraph used to say all 25 "could have been avoided by choosing a different exercise". That was
wrong, and the wrong reading matters: the grammar row shows every exercise of a point (GrammarRun.tsx:68),
so the learner has answered them all before the exam exists. Choosing another exercise changes which
practised sentence comes back, not whether one does, and the count would stay at 25 while looking fixed.

Closing it properly means a typed production item, and the exam screen cannot draw one: UnitExam.tsx:846
draws `it.options.map(...)` and nothing else, so a 'say' exercise has nothing to render. The row that
marks typed answers is GrammarRun.tsx (sayMatches over normAnswer), and the exam is not that row.
Decided 30 December: all 25 stay in the backlog under the may-only-shrink rule, and no typed-answer path
is added to the unit exam. The note stays here so nobody "fixes" the 25 by switching to another
option-bearing exercise.

The generator was the instruction of 30 December - stop three exam items testing one point - so this
is a fault of that instruction's implementation, not of the authoring. A composition rule that fills
a slot with whatever the point has to hand will always reach for the exercise the learner just did.

## The distractor scan is a reading list, and its founding example is a trap

distractor_grounded_scan reports a wrong option when one line of the clip carries every content word
of it. Over the 1286 listen items the tree now exposes - the earlier version read 1139, missing the
148 items written across several lines and src/data/core.ts's 44 dialogues - it reports 95 rows and
drops 21 more because the carrying line belongs to the other speaker, which is the trap of a
two-voice item rather than a fault.

What it is worth: the first 102 rows were read by hand and one led to a real fix, D349, keyed to «The
cause column.» while its own reveal quote says "Both." That is one in forty. Most of the rest are the
line naming the distractor in order to deny it ("the council decides now, not the tribe") or to
assign it to something else ("the first casualty was the schedule, and the second was trust").

Its founding example is not a fault either. The header used to give A2 U4 - one speaker says he is
from Italy and works in Milan, and the item asks where he is from - as two defensible answers. The
comment beside that item in src/listening.ts says Milan is there on purpose: "Milan stays, because it
is the trap." The asked-overlap gate drops the row anyway, and --plant prints both that and the B1 U1
trap it now drops for the right reason.

So: a report, never a gate. The class it wants to catch - a distractor the clip really does support -
needs a comparison of meaning between the option and the line, and the tree cannot make one. The
honest entry is that sentence, not a weaker rule pretending to cover it.

## An item can disagree with its own explanation, and three rules failed to see it

D349's listen item asked which column a standard goes in and was keyed to «The cause column.», while
its own reveal quote - the line the app shows after an answer - reads "Both. A standard that assumes
half the load is a cause." The clip says "Both." and the quote repeats it; the key was neither. Found
on 30 December while reading the distractor scan's rows, not by any check. Fixed: the item is keyed to
"Both columns at once." (option 2).

The clip test passed it. key_grounded_scan asks whether the key's words are somewhere in the dialogue
and whether the quote is a line of it - both true here, because the word 'cause' is in the sentence.
Nothing compared the key to the reason given for it.

Three rules were tried on all 1139 listen items and none of them is worth landing:

  - "the reveal quote leaves out a word of the key" reports 652 items, and it names D349 only because
    it names a third of the tree. Paraphrase is normal and is most of those rows.
  - "the quote carries a different option whole" reports 2, both good items, and does NOT report D349:
    the quote never says "column", so no option is carried whole.
  - "the key is missing a stem that names another option" reports 232, because three-letter stems make
    office/off and one/one collide across options.

And the one thing all three share: they report D349 the same way with the fault and with the fix,
because the fix's key («Both columns at once.») is also a key whose words the quote never says. An
instrument that cannot tell the fault from its repair is not an instrument. Seeing this class needs a
comparison of meaning between the key and the quote, which the tree cannot do - the same wall the
likewise distractor hit.

## The review's draw, and why 54 units got a one-item review

GrammarReturn.tsx used to pool every grammar point of every unit before the current one and draw two at
random - uniform across the whole tree, which is mostly A1, A2 and B1. Measured over the 123 units that
had an earlier pool: 98 units where BOTH drawn points were expected to come from a level two or more
below their own, 107 where at least one was, mean 1.14 of 2; C1 units drew 63-74% of their review from
two or more levels down and C2 units 80-86%. A C1 learner being asked «there is / there are» is not
reviewing anything.

The pool is now ranked: the unit's own level first, then one level below, and two or more only when the
nearer tiers cannot fill the plan. Within a tier the nearest units come first, and the draw never takes
the current unit or anything after it. Re-measured over the same units with 300 draws each: 0 units where
both points come from two or more levels down, 0 where at least one does, and the C1 and C2 far-shares are
0.000 - every level has enough points one level below, so the far tiers are never reached.

The SIZE was wrong too, and the cause was not thin content. 54 units drew a one-item review, 20 drew two
and 50 drew three, where the plan is three. The pool was not short: buildItems deduped its items by
QUESTION TEXT, and most grammar exercises are titled «Which sentence is correct?» - so the second exercise
of a point counted as a duplicate of the first and was dropped. C1 unit 12's review held one item while its
point held three.

The dedupe is now on the options, not the prompt. The plan also draws FIVE points for three items, so a
point that yields one usable exercise cannot leave the row short; the current unit stays the fallback only
for A1's first, which has nothing before it. Measured over all 124 units with 300 draws each: every unit
draws exactly three items (mean 3.00, histogram {3: 124}), and the far share stays 0.000. The gate has run
review_pool_test since 27 December and it failed the first version of the five-slot change - the pool fell
back to the unit's own points when only two earlier points existed - which is why the fallback is stated
once and tested rather than assumed. A unit that genuinely has one point with usable exercises keeps a
short row: that is a content gap to name, not to pad.

## A vocabulary item can offer a synonym of its own key as a distractor

«اختر المعنى likewise» offered «أيضًا / كذلك / أكثر / حرفيًا» and keyed «كذلك». Likewise means "also,
in addition" as well as "in the same way", and «أيضًا» is the ordinary Arabic for "also" - so two of
the four options are correct and nothing in the prompt separates them. A learner who knows the word
can still lose the item, and a wrong answer adds a retry, so the score card then reads as if he had
made a mistake.

What the tree can answer by itself: every word record carries an English `sense` and an Arabic gloss,
so exact collisions are computable. Of 2022 word records, 7 senses are shared by two or more words
(14 records) and 21 Arabic glosses are shared by two or more. The likewise case is neither: «كذلك» and
«أيضًا» are different glosses with the same meaning, which no count over the tree can see.

What it cannot: near-synonymy. `scripts/synonym_distractor_scan.py` is now the closest the tree can
come - it names every vocabulary item whose distractor is a word whose English `sense` shares two or
more content words with the key's sense. That is 31 items of 4612, and it is a READING LIST, not a
gate line: some are genuine near-synonyms («shut down» / «turn off», «praise» / «tribute») and some
are not («accuracy» / «credibility», «anxious» / «confident»), and every line has to be read.

It cannot see the likewise case at all, and that is the honest limit: «كذلك» and «أيضًا» are different
glosses for the same meaning, and no comparison over the tree's own data finds two different strings
that mean one thing. Catching that class needs an Arabic synonym resource the tree does not hold. The
same shape as the word-order tag problem: the data holds one tag where the language holds two.
## A listening item can play a clip other than the one its prompt names

C1 unit 16's second and third listening items carried `listenIndex` 1 and 2 while
their prompts asked about Listening 2 and Listening 3. The app plays
`texts[listenIndex - 1]` (src/UnitExam.tsx), so both played the wrong clip: the
learner heard the first dialogue and was asked about the second, then heard the
second and was asked about the third. The keys and the reasons were right - they
belong to the clips the prompts name - which is why nothing else caught it.

`tests/listen_index_test.py` is the gate: it reads every listen item whose prompt
names its listening text and fails when the number and the index disagree.

What that gate cannot do, and it is the whole point of this entry: it resolves the
clip the way the app resolves it, so it proves the data agrees with the app's
lookup rule. It cannot prove the app plays the clip the prompt names - an item with
an `audioId` is not checked at all, and two items can agree on their number and
both still be about the wrong clip. Proving playback needs the request the app
actually makes, captured from the running page, not the data read against itself.
