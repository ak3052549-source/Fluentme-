# FluentMe placement test | item bank v1, text for review

Four skills, three bands, four items per band, 48 scored items. A band passes at 3 of 4. The report shows the highest consecutive passed band per skill, and the start level is the lowest of the four results with the skill that drove it named.

**Built to extend to B2.** Bands are a list (`A1, A2, B1`), not a fixed three, and every item carries its band and skill as data. Adding B2 means adding four items per skill and one reading pair, with no change to the scoring shape.

**Where the vocabulary comes from.** Every vocabulary item names the headword and its CEFR-J v1.6 level in the item data, not on screen. The words are drawn from the A1, A2 and B1 lists rather than from our own banks, so a learner is placed on their level and not on the words we happen to teach. The four bands of the CEFR-J list used here are A1 1,164 rows, A2 1,411, B1 2,446, B2 2,778.

Reading uses the nine passages already in the app (`src/data/placementReading.ts`), which are kept out of the lesson content, so a learner who has done the units has not already read them.

## Vocabulary | 12 items

**V1 | A1 | source: bright (CEFR-J A1)**
The room is very ___ in the morning, because it has two big windows.
A. bright · B. dark · C. quiet · D. cold
Key: A

**V2 | A1 | source: clever (CEFR-J A1)**
She is very ___: she learns new things more quickly than the others.
A. tired · B. heavy · C. clever · D. late
Key: C

**V3 | A1 | source: climb (CEFR-J A1)**
The children like to ___ the tree at the end of the garden.
A. cook · B. climb · C. carry · D. count
Key: B

**V4 | A1 | source: closed (CEFR-J A1)**
The shop is ___ on Sundays, so we can't buy bread there.
A. closed · B. busy · C. cheap · D. open
Key: A

**V5 | A2 | source: awful (CEFR-J A2)**
The weather was ___: cold, wet and windy for the whole week.
A. narrow · B. ancient · C. awful · D. polite
Key: C

**V6 | A2 | source: bargain (CEFR-J A2)**
At that price, the coat was a ___: I paid half what it usually costs.
A. receipt · B. queue · C. bargain · D. luggage
Key: C

**V7 | A2 | source: alive (CEFR-J A2)**
The plant is still ___, even after two weeks without water.
A. alone · B. alive · C. awake · D. aloud
Key: B

**V8 | A2 | source: ancient (CEFR-J A2)**
The museum has ___ objects from Egypt, some of them four thousand years old.
A. ancient · B. generous · C. ordinary · D. narrow
Key: A

**V9 | B1 | source: accuse (CEFR-J B1)**
She ___ him of taking the money, but she had no proof.
A. admitted · B. accused · C. blamed · D. denied
Key: B

**V10 | B1 | source: accurate (CEFR-J B1)**
The report was ___: every figure matched the records exactly.
A. ordinary · B. stubborn · C. accurate · D. generous
Key: C

**V11 | B1 | source: ordinary (CEFR-J B1)**
It was an ___ day at work: nothing unusual happened at all.
A. ordinary · B. stubborn · C. ancient · D. narrow
Key: A

**V12 | B1 | source: stubborn (CEFR-J B1)**
He is too ___ to admit that he was wrong, even when everyone can see it.
A. generous · B. stubborn · C. ordinary · D. ancient
Key: B

## Grammar | 12 items

**G1 | A1 | present simple, third person | taught in: G6 in core.ts (A1, present simple)**
She ___ to work by bus every morning.
A. goes · B. go · C. going · D. gone
Key: A

**G2 | A1 | a / an | taught in: G3 in core.ts (A1, articles a/an/the)**
I need ___ umbrella, because it is raining.
A. a · B. the · C. an · D. some
Key: C

**G3 | A1 | there is / there are | taught in: A2G8**
There ___ two chairs in the room, and a small table.
A. be · B. is · C. was · D. are
Key: D

**G4 | A1 | prepositions of time | taught in: G9 in core.ts (A1, in/on/at); A2G11 and A2G12 cover movement**
We have English ___ Monday and Wednesday.
A. in · B. at · C. on · D. of
Key: C

**G5 | A2 | past simple, irregular | taught in: B1G3 and B1G4**
I ___ my keys yesterday, but I found them in the car.
A. losing · B. lost · C. have lost · D. lose
Key: B

**G6 | A2 | comparative adjectives | taught in: G43 in core.ts (A1, comparative adjectives)**
This bag is ___ than that one, and it holds more.
A. cheap · B. cheapest · C. cheaper · D. more cheap
Key: C

**G7 | A2 | going to for plans | taught in: A2G15**
We ___ visit my aunt next weekend; we have already bought the tickets.
A. are going to · B. will · C. go · D. went
Key: A

**G8 | A2 | present perfect with ever | taught in: B1G1**
Have you ever ___ to Alexandria?
A. go · B. been · C. being · D. went
Key: B

**G9 | B1 | present perfect with since | taught in: B1G2**
I ___ here since 2020, and I still like the work.
A. have worked · B. worked · C. am working · D. work
Key: A

**G10 | B1 | first conditional | taught in: B1G10**
If it ___ tomorrow, we will cancel the trip.
A. will rain · B. raining · C. rained · D. rains
Key: D

**G11 | B1 | passive, past simple | taught in: B1G13 and B1G14**
The letters ___ yesterday, before the office closed.
A. sent · B. are sending · C. have sent · D. were sent
Key: D

**G12 | B1 | relative clause, whose | taught in: B1G9 covers who, which and where; whose is not named there**
The man ___ car was stolen called the police.
A. whose · B. which · C. that · D. who
Key: A

## Listening | 12 items in 6 short scripts

Each script is recorded once and carries two questions. Six clips in total. The learner hears the clip twice at most; the questions are on screen while it plays the second time.

### L1 | A1 | At the door
**Woman:** Hello? Are you Ahmed's friend?
**Man:** Yes, I'm Omar. We study together.
**Woman:** Come in, please. He's in the kitchen.
**Man:** Thank you. Is that his bag by the door?
**Woman:** Yes, he forgets it every day.

**Q1 | A1.** Where is Ahmed?
A. At school · B. At the door · C. In the garden · D. In the kitchen
Key: D

**Q2 | A1.** What does Ahmed forget every day?
A. His bag · B. His keys · C. His phone · D. His book
Key: A

### L2 | A1 | At the bus stop
**Man:** Excuse me, does this bus go to the station?
**Woman:** It does, but not today. There is a problem with the road.
**Man:** So how do I get there?
**Woman:** Take the number 12 from the other side. It takes ten minutes.
**Man:** Thank you very much.

**Q3 | A1.** Why can't the man take this bus?
A. It is full. · B. It is late. · C. It goes to the airport. · D. There is a problem with the road.
Key: D

**Q4 | A1.** What does the woman tell him to do?
A. Wait for this bus · B. Take the number 12 from the other side · C. Take a taxi · D. Walk to the station
Key: B

### L3 | A2 | In a shop
**Customer:** I bought this shirt on Saturday, but it is too small.
**Assistant:** Do you have the receipt with you?
**Customer:** Yes, here it is. Can I change it for a larger size?
**Assistant:** We don't have a larger size in this colour, but we have it in blue.
**Customer:** Blue is fine. Thank you.

**Q5 | A2.** What is the customer's problem?
A. The shirt is too small. · B. The shirt is damaged. · C. He lost the receipt. · D. He paid too much.
Key: A

**Q6 | A2.** What will the assistant do?
A. Give the money back · B. Give him the larger size in blue · C. Order a larger size in the same colour · D. Repair the shirt
Key: B

### L4 | A2 | A phone call
**Sara:** Hello, this is Sara. I'm calling about tomorrow's meeting.
**Karim:** Oh, good. Is it still at nine?
**Sara:** That's why I'm calling. The room is being painted, so we are meeting at ten in the café downstairs.
**Karim:** Ten in the café. Do I need to bring the reports?
**Sara:** Yes, please, two copies.

**Q7 | A2.** What time is the meeting now?
A. Nine · B. Eleven · C. Twelve · D. Ten
Key: D

**Q8 | A2.** Why has the meeting moved?
A. The reports are not ready. · B. The café is quieter. · C. The room is being painted. · D. Karim is late.
Key: C

### L5 | B1 | At work
**Manager:** You asked to see me about the training course.
**Hala:** I did. I would like to do it, but it starts at eight, and I finish work at eight in the morning.
**Manager:** That is a problem. Could you move to the late shift for three weeks?
**Hala:** I could, if someone covers my early shift. I have already asked Dina, and she agreed.
**Manager:** Then send me her name in writing, and I will approve it.

**Q9 | B1.** Why can't Hala attend the course as it stands?
A. She is on holiday. · B. She has not been invited. · C. It costs too much. · D. It starts when her shift ends.
Key: D

**Q10 | B1.** What does the manager ask her to do?
A. Change to the late shift for a year · B. Find someone to pay for the course · C. Send Dina's name in writing · D. Ask Dina to take the course
Key: C

### L6 | B1 | A service call
**Technician:** I'm calling about the washing machine you reported on Monday.
**Resident:** Yes, it fills with water and then stops.
**Technician:** That sounds like the pump. We can come on Thursday between two and five.
**Resident:** Thursday is difficult. Is there anything earlier?
**Technician:** I have a cancellation tomorrow at eleven, if that helps.
**Resident:** That helps a lot. Please take it.

**Q11 | B1.** What is wrong with the washing machine?
A. It does not fill with water. · B. It makes a loud noise. · C. It fills and then stops. · D. The door does not open.
Key: C

**Q12 | B1.** Why does the resident accept tomorrow?
A. Thursday is too expensive. · B. She will be out on Thursday. · C. The technician cannot come on Thursday. · D. Thursday is difficult for her and tomorrow is earlier.
Key: D

## Reading | 12 items from the app's own nine passages

The six passages I drafted are withdrawn, and so are the three reserves I wrote. The app already had nine passages in `src/data/placementReading.ts` (R1 to R9) and nothing imported them, so reading uses those and no new prose is written.

| Band | Scored | Reserve |
| --- | --- | --- |
| A1 | R1, R2 | R3 |
| A2 | R4, R5 | R6 |
| B1 | R7, R8 | R9 |

Twelve scored items and three in reserve, which is one reserve per band, so a second form is possible without reusing scored text.

What the nine are: 63 to 125 words, a single scene, no names of real people or places, and no cultural references that need explaining. Each passage has two questions, and the split is fixed: the first is answered by a line in the text, the second asks for a reading between the lines. Every question carries a `why` that says where the answer sits, sometimes in Arabic.

Checked before use:

- **Originality.** The seven-word shingle test against every readable source passes on all nine. The beginner PDF could not be compared because it is a scan with no text layer, so for that one source this is a reading judgement, not a check.
- **Not in lesson content.** No file imports `placementReading.ts`, and the passages' own phrases appear nowhere else in `src/data`.
- **One findable, one inference.** True for all nine passages, by the `kind` field and by reading them.

One fault found and fixed: twelve of the eighteen answers were option A, and C and D never appeared. The options have been reordered so the key runs `DCCABABDBCBDADCAAD` (5/4/4/5), with no position three times in a row and no fixed cycle, and every key still points at the same correct answer text. The run-time shuffle hides the static order anyway; this is so a shuffled-off screen is not a gift.

## Scoring and reporting

Each skill is scored on its own: 4 items per band, a band passes at 3 of 4. The skill result is the highest band reached by consecutive passes, so a learner who fails A1 is reported as "starting at A1" and A1 is not shown as passed. The start level is the lowest of the four skill results, and the report names the skill that set it.

Two worked examples for the build:

- Vocabulary passes A1 and A2 and takes 2 of 4 at B1, so its result is A2. Grammar and listening the same. Reading passes A1 and takes 2 of 4 at A2, so its result is A1. Start level A1, driven by reading.
- Vocabulary, grammar and listening each pass through B1, reading passes A1 and A2 and fails B1 → start level A2, driven by reading.

The three reserve passages (R3, R6, R9) exist so a second form can be built without reusing scored text. They are not part of the 48 and are not scored in this version.

## What I need from you

**Six listening clips.** The scripts are L1 to L6 above, each with two speakers. Names I will install them under: `PL-L1.mp3` to `PL-L6.mp3`. The voices should be the same family as the unit clips so the test sounds like the app, and the speed should be natural, not slowed: this is a placement test, and a slowed clip measures the wrong thing. L1, L2 and L3 are short, about fifteen seconds each; L5 and L6 are the longest at about thirty.

**Nothing else.** The reading passages, the vocabulary and the grammar items are text only. No clip is needed for a reading question.

**Installed, 15 December.** `PL-L1` to `PL-L6` are in `src/assets/placement/`, two voices per script at natural speed, 16.48s to 27.12s. Every file's sha256 and byte size matches `docs/placement/clips/hashes.tsv`, and the per-line timings are beside them. The clips are bundled with the app, so a learner needs no network to sit the test.

## Two things to decide before the build

**Timing.** Forty-eight items in twelve to fifteen minutes is about fifteen seconds an item, and the B1 reading passages are around 125 words with two questions each. A learner reading at B1 speed will need closer to two minutes for a passage, which puts the honest total nearer eighteen minutes. I would rather tell you that now than have the first timed run show it: either accept eighteen, or drop one passage per band and run eight reading items instead of twelve.

**Vocabulary coverage.** The twelve items use CEFR-J words and the level is recorded per item, but I have not checked whether any of them are also taught in our own banks. If a word is taught in A1 and appears as an A1 item here, a learner who has done the unit may answer from memory rather than from level. Say whether you want those twelve checked against the 1,232-row inventory and replaced where they collide.
