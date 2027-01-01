// The 13-item unit exam for B2U11: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U11_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "We read their ___ twice before answering: the price was low and the terms were not.",
        "options": [
            "proposal",
            "penalty",
            "deposit",
            "term"
        ],
        "answer": 0,
        "why": "A proposal is a plan put forward for the other side."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The builder sent a ___ for the whole job, materials included.",
        "options": [
            "payment",
            "expense",
            "quotation",
            "term"
        ],
        "answer": 2,
        "why": "A quotation is a written price for a stated job."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A monthly charge for paying late is a ___, and the contract names the amount.",
        "options": [
            "incentive",
            "penalty",
            "concession",
            "interest"
        ],
        "answer": 1,
        "why": "A penalty is a charge for breaking a term."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The only ___ we won was a later start on Mondays.",
        "options": [
            "agreement",
            "limitation",
            "withdrawal",
            "concession"
        ],
        "answer": 3,
        "why": "A concession is something given up to reach agreement."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Two suppliers are ___ in the smaller order.",
        "options": [
            "mutual",
            "formal",
            "interested",
            "worthwhile"
        ],
        "answer": 2,
        "why": "Interested means wanting to buy or take part."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The museum decided to ___ the exhibition by a month because of the queue.",
        "options": [
            "extend",
            "renew",
            "settle",
            "lower"
        ],
        "answer": 0,
        "why": "Extend means make a period of time longer, and the exhibition now runs a month past its end."
    },
    {
        "kind": "grammar",
        "pointId": "B2G11",
        "en": true,
        "prompt": "Which sentence states a condition you accept?",
        "options": [
            "We accept the price, provided delivery staying in June.",
            "We accept the price, provided that delivery stay in June.",
            "We accept the price, provided to delivery in June.",
            "We accept the price, provided that delivery stays in June."
        ],
        "answer": 3,
        "why": "Provided that is followed by a subject and a full verb."
    },
    {
        "kind": "grammar",
        "pointId": "B2G50",
        "en": true,
        "prompt": "“Provided that the deposit is paid, the work starts on Monday.” What does this mean?",
        "options": [
            "The work starts on Monday whatever happens to the deposit.",
            "The work starts on Monday only if the deposit is paid.",
            "The deposit is paid on Monday, and the work starts the same day.",
            "The deposit is paid after the work has started."
        ],
        "answer": 1,
        "why": "Provided that names the condition the other clause depends on."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You persuaded them by promising a faster delivery. Which sentence says this?",
        "options": [
            "We won them over with a shorter delivery time.",
            "We win over them with the delivery date.",
            "We win over to them with the delivery date.",
            "We win them with the delivery date over."
        ],
        "answer": 0,
        "why": "Win over is separable: a pronoun goes between win and over.",
        "target": "win over"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "They stopped insisting on the delivery charge. Which sentence says this?",
        "options": [
            "They always back down the delivery charge.",
            "They always back the delivery charge down on.",
            "They backed down on the delivery charge.",
            "They always back down to the delivery charge."
        ],
        "answer": 2,
        "why": "Back down takes on before the demand you stop insisting on.",
        "target": "back down"
    },    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the second pallet cost?",
        "options": [
            "Three thousand.",
            "Four thousand.",
            "Seven thousand two hundred.",
            "Three thousand two hundred."
        ],
        "answer": 3,
        "why": "\"One pallet is four thousand, two are seven thousand two hundred.\" then \"So the second pallet costs three thousand two hundred.\"",
        "listenIndex": 1
    },    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does she propose if they cancel in May?",
        "options": [
            "They pay the full order and the penalty as well.",
            "They pay nothing at all until the goods arrive.",
            "They pay a higher deposit and a longer warranty.",
            "They cover the pallets' cost, not the whole order."
        ],
        "answer": 3,
        "why": "\"Then write a cancellation term: we pay the expense of the pallets, not the full order.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what did they give up to keep the date?",
        "options": [
            "The fifteen-day payment date.",
            "The one-year warranty on parts.",
            "A penalty of one per cent a week.",
            "The ten per cent deposit."
        ],
        "answer": 2,
        "why": "\"The penalty. It stays at one per cent a week.\"",
        "listenIndex": 3
    }
];
