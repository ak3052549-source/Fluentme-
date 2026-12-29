// The 13-item unit exam for B2U30: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U30_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ promises a new playground by summer and has no address.",
        "options": [
            "scheme",
            "voter",
            "objection",
            "march"
        ],
        "answer": 0,
        "why": "A scheme is the plan with money and dates attached, and no address."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ gave the go-ahead for the flats but not for the shop below them.",
        "options": [
            "Construction",
            "Consensus",
            "Planning",
            "The rate"
        ],
        "answer": 2,
        "why": "Planning is the office that decides what may be built where, and it approved one and not the other."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Only half the members returned their ___.",
        "options": [
            "motion",
            "ballot",
            "debate",
            "district"
        ],
        "answer": 1,
        "why": "The ballot is the paper with the question and the two boxes."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A small ___ voted against the plan, and their names were recorded.",
        "options": [
            "majority",
            "candidate",
            "speaker"
        ,
            "minority"],
        "answer": 3,
        "why": "The minority is the smaller number, less than half."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The council noted every ___ in the minutes, including mine.",
        "options": [
            "rate",
            "rally",
            "objection",
            "facility"
        ],
        "answer": 2,
        "why": "An objection is the specific reason a person says no."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Every household pays the ___ whether it uses the service or not.",
        "options": [
            "rate",
            "litter",
            "rubbish",
            "playground"
        ],
        "answer": 0,
        "why": "The rate is the money a household pays the city each year."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses whereas correctly?",
        "options": [
            "The council wants the car park, whereas wants the trees and the seats.",
            "The council wants the car park, whereas the residents wants the trees.",
            "The council wants the car park whereas it wants the trees as well."
        ,
            "The council wants the car park, whereas the residents want the trees."],
        "answer": 3,
        "why": "Whereas joins two complete clauses, with a comma before it."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence compares two costs correctly?",
        "options": [
            "The scheme costs forty thousand, whereas costs nine in total.",
            "The scheme costs forty thousand, whereas the alternative costs nine.",
            "Whereas the scheme costs forty thousand, and the rest is nine.",
            "The scheme costs forty thousand whereas the alternative costing nine."
        ],
        "answer": 1,
        "why": "Whereas compares two costs, and both halves are full clauses."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "She said it publicly at the meeting and lost two customers the same week. Which sentence says this?",
        "options": [
            "She spoke out against the plan.",
            "She spoke out the plan.",
            "She spoke out to the plan.",
            "She spoke the plan out against."
        ],
        "answer": 0,
        "why": "Speak out takes against before what you oppose.",
        "target": "speak out"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Forty people said they would come and nine came. Which sentence says this?",
        "options": [
            "Nine people turned up it on the night.",
            "Nine people turned the evening up.",
            "Nine people turned up on the night.",
            "Nine people turned up the evening."
        ],
        "answer": 2,
        "why": "Turn up takes no object when it means arrive: the people are the subject.",
        "target": "turn up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, how many people came to the meeting?",
        "options": [
            "Forty.",
            "Nine.",
            "Four hundred.",
            "Two hundred."
        ],
        "answer": 1,
        "why": "\"Four hundred households, and nine of them turned up.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what happens to a spoiled paper?",
        "options": [
            "It is thrown away.",
            "It goes into the second box.",
            "It is checked by the printer."
        ,
            "It is counted."],
        "answer": 3,
        "why": "\"It counts as a spoiled paper, and a spoiled paper is counted.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what is the woman's objection to the motion?",
        "options": [
            "The money is not enough.",
            "The district does not need a facility.",
            "It does not name what the facility is.",
            "The clerk costs too much."
        ],
        "answer": 2,
        "why": "\"This one says the district gets a facility. It does not say which.\"",
        "listenIndex": 3
    }
];
