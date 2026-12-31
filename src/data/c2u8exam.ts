// C2U8 exam: 10 items, 5 word, 2 pattern, 3 listening.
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
        "kind": "pattern",
        "q": "Which sentence uses or failing that correctly?",
        "options": [
            "Send it by email, or failing that, by post.",
            "Send it by email, or failing that of, by post.",
            "Send it by email, or failing that it reaches by post.",
            "Send it by email, or failing that to post."
        ],
        "answer": 0,
        "why": "Or failing that offers the second route when the first is not taken.",
        "target": "or failing that"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses barring that correctly?",
        "options": [
            "The term ends in May, barring that of, in June.",
            "The term ends in May, barring that the term, in June.",
            "The term ends in May, barring that, in June.",
            "The term ends in May, barring that, in June it."
        ],
        "answer": 2,
        "why": "Barring that stands on its own and names the alternative it opens.",
        "target": "barring that"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what should be written beside the quorum in the form?",
        "options": [
            "When the rule was laid down.",
            "The name of the committee that meets.",
            "The number of bookings already taken.",
            "The hours the hall is open to the public."
        ],
        "answer": 0,
        "why": "\"Put it in, and put the date it was laid down beside it.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, why does the tenant raise the boiler?",
        "options": [
            "He has been paying for a repair.",
            "The flat has been cold since October.",
            "The rent went up without any notice.",
            "The boiler is older than the lease."
        ],
        "answer": 0,
        "why": "\"Then read me the clause because I have been paying for a repair I did not ask for.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, why do the goods in transit keep the old wording?",
        "options": [
            "They were ordered under the old wording.",
            "The buyer has not signed the new order yet.",
            "The supplier shipped them before the grades.",
            "The new wording only covers full lorries."
        ],
        "answer": 0,
        "why": "\"Then the old wording has to be revived for them, or they arrive under no condition at all.\""
    }
];
