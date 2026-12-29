// The 13-item unit exam for B2U26: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U26_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ keeps every ticket he has ever bought, in order.",
        "options": [
            "collector",
            "excursion",
            "committee",
            "dedication"
        ],
        "answer": 0,
        "why": "A collector keeps a set of one thing, and the tickets are the set."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ is the time when you are not working, and it is shorter than it looks.",
        "options": [
            "Handicraft",
            "leisure",
            "participation",
            "choir"
        ],
        "answer": 1,
        "why": "Leisure is the time off, and the sentence is about the time, not the activity."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She spent a year learning the ___ of joining two pieces of wood.",
        "options": [
            "league",
            "outing",
            "craft",
            "fondness"
        ],
        "answer": 2,
        "why": "Craft is the skill of making something by hand, and the join is where it shows."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ argues about the kiln, and two of its members do the work.",
        "options": [
            "tournament",
            "recreation",
            "committee",
            "browse"
        ],
        "answer": 2,
        "why": "The committee is the small group that runs the club and argues about the kiln."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The club reports its ___ every month: how many came, not who won.",
        "options": [
            "preference",
            "excursion",
            "pottery",
            "participation"
        ],
        "answer": 3,
        "why": "Participation is taking part, counted rather than won."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Learning the cello takes years of ___.",
        "options": [
            "dedication",
            "leisure",
            "choir",
            "browse"
        ],
        "answer": 0,
        "why": "Dedication is the effort you keep giving over years, which is what the cello asks for."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "I stopped to work for that company last year.",
            "I stopped working for that company last year.",
            "I stopped work for that company last year.",
            "I stopped for working at that company."
        ],
        "answer": 1,
        "why": "Stop + -ing means the activity ended; stop + to means you paused in order to do it."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“We stopped to check the map.” What does it mean?",
        "options": [
            "We no longer check maps.",
            "We stopped the map from being checked.",
            "We paused so that we could check the map.",
            "We checked the map after stopping the car for good."
        ],
        "answer": 2,
        "why": "Stop + to + verb gives the reason for stopping, not the activity that ended."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "He started rowing at forty and stopped at forty-one. Which sentence puts the pronoun in the right place?",
        "options": [
            "He took it up at forty.",
            "He took up it at forty.",
            "He took up to it at forty.",
            "He took it at forty up."
        ],
        "answer": 0,
        "why": "Take up is separable: a pronoun goes between take and up.",
        "target": "take up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "She displayed her chess opening to get attention and lost in twelve moves. Which sentence puts the pronoun in the right place?",
        "options": [
            "She showed it off and lost in twelve moves.",
            "She showed off it and lost in twelve moves.",
            "She showed off to it and lost in twelve moves.",
            "She showed it and lost in twelve moves off."
        ],
        "answer": 0,
        "why": "Show off is separable: a pronoun goes between show and off.",
        "target": "show off"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the woman say about the bowls that are not straight?",
        "options": [
            "She keeps them, and a collector would keep neither.",
            "She gives them to the society at the end of the year.",
            "The kiln broke them in the second firing of the week.",
            "She has no cupboard left in the workshop for them."
        ],
        "answer": 0,
        "why": "\"The straight ones are in the cupboard. These are the ones I keep, and a collector would keep neither.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the man say about the first evening at the club?",
        "options": [
            "It costs thirty.",
            "It is free.",
            "It is on Wednesday.",
            "It is a tournament."
        ],
        "answer": 1,
        "why": "\"Thirty a year, and the first evening is free.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the woman say the man would rather do than sit at home?",
        "options": [
            "Walk round the market.",
            "Sleep in until nine.",
            "Go to the coast with the club.",
            "Stay at home and rest."
        ],
        "answer": 0,
        "why": "\"You would rather walk round the market with your money than sit at home.\"",
        "listenIndex": 3
    }
];
