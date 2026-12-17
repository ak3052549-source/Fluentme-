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
        "en": true,
        "prompt": "Without the ___ , the fare would double in April.",
        "options": [
            "subsidy",
            "quota",
            "levy",
            "turnover"
        ],
        "answer": 0,
        "why": "A subsidy is money paid to keep a price or a service low.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The region was given a ___ of forty new posts.",
        "options": [
            "quota",
            "levy",
            "surplus",
            "stake"
        ],
        "answer": 0,
        "why": "A quota is a fixed amount someone is allowed or required to have.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the shortfall only became clear in March.",
        "options": [
            "magnitude",
            "tolerance",
            "parameter",
            "sacrifice"
        ],
        "answer": 0,
        "why": "Magnitude is the great size or importance of something.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Without the second team, the service will ___ by June.",
        "options": [
            "deteriorate",
            "diminish",
            "halt",
            "plunge"
        ],
        "answer": 0,
        "why": "To deteriorate is to become worse.",
        "asked": true
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "had the payment arrived on time, the order would have been different.",
            "if had the payment arrived on time, the order would have been different.",
            "had the payment arrive on time, the order would have been different.",
            "had the payment arrived on time, the order would be different."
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
        "prompt": "We reduced what we spend on travel. Which sentence says this?",
        "options": [
            "We cut back on travel.",
            "We cut back travel on.",
            "We cut on back travel.",
            "We were cut back on travel."
        ],
        "answer": 0,
        "why": "Cut back takes on before what was reduced, and it is not used in the passive.",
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
        "en": true,
        "prompt": "In Listening 1, what does the chair say is the dominant cost?",
        "options": [
            "The wage bill.",
            "The second review.",
            "The travel budget.",
            "The levy."
        ],
        "answer": 0,
        "why": "\"Then the dominant cost is the wage bill, and everyone in this room knows it.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, when does the second hire pay for itself?",
        "options": [
            "In year two.",
            "In year one.",
            "In two quarters.",
            "Never."
        ],
        "answer": 0,
        "why": "\"The second hire offsets the loss of the first contract, but only in year two.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what will the manager remember?",
        "options": [
            "Who warned him.",
            "The order of the cuts.",
            "The second payment.",
            "The minutes."
        ],
        "answer": 0,
        "why": "\"Then we undergo this whole meeting again, and I will remember who warned me.\"",
        "listenIndex": 3
    }
];
