// C2U8 exam: thirteen items in the 5/3/2/3 shape.
export const C2U8_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Nothing in the clause applies until the deposit is paid: that payment is the ___.",
        "options": [
            "prerequisite",
            "contingency",
            "escape",
            "severity"
        ],
        "answer": 0,
        "why": "A prerequisite is what has to be in place before the condition can apply at all."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The committee could not decide anything, because the meeting never reached a ___.",
        "options": [
            "lapse",
            "transit",
            "quorum",
            "handful"
        ],
        "answer": 2,
        "why": "A quorum is the number that has to be present before a body can decide at all."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The clause grades the ___ of a breach, so a late form and a lost file are not the same.",
        "options": [
            "processing",
            "severity",
            "passing",
            "ease"
        ],
        "answer": 1,
        "why": "Severity is how harshly a rule applies to a breach, and a clause can grade it or leave it open."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the fault took three weeks, and the clause allowed exactly that.",
        "options": [
            "revival",
            "lapse",
            "quorum",
            "rectification"
        ],
        "answer": 3,
        "why": "Rectification is the putting right of a fault, which is what the clause provided for."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A body has a name anyone can read and an ___ that does the work whatever the name says.",
        "options": [
            "prerequisite",
            "severity",
            "apparatus",
            "contingency"
        ],
        "answer": 2,
        "why": "An apparatus is the machinery of a body, which does the work whatever the body is called."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the tenant may leave early, provided that he gives a month's notice.",
            "the tenant may leave early, provided that gives a month's notice.",
            "the tenant may leave early, provided he gives a month's notice that.",
            "the tenant may leave early, provided that he will gives a month's notice."
        ],
        "answer": 0,
        "why": "Provided that takes a full clause after it, with its own subject and a verb in the present."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the booking stands unless the committee meet and revoke it.",
            "the booking stands unless that the committee meets and revokes it.",
            "the booking stands unless the committee will meets and revokes it.",
            "the booking stands unless the committee meets and revokes it."
        ],
        "answer": 3,
        "why": "Unless takes the clause directly, with no that, and the verb agrees with its subject."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the right does not lapse unless and until the owner tells.",
            "the right does not lapse unless and until the owner is told.",
            "the right does not lapse unless and until is the owner told.",
            "the right does not lapse unless and until the owner will be told."
        ],
        "answer": 1,
        "why": "Unless and until takes a clause with its subject first and no will."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses or failing that correctly?",
        "options": [
            "send it by email, or failing that, by post.",
            "send it by email, or failing that of, by post.",
            "send it by email, or failing that it reaches by post.",
            "send it by email, or failing that to post."
        ],
        "answer": 0,
        "why": "Or failing that offers the second route when the first is not taken.",
        "target": "or failing that"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses barring that correctly?",
        "options": [
            "the term ends in May, barring that of, in June.",
            "the term ends in May, barring that the term, in June.",
            "the term ends in May, barring that, in June.",
            "the term ends in May, barring that, in June it."
        ],
        "answer": 2,
        "why": "Barring that stands on its own and names the alternative it opens.",
        "target": "barring that"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what is missing from the booking form?",
        "options": [
            "A deposit.",
            "A quorum.",
            "A date.",
            "A signature."
        ],
        "answer": 1,
        "why": "\"There is a prerequisite missing here: a quorum of five before any decision.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, when does the lease lapse?",
        "options": [
            "When the thirtieth passes.",
            "When the boiler breaks.",
            "When the rent rises.",
            "Only if he writes to them."
        ],
        "answer": 3,
        "why": "\"It is the usual way. The lease lapses only if you write to us.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what will the supplier write as a date?",
        "options": [
            "The processing time.",
            "The payment date.",
            "The delivery deadline.",
            "The order date."
        ],
        "answer": 2,
        "why": "\"Then I will write it as a date, and the date will rule where the wording used to.\""
    }
];
