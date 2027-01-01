// C2U20 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C2U20_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The right to see the file comes from a ___ passed by parliament, not from the office's own practice.",
        "options": [
            "statute",
            "ordinance",
            "decree",
            "bylaw"
        ],
        "answer": 0,
        "why": "The statute is the law as written and passed, which is the thing that can be read."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ was passed by the city council and applies only inside the old city wall.",
        "options": ["statute", "bill", "ordinance", "decree"],
        "answer": 2,
        "why": "An ordinance is a rule a local body makes for its own ground."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ was issued by the president at midnight, and no vote was taken in any chamber.",
        "options": [
            "bylaw",
            "decree",
            "writ",
            "summons"
        ],
        "answer": 1,
        "why": "A decree stands without a vote, which is what the sentence says about it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The clause about annual inspections is a ___ and no school has ever been visited.",
        "options": [
            "loophole",
            "exemption",
            "waiver"
        ,
            "dead letter"],
        "answer": 3,
        "why": "A dead letter is a provision everyone knows and nobody applies."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "By two metres the extension ___ the limit set in the permit.",
        "options": ["promulgates", "waives", "infringes", "nullifies"],
        "answer": 2,
        "why": "To infringe is to go past a limit set for you, and a wall goes past a limit. To promulgate is to publish a rule so that it exists, and to waive is to give up a right you hold: a wall does neither. Nullifying makes a provision of no effect, which is an act of whoever holds it."
    },
    {
        "kind": "pattern",
        "q": "Which sentence keeps the requirement in the form a contract uses?",
        "options": [
            "The yards are to be inspected once a year.",
            "The yards are to inspect once a year.",
            "The yards are to be inspect once a year.",
            "The yards is to be inspected once a year."
        ],
        "answer": 0,
        "why": "Are to be takes the past participle, and the plural subject takes are.",
        "target": "are to be inspected"
    },
    {
        "kind": "pattern",
        "q": "Which sentence separates the duty from what the text expects?",
        "options": [
            "The landlord must to repair the roof; the tenant is to report the leak.",
            "The landlord is to must repair the roof; the tenant must to report the leak.",
            "The landlord must repair the roof; the tenant is to report the leak.",
            "The landlord must repairing the roof; the tenant is to reporting the leak."
        ],
        "answer": 2,
        "why": "Must takes the bare verb for the named person, and is to takes the bare verb for the expected act.",
        "target": "must repair the roof"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what happened to the decree of 1961?",
        "options": [
            "It was signed but never published.",
            "It was published but never signed.",
            "It was withdrawn by the committee in 1998.",
            "It was printed and then recalled from the archive."
        ],
        "answer": 0,
        "why": "\"Never promulgated. It was signed, assent was given, and the text was never printed anywhere.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the tenant say she signed when she took the flat?",
        "options": [
            "A waiver of the survey.",
            "A notice about the roof repair.",
            "A copy of the bylaw for the yard.",
            "A register entry for the council."
        ],
        "answer": 0,
        "why": "\"I signed a waiver of the survey when I took the flat, and I did not know what I was signing.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the clerk say she cannot put in the minutes?",
        "options": [
            "What was never said in the room.",
            "The note from the council's lawyer.",
            "The report of the inspection.",
            "The number of yards in the valley."
        ],
        "answer": 0,
        "why": "\"I can put the note in. I cannot put in what the committee did not say.\""
    }
];
