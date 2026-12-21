// C2U13 exam: thirteen items in the 5/3/2/3 shape.
export const C2U13_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "He answered a question about waiting lists with a ___ about hard-working families.",
        "options": [
            "platitude",
            "manifesto",
            "trajectory",
            "stewardship"
        ],
        "answer": 0,
        "why": "A platitude is worn enough that everyone agrees and nothing follows from it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ published the list before the vote, and the list is still on file.",
        "options": [
            "electorate",
            "incumbent",
            "manifesto",
            "deliverable"
        ],
        "answer": 2,
        "why": "The manifesto is the published list of what will be done if the power is granted."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The delay was ___ and the patients paid for it, not the ministry.",
        "options": [
            "complacent",
            "expedient",
            "demagogic",
            "out of touch"
        ],
        "answer": 1,
        "why": "Expedient means convenient for the purpose at hand, with the cost paid later or by somebody else."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Two years of quiet turned into ___, and nobody asked for the second clinic.",
        "options": [
            "betrayal",
            "disillusion",
            "complacency",
            "austerity"
        ],
        "answer": 2,
        "why": "Complacency is satisfaction with the record that stops anyone asking for more."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ was already downward when the promise was made, and nobody said so.",
        "options": [
            "trajectory",
            "deliverable",
            "imprisonment",
            "manifesto"
        ],
        "answer": 0,
        "why": "A trajectory is the path a thing is on, read forward from where it has been."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "whoever counted the votes have kept the sheet, and the sheet has the date.",
            "whoever counted the votes has kept the sheet, and the sheet has the date on it.",
            "whomever counted the votes has kept the sheet, and the sheet has the date on it.",
            "whoever counted the votes has kept the sheet, and the sheet it has the date."
        ],
        "answer": 1,
        "why": "Whoever is the subject of counted, the clause takes a singular verb, and the case is nominative."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "whatever the ministry says, the room has one nurse.",
            "whatever the ministry says it, the room has one nurse.",
            "whatever says the ministry, the room has one nurse.",
            "whatever the ministry saying, the room has one nurse."
        ],
        "answer": 0,
        "why": "Whatever is the object of says inside a free relative clause, and the clause takes a comma after it."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "whichever way the vote goes, the levy is already collected.",
            "whichever way goes the vote, the levy is already collected.",
            "whichever the vote goes way, the levy is already collected.",
            "whichever way the vote go, the levy is already collected."
        ],
        "answer": 0,
        "why": "Whichever way takes a finite clause with the verb in the third person singular here."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses no matter how correctly?",
        "options": [
            "no matter how often the promise is repeated, the clinic is still shut.",
            "no matter how the promise often repeated, the clinic is still shut.",
            "no matter how, the promise is repeated, the clinic is still shut.",
            "no matter how repeated the promise is often, the clinic is still shut."
        ],
        "answer": 0,
        "why": "No matter how takes an adjective or adverb, then subject and verb; it does not take a bare noun or a misplaced adverb.",
        "target": "no matter how"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses whichever way correctly?",
        "options": [
            "whichever way the ministry reads the clause, the date has passed.",
            "whichever way reads the ministry the clause, the date has passed.",
            "whichever the ministry reads way the clause, the date has passed.",
            "whichever way the ministry read the clause it, the date has passed."
        ],
        "answer": 0,
        "why": "Whichever way takes a full clause, and the concession stands before the main clause.",
        "target": "whichever way"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the spokesperson say happened to the clinic?",
        "options": [
            "It was walked back in the first month.",
            "It was built and opened before the vote.",
            "It was never written into the manifesto.",
            "It was paid for out of the levy money."
        ],
        "answer": 0,
        "why": "\"The clinic was walked back in the first month. We said so.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the candidate refuse to do?",
        "options": [
            "Give a firm date for the building and the staff.",
            "Back away from the clinic now that the file is his.",
            "Roll back the levy in the next budget and say so.",
            "Name the activist on the corner who kept the leaflet."
        ],
        "answer": 1,
        "why": "\"And I am not going to back away from it now that the file is mine.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what happened to the organisers?",
        "options": [
            "They were charged and released within a week.",
            "They left the district before the vote was counted.",
            "They were imprisoned, and it is in the court record.",
            "They were named in the manifesto as supporters."
        ],
        "answer": 2,
        "why": "\"The organisers were imprisoned, and the imprisonment is in the court record.\""
    }
];
