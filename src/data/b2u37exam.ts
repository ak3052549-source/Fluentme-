// The 13-item unit exam for B2U37: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U37_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "We will ___ the hall ourselves to keep the price down.",
        "options": [
            "decorate",
            "decline",
            "assemble",
            "sue"
        ],
        "answer": 0,
        "why": "To decorate is to paint or paper the walls of a room, which is the work they are doing to the hall themselves."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Flood damage is the one ___ nobody mentions on the phone.",
        "options": [
            "declaration",
            "exclusion",
            "comparison",
            "caution"
        ],
        "answer": 1,
        "why": "An exclusion is the thing a policy names in order not to cover it, and this one is flood damage."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A pipe ___ under the sink and flooded the kitchen floor.",
        "options": [
            "assembled",
            "burst",
            "declined",
            "removed"
        ],
        "answer": 1,
        "why": "To burst is for a pipe to open under pressure, which is what flooded the kitchen floor."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ in the corner never dried, and the plaster came off.",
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
        "prompt": "The alarm went off at two, but there was no ___.",
        "options": [
            "builder",
            "plumber",
            "intruder",
            "assessor"
        ],
        "answer": 2,
        "why": "An intruder is the person the alarm is for, and this time there was none."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "They dug down to the ___ before pouring the new floor.",
        "options": [
            "chimney",
            "foundation",
            "concrete",
            "hedge"
        ],
        "answer": 1,
        "why": "The foundation is the part under the house, and the new floor goes on top of it."
    },
    {
        "kind": "grammar",
        "pointId": "B2G37",
        "en": true,
        "prompt": "Which sentence reports the instruction correctly?",
        "options": [
            "The broker told me not to sign before the survey.",
            "The broker told to me not to sign before the survey.",
            "The broker said me not to sign before the survey.",
            "The broker told me to not signing before the survey."
        ],
        "answer": 0,
        "why": "Told + person + not to + verb."
    },
    {
        "kind": "grammar",
        "pointId": "B2G37",
        "en": true,
        "prompt": "Which sentence is correct about the builder?",
        "options": [
            "She told to the builder not to touch the chimney.",
            "She said the builder not to touch the chimney.",
            "She told the builder not to touch the chimney.",
            "She told the builder to not touching the chimney."
        ],
        "answer": 2,
        "why": "Told takes the person directly, then not to + verb."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You read the small print line by line with a lawyer. Which sentence says this?",
        "options": [
            "Go over the small print with a lawyer.",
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
        "prompt": "The ceiling collapsed after the storm. Which sentence says this?",
        "options": [
            "The ceiling fell in after the storm.",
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
            "Because the first quote was out of date.",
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
        "prompt": "In Listening 3, what does the man say about suing over a clause?",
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
