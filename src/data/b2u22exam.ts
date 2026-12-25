// The 13-item unit exam for B2U22: 8 vocabulary, 2 pattern, 3 listening. The unit
// teaches no grammar point any more - the third conditional moved down to B1U2 - so
// the eight words are the budget the builder would leave with grammar at zero.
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
            "employer",
            "hearing",
            "representative",
            "settlement"
        ],
        "answer": 2,
        "why": "The representative is the person who speaks for the others."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Sacking him for joining the union is ___.",
        "options": [
            "legal",
            "illegal",
            "noticeable",
            "redundant"
        ],
        "answer": 1,
        "why": "Illegal here means against the law: nobody may be dismissed for joining a union."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Both sides will speak at the ___ in June.",
        "options": [
            "strike",
            "union",
            "membership"
        ,
            "hearing"],
        "answer": 3,
        "why": "A hearing is the meeting where both sides are heard."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Four drivers were ___ when the contract moved north.",
        "options": [
            "walked out",
            "fought back",
            "laid off",
            "threw out"
        ],
        "answer": 2,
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
        "kind": "word",
        "en": true,
        "prompt": "The staff complained about their ___ at work: no breaks, no water and no chairs.",
        "options": [
            "treatment",
            "hearing",
            "settlement",
            "union"
        ],
        "answer": 0,
        "why": "Treatment is how someone is dealt with, not what is decided about them."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The workers were ___ sacked, so the union took the case to a hearing.",
        "options": [
            "legal",
            "illegally",
            "legally",
            "noticeable"
        ],
        "answer": 1,
        "why": "Illegally says the sacking broke the law, which is why there was a case."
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
            "He walked out from the meeting.",
            "He walked out the meeting.",
            "He walked out of the meeting.",
            "He walked out to the meeting."
        ],
        "answer": 2,
        "why": "Walk out takes of before the place you leave: walk out of a meeting. Walk out on is for a person you abandon.",
        "target": "walk out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the worker say the letter gives him after nine years?",
        "options": [
            "Four months of pay.",
            "Four weeks of notice.",
            "Nine weeks of notice.",
            "A written apology from the employer."
        ],
        "answer": 1,
        "why": "\"Nine years in this workplace and the notice is four weeks.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why is the manager a problem?",
        "options": [
            "He refused to attend the meeting on Friday.",
            "He wrote the list himself and signed it that night.",
            "He is not a member at all, and never was."
        ,
            "He is a union member and he also decides who goes."],
        "answer": 3,
        "why": "\"The manager, and the manager is a member, which is the problem.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the chair ask the company to produce?",
        "options": [
            "An apology in writing to the representative.",
            "The lawyer's notes from the first hearing.",
            "The list and the order of the phone calls.",
            "The settlement figure agreed in June last year."
        ],
        "answer": 2,
        "why": "\"Fourteen days, the list with it, and the settlement in writing.\" The list is what the chair asks them to produce.",
        "listenIndex": 3
    }
];
