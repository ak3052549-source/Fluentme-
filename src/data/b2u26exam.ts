// The 13-item unit exam for B2U26: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U26_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ keeps every ticket he has ever bought, in order.",
        "options": [
            "collector",
            "excursion",
            "committee",
            "dedication"
        ],
        "answer": 0,
        "why": "A collector keeps a set of one thing, and the tickets are the set."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ is the time when you are not working, and it is shorter than it looks.",
        "options": [
            "handicraft",
            "leisure",
            "participation",
            "choir"
        ],
        "answer": 1,
        "why": "Leisure is the time off, and the sentence is about the time, not the activity."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She spent a year learning the ___ of joining two pieces of wood.",
        "options": [
            "league",
            "outing",
            "craft",
            "fondness"
        ],
        "answer": 2,
        "why": "Craft is the skill of making something by hand, and the join is where it shows."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ argues about the kiln, and two of its members do the work.",
        "options": [
            "tournament",
            "recreation",
            "committee",
            "browse"
        ],
        "answer": 2,
        "why": "The committee is the small group that runs the club and argues about the kiln."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The club reports its ___ every month: how many came, not who won.",
        "options": [
            "preference",
            "excursion",
            "pottery",
            "participation"
        ],
        "answer": 3,
        "why": "Participation is taking part, counted rather than won."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Pottery asks for ___: the wheel does not care how you feel.",
        "options": [
            "dedication",
            "leisure",
            "choir",
            "browse"
        ],
        "answer": 0,
        "why": "Dedication is the effort you keep giving, which is what the wheel asks for."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "I would rather to stay in than go out.",
            "I would rather staying in than going out.",
            "I would rather stay in than go out.",
            "I would rather stay in than to go out."
        ],
        "answer": 2,
        "why": "would rather takes the bare infinitive, and than takes the bare infinitive too."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“I would rather you came on Saturday.” What does this mean?",
        "options": [
            "You came on Saturday, and I did not.",
            "You would rather come on Saturday than I would.",
            "I came on Saturday instead of you.",
            "I would prefer it if you came on Saturday."
        ],
        "answer": 3,
        "why": "would rather + subject + past is a preference about someone else's action."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence uses **wake up** correctly?",
        "options": [
            "The noise woke up me at four.",
            "The noise woke up at four me.",
            "The noise woke me up at four.",
            "The noise woke me at four up."
        ],
        "answer": 2,
        "why": "With a pronoun object, the pronoun goes between the verb and up: woke me up."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence needs no extra word with **wake up**?",
        "options": [
            "I woke up myself at six.",
            "I woke up at six and missed the bus.",
            "I woke up me at six.",
            "I woke at six up."
        ],
        "answer": 1,
        "why": "wake up is not reflexive here: I woke up at six, not I woke up myself."
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does Mariam say about the bowls that are not straight?",
        "options": [
            "She keeps them, and a collector would keep neither.",
            "She gives them to the society at the end of the year.",
            "The kiln broke them in the second firing of the week.",
            "She has no cupboard left in the workshop for them."
        ],
        "answer": 0,
        "why": "\"The straight ones are in the cupboard. These are the ones I keep, and a collector would keep neither.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does Tarek say about the first evening at the club?",
        "options": [
            "It costs thirty.",
            "It is free.",
            "It is on Wednesday.",
            "It is a tournament."
        ],
        "answer": 1,
        "why": "\"Thirty a year, and the first evening is free.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does Hana say browsing the market is?",
        "options": [
            "A plan with a list.",
            "The best part of Saturday.",
            "Walking with money.",
            "A way to avoid the barbecue."
        ],
        "answer": 2,
        "why": "\"You would rather walk with money than sit at home.\"",
        "listenIndex": 3
    }
];
