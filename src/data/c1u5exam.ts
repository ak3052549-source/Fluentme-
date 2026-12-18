// The 13-item unit exam for C1U5: 5 vocabulary, 3 grammar, 2 pattern, 3 listening.
export const C1U5_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The board will ___ half the surplus to the second team.",
        "options": [
            "allocate",
            "offset",
            "exceed",
            "undergo"
        ],
        "answer": 0,
        "why": "To allocate is to give money or time to one purpose.",
        "asked": true
    },
    {
        "kind": "word",
        "prompt": "The extra shift is the ___ we accepted, and the gain comes next year.",
        "q": "The extra shift is the ___ we accepted, and the gain comes next year.",
        "options": [
            "sacrifice",
            "surplus",
            "quota",
            "levy"
        ],
        "answer": 0,
        "why": "A sacrifice is something valuable given up for a purpose."
    },
    {
        "kind": "word",
        "prompt": "The ___ on every ticket pays for the venue and nothing else.",
        "q": "The ___ on every ticket pays for the venue and nothing else.",
        "options": [
            "levy",
            "quota",
            "surplus",
            "subsidy"
        ],
        "answer": 0,
        "why": "A levy is a tax or fee that is charged for a purpose."
    },
    {
        "kind": "word",
        "prompt": "Wages are the ___ cost: they take two thirds of the budget.",
        "q": "Wages are the ___ cost: they take two thirds of the budget.",
        "options": [
            "dominant",
            "minimal",
            "secondary",
            "occasional"
        ],
        "answer": 0,
        "why": "Dominant means the largest or most important."
    },
    {
        "kind": "word",
        "prompt": "The price has climbed ___ since spring, without a single jump.",
        "q": "The price has climbed ___ since spring, without a single jump.",
        "options": [
            "steadily",
            "roughly",
            "hence",
            "strictly"
        ],
        "answer": 0,
        "why": "Steadily means in a regular way over time."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "had the goods arrived on time, the contract would have been signed.",
            "if had the goods arrived on time, the contract would have been signed.",
            "had the goods arrive on time, the contract would have been signed.",
            "had the goods arrived on time, the contract will be signed."
        ],
        "answer": 0,
        "why": "Had + subject + participle replaces if had, and the result takes would have."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "had we not cut back on travel, the team would have met them.",
            "had we not cut back on travel, the team would met them.",
            "had not we cut back on travel, the team would have met them.",
            "if had we not cut back on travel, the team would have met them."
        ],
        "answer": 0,
        "why": "Not follows had and the subject, and would have takes the participle."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "should the levy change, the service loses a third of its money.",
            "should the levy changes, the service loses a third of its money.",
            "should the levy change, the service lose a third of its money.",
            "if should the levy change, the service loses a third of its money."
        ],
        "answer": 0,
        "why": "Should takes the bare verb and drops if."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The department reduced what it spends on printing. Which sentence says this?",
        "options": [
            "The department cut back on printing.",
            "The department cut back printing on.",
            "The department cut on back printing.",
            "The department was cut back on printing."
        ],
        "answer": 0,
        "why": "Cut back takes on before what was reduced, and the object does not follow back.",
        "target": "cut back"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The board forced the change through in one meeting. Which sentence says this?",
        "options": [
            "The board pushed the change through in one meeting.",
            "The board pushed through it the change in one meeting.",
            "The board pushed on the change through in one meeting.",
            "The board was pushed the change through in one meeting."
        ],
        "answer": 0,
        "why": "Scale back takes the object after it, and a pronoun goes between scale and back.",
        "target": "scale back",
        "q": "The board forced the change through in one meeting. Which sentence says this?"
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, which cost does the speaker call dominant?",
        "options": [
            "The wage bill.",
            "The levy.",
            "The subsidy.",
            "The second van."
        ],
        "answer": 0,
        "listenIndex": 1,
        "why": "\"The wage bill is what dominates, and the order we cut it in gives every department a stake.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, in which year does the second hire pay for itself?",
        "options": [
            "Year two.",
            "Year one.",
            "Both years.",
            "Neither year."
        ],
        "answer": 0,
        "listenIndex": 2,
        "why": "\"Only in year two, which means the saving is imaginary when we need it.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what does he say about Tuesday?",
        "options": [
            "That is when people stop reading.",
            "That is when the review starts.",
            "That is when the numbers arrive.",
            "That is when the board signs."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"Bring both figures on Monday. Tuesday is when people stop reading.\""
    }
];
