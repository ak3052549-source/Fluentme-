// C1U10 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C1U10_EXAM = [
    {
        "kind": "word",
        "prompt": "The article ___ that the fee rose in July, and prints no document.",
        "q": "The article ___ that the fee rose in July, and prints no document.",
        "options": [
            "alleges",
            "testifies",
            "denounces",
            "perceives"
        ],
        "answer": 0,
        "why": "To allege is to say something is true without proof."
    },
    {
        "kind": "word",
        "prompt": "The log proves the time, and one driver will ___ to the instruction that never arrived.",
        "q": "The log proves the time, and one driver will ___ to the instruction that never arrived.",
        "options": [
            "object",
            "refer",
            "testify",
            "consent"
        ],
        "answer": 2,
        "why": "To testify is to give evidence, and the driver is the witness."
    },
    {
        "kind": "word",
        "prompt": "One line of ___ is owed to the driver who worked through the night.",
        "q": "One line of ___ is owed to the driver who worked through the night.",
        "options": [
            "instruction",
            "compassion",
            "obligation",
            "relevance"
        ],
        "answer": 1,
        "why": "Compassion is sympathy for someone's difficulty."
    },
    {
        "kind": "word",
        "prompt": "The board read the proposal ___: two gaps, both in our figures.",
        "q": "The board read the proposal ___: two gaps, both in our figures.",
        "options": [
            "openly",
            "broadly",
            "reasonably"
        ,
            "critically"],
        "answer": 3,
        "why": "Critically means judging what is good or bad."
    },
    {
        "kind": "word",
        "prompt": "The policy ___ booking twice in one month.",
        "q": "The policy ___ booking twice in one month.",
        "options": [
            "precedes",
            "derives",
            "prohibits",
            "reinforces"
        ],
        "answer": 2,
        "why": "To prohibit is to forbid."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The director defended the driver in front of the board. Which sentence says this?",
        "options": [
            "The director stood up for the driver.",
            "The director stood the driver up for.",
            "The director stood for up the driver.",
            "The director was stood up for the driver."
        ],
        "answer": 0,
        "why": "Stand up for means defend: stood up for the driver.",
        "asked": true,
        "target": "stand up for"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The spokesman made the loss seem smaller than it was. Which sentence says this?",
        "options": [
            "The spokesman played down it the loss.",
            "The spokesman played on the loss down.",
            "The spokesman played the loss down.",
            "The spokesman was played down the loss."
        ],
        "answer": 2,
        "why": "Play down takes its object between the verb and down, or after it: played the loss down.",
        "asked": true,
        "target": "play down"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the speaker want sent to the clerk first?",
        "options": [
            "A letter of appreciation.",
            "A copy of the minutes.",
            "The first draft of the reply.",
            "A note on the tone of the meeting."
        ],
        "answer": 0,
        "why": "\"I want to send the clerk a letter of appreciation before we publish anything.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what would an outside observer have spotted?",
        "options": [
            "The omission, as early as April.",
            "The cost, once it was published.",
            "Nothing; the review was clean.",
            "The paperwork, in May."
        ],
        "answer": 0,
        "why": "\"An observer from outside would have spotted the gap back in April.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the rule prohibit before June?",
        "options": [
            "Paying twice.",
            "Publishing the tables.",
            "Correcting a figure.",
            "Crediting the clerk."
        ],        "answer": 0,
        "why": "\"The rule prohibits paying twice before June, and that is the whole constraint.\"",
        "listenIndex": 3
    }
];
