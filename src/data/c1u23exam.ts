// C1U23 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U23_EXAM = [
    {
        "kind": "word",
        "prompt": "Every Friday the same ___ was performed in the same order.",
        "q": "Every Friday the same ___ was performed in the same order.",
        "options": [
            "ritual",
            "harvest",
            "parade",
            "opera"
        ],
        "answer": 0,
        "why": "A ritual is a set of actions repeated in the same order."
    },
    {
        "kind": "word",
        "prompt": "The idea moved from the margin to the ___ in ten years.",
        "q": "The idea moved from the margin to the ___ in ten years.",
        "options": [
            "ethnic",
            "seasonal",
            "mainstream",
            "symbolic"
        ],
        "answer": 2,
        "why": "Mainstream is what most people accept."
    },
    {
        "kind": "word",
        "prompt": "A ___ began in the market and reached the ministry in a week.",
        "q": "A ___ began in the market and reached the ministry in a week.",
        "options": [
            "parade",
            "rebellion",
            "harvest",
            "funeral"
        ],
        "answer": 1,
        "why": "A rebellion is an open refusal to obey."
    },
    {
        "kind": "word",
        "prompt": "He ___ a trade, a shop, and a name he did not want.",
        "q": "He ___ a trade, a shop, and a name he did not want.",
        "options": [
            "unified",
            "portrayed",
            "worshipped"
        ,
            "inherited"],
        "answer": 3,
        "why": "To inherit is to receive something from someone who died."
    },
    {
        "kind": "word",
        "prompt": "The visitors called the old street ___; the residents called it home.",
        "q": "The visitors called the old street ___; the residents called it home.",
        "options": [
            "sacred",
            "secular",
            "exotic",
            "liberal"
        ],
        "answer": 2,
        "why": "Exotic means strange and interesting because it is foreign."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "My father used to walk to the mill every morning.",
            "My father used to walking to the mill every morning.",
            "My father is used to walk to the mill every morning.",
            "My father used walk to the mill every morning."
        ],
        "answer": 0,
        "why": "A past habit takes used to + infinitive."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "The children are used to share one room.",
            "The children used to sharing one room.",
            "The children are used sharing one room."
        ,
            "The children are used to sharing one room."],
        "answer": 3,
        "why": "What is familiar now takes be used to + -ing."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "Did she used to wear the headscarf?",
            "Did she use to wear the headscarf?",
            "Was she use to wear the headscarf?",
            "Did she use to wearing the headscarf?"
        ],
        "answer": 1,
        "why": "After did, used loses its -d and the infinitive follows to."
    },
    {
        "kind": "pattern",
        "q": "Nobody teaches the craft any more and it is disappearing. Which sentence says this?",
        "options": [
            "The craft is dying out and nobody is teaching it.",
            "The craft is died out and nobody is teaching it.",
            "The craft is dying out it and nobody is teaching it.",
            "The craft was died out and nobody is teaching it."
        ],
        "answer": 0,
        "target": "die out",
        "why": "Die out is intransitive, so it takes no object."
    },
    {
        "kind": "pattern",
        "q": "The story reached the fourth generation by voice. Which sentence says this?",
        "options": [
            "The story was passing down through four generations.",
            "The story passed down through four generations by itself.",
            "The story was passed down through four generations.",
            "The story has passing down through four generations."
        ],
        "answer": 2,
        "target": "pass down",
        "why": "Pass down is separable: the object follows down or sits between the verb and down, and a pronoun always goes between them."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what decided when the year began?",
        "options": [
            "The gathering in of the crop.",
            "The printed almanac of the town.",
            "The elders, sitting together.",
            "The first heavy rainfall."
        ],
        "answer": 0,
        "listenIndex": 1,
        "why": "\"The harvest decided that, not the calendar.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what pays for the roof on that street?",
        "options": [
            "The council.",
            "The tribe.",
            "The parents."
        ,
            "The tourists."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"The council decides now, not the tribe and not the parents. And the tourists find it exotic, which pays for the roof.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what carried the recipe through?",
        "options": [
            "A book kept behind glass.",
            "The voice, not a book.",
            "A rented hall.",
            "The newspaper photograph."
        ],
        "answer": 1,
        "listenIndex": 3,
        "why": "\"The recipe survived because it was passed down by voice, not by book.\""
    }
];
