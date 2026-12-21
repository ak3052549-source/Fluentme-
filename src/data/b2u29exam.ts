// The 13-item unit exam for B2U29: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U29_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "He felt a ___ in his back after lifting the box alone.",
        "options": [
            "strain",
            "bruise",
            "bandage",
            "joint"
        ],
        "answer": 0,
        "why": "A strain is what you get by asking too much of a muscle too early."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "After the cast came off, the ___ in my leg lasted a month.",
        "options": [
            "mobility",
            "discharge",
            "weakness",
            "massage"
        ],
        "answer": 2,
        "why": "Weakness is the strength that has not come back yet."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Her ___ took six months and two setbacks.",
        "options": [
            "Bruise",
            "Recovery",
            "Wrist",
            "Elbow"
        ],
        "answer": 1,
        "why": "Recovery is the period between the injury and the old life, and hers took six months and survived two setbacks."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The cut ___ faster when the bandage stays on.",
        "options": [
            "limps",
            "stretches",
            "discourages"
        ,
            "heals"],
        "answer": 3,
        "why": "To heal is for the body to close the damage itself, and a cut under a bandage does that faster."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The nurse put a ___ round the ankle to keep it still.",
        "options": [
            "ache",
            "specialist",
            "bandage",
            "surgery"
        ],
        "answer": 2,
        "why": "The bandage holds the joint still while the muscle recovers."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "My back is ___ after a long drive, and it loosens by lunchtime.",
        "options": [
            "stiff",
            "steady",
            "gradual",
            "motivated"
        ],
        "answer": 0,
        "why": "Stiff means unable to move freely, and it is worst in the morning."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence says that something was done and did not need to be done?",
        "options": [
            "You didn't need to come yesterday.",
            "You don't need to come yesterday.",
            "You needn't come yesterday."
        ,
            "You needn't have come yesterday."],
        "answer": 3,
        "why": "needn't have + past participle: the action happened, and it was not necessary."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“I didn't need to book; they took me the same day.” What does this mean?",
        "options": [
            "I booked, and it was not necessary after all.",
            "I did not book, and it was not necessary.",
            "I booked because it was necessary that day.",
            "I did not book, and I regretted it later."
        ],
        "answer": 1,
        "why": "didn't need to + infinitive: no action, and no necessity."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Young players return to their old level after an injury in a month. Which sentence says this?",
        "options": [
            "Young players bounce back from an injury.",
            "Young players bounce back an injury.",
            "Young players bounce back to an injury.",
            "Young players bounce back on an injury."
        ],
        "answer": 0,
        "why": "Bounce back takes from before the setback you recover from.",
        "target": "bounce back"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "She survived the surgery better than the surgeon expected. Which sentence says this?",
        "options": [
            "She came through from the surgery well.",
            "She came through of the surgery well.",
            "She came through the surgery well.",
            "She came the surgery through well."
        ],
        "answer": 2,
        "why": "Come through takes the difficulty directly, with no preposition.",
        "target": "come through"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the man say the swelling is not?",
        "options": [
            "The bruise.",
            "The measure.",
            "The strain.",
            "The tear."
        ],
        "answer": 1,
        "why": "\"The swelling is not the measure.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, how does the man tell sore from damaged?",
        "options": [
            "Sore stays for a week after the run, and damaged leaves within a single day.",
            "Sore sits in the joint and the tendon; damaged is deep in the muscle and stays.",
            "Sore comes with a bruise and a swelling; damaged comes with neither of them."
        ,
            "Sore arrives the next day and leaves in two; damaged arrives at once and stays."],
        "answer": 3,
        "why": "\"Sore arrives the next day and leaves in two. What is damaged arrives at once and stays.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the man tell the woman to do about the four kilometres?",
        "options": [
            "Run them twice a week and no further.",
            "Run five kilometres instead of four.",
            "Stay away from them for three weeks.",
            "Stop running altogether for a month."
        ],
        "answer": 2,
        "why": "\"Stay away from the four kilometres for three weeks.\"",
        "listenIndex": 3
    }
];
