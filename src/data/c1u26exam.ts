// C1U26 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C1U26_EXAM = [
    {
        "kind": "word",
        "prompt": "The clause names a ___ in a city neither firm works in.",
        "q": "The clause names a ___ in a city neither firm works in.",
        "options": [
            "jurisdiction",
            "commodity",
            "cancellation",
            "coordination"
        ],
        "answer": 0,
        "why": "A jurisdiction is the court or area with power to decide."
    },
    {
        "kind": "word",
        "prompt": "A ___ outcome: rent charged for four days nobody was there.",
        "q": "A ___ outcome: rent charged for four days nobody was there.",
        "options": [
            "fortunate",
            "coastal",
            "bizarre",
            "adjacent"
        ],
        "answer": 2,
        "why": "Bizarre means very strange."
    },
    {
        "kind": "word",
        "prompt": "The ___ pays rent for the flat above the shop.",
        "q": "The ___ pays rent for the flat above the shop.",
        "options": [
            "attorney",
            "tenant",
            "accountant",
            "clerk"
        ],
        "answer": 1,
        "why": "A tenant pays to use the property."
    },
    {
        "kind": "word",
        "prompt": "The first ___ of the delay was the schedule, and it never recovered.",
        "q": "The first ___ of the delay was the schedule, and it never recovered.",
        "options": [
            "conversion",
            "insert",
            "arrow"
        ,
            "casualty"],
        "answer": 3,
        "why": "A casualty is something lost or hurt."
    },
    {
        "kind": "word",
        "prompt": "An ___ of four small firms paid for the lawyer.",
        "q": "An ___ of four small firms paid for the lawyer.",
        "options": [
            "economics",
            "custody",
            "alliance",
            "treaty"
        ],
        "answer": 2,
        "why": "An alliance is an agreement to work together."
    },
    {
        "kind": "pattern",
        "q": "A buyer may leave the deal for two weeks after signing. Which sentence says this?",
        "options": [
            "A buyer can back out of the deal for two weeks.",
            "A buyer can back out the deal for two weeks.",
            "A buyer can back out to the deal for two weeks.",
            "A buyer can back the deal out of for two weeks."
        ],
        "answer": 0,
        "target": "back out",
        "why": "Back out takes of before the thing left behind."
    },
    {
        "kind": "pattern",
        "q": "The earlier version was abandoned, and they started over. Which sentence says this?",
        "options": [
            "They wrote off to the first draft and began again.",
            "They were written off the earlier version.",
            "They wrote the first draft off and began again.",
            "They were written off the first draft and began again."
        ],
        "answer": 2,
        "target": "write off",
        "why": "Write off takes a direct object and needs no preposition."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what decides the reading of the two dates?",
        "options": [
            "One signature.",
            "One dot.",
            "One arrow.",
            "One clerk."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"One dot decides it: 1.5 becomes 15, and the price changes with it.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what did a single comma do?",
        "options": [
            "It added a second annex.",
            "It changed the delivery date.",
            "It removed a signature."
        ,
            "It corrupted the whole paragraph."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"Yes, and one comma corrupted the whole paragraph that the arrow points to.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what was the second casualty?",
        "options": [
            "The schedule.",
            "The deposit.",
            "Trust.",
            "The annex."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"The first casualty was the schedule, and the second was trust.\""
    }
];
