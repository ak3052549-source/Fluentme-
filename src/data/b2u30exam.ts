// The 13-item unit exam for B2U30: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U30_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ has a budget, a deadline and no address.",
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
        "prompt": "___ refused the building and approved the car park beside it.",
        "options": [
            "Planning",
            "Construction",
            "Consensus",
            "The rate"
        ],
        "answer": 0,
        "why": "Planning is the office that decides what may be built where."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ has one question and two boxes, and the second box is smaller.",
        "options": [
            "ballot",
            "motion",
            "debate",
            "district"
        ],
        "answer": 0,
        "why": "The ballot is the paper with the question and the two boxes."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ asked for the minutes in writing, and the other eleven refused to sign them.",
        "options": [
            "minority",
            "majority",
            "candidate",
            "speaker"
        ],
        "answer": 0,
        "why": "The minority is less than half, and it is the side that asks for the minutes."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ was about the trees, and the answer was about the parking.",
        "options": [
            "objection",
            "rate",
            "rally",
            "facility"
        ],
        "answer": 0,
        "why": "An objection is the specific reason a person says no."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ went up by three per cent and the bins went out every other week.",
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
            "The council wants the car park, whereas the residents want the trees.",
            "The council wants the car park whereas it wants the trees as well."
        ],
        "answer": 2,
        "why": "whereas joins two complete clauses, with a comma before it."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence compares two costs correctly?",
        "options": [
            "The scheme costs forty thousand, whereas costs nine in total.",
            "Whereas the scheme costs forty thousand, and the rest is nine.",
            "The scheme costs forty thousand, whereas the alternative costs nine.",
            "The scheme costs forty thousand whereas the alternative costing nine."
        ],
        "answer": 2,
        "why": "whereas compares two costs, and both halves are full clauses."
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
            "Nine people turned up on the night.",
            "Nine people turned up it on the night.",
            "Nine people turned the evening up.",
            "Nine people turned up the evening."
        ],
        "answer": 0,
        "why": "Turn up takes no object when it means arrive: the people are the subject.",
        "target": "turn up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, how many people came to the meeting?",
        "options": [
            "Nine.",
            "Forty.",
            "Four hundred.",
            "Two hundred."
        ],
        "answer": 0,
        "why": "\"Four hundred households, and nine of them turned up.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what happens to a spoiled paper?",
        "options": [
            "It is counted.",
            "It is thrown away.",
            "It goes into the second box.",
            "It is checked by the printer."
        ],
        "answer": 0,
        "why": "\"It counts as a spoiled paper, and a spoiled paper is counted.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what is the man's objection to the motion?",
        "options": [
            "The money is not enough.",
            "It does not name what the facility is.",
            "The district does not need a facility.",
            "The clerk costs too much."
        ],
        "answer": 1,
        "why": "\"This one says the district gets a facility. It does not say which.\"",
        "listenIndex": 3
    }
];
