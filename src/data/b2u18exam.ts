// The 13-item unit exam for B2U18: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U18_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is in the control board, and the board costs more than the machine.",
        "options": [
            "fault",
            "jam",
            "bulb",
            "proof"
        ],
        "answer": 0,
        "why": "A fault is a break or weakness in a machine that stops it working properly."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The screen ___ at the same point every time, and the shop cannot reproduce it.",
        "options": [
            "freezes",
            "clogs",
            "mends",
            "responds"
        ],
        "answer": 0,
        "why": "A screen that freezes stops answering and stops moving."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The filter ___ every three weeks, and nobody knew the machine had one.",
        "options": [
            "clogs",
            "crashes",
            "appoints",
            "awaits"
        ],
        "answer": 0,
        "why": "Something that clogs fills with dirt so that nothing passes."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The belt is ___ but not broken, and that is why it slips.",
        "options": [
            "worn",
            "useless",
            "scheduled",
            "waterproof"
        ],
        "answer": 0,
        "why": "A worn part is thin or damaged from long use, which is not the same as broken."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "They ___ Tuesday morning, and nobody came.",
        "options": [
            "appointed",
            "mended",
            "clogged",
            "shut down"
        ],
        "answer": 0,
        "why": "To appoint is to fix a time officially."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The engineer is ___ until Thursday, and the machine is full.",
        "options": [
            "unavailable",
            "inconvenient",
            "mechanical",
            "self-service"
        ],
        "answer": 0,
        "why": "Unavailable means not able to be had or reached."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence says what was expected to happen and did not?",
        "options": [
            "The engineer was supposed to come on Tuesday.",
            "The engineer supposed to come on Tuesday.",
            "The engineer was supposing to come on Tuesday.",
            "The engineer supposed come on Tuesday."
        ],
        "answer": 0,
        "why": "Be supposed to takes the verb be in the past for something that was expected and did not happen."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“You are not supposed to open up the back.” What does this mean?",
        "options": [
            "Opening the back is not allowed.",
            "You do not know how to open the back.",
            "The back cannot be opened at all.",
            "You will open the back later."
        ],
        "answer": 0,
        "why": "Not supposed to means it is against the rule or the agreement."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The system was stopped for an hour and the hour became a day. Which sentence puts the pronoun in the right place?",
        "options": [
            "They shut it down for an hour.",
            "They shut down it for an hour.",
            "They shut down to it for an hour.",
            "They shut it for an hour down."
        ],
        "answer": 0,
        "why": "Shut down is separable: a pronoun goes between shut and down.",
        "target": "shut down"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The lift stops working twice a year, and both times it is the door. Which sentence says this?",
        "options": [
            "The lift breaks down twice a year.",
            "The lift breaks down the door twice a year.",
            "They break down the lift twice a year.",
            "The lift breaks down to twice a year."
        ],
        "answer": 0,
        "why": "Break down takes no object when it means stop working: the machine is the subject.",
        "target": "break down"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why does Nour tell Samir not to open up the back?",
        "options": [
            "The guarantee is gone the moment he does.",
            "The back is too heavy for one person.",
            "The engineer is already on his way.",
            "The filter is not behind the back."
        ],
        "answer": 0,
        "why": "\"Then do not open the back of this one, because the guarantee goes the moment you do.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, who pays for a damaged seal and who pays for a worn belt?",
        "options": [
            "The customer pays for the seal and the guarantee covers the belt.",
            "The guarantee covers both the seal and the worn belt this time.",
            "The customer pays for both, and the shop keeps the old part.",
            "The guarantee covers the seal only, and the customer pays the rest."
        ],
        "answer": 0,
        "why": "\"Because a damaged seal is your fault and a worn belt is theirs.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, why is the visit not really scheduled?",
        "options": [
            "No date was given and no confirmation came.",
            "The engineer is on holiday until the end of the week.",
            "The part has not arrived from the supplier yet.",
            "The shop cancelled it and never called him back."
        ],
        "answer": 0,
        "why": "\"She did not say, and no confirmation came.\"",
        "listenIndex": 3
    }
];
