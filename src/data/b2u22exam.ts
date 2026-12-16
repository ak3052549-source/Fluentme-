// The 13-item unit exam for B2U22: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U22_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Two jobs were made ___ when the depot closed.",
        "options": [
            "redundant",
            "noticeable",
            "legal",
            "fair"
        ],
        "answer": 0,
        "why": "Redundant describes a post that is no longer needed, not a person."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ speaks for the whole floor at the meeting.",
        "options": [
            "representative",
            "employer",
            "hearing",
            "settlement"
        ],
        "answer": 0,
        "why": "The representative is the person who speaks for the others."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Sacking him for joining the union is ___.",
        "options": [
            "illegal",
            "legal",
            "noticeable",
            "redundant"
        ],
        "answer": 0,
        "why": "Illegal here means against the law that protects a union representative from being dismissed before the others."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Both sides will speak at the ___ in June.",
        "options": [
            "hearing",
            "strike",
            "union",
            "membership"
        ],
        "answer": 0,
        "why": "A hearing is the meeting where both sides are heard."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Four drivers were ___ when the contract moved north.",
        "options": [
            "laid off",
            "walked out",
            "fought back",
            "threw out"
        ],
        "answer": 0,
        "why": "To lay off is to dismiss workers because the work has gone, and the contract moving north is that."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Half the committee ___ when the vote was taken without them.",
        "options": [
            "walked out",
            "laid off",
            "compensated",
            "represented"
        ],
        "answer": 0,
        "why": "To walk out is to leave a meeting in protest, which is what half the committee did when the vote went ahead without them."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is a third conditional?",
        "options": [
            "If they told the members today, the dismissal would be legal tomorrow.",
            "If they had told the members, the dismissal would have been legal.",
            "If they tell the members this week, the dismissal will be legal.",
            "If they had told the members, the dismissal would still be legal now."
        ],
        "answer": 1,
        "why": "Both halves are past: had + past participle, would have + past participle."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“If she had seen the list, she would have walked out sooner.” Did she see it?",
        "options": [
            "She did not see it.",
            "She saw it and walked out sooner.",
            "The sentence does not say whether she saw it.",
            "She saw it but chose not to walk out."
        ],
        "answer": 0,
        "why": "The third conditional describes a past that did not happen."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Six people lost their jobs because the work had gone. Which sentence puts the pronoun in the right place?",
        "options": [
            "They laid them off in the same week.",
            "They laid off them in the same week.",
            "They laid off to them in the same week.",
            "They laid them in the same week off."
        ],
        "answer": 0,
        "why": "Lay off is separable: a pronoun goes between lay and off.",
        "target": "lay off"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The representative left the meeting in protest when the list was refused. Which sentence says this?",
        "options": [
            "He walked out of the meeting.",
            "He walked out on the meeting.",
            "He walked out the meeting.",
            "He walked out to the meeting."
        ],
        "answer": 0,
        "why": "Walk out takes of before the place you leave: walk out of a meeting. Walk out on is for a person you abandon.",
        "target": "walk out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the worker say the letter gives him after nine years?",
        "options": [
            "Four weeks of notice.",
            "Four months of pay.",
            "Nine weeks of notice.",
            "A written apology from the employer."
        ],
        "answer": 0,
        "why": "\"Nine years in this workplace and the notice is four weeks.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does the representative say the manager is the problem?",
        "options": [
            "He is a union member and he also decides who goes.",
            "He refused to attend the meeting on Friday.",
            "He wrote the list himself and signed it that night.",
            "He is not a member at all, and never was."
        ],
        "answer": 0,
        "why": "\"The manager, and the manager is a member, which is the problem.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the chair order the company to produce?",
        "options": [
            "The list and the order of the phone calls.",
            "An apology in writing to the representative.",
            "The lawyer's notes from the first hearing.",
            "The settlement figure agreed in June last year."
        ],
        "answer": 0,
        "why": "\"Then produce the order.\" The list came with the fourteen days; the order was the chair's to demand.",
        "listenIndex": 3
    }
];
