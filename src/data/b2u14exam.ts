// The 13-item unit exam for B2U14: 8 vocabulary, 2 pattern, 3 listening. The unit
// teaches no grammar point any more - as much as moved down to B1U6 - so the eight
// words are the budget the builder would leave with grammar at zero.
// Every vocabulary item asks the sense its own card teaches.
export const B2U14_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "A small ___ in price brought twice as many customers.",
        "options": [
            "decrease",
            "peak",
            "sticker",
            "season"
        ],
        "answer": 0,
        "why": "Decrease is a fall in an amount; the price fell and the quantity sold rose."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Tomato prices ___ in December and nobody buys salad.",
        "options": [
            "recover",
            "deal",
            "soar",
            "purchase"
        ],
        "answer": 2,
        "why": "Soar means rise very fast to a high level."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "To stay ___, we match any price on the street.",
        "options": [
            "rotten",
            "competitive",
            "canned",
            "ripe"
        ],
        "answer": 1,
        "why": "Competitive means as good as or better than the others on price."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Peel the old ___ off before you change the price on the shelf.",
        "options": [
            "crop",
            "pallet",
            "jar"
        ,
            "sticker"],
        "answer": 3,
        "why": "A sticker is the small label that carries the price."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Our ___ holds the stock, so we order from them, not from the factory.",
        "options": [
            "bakery",
            "butcher",
            "distributor",
            "producer"
        ],
        "answer": 2,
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
        "kind": "word",
        "en": true,
        "prompt": "The ___ matters more than the price: we need four hundred jars, not forty.",
        "options": [
            "package",
            "quantity",
            "checkout",
            "pallet"
        ],
        "answer": 1,
        "why": "Quantity is how much there is; a package is one wrapped unit of it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "We got a good ___ on the pallets: twenty per cent off if we took the lot.",
        "options": [
            "deal",
            "inflation",
            "export",
            "season"
        ],
        "answer": 0,
        "why": "A good deal is a price worth taking; inflation is prices rising."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The rent rose twice in twelve months. Which sentence says this?",
        "options": [
            "The rent went up twice in one year.",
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
        "prompt": "There were no large bags left by ten. Which sentence says this?",
        "options": [
            "We sold out from the small jars by noon.",
            "We sold out to the small jars by noon.",
            "We sold out of the large bags by ten.",
            "We sold the small jars out of by noon."
        ],
        "answer": 2,
        "why": "Sell out takes of before the thing that has all gone.",
        "target": "sell out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, how long will he store the pallet?",
        "options": [
            "Two months.",
            "One month.",
            "Six months.",
            "A year."
        ],
        "answer": 0,
        "why": "\"Then the price is today's, and the storage is mine for two months.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the shop owner say is the real problem with the stock?",
        "options": [
            "The quantity on the shelf.",
            "The distributor's delivery day.",
            "The price of the canned goods."
        ,
            "The writing down, not the quantity."],
        "answer": 3,
        "why": "\"Then the quantity is not the problem. The writing is.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, when will the manufacturer send another offer?",
        "options": [
            "In the spring.",
            "In the autumn.",
            "Tonight.",
            "Next month."
        ],
        "answer": 0,
        "why": "\"the manufacturer will send another offer in the spring, after the export season.\" Tonight is when she ends the current offer.",
        "listenIndex": 3
    }
];
