// The 13-item unit exam for B2U29: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U29_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ is what you get when you do the right exercise one week too early.",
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
        "prompt": "The ___ is in the calf, not in the knee, and nobody looks there.",
        "options": [
            "weakness",
            "mobility",
            "discharge",
            "massage"
        ],
        "answer": 0,
        "why": "Weakness is the strength that has not come back yet, and it sits in the calf."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ is not a rest; it is a job with hours.",
        "options": [
            "Recovery",
            "Bruise",
            "Wrist",
            "Elbow"
        ],
        "answer": 0,
        "why": "Recovery is the period between the injury and the old life, and it has hours like a job."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The bone ___ in six weeks whether you are patient or not.",
        "options": [
            "heals",
            "limps",
            "stretches",
            "discourages"
        ],
        "answer": 0,
        "why": "To heal is for the body to close the damage by itself, in its own time."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ does the work the muscle is not allowed to do.",
        "options": [
            "bandage",
            "ache",
            "specialist",
            "surgery"
        ],
        "answer": 0,
        "why": "The bandage holds the joint still while the muscle recovers."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The knee is ___ for twenty minutes every morning, and then it is fine.",
        "options": [
            "steady",
            "stiff",
            "gradual",
            "motivated"
        ],
        "answer": 1,
        "why": "Stiff means unable to move freely, and it is worst in the morning."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence says that something was done and did not need to be done?",
        "options": [
            "You didn't need to come yesterday.",
            "You needn't have come yesterday.",
            "You don't need to come yesterday.",
            "You needn't come yesterday."
        ],
        "answer": 1,
        "why": "needn't have + past participle: the action happened, and it was not necessary."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“I didn't need to book; they took me the same day.” What does this mean?",
        "options": [
            "I booked, and it was not necessary after all.",
            "I booked because it was necessary that day.",
            "I did not book, and it was not necessary.",
            "I did not book, and I regretted it later."
        ],
        "answer": 2,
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
            "She came through the surgery well.",
            "She came through from the surgery well.",
            "She came through of the surgery well.",
            "She came the surgery through well."
        ],
        "answer": 0,
        "why": "Come through takes the difficulty directly, with no preposition.",
        "target": "come through"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the man say the swelling is not?",
        "options": [
            "The measure.",
            "The bruise.",
            "The strain.",
            "The tear."
        ],
        "answer": 0,
        "why": "\"The swelling is not the measure.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, how does the man tell sore from damaged?",
        "options": [
            "Sore arrives the next day and leaves in two; damaged arrives at once and stays.",
            "Sore stays for a week after the run, and damaged leaves within a single day.",
            "Sore sits in the joint and the tendon; damaged is deep in the muscle and stays.",
            "Sore comes with a bruise and a swelling; damaged comes with neither of them."
        ],
        "answer": 0,
        "why": "\"Sore arrives the next day and leaves in two. What is damaged arrives at once and stays.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the man tell the woman to do about the four kilometres?",
        "options": [
            "Run them twice a week and no further.",
            "Stay away from them for three weeks.",
            "Run five kilometres instead of four.",
            "Stop running altogether for a month."
        ],
        "answer": 1,
        "why": "\"Stay away from the four kilometres for three weeks.\"",
        "listenIndex": 3
    }
];
