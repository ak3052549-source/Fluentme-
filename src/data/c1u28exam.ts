// C1U28 exam: 10 items, 5 word, 2 pattern, 3 listening. The unit teaches no grammar
// point any more - the get-passive moved down to B1U7 - so the exam asks none, and its
// words stay one per section.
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
        "prompt": "In Listening 1, how many cars did the blast hit?",
        "options": [
            "Just one, of the two there.",
            "Both of them, badly.",
            "None at all that day.",
            "Three, all parked nearby."
        ],
        "answer": 0,
        "listenIndex": 1,
        "why": "\"It crushed one car and missed another.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, which did more damage, the wind or the water?",
        "options": [
            "Flooding, and not the gale.",
            "The wind, by a wide margin.",
            "Neither; the ground gave way.",
            "Both equally, in one night."
        ],
        "answer": 0,
        "listenIndex": 2,
        "why": "\"The water. The wildfire came first, but the water did the damage.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, why was the aid held back?",
        "options": [
            "An unnamed rule no one would change.",
            "A document nobody could produce.",
            "A meeting that never happened.",
            "A shortfall in the budget."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"Because of a rule nobody could name and nobody would change.\""
    }
];
