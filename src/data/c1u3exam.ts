// The 13-item unit exam for C1U3: 5 vocabulary, 3 grammar, 2 pattern, 3 listening.
export const C1U3_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Under the council's own rules, two unanswered letters ___ a refusal.",
        "options": [
            "constitute",
            "formulate",
            "comply",
            "prioritise"
        ],
        "answer": 0,
        "why": "Constitute means to be or count as something.",
        "asked": true
    },
    {
        "kind": "word",
        "prompt": "The ___ for the year came to more than the whole grant.",
        "q": "The ___ for the year came to more than the whole grant.",
        "options": [
            "completion",
            "timeline",
            "expenditure",
            "subsequent"
        ],
        "answer": 2,
        "why": "Expenditure is money that has actually been spent."
    },
    {
        "kind": "word",
        "prompt": "The ___ on the whole plan is one number: what the council will pay.",
        "q": "The ___ on the whole plan is one number: what the council will pay.",
        "options": [
            "endorsement",
            "constraint",
            "protocol",
            "milestone"
        ],
        "answer": 1,
        "why": "A constraint is something that limits what can be done."
    },
    {
        "kind": "word",
        "prompt": "There was no ___ that the stock had run low.",
        "q": "There was no ___ that the stock had run low.",
        "options": [
            "assumption",
            "shortage",
            "circulation",
            "indication"
        ],
        "answer": 3,
        "why": "An indication is a sign that something is true."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The minutes ___ each objection in the order it was raised.",
        "options": [
            "draw up",
            "sign off",
            "set out",
            "notify"
        ],
        "answer": 2,
        "why": "To set out is to describe something in writing in an organised way.",
        "asked": true
    },
    {
        "kind": "grammar",
        "pointId": "C1G3",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "It is still widely held that the tender was decided in advance.",
            "It is still widely hold that the tender was decided in advance.",
            "It is still widely held that the tender the decision in advance.",
            "It is still widely held that the tender was deciding in advance."
        ],
        "answer": 0,
        "why": "The participle is held, and the clause after that needs a verb of its own."
    },
    {
        "kind": "grammar",
        "pointId": "C1G3",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The minutes are now generally agree to have been taken down incorrectly.",
            "The minutes are now generally agreed to have taken down incorrectly.",
            "The minutes now generally agreed to have been taken down incorrectly.",
            "The minutes are now generally agreed to have been taken down incorrectly."
        ],
        "answer": 3,
        "why": "Agreed is the participle, the passive needs have been, and the subject needs are before it."
    },
    {
        "kind": "grammar",
        "pointId": "C1G3",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The order is widely held to has been placed twice.",
            "The order is widely held to have been placed twice.",
            "The order is widely hold to have been placed twice.",
            "The order is widely held to have being placed twice."
        ],
        "answer": 1,
        "why": "Held takes to + perfect infinitive: to have been placed."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "She wrote the summary from the recording. Which sentence says this?",
        "options": [
            "She drew up the summary from the recording.",
            "She drew up it from the recording.",
            "She drawn up the summary from the recording.",
            "She drew the recording up from the summary."
        ],
        "answer": 0,
        "why": "Draw up takes the object after it, but a pronoun goes between draw and up: drew it up, never drew up it.",
        "target": "draw up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The note lists in order what was agreed and what was set aside. Which sentence says this?",
        "options": [
            "The note sets out it in order, agreement first and exception second.",
            "The note sets them out what was agreed and what was set aside.",
            "The note sets out the agreement and the exception in order.",
            "The note sets out to record the agreement and the exception."
        ],
        "answer": 2,
        "why": "Set out takes the object after it, and a pronoun goes between set and out: set them out, never set out them.",
        "target": "set out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, how far did the first milestone slip?",
        "options": [
            "By two quarters.",
            "By three weeks.",
            "By one month.",
            "It did not slip."
        ],
        "answer": 1,
        "why": "\"The first milestone was the signed contract, and it slipped by three weeks.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why was the objection rejected?",
        "options": [
            "The numbers changed after March.",
            "The panel never read the objection.",
            "The budget was never approved.",
            "The cost is small enough to carry."
        ],
        "answer": 3,
        "why": "\"It would, but the overspend is small enough to carry.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, who measures the numbers the report needs?",
        "options": [
            "The director.",
            "The board.",
            "The panel.",
            "The finance officer."
        ],
        "answer": 2,
        "why": "\"The panel measures it, and the report comes in July.\"",
        "listenIndex": 3
    }
];
