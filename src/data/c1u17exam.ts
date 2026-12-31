// C1U17 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U17_EXAM = [
    {
        "kind": "word",
        "prompt": "A second ___ is recorded in the file on 9 May.",
        "q": "A second ___ is recorded in the file on 9 May.",
        "options": [
            "occurrence",
            "convenience",
            "remainder",
            "endeavour"
        ],
        "answer": 0,
        "why": "An occurrence is something that happens, and the file dates the second one to 9 May."
    },
    {
        "kind": "word",
        "prompt": "Before the letter went out, a ___ checked every date in it.",
        "q": "Before the letter went out, a ___ checked every date in it.",
        "options": [
            "contractor",
            "administrator",
            "solicitor",
            "investigator"
        ],
        "answer": 2,
        "why": "A solicitor is a lawyer who advises and prepares documents."
    },
    {
        "kind": "word",
        "prompt": "Two thirds were refunded in June, and the ___ is still owed.",
        "q": "Two thirds were refunded in June, and the ___ is still owed.",
        "options": [
            "removal",
            "remainder",
            "notification",
            "asset"
        ],
        "answer": 1,
        "why": "The remainder is the part that is left."
    },
    {
        "kind": "word",
        "prompt": "The second office lost three weeks and was ___ affected.",
        "q": "The second office lost three weeks and was ___ affected.",
        "options": [
            "instantly",
            "formerly",
            "annually"
        ,
            "severely"],
        "answer": 3,
        "why": "Severely means very badly."
    },
    {
        "kind": "word",
        "prompt": "The ___ to answer within ten days failed, and the reply took forty.",
        "q": "The ___ to answer within ten days failed, and the reply took forty.",
        "options": [
            "notification",
            "occurrence",
            "endeavour",
            "convenience"
        ],
        "answer": 2,
        "why": "An endeavour is an attempt, and this one failed: the reply took forty days."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "It is reported that the second line was cut in May.",
            "It is reported the second line was cut in May that.",
            "It reported that the second line was cut in May.",
            "It is report that the second line was cut in May."
        ],
        "answer": 0,
        "why": "It + be + past participle + that, with the participle in its past form."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "It was decided that the second letter would not send.",
            "It decided that the second letter would not be sent.",
            "It was deciding that the second letter would not be sent."
        ,
            "It was decided that the second letter would not be sent."],
        "answer": 3,
        "why": "It + be + past participle + that, and the second verb stays passive."
    },
    {
        "kind": "grammar",
        "q": "Which sentence reports what the caller was told, with the tense shifted back?",
        "options": [
            "The caller told that the parcel had been returned.",
            "The caller was told that the parcel had been returned.",
            "The caller was told that the parcel has returned.",
            "The caller was told that the parcel had been returning."
        ],
        "answer": 1,
        "why": "The receiver is the subject, and the report shifts the tense back: 'had been returned'."
    },
    {
        "kind": "pattern",
        "q": "They examined the second date for a week. Which sentence says this?",
        "options": [
            "They looked into the second date for a week.",
            "They looked the second date into for a week.",
            "They looked it into for a week.",
            "They were looked into the second date for a week."
        ],
        "answer": 0,
        "target": "look into",
        "why": "Look into keeps its object after the particle: looked into the second date."
    },
    {
        "kind": "pattern",
        "q": "They dealt with the refund in a single call. Which sentence says this?",
        "options": [
            "They sorted out it in a single call.",
            "They sorted out the refund it in a single call.",
            "They sorted the refund out in a single call.",
            "They were sorted out the refund in a single call."
        ],
        "answer": 2,
        "target": "sort out",
        "why": "Sort out is separable: the object follows the particle or sits between them, and a pronoun must sit between them: sorted it out, never sorted out it."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what does the speaker say decides when he left?",
        "options": [
            "The staff record, rather than the letter.",
            "The memo written on the seventh of May.",
            "The contractor's own written account.",
            "Nobody, since the file was never found."
        ],
        "answer": 0,
        "listenIndex": 1,
        "why": "\"Then the personnel file is the record that decides when he left.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what did the page say while the line was down?",
        "options": [
            "The date.",
            "The fee.",
            "An apology."
        ,
            "Nothing, for a day."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"The page said nothing for a day while the line was down, which hit the second desk severely before it closed.\"",
        "q": "In Listening 2, what did the page say while the line was down?"
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what is refunded, and when?",
        "options": [
            "The charge, within the week.",
            "The deposit, next month.",
            "Nothing is refunded at all.",
            "The whole contract price."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"The fee is refunded this week, and that closes one question.\""
    }
];
