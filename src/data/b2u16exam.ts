// The 13-item unit exam for B2U16: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U16_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is two lines, and it took a week to approve.",
        "options": [
            "patch",
            "sprint",
            "status",
            "icon"
        ],
        "answer": 0,
        "why": "A patch is a small fix added to a released version."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ happens only on the older phones, and only in the morning.",
        "options": [
            "crash",
            "warning",
            "privacy",
            "adoption"
        ],
        "answer": 0,
        "why": "A crash is a sudden failure, and it happens on the older phones."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "One ___ fault stops the release, and eleven small ones do not.",
        "options": [
            "critical",
            "compatible",
            "permanent",
            "accessible"
        ],
        "answer": 0,
        "why": "A critical fault is serious enough to stop the release."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ takes twenty minutes to copy and two hours to check.",
        "options": [
            "database",
            "browser",
            "network",
            "hardware"
        ],
        "answer": 0,
        "why": "The database is the store the data lives in."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The new version is ___ with everything except the oldest phone.",
        "options": [
            "compatible",
            "critical",
            "secure",
            "permanent"
        ],
        "answer": 0,
        "why": "Compatible means able to work with the systems already in use."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The first line of ___ is a page, and the second is a person.",
        "options": [
            "assistance",
            "adoption",
            "stability",
            "privacy"
        ],
        "answer": 0,
        "why": "Assistance is help given to someone who needs it."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence says what will be in progress at nine on Thursday?",
        "options": [
            "At nine on Thursday we will be rolling out the patch.",
            "At nine on Thursday we will rolled out the patch.",
            "At nine on Thursday we will be rolled out the patch.",
            "At nine on Thursday we will rolling out the patch."
        ],
        "answer": 0,
        "why": "Will be + -ing marks work in progress at a future time."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“While you are at lunch, the server will be running the migration.” What does this mean?",
        "options": [
            "The migration is finished before lunch, and the server is free.",
            "The migration will never run, and the server stays as it is.",
            "The migration will be in progress during lunch.",
            "The server will be off at lunch, and the migration waits."
        ],
        "answer": 2,
        "why": "The activity is in progress around that time, not completed."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The release goes to ten per cent of users first, and to everyone on Friday. Which sentence says this?",
        "options": [
            "We roll out to ten per cent first.",
            "We roll out ten per cent first.",
            "We roll out for ten per cent first.",
            "We roll out on ten per cent first."
        ],
        "answer": 0,
        "why": "Roll out takes to before the users who get the release.",
        "target": "roll out"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The old phones are where it crashes, so be careful of them. Which sentence says this?",
        "options": [
            "Look out for the old phones.",
            "Look out the old phones.",
            "Look out to the old phones.",
            "Look the old phones out."
        ],
        "answer": 0,
        "why": "Look out takes for before the thing you are warned about.",
        "target": "look out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why can the release still go on Thursday?",
        "options": [
            "The critical fault was fixed overnight by the team.",
            "They roll out to a small group first and monitor.",
            "The old phones are not supported in this release.",
            "The approval came early from the security team."
        ],
        "answer": 1,
        "why": "\"It can go, if we roll out to ten per cent first.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what causes the slow response time?",
        "options": [
            "The migration running twice.",
            "The office network dropping.",
            "The database being too small.",
            "Too many users at once."
        ],
        "answer": 1,
        "why": "\"The network is the problem: the office connection dropped twice.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the woman ask for?",
        "options": [
            "A second way to send the file, by message.",
            "A new browser that works on the old phones.",
            "The release to be withdrawn until Monday.",
            "More people on the support line at night."
        ],
        "answer": 0,
        "why": "\"A second way to send the file, a download link sent by message, for the old phones.\"",
        "listenIndex": 3
    }
];
