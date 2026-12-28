// The 13-item unit exam for B1 U1 (المضارع التام: الخبرة): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. The shape the build requires of every unit paper, and no
// new audio: each listening item points at one of the unit's three texts by its
// place in the unit, D69, D70 and D71.
//
// Patterns: P9 (have you + participle + yet?) and P7 (I have + participle + since + point
// in time). Two different targets, yet and since, because a unit's two pattern items must
// not test the same word.
// THE REASON, WRITTEN DOWN: pattern_target_test requires the item's target to appear in
// every option, and exam_reuse_test forbids an option that shares six consecutive words
// with the pattern box's line. For P10 the target is the frame itself, so every option
// must carry the frame and every option then overlaps the box's line - the two rules
// cannot both hold for this frame. One of them has to change its mind about pattern items,
// and that should be decided by what the reuse rule is for, not by which paper needs it
// green. Route 2 (exempting the frame across the whole option set) was tried on 28
// December 2026 and reverted: it forgave recorded findings in C2U5, C2U6 and C2U18.
// P10, the frame that is new at B1, is NOT examined by this paper, and that is a recorded
// gap rather than an oversight: every sentence that carries the frame shares six words in
// order with the pattern box's own line ("It is the first time I have ..."), and
// exam_reuse_test fails an item that does. A variant written as "this is the first time I
// have flown" still shares "is the first time I have", so it fails too. Restoring P10 needs
// an item whose options do not borrow the frame, or an exception argued for this frame.
// The unit carries two grammar points, so the three grammar items take B1G2 twice
// (for and since; just, already and yet) and B1G1 once (the present perfect against
// the past simple). Nothing here repeats the B1 level paper's own B1U1 items, which
// ask the card achievement, the auxiliary have, since with a year, and the never
// frame: this paper leaves all four to the level and samples different things.
//
// Word items sit 2 from section 1, 2 from section 2 and 1 from section 3, and none
// of their prompts restates the card's own example sentence.
export const B1U1_EXAM = [
{
    "kind": "word",
    "en": true,
    "covers": "B1U1-2 disappointed",
    "prompt": "She was ___ with her exam result, so she stopped talking about it.",
    "options": [
        "delighted",
        "disappointed",
        "proud",
        "satisfied"
    ],
    "answer": 1,
    "why": "Disappointed is unhappy because something turned out worse than hoped. Delighted, proud and satisfied are the feelings of a result that went well, which is why she would not have gone quiet about it."
},
{
    "kind": "word",
    "en": true,
    "covers": "B1U1-5 relieved",
    "prompt": "I was ___ when I heard the exam was cancelled; I had not studied at all.",
    "options": [
        "relieved",
        "embarrassed",
        "jealous",
        "curious"
    ],
    "answer": 0,
    "why": "Relieved is the feeling when a worry is gone. Embarrassed is shame in front of people, jealous is wanting what someone else has, and curious is wanting to know."
},
{
    "kind": "word",
    "en": true,
    "covers": "B1U1-21 opportunity",
    "prompt": "The manager gave me the ___ to run the new project.",
    "options": [
        "journey",
        "opportunity",
        "prize",
        "luck"
    ],
    "answer": 1,
    "why": "An opportunity is a chance to do something. A journey is travel from one place to another, a prize is what a winner is given, and luck is what happens by chance."
},
{
    "kind": "word",
    "en": true,
    "covers": "B1U1-23 challenge",
    "prompt": "Speaking in front of two hundred people was a real ___ for me.",
    "options": [
        "challenge",
        "success",
        "memory",
        "luck"
    ],
    "answer": 0,
    "why": "A challenge is a thing that is difficult and tests you. A success is the result when it goes well, a memory is what you keep afterwards, and luck is chance."
},
{
    "kind": "word",
    "en": true,
    "covers": "B1U1-34 occasion",
    "prompt": "A wedding is the only ___ when the whole family eats together.",
    "options": [
        "moment",
        "occasion",
        "ages",
        "result"
    ],
    "answer": 1,
    "why": "An occasion is an event with a reason behind it. A moment is a point in time, ages is a very long time, and a result is what comes out of something."
},
{
    "kind": "grammar",
    "en": true,
    "covers": "B1G2 for and since",
    "prompt": "Which sentence is correct?",
    "options": [
        "I have known him for six years.",
        "I have known him since six years.",
        "I know him since six years.",
        "I have known him for 2019."
    ],
    "answer": 0,
    "why": "For takes a length of time and since takes the point it started. Six years is a length, so it takes for; since six years treats a length as a starting point, the present simple cannot carry since, and for 2019 puts a year after the wrong word."
},
{
    "kind": "grammar",
    "en": true,
    "covers": "B1G2 just, already and yet",
    "prompt": "Which sentence is correct?",
    "options": [
        "I just have finished my homework.",
        "I have finished just my homework.",
        "I have just finished my homework.",
        "I have finished my homework just."
    ],
    "answer": 2,
    "why": "Just sits between have and the past participle: have just finished. The other three put it before have, between the verb and its object, or after the whole sentence."
},
{
    "kind": "grammar",
    "en": true,
    "covers": "B1G1 the present perfect and the past simple",
    "prompt": "Which sentence is correct?",
    "options": [
        "I have seen that film last week.",
        "I saw that film last week.",
        "I have saw that film last week.",
        "I see that film last week."
    ],
    "answer": 1,
    "why": "A finished time like last week takes the past simple. The present perfect cannot sit beside a named finished time, have saw puts the wrong form after have, and the present simple cannot describe last week."
},
{
    "kind": "pattern",
    "en": true,
    "covers": "B1U1-P9 Have you + past participle + yet?",
    "target": "yet",
    "prompt": "You want to know whether your sister has eaten. What do you say?",
    "options": [
        "Have you eaten yet?",
        "Did you ate yet?",
        "Have you eat yet?",
        "Are you eaten yet?"
    ],
    "answer": 0,
    "why": "The question about something expected by now is have plus the past participle plus yet: have you eaten yet. Did takes the plain form, have needs the participle, and be cannot carry the perfect."
},
{
    "kind": "pattern",
    "en": true,
    "covers": "B1U1-P7 I have + past participle + since + point in time",
    "target": "since",
    "prompt": "You started this job in 2021 and you still have it. What do you say?",
    "options": [
        "I have worked here since 2021.",
        "I work here since 2021.",
        "I have worked here for 2021.",
        "I am working here since 2021."
    ],
    "answer": 0,
    "why": "A start that runs up to now takes have plus the past participle and since: I have worked here since 2021. The present simple and the present continuous cannot carry since, and for would put a length of time where a starting point belongs."
},
{
    "kind": "listen",
    "en": true,
    "listenIndex": 1,
    "covers": "D69, line 4 (I failed)",
    "prompt": "In Listening 1, how did the second speaker's test go?",
    "options": [
        "He passed it.",
        "He failed it.",
        "He missed it.",
        "He has not sat it yet."
    ],
    "answer": 1,
    "why": "\"I failed. I had bad luck with the last two questions.\" Passing belongs to the first speaker, who says \"I passed\", and nothing in the text says the test was missed or not yet sat."
},
{
    "kind": "listen",
    "en": true,
    "listenIndex": 2,
    "covers": "D70, line 4 (twelve years ago)",
    "prompt": "In Listening 2, when did the speaker move to this city?",
    "options": [
        "Twelve years ago.",
        "In 2019.",
        "Two years ago.",
        "Last year."
    ],
    "answer": 0,
    "why": "\"I moved here twelve years ago. Before that I lived in the south.\" 2019 is when he started at the shop, and the other two times are not in the text."
},
{
    "kind": "listen",
    "en": true,
    "listenIndex": 3,
    "covers": "D71, line 4 (this is the first time)",
    "prompt": "In Listening 3, what has the speaker just won?",
    "options": [
        "A new job.",
        "A place on a course.",
        "A competition entry.",
        "A prize."
    ],
    "answer": 3,
    "why": "\"Have you won a prize before?\" \"Never. This is the first time.\" The competition is mentioned only as something he will try again, and no job or course place is offered."
}
];
