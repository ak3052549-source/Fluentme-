// The 12-item unit exam for A1 U3 (الوقت والمال): 6 vocabulary, 1 grammar,
// 2 pattern, 3 listening - A1's authored shape, in the order the app reads.
// Listening items point at the unit's own texts by their place in UNIT_TEXTS.U3
// (place 1 is D20 the time, 2 is D11 the train ticket, 3 is D13 the market),
// which is the order the unit's step list numbers. No new audio.
export const U3_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "I have no ___ left this week, so I cannot buy the ticket.",
        "options": [
            "price",
            "money",
            "minute",
            "hour"
        ],
        "answer": 1,
        "why": "Money is what you spend, and having none is why the ticket cannot be bought. A price is what something costs, and it is not something you run out of."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the ticket is eight dollars, and it goes up next month.",
        "options": [
            "money",
            "price",
            "week",
            "minute"
        ],
        "answer": 1,
        "why": "The price of something is what it costs. Money is the thing you pay with, and a week or a minute cannot be eight dollars."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "There are seven days in a ___, and I work five of them.",
        "options": [
            "month",
            "year",
            "week",
            "hour"
        ],
        "answer": 2,
        "why": "A week is seven days. A month is about thirty, a year is twelve months, and an hour is sixty minutes."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ has twelve months, and the last one is December.",
        "options": [
            "week",
            "day",
            "hour",
            "year"
        ],
        "answer": 3,
        "why": "Only a year holds twelve months. A week is seven days, a day is twenty-four hours, and an hour is sixty minutes."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I was at home ___ because I was ill, and today I am better.",
        "options": [
            "yesterday",
            "tomorrow",
            "today",
            "evening"
        ],
        "answer": 0,
        "why": "The sentence contrasts the day I was ill with today, so it is the day before: yesterday. Tomorrow has not happened and today is the day I am better."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "We will meet ___ morning at ten, so do not be late.",
        "options": [
            "yesterday",
            "last",
            "today",
            "tomorrow"
        ],
        "answer": 3,
        "why": "Will meet is the future, so it is tomorrow morning. Yesterday and last are the past, and today morning is not how English says it."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The class starts on nine at Monday.",
            "The class starts at nine on Monday.",
            "The class starts in nine on Monday.",
            "The class starts at Monday on nine."
        ],
        "answer": 1,
        "why": "A clock time takes at and a day takes on: at nine on Monday. The others swap the two prepositions or put in before a clock time."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You want to know what something costs. Which question do you ask?",
        "options": [
            "How many is it?",
            "How much is it?",
            "How much does it costs?",
            "What is it much?"
        ],
        "answer": 1,
        "target": "price",
        "why": "Cost is asked with how much. How many asks about a number of things, and does it costs puts two endings on one verb."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Someone asks when the next bus comes, and it is about ten minutes away. Which answer fits?",
        "options": [
            "At about ten minutes.",
            "On about ten minutes.",
            "In about ten minutes.",
            "Of about ten minutes."
        ],
        "answer": 2,
        "target": "minute",
        "why": "A length of time from now takes in: in about ten minutes. At is for a clock time, on for a day, and of joins nothing here."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "prompt": "In Listening 1, what time is it?",
        "options": [
            "Ten past four",
            "Four past ten",
            "Ten to four",
            "Four o'clock"
        ],
        "answer": 0,
        "why": "\"It's ten past four.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "prompt": "In Listening 2, how much do the two tickets cost?",
        "options": [
            "Two dollars",
            "Eight dollars",
            "Fifteen dollars",
            "Fifty dollars"
        ],
        "answer": 1,
        "why": "\"How much is that?\" and the answer \"Eight dollars.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "prompt": "In Listening 3, how much are the tomatoes?",
        "options": [
            "Two dollars a kilo",
            "Three dollars a kilo",
            "Four dollars a kilo",
            "Fifteen dollars a kilo"
        ],
        "answer": 1,
        "why": "\"How much are the tomatoes?\" and the answer \"Three dollars a kilo.\""
    }
];
