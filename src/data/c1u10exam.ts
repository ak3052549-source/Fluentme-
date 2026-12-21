// C1U10 exam: 13 items, 5 word, 3 grammar, 2 pattern, 3 listening.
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
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "Walking into the room, the chair asked for the file.",
            "Walking into the room, the file was on the table.",
            "Walked into the room, the chair asked for the file.",
            "Walking into the room, the file asked for the chair."
        ],
        "answer": 0,
        "why": "The subject of the participle clause is the subject of the sentence: the chair walked in."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The notice was sent in May, left two depots uninformed.",
            "The notice was sent in May, leave two depots uninformed.",
            "The notice was sent in May, leaves two depots uninformed."
        ,
            "The notice was sent in May, leaving two depots uninformed."],
        "answer": 3,
        "why": "A result is expressed with -ing: leaving."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "Writing in a hurry, the notice contained two errors.",
            "Written in a hurry, the notice contained two errors.",
            "Wrote in a hurry, the notice contained two errors.",
            "Written in a hurry, the notice was contained two errors."
        ],
        "answer": 1,
        "why": "The notice was written, so the clause is passive: written in a hurry."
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
        "prompt": "In Listening 1, what does the speaker say the reply carries?",
        "options": [
            "Two checkable claims.",
            "One checkable claim.",
            "Three checkable claims.",
            "No checkable claim."
        ],
        "answer": 1,
        "why": "\"So the reply carries one checkable claim, and the rhetoric gets one paragraph.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what did the office take the review to be?",
        "options": [
            "A favour.",
            "A correction.",
            "A record."
        ,
            "An attack."],
        "answer": 3,
        "why": "\"The office perceived the whole review as an attack, so a concession will read as weakness.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what is the aim of the reply?",
        "options": [
            "That the complaint is withdrawn.",
            "That the clerk is moved.",
            "That the record is right.",
            "That the review is published."
        ],
        "answer": 2,
        "why": "\"The aim is that the record is right.\"",
        "listenIndex": 3
    }
];
