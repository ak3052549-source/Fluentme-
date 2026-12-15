// The 13-item unit exam for B2U14: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U14_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ was small in the price and large in the quantity sold.",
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
        "prompt": "Fuel costs ___ every winter, and the bread follows a week later.",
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
        "prompt": "Our price is ___, but our opening hours are not.",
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
        "prompt": "The ___ said thirty, and the till said twenty-four.",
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
        "prompt": "The ___ delivers on Tuesdays, and only on Tuesdays.",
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
        "prompt": "The ___ was good and the price was bad, which is the usual pair.",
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
        "prompt": "The price of the small jar fell in the last week of the season. What do you say?",
        "options": [
            "The price came down in the last week of the season.",
            "We came down the price in the last week of the season.",
            "The price was come down in the last week of the season.",
            "We came the price down in the last week of the season."
        ],
        "answer": 0,
        "why": "Come down takes no object: the price comes down."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence uses **bring down** correctly?",
        "options": [
            "The price brought down last month.",
            "Nothing brings inflation down faster than a good season.",
            "Nothing brings down inflation fast than a good season.",
            "The inflation brought down by the good season."
        ],
        "answer": 1,
        "why": "Nothing brings inflation down faster than a good season: bring down takes an object."
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does Bassem offer to keep the old price?",
        "options": [
            "Two pallets, and only two.",
            "One pallet and a half, delivered in March.",
            "Three pallets at today's price.",
            "A discount on the small jar."
        ],
        "answer": 0,
        "why": "\"I can hold the old price on two pallets, and only on two.\"",
        "audioId": "D135"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does Hala say is the real problem with the stock?",
        "options": [
            "The quantity on the shelf.",
            "The distributor's delivery day.",
            "The writing down, not the quantity.",
            "The price of the canned goods."
        ],
        "answer": 2,
        "why": "\"Then the quantity is not the problem. The writing is.\"",
        "audioId": "D136"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, where does Hala want the discount instead?",
        "options": [
            "On the second jar.",
            "On the pallet.",
            "On the frozen section.",
            "On the transport."
        ],
        "answer": 1,
        "why": "\"I want the discount on the pallet, not on the jar.\"",
        "audioId": "D137"
    }
];
