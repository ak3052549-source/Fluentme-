// The 13-item unit exam for B1 U2 (العادات القديمة: used to): 5 vocabulary,
// 3 grammar, 2 pattern, 3 listening. The shape the build requires of every unit
// paper, and no new audio: each listening item points at one of the unit's three
// texts by its place in the unit, D72, D73 and D74.
//
// Every vocabulary prompt is a new sentence rather than a copy of a card, a
// drill or a dialogue line, and each asks a sense one of the unit's own cards
// teaches. No key is the longest option, and the keys are spread across the four
// positions.
//
// Patterns: B1U2-P4 (there used to be + noun) and B1U2-P3 (did you use to + base
// verb). Two different targets, because a unit's two pattern items must not test
// the same word.
export const B1U2_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "B1U2-8 usually",
        "prompt": "On weekdays I ___ leave at seven, but on Fridays I leave at nine.",
        "options": [
            "rarely",
            "usually",
            "daily",
            "regularly"
        ],
        "answer": 1,
        "why": "Usually is what happens on most days, which is why the sentence contrasts it with Fridays. Rarely would make the two halves contradict, daily would leave no exception, and regularly says the times repeat rather than which ones."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U2-11 mess",
        "prompt": "The kitchen was a ___ after the party, so we cleaned all morning.",
        "options": [
            "custom",
            "alarm",
            "mess",
            "salary"
        ],
        "answer": 2,
        "why": "A mess is what a room is in when it needs cleaning. A custom is a habit of a community, an alarm is what wakes you, and a salary is money you are paid."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U2-16 retire",
        "prompt": "He worked in the factory for forty years and will ___ next spring.",
        "options": [
            "earn",
            "share",
            "allow",
            "retire"
        ],
        "answer": 3,
        "why": "Retire is to stop working at the end of a career. Earn is to be paid, share is to give part of something, and allow is to let someone do something."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U2-23 save (against B1U2-24 waste)",
        "prompt": "I ___ fifty pounds a month so that I can buy a car next year.",
        "options": [
            "save",
            "waste",
            "own",
            "keep"
        ],
        "answer": 0,
        "why": "You save money you will need later, which is why the car is the reason. Waste is the opposite, own is to have something, and keep is to hold on to it rather than put it aside."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U2-34 rude",
        "prompt": "He never says please or thank you. That is ___.",
        "options": [
            "polite",
            "calm",
            "tidy",
            "rude"
        ],
        "answer": 3,
        "why": "Rude is the opposite of polite, and the sentence is describing bad manners. Calm is about temper and tidy is about a room."
    },
    {
        "kind": "grammar",
        "pointId": "B1G3",
        "en": true,
        "covers": "B1G3 used to for an old habit",
        "prompt": "She ___ like coffee when she was young, and she still does not.",
        "options": [
            "did not use to",
            "did not used to",
            "does not use to",
            "was not use to"
        ],
        "answer": 0,
        "why": "The negative of an old habit is did not use to plus the base verb. The second option doubles the past after did, the third puts the habit in the present, and the fourth is not a form English has."
    },
    {
        "kind": "grammar",
        "pointId": "B1G3",
        "en": true,
        "covers": "B1G4 used to against the past simple",
        "prompt": "There ___ two mills in this village until the river changed course.",
        "options": [
            "use to be",
            "used to being",
            "used to be",
            "was use to be"
        ],
        "answer": 2,
        "why": "Things that existed before and are gone now take there used to be. The second option is the question form, the third is the -ing form that follows a preposition, and the fourth mixes two forms."
    },
    {
        "kind": "grammar",
        "pointId": "B1G4",
        "en": true,
        "covers": "B1G24 the third conditional",
        "prompt": "If I ___ harder, I would have passed the exam.",
        "options": [
            "studied",
            "had studied",
            "have studied",
            "had study"
        ],
        "answer": 1,
        "why": "The third conditional pairs if with had plus the past participle and would have with another. Studied alone is the second conditional, have studied cannot follow if about the past, and had study is not a form English has."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U2-P4 There used to be + noun",
        "target": "used to be",
        "prompt": "A cinema stood on this street until 2010. What do you say about it now?",
        "options": [
            "There used to be a cinema on this street.",
            "There use to be a cinema on this street.",
            "There used to being a cinema on this street.",
            "There used to have a cinema on this street."
        ],
        "answer": 0,
        "why": "A thing that existed before and is gone now takes there used to be plus the noun. The second drops the d that used carries, the third puts the -ing form where the base verb belongs, and the fourth uses have where be is the verb."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U2-P3 Did you use to + base verb?",
        "target": "did you use to",
        "prompt": "You want to know whether your friend had a bicycle as a child. What do you ask?",
        "options": [
            "Did you used to ride a bicycle?",
            "Do you use to ride a bicycle?",
            "Did you use to riding a bicycle?",
            "Did you use to ride a bicycle?"
        ],
        "answer": 3,
        "why": "After did the form is use to plus the base verb: did you use to ride. Used to is the statement form, do cannot carry a past habit, and riding cannot follow use to."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D72, line 2 (my alarm rang at five)",
        "prompt": "In Listening 1, what did the neighbour's alarm do every morning?",
        "options": [
            "It rang at five.",
            "It rang at seven.",
            "It did not ring at all.",
            "It rang only on Sundays."
        ],
        "answer": 0,
        "why": "\"My alarm rang at five every morning.\" The other three times are not in the text, and nothing in it says the alarm stayed silent."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D73, line 8 (I worked in a shop and shared a room)",
        "prompt": "In Listening 2, what did the speaker do as a teenager?",
        "options": [
            "Studied at night and lived alone.",
            "A shop job and a shared room.",
            "Worked in a factory and swam regularly.",
            "Stayed at home and did not work."
        ],
        "answer": 1,
        "why": "\"I worked in a shop and shared a room with my brother.\" The factory and the swimming come earlier in the text, and the studying at night comes later, after the career had started."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D74, line 14 (I moved here for work)",
        "prompt": "In Listening 3, why did the second speaker move to the city?",
        "options": [
            "For the schools.",
            "To be near family.",
            "For work.",
            "Because the village was noisy."
        ],
        "answer": 2,
        "why": "\"But I moved here for work.\" The schools and the family are not mentioned, and the village is described as calm and quiet, not noisy."
    }
];
