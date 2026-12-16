// The 13-item unit exam for B2U14: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U14_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "A small ___ in price brought twice as many customers.",
        "options": [
            "peak",
            "decrease",
            "sticker",
            "season"
        ],
        "answer": 1,
        "why": "Decrease is a fall in an amount; the price fell and the quantity sold rose."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Tomato prices ___ in December and nobody buys salad.",
        "options": [
            "soar",
            "recover",
            "deal",
            "purchase"
        ],
        "answer": 0,
        "why": "Soar means rise very fast to a high level."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Their quote was ___, but their delivery times were not.",
        "options": [
            "rotten",
            "canned",
            "competitive",
            "ripe"
        ],
        "answer": 2,
        "why": "Competitive means as good as or better than the others on price."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Peel the old ___ off before you change the price on the shelf.",
        "options": [
            "crop",
            "pallet",
            "sticker",
            "jar"
        ],
        "answer": 2,
        "why": "A sticker is the small label that carries the price."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Our ___ holds the stock, so we order from them, not from the factory.",
        "options": [
            "distributor",
            "bakery",
            "butcher",
            "producer"
        ],
        "answer": 0,
        "why": "The distributor moves goods from maker to shops."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ was ruined by rain, and the price doubled overnight.",
        "options": [
            "crop",
            "checkout",
            "package",
            "import"
        ],
        "answer": 0,
        "why": "The crop is what one season grows."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses as much as to mark a surprisingly high amount?",
        "options": [
            "The price went up as much as forty pounds in one week.",
            "The price went up as many as forty pounds in one week.",
            "The price went up as much forty pounds in one week.",
            "The price went up so much as forty pounds in one week."
        ],
        "answer": 0,
        "why": "Money is uncountable, so the form is as much as."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“As many as three pallets arrived on the same day.” What does this tell you?",
        "options": [
            "Three pallets is the usual number.",
            "Three pallets is more than expected.",
            "The pallets arrived late.",
            "Only one pallet arrived."
        ],
        "answer": 1,
        "why": "As many as marks the number as surprisingly high."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The price rose twice in one month and nobody explained why. Which sentence says this?",
        "options": [
            "The price went up twice in one month.",
            "They went up the price twice in one month.",
            "The price went up to twice in one month.",
            "The price went up on twice in one month."
        ],
        "answer": 0,
        "why": "Go up takes no object: the thing that rises is the subject.",
        "target": "go up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Every small jar was gone by noon on Saturday. Which sentence says this?",
        "options": [
            "We sold out of the small jars by noon.",
            "We sold out the small jars by noon.",
            "We sold out to the small jars by noon.",
            "We sold the small jars out of by noon."
        ],
        "answer": 0,
        "why": "Sell out takes of before the thing that has all gone.",
        "target": "sell out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the man offer to keep the old price?",
        "options": [
            "Two pallets, and only two.",
            "One pallet and a half, delivered in March.",
            "Three pallets at today's price.",
            "A discount on the small jar."
        ],
        "answer": 0,
        "why": "\"I can hold the old price on two pallets, and only on two.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the first woman say is the real problem with the stock?",
        "options": [
            "The quantity on the shelf.",
            "The distributor's delivery day.",
            "The writing down, not the quantity.",
            "The price of the canned goods."
        ],
        "answer": 2,
        "why": "\"Then the quantity is not the problem. The writing is.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, where does the woman want the discount instead?",
        "options": [
            "On the second jar.",
            "On the pallet.",
            "On the frozen section.",
            "On the transport."
        ],
        "answer": 1,
        "why": "\"I want the discount on the pallet, not on the jar.\"",
        "listenIndex": 3
    }
];
