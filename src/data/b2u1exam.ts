export const B2U1_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The shop says the repair will cost about $80, but they haven't opened the laptop yet. What did they give me?",
        "options": [
            "a reminder",
            "an estimate",
            "a replacement",
            "compensation"
        ],
        "answer": 1,
        "why": "An estimate is a rough price given before the work is done, not a final one.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The number on the receipt matches the number in the shop's records. The two records are ___.",
        "options": [
            "unrelated",
            "suspicious",
            "inconsistent",
            "consistent"
        ],
        "answer": 3,
        "why": "Consistent means the two records say the same thing, so nothing contradicts.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "We ___ one line of the contract, and the mistake cost us a week.",
        "options": [
            "overlooked",
            "specified",
            "interpreted",
            "justified"
        ],
        "answer": 0,
        "why": "To overlook is to fail to notice something, and one line of the contract went unnoticed.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Before the sale, a surveyor will ___ the condition of the roof and the walls.",
        "options": [
            "dismiss",
            "underestimate",
            "assess",
            "misunderstand"
        ],
        "answer": 2,
        "why": "Assess means judge the condition of something after looking at it closely.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The bank shows only one payment, so I can ___ a second payment as the cause of this problem.",
        "options": [
            "follow up",
            "rule out",
            "ask for",
            "figure out"
        ],
        "answer": 1,
        "why": "One payment means a second payment can be excluded.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I emailed the repair shop on Monday. If they haven't replied by Thursday, I'll ___ with them.",
        "options": [
            "rule out",
            "pull out",
            "overlook",
            "follow up"
        ],
        "answer": 3,
        "why": "This is another contact after the first message.",
        "asked": true
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "The edit log shows that the room list changed under a reception login. I'm almost certain one of the receptionists updated it. Which sentence makes that deduction in the correct form?",
        "options": [
            "One of the receptionists must have updated it.",
            "One of the receptionists must has updated it.",
            "One of the receptionists must have update it.",
            "One of the receptionists must updated it."
        ],
        "answer": 0,
        "why": "A strong deduction about the past uses must have and the past participle."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“I might have saved the old version.” What does the speaker mean?",
        "options": [
            "Saving the old version was against the rules, so they did not do it.",
            "They are sure they saved the latest version, and the old one is gone.",
            "It's possible they saved the old version, but they aren't sure.",
            "They still need to save a version later, and the old one is lost."
        ],
        "answer": 2,
        "why": "Might have means it is possible but not certain."
    },
    {
        "kind": "pattern",
        "en": true,
        "patternId": "B2U1-P1",
        "prompt": "The two receipts show different amounts and you want to know why. Which sentence is correct?",
        "options": [
            "I can't figure it out.",
            "I can't figure out it.",
            "I can't out figure it.",
            "I can't figure it."
        ],
        "answer": 0,
        "why": "Figure out is separable: a pronoun goes between figure and out.",
        "target": "figure out"
    },
    {
        "kind": "pattern",
        "en": true,
        "patternId": "B2U1-P1",
        "prompt": "The receipt proves that no second payment was taken. Which sentence says this?",
        "options": [
            "We can rule out a second payment.",
            "We can rule out of a second payment.",
            "We can rule out to a second payment.",
            "We can rule a second payment out of."
        ],
        "answer": 0,
        "why": "Rule out takes the thing you exclude directly, with no preposition.",
        "target": "rule out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, where does the arrow next to Room 21 point?",
        "options": [
            "To the car park",
            "To the back entrance",
            "To the stairs behind him",
            "To the front door"
        ],
        "answer": 2,
        "why": "\"It points to the stairs behind me. The lift is there too.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why did the customer think the second email was suspicious?",
        "options": [
            "It came from the supplier instead of the store.",
            "It asked for the order number on the receipt.",
            "The address it came from was not the shop's.",
            "It arrived after the refund had already been paid."
        ],
        "answer": 2,
        "why": "\"It looked suspicious because the sender's address was different.\" The supplier is ruled out in the same call, and the assistant says their own payment emails always show the order number, so asking for it is not what made this one suspicious.",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, how long may the customer keep the spare charger?",
        "options": [
            "Until the replacement arrives.",
            "Until the shop closes today.",
            "For a week while it is ordered.",
            "Until tomorrow afternoon."
        ],
        "answer": 1,
        "why": "\"You can borrow it for today ... you'll need to bring it back before we close.\"",
        "listenIndex": 3
    }
];
