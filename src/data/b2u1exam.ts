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
        "prompt": "I read the whole form but didn't notice the note at the bottom. I ___ it.",
        "options": [
            "overlooked",
            "specified",
            "interpreted",
            "justified"
        ],
        "answer": 0,
        "why": "The note was there, but the reader did not notice it.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The shop needs to ___ the damage before deciding whether a repair is worth doing.",
        "options": [
            "dismiss",
            "underestimate",
            "assess",
            "misunderstand"
        ],
        "answer": 2,
        "why": "The shop needs to judge how serious the damage is.",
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
            "Saving the old version was against the rules.",
            "They are sure they saved the latest version.",
            "It's possible they saved the old version, but they aren't sure.",
            "They still need to save a version later."
        ],
        "answer": 2,
        "why": "Might have means it is possible but not certain."
    },
    {
        "kind": "pattern",
        "patternId": "B2U1-P1",
        "en": true,
        "prompt": "The receipt is inside your bag. You want to take it out and show it to someone. What can you say?",
        "options": [
            "I'll put the receipt into my bag.",
            "I'll pull the receipt out of my bag.",
            "I'll leave the receipt inside my bag.",
            "I'll pull my bag out of the cupboard."
        ],
        "answer": 1,
        "why": "The receipt moves from inside the bag to outside it."
    },
    {
        "kind": "pattern",
        "patternId": "B2U1-P1",
        "en": true,
        "prompt": "The cable is inside the drawer. Which sentence uses it correctly?",
        "options": [
            "I pulled out it of the drawer.",
            "I pulled the drawer out of it.",
            "I pulled it out of the drawer.",
            "I pulled it out the drawer of."
        ],
        "answer": 2,
        "why": "With it, the pronoun goes between pull and out."
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, where will the workshop take place?",
        "options": [
            "Room 12",
            "At the back entrance",
            "By the front door",
            "Room 21"
        ],
        "answer": 3,
        "why": "\"Room 21 is free and your tutor is already there.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what has the customer already checked with their bank?",
        "options": [
            "The bank shows only one payment.",
            "A second payment has been refunded.",
            "The delivery fee was paid separately.",
            "The original payment was cancelled."
        ],
        "answer": 0,
        "why": "\"No, there's just the original amount.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what shows that the customer's laptop can still charge?",
        "options": [
            "The customer says the battery was replaced under the guarantee last year.",
            "The technician tests it with a spare charger and the light comes on.",
            "The technician says the laptop must stay in the shop for a week of tests.",
            "The customer remembers the same fault being fixed in the same shop before."
        ],
        "answer": 1,
        "why": "\"Let me try this spare charger.\" ... \"The light just came on.\"",
        "listenIndex": 3
    }
];
