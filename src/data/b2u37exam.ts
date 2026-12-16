// The 13-item unit exam for B2U37: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U37_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "They will ___ the back room and nothing else, and the quote says so.",
        "options": [
            "decorate",
            "decorating",
            "decorated",
            "decoration"
        ],
        "answer": 0,
        "why": "To decorate is to put the walls and floors back the way they were, and this quote covers that for one room only."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is on page nine and it is about the shed.",
        "options": [
            "declaration",
            "exclusion",
            "comparison",
            "caution"
        ],
        "answer": 1,
        "why": "An exclusion is the thing a policy names in order not to cover it, and this one names the shed."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A pipe ___ in the loft and the ceiling came down.",
        "options": [
            "assembled",
            "burst",
            "declined",
            "removed"
        ],
        "answer": 1,
        "why": "To burst is for a pipe to open under pressure, which is what brought the ceiling down."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is still wet three weeks after the water went, and the assessor will not pay for it.",
        "options": [
            "damp",
            "nail",
            "landing",
            "shed"
        ],
        "answer": 0,
        "why": "Damp is the wet that stays after the water has gone, and it is the part assessors refuse."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ came through the window the storm had broken.",
        "options": [
            "builder",
            "plumber",
            "intruder",
            "assessor"
        ],
        "answer": 2,
        "why": "An intruder is the person the alarm is for, and this one used a window the storm had already broken."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A crack above the window is the ___ saying something.",
        "options": [
            "chimney",
            "foundation",
            "concrete",
            "hedge"
        ],
        "answer": 1,
        "why": "The foundation is the part under the house, and a crack above a window is it saying something."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence reports the instruction correctly?",
        "options": [
            "The broker told me not to sign before the survey.",
            "The broker told to me not to sign before the survey.",
            "The broker said me not to sign before the survey.",
            "The broker told me to not signing before the survey."
        ],
        "answer": 0,
        "why": "told + person + not to + verb."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct about the builder?",
        "options": [
            "She told to the builder not to touch the chimney.",
            "She said the builder not to touch the chimney.",
            "She told the builder not to touch the chimney.",
            "She told the builder to not touching the chimney."
        ],
        "answer": 2,
        "why": "told takes the person directly, then not to + verb."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You read the exclusions line by line with someone before signing. Which sentence says this?",
        "options": [
            "Go over the exclusions with me.",
            "Go over to the exclusions with me.",
            "Go over the exclusions to me.",
            "Go over on the exclusions with me."
        ],
        "answer": 0,
        "why": "Go over takes the document directly, and with names the person you read it with.",
        "target": "go over"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Part of the roof went down into the building over the landing. Which sentence says this?",
        "options": [
            "Part of the roof fell in.",
            "Part of the roof fell in it.",
            "Part of the roof fell the landing in.",
            "Part of the roof fell in to the landing."
        ],
        "answer": 0,
        "why": "Fall in takes no object when a roof goes down: the roof is the subject.",
        "target": "fall in"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why is the second quote not cheaper?",
        "options": [
            "Because it covers more work.",
            "Because the first quote was out of date",
            "Because the first quote was wrong.",
            "Because the bank refused it."
        ],
        "answer": 0,
        "why": "The first will decorate two rooms and the second will decorate the hall as well.",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what did the lightning take?",
        "options": [
            "The greenhouse and the garden shed.",
            "The aerial and the television.",
            "The outside tap and the garden pipe.",
            "The shed and the fence behind it."
        ],
        "answer": 1,
        "why": "\"The lightning took the aerial and the television with it.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the woman say about suing over a clause?",
        "options": [
            "It is the fastest way to be paid.",
            "It costs more than the excess.",
            "It is covered by the policy.",
            "It needs the builder's signature."
        ],
        "answer": 1,
        "why": "\"You can sue anybody, and it costs more than the excess.\"",
        "listenIndex": 3
    }
];
