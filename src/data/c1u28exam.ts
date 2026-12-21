// C1U28 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U28_EXAM = [
    {
        "kind": "word",
        "prompt": "The phones stayed down for days in the ___ of the storm.",
        "q": "Which word names the period the sentence describes? ___",
        "options": [
            "aftermath",
            "habitat",
            "emission",
            "detention"
        ],
        "answer": 0,
        "why": "The aftermath is the period after a very bad event."
    },
    {
        "kind": "word",
        "prompt": "The factory readings reached the public twelve months after they were taken; the ___ report was never published.",
        "q": "Which word names what those readings measured? ___",
        "options": [
            "hostage",
            "trauma",
            "emission",
            "raid"
        ],
        "answer": 2,
        "why": "Emission is gas sent into the air, and its figures are measured."
    },
    {
        "kind": "word",
        "prompt": "Wind took the roofs; water took the roads, the cellars and the walls. The storm was ___.",
        "q": "Which word describes what the water did? ___",
        "options": [
            "fatal",
            "destructive",
            "humanitarian",
            "devastating"
        ],
        "answer": 1,
        "why": "Destructive means causing damage."
    },
    {
        "kind": "word",
        "prompt": "Crowds fought at the water point from midnight until first light. It was a ___.",
        "q": "Which word names what happened there? ___",
        "options": [
            "raid",
            "dive",
            "blast"
        ,
            "riot"],
        "answer": 3,
        "why": "A riot is violent public disorder."
    },
    {
        "kind": "word",
        "prompt": "Under the treaty a person may not be held in ___ for months with no hearing.",
        "q": "Which word names that practice? ___",
        "options": [
            "rehabilitation",
            "destruction",
            "detention",
            "darkness"
        ],
        "answer": 2,
        "why": "Detention is being kept in a place without being free to leave."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the clinic got closed for two weeks after the flood.",
            "the clinic got close for two weeks after the flood.",
            "the clinic got closing for two weeks after the flood.",
            "the clinic got shut for two weeks after the flood."
        ],
        "answer": 0,
        "why": "The get-passive is get plus a past participle."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the files got check before anyone left.",
            "the files got checking before anyone left.",
            "the files got to checked before anyone left."
        ,
            "the files got checked before anyone left."],
        "answer": 3,
        "why": "Checked is the past participle the get-passive needs."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the roof got repair twice that summer.",
            "the roof got repaired twice that summer.",
            "the roof got repairing twice that summer.",
            "the roof got to repair twice that summer."
        ],
        "answer": 1,
        "why": "Repaired is the participle, and get carries the passive."
    },
    {
        "kind": "pattern",
        "q": "Twice they moved the choice to a later date. Which sentence says this?",
        "options": [
            "They put off the choice twice.",
            "They put off to the choice twice.",
            "They put the choice off to twice.",
            "They were put off the choice twice."
        ],
        "answer": 0,
        "target": "put off",
        "why": "Put off takes a direct object and may be split."
    },
    {
        "kind": "pattern",
        "q": "The second delivery was stopped by a rule. Which sentence says this?",
        "options": [
            "A rule held back to the second delivery.",
            "A rule held the second delivery back to.",
            "A rule held back the second delivery.",
            "A rule was held back the second delivery."
        ],
        "answer": 2,
        "target": "hold back",
        "why": "Hold back takes a direct object with no preposition."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what did the blast do?",
        "options": [
            "It broke the back door.",
            "It took the roof off.",
            "It crushed a car.",
            "It shattered the glass."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"The blast took the roof off and left the walls.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, where did the families shelter?",
        "options": [
            "In a school.",
            "In a tunnel.",
            "In a truck."
        ,
            "In a cave."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"Into a cave, for two nights, with the animals.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what was put off twice?",
        "options": [
            "The report.",
            "The aid.",
            "The rebuilding.",
            "The meeting."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"So why was the rebuilding put off twice?\""
    }
];
