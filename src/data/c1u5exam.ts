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
            "surplus",
            "quota",
            "sacrifice",
            "levy"
        ],
        "answer": 2,
        "why": "A sacrifice is something valuable given up for a purpose."
    },
    {
        "kind": "word",
        "prompt": "The ___ on every ticket pays for the venue and nothing else.",
        "q": "The ___ on every ticket pays for the venue and nothing else.",
        "options": [
            "quota",
            "levy",
            "surplus",
            "subsidy"
        ],
        "answer": 1,
        "why": "A levy is a tax or fee that is charged for a purpose."
    },
    {
        "kind": "word",
        "prompt": "Wages are the ___ cost: they take two thirds of the budget.",
        "q": "Wages are the ___ cost: they take two thirds of the budget.",
        "options": [
            "minimal",
            "secondary",
            "occasional"
        ,
            "dominant"],
        "answer": 3,
        "why": "Dominant means the largest or most important."
    },
    {
        "kind": "word",
        "prompt": "The price has climbed ___ since spring, without a single jump.",
        "q": "The price has climbed ___ since spring, without a single jump.",
        "options": [
            "roughly",
            "hence",
            "steadily",
            "strictly"
        ],
        "answer": 2,
        "why": "Steadily means in a regular way over time."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "Had the goods arrived on time, the contract would have been signed.",
            "If had the goods arrived on time, the contract would have been signed.",
            "Had the goods arrive on time, the contract would have been signed.",
            "Had the goods arrived on time, the contract will be signed."
        ],
        "answer": 0,
        "why": "Had + subject + participle replaces if had, and the result takes would have."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "Had we not cut back on travel, the team would met them.",
            "Had not we cut back on travel, the team would have met them.",
            "If had we not cut back on travel, the team would have met them."
        ,
            "Had we not cut back on travel, the team would have met them."],
        "answer": 3,
        "why": "Not follows had and the subject, and would have takes the participle."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "Should the levy changes, the service loses a third of its money.",
            "Should the levy change, the service loses a third of its money.",
            "Should the levy change, the service lose a third of its money.",
            "If should the levy change, the service loses a third of its money."
        ],
        "answer": 1,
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
            "The board pushed through it the change in one meeting.",
            "The board pushed on the change through in one meeting.",
            "The board pushed the change through in one meeting.",
            "The board was pushed the change through in one meeting."
        ],
        "answer": 2,
        "why": "Scale back takes the object after it, and a pronoun goes between scale and back.",
        "target": "scale back",
        "q": "The board forced the change through in one meeting. Which sentence says this?"
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, which cost does the speaker call dominant?",
        "options": [
            "The levy.",
            "The wage bill.",
            "The subsidy.",
            "The second van."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"The wage bill is what dominates, and the order we cut it in gives every department a stake.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what breaks first if they cut back on travel?",
        "options": [
            "It meets nobody for two quarters.",
            "The training budget disappears at once.",
            "The service deteriorates in the first quarter.",
            "The contract is cancelled in the spring."
        ],
        "answer": 0,
        "listenIndex": 2,
        "why": "\"The second team meets nobody for two quarters, and the contract goes quiet.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what does the speaker say the workforce already knows?",
        "options": [
            "That a third are on temporary contracts.",
            "That the review starts in April.",
            "That the gap is four hundred thousand.",
            "That the freeze was his signature."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"They do. A third of them are on temporary contracts, and the notices went out before our meeting.\""
    }
];
