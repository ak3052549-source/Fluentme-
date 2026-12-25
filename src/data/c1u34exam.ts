// C1U34 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C1U34_EXAM = [
    {
        "kind": "word",
        "prompt": "He ___ to a job that does not exist yet.",
        "q": "He ___ to a job that does not exist yet.",
        "options": [
            "aspires",
            "settles",
            "fades",
            "grinds"
        ],
        "answer": 0,
        "why": "To aspire is to want something high and far off."
    },
    {
        "kind": "word",
        "prompt": "Nobody sees the ___, only the finished report.",
        "q": "Nobody sees the ___, only the finished report.",
        "options": [
            "bonus",
            "summit",
            "grind",
            "glory"
        ],
        "answer": 2,
        "why": "The grind is long hard unbroken work."
    },
    {
        "kind": "word",
        "prompt": "The promotion brought a desk, a title, and no budget. It was a ___.",
        "q": "The promotion brought a desk, a title, and no budget. It was a ___.",
        "options": [
            "bonus",
            "trap",
            "summit",
            "portfolio"
        ],
        "answer": 1,
        "why": "A trap is a situation you cannot leave."
    },
    {
        "kind": "word",
        "prompt": "Six chairs, one table, and two hundred people watching. That was the ___.",
        "q": "Six chairs, one table, and two hundred people watching. That was the ___.",
        "options": [
            "occupation",
            "lifetime",
            "pity"
        ,
            "arena"],
        "answer": 3,
        "why": "An arena is where a contest happens."
    },
    {
        "kind": "word",
        "prompt": "She showed the panel four pieces of work and only one was finished. That set of work is her ___.",
        "q": "She showed the panel four pieces of work and only one was finished. That set of work is her ___.",
        "options": [
            "bonus",
            "predecessor",
            "portfolio",
            "championship"
        ],
        "answer": 2,
        "why": "A portfolio is a set of work someone has done."
    },
    {
        "kind": "pattern",
        "q": "Two of the four stopped working entirely in the first year. Which sentence says this?",
        "options": [
            "Two of them burned out.",
            "Two of them burned out it.",
            "Two of them burned it out.",
            "Two of them were burning out it."
        ],
        "answer": 0,
        "target": "burn out",
        "why": "Burn out takes no direct object."
    },
    {
        "kind": "pattern",
        "q": "He accepted less than he had wanted. Which sentence says this?",
        "options": [
            "He settled less for.",
            "He settled for to less.",
            "He settled for less.",
            "He was settled for less."
        ],
        "answer": 2,
        "target": "settle for",
        "why": "Settle for takes for before the thing accepted."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, who settled the championship?",
        "options": [
            "The crowd, by a show of hands.",
            "A referee, in the last minute.",
            "The sponsor, in writing.",
            "Nobody at all; it was shared."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"A championship that a referee decided in the last minute.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what ended the season?",
        "options": [
            "A contract dispute.",
            "A transfer.",
            "A retirement speech."
        ,
            "A stroke."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"A stroke took the season and the contract in one month.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what arrived in March?",
        "options": [
            "The contract.",
            "The pension.",
            "The bonus.",
            "The first payslip."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"The bonus came in March, after the hours were worked in January.\""
    }
];
