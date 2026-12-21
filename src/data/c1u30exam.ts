// C1U30 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U30_EXAM = [
    {
        "kind": "word",
        "prompt": "The bank flags any ___ above a set amount.",
        "q": "The bank flags any ___ above a set amount.",
        "options": [
            "transaction",
            "dividend",
            "warehouse",
            "subscriber"
        ],
        "answer": 0,
        "why": "A transaction is one act of buying, selling or moving money."
    },
    {
        "kind": "word",
        "prompt": "Three people in a rented room sold their first order last week. They are a ___.",
        "q": "Which word names what they had started? ___",
        "options": [
            "monopoly",
            "cargo",
            "start-up",
            "drift"
        ],
        "answer": 2,
        "why": "A start-up is a new small company trying to grow."
    },
    {
        "kind": "word",
        "prompt": "One firm sells nine tenths of the market and decides what it costs. That is a ___.",
        "q": "Which word names that position? ___",
        "options": [
            "franchise",
            "monopoly",
            "dip",
            "niche"
        ],
        "answer": 1,
        "why": "A monopoly is control of a market by one company."
    },
    {
        "kind": "word",
        "prompt": "Eleven days passed before the ___ left the port.",
        "q": "Which word names the goods that waited? ___",
        "options": [
            "earnings",
            "boom",
            "enterprise"
        ,
            "cargo"],
        "answer": 3,
        "why": "Cargo is goods carried by ship or plane."
    },
    {
        "kind": "word",
        "prompt": "She paid for twelve months in January and stopped using it in April. She was a ___.",
        "q": "Which word names her? ___",
        "options": [
            "billionaire",
            "composer",
            "subscriber",
            "proceeds"
        ],
        "answer": 2,
        "why": "A subscriber pays regularly for a service."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the team moved the stock so that the shop could open on time.",
            "the team moved the stock so that the shop can opened on time.",
            "the team moved the stock for to open the shop on time.",
            "the team moved the stock so that to open the shop on time."
        ],
        "answer": 0,
        "why": "So that takes a subject and a full verb, and for to is never correct."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "he rang the bank twice for to avoid paying twice.",
            "he rang the bank twice so that avoid paying twice.",
            "he rang the bank twice so as avoid paying twice."
        ,
            "he rang the bank twice to avoid paying twice."],
        "answer": 3,
        "why": "One subject takes to and the infinitive; so as needs to before the verb."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "we printed the list twice so as not lose a name.",
            "we printed the list twice so as not to lose a name.",
            "we printed the list twice for not to lose a name.",
            "we printed the list twice so that not lose a name."
        ],
        "answer": 1,
        "why": "The negative purpose is so as not to with the infinitive."
    },
    {
        "kind": "pattern",
        "q": "A colleague wants the bank's opinion before the signature. Which sentence says this?",
        "options": [
            "Run it past the bank first.",
            "Run past to the bank the plan.",
            "Run it past to the bank first.",
            "Run past the bank it first."
        ],
        "answer": 0,
        "target": "run past",
        "why": "Run past takes its object before past."
    },
    {
        "kind": "pattern",
        "q": "Ask two buyers quietly what they think. Which sentence says this?",
        "options": [
            "Sound out for two buyers.",
            "Sound two buyers out to.",
            "Sound out two buyers.",
            "Sound out to two buyers."
        ],
        "answer": 2,
        "target": "sound out",
        "why": "Sound out takes a direct object with no preposition."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, where did the proceeds go?",
        "options": [
            "To the bank.",
            "To the pension fund.",
            "To the owners.",
            "To the warehouse."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"We sold the old line in June, and the proceeds paid off the pension gap.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, how long did the debt last?",
        "options": [
            "Two years.",
            "Five years.",
            "One quarter."
        ,
            "Ten years."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"The boom gave us two good years, and the debt gave us ten.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what did streaming make worthless?",
        "options": [
            "The franchise fee paid in March.",
            "The cargo waiting at the port.",
            "The discs sitting in the warehouse.",
            "The genetic patent from abroad."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"Streaming emptied the disc warehouse in a season.\""
    }
];
