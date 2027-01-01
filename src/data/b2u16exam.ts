// The 13-item unit exam for B2U16: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U16_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "A small ___ fixed the login bug overnight.",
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
        "prompt": "The ___ came when the app tried to load a photo.",
        "options": [
            "database",
            "privacy",
            "crash",
            "adoption"
        ],
        "answer": 2,
        "why": "A crash is a sudden failure, and it comes when the app tries to load a photo."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Two ___ bugs held the release back for a month.",
        "options": [
            "compatible",
            "critical",
            "permanent",
            "accessible"
        ],
        "answer": 1,
        "why": "A critical fault is serious enough to stop the release."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Every customer record sits in one ___ that nobody backs up.",
        "options": [
            "browser",
            "network",
            "hardware"
        ,
            "database"],
        "answer": 3,
        "why": "The database is the store the data lives in."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The old printer is not ___ with the new laptops.",
        "options": [
            "critical",
            "secure",
            "compatible",
            "permanent"
        ],
        "answer": 2,
        "why": "Compatible means able to work with the systems already in use."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Without ___, the form cannot be completed at home.",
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
            "At nine on Thursday we will rolled out the patch.",
            "At nine on Thursday we will be rolled out the patch.",
            "At nine on Thursday we will rolling out the patch."
        ,
            "At nine on Thursday we will be rolling out the patch."],
        "answer": 3,
        "why": "Will be + -ing marks work in progress at a future time."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“While you are at lunch, the server will be running the migration.” What does this mean?",
        "options": [
            "The migration is finished before lunch, and the server is free.",
            "The migration will be in progress during lunch.",
            "The migration will never run, and the server stays as it is.",
            "The server will be off at lunch, and the migration waits."
        ],
        "answer": 1,
        "why": "The activity is in progress around that time, not completed."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The new schedule reaches one depot before the others. Which sentence says this?",
        "options": [
            "We roll out to one depot first.",
            "We roll out one depot first.",
            "We roll out for one depot first.",
            "We roll out on one depot first."
        ],
        "answer": 0,
        "why": "Roll out takes to before the users who get the release.",
        "target": "roll out"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "There is a step by the back door that you must watch for. Which sentence says this?",
        "options": [
            "Look out the step by the back door.",
            "Look out to the step by the back door.",
            "Look out for the step by the back door.",
            "Look the step out by the back door."
        ],
        "answer": 2,
        "why": "Look out takes for before the thing you are warned about.",
        "target": "look out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, how long does the approval take?",
        "options": [
            "A week.",
            "Two days.",
            "A month.",
            "An hour."
        ],
        "answer": 0,
        "why": "\"Two lines, and it needs approval, which takes a week.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what did the response time rise to?",
        "options": [
            "Four hundred milliseconds.",
            "Two hundred milliseconds.",
            "Six hundred milliseconds.",
            "One hundred milliseconds."
        ],
        "answer": 0,
        "why": "\"From two hundred milliseconds to four hundred.\" Two hundred is where it started, not where it rose to.",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, how many faults get a permanent fix?",
        "options": [
            "Two.",
            "Three.",
            "One.",
            "None."
        ],
        "answer": 0,
        "why": "\"Two get a permanent fix in the next release, and one stays open.\"",
        "listenIndex": 3
    }
];
