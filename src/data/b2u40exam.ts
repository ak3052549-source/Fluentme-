// The 13-item unit exam for B2U40: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U40_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is not the money, and everybody in the room knows it.",
        "options": [
            "obstacle",
            "extension",
            "endorsement",
            "scope"
        ],
        "answer": 0,
        "why": "An obstacle is the thing in the way, and here it is not money, whatever the room assumed."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ was three cities in March and it is one city in June.",
        "options": [
            "standstill",
            "scope",
            "measurement",
            "cooperation"
        ],
        "answer": 1,
        "why": "Scope is how much the project promised to do, before anybody cut it down."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The requirement is ___, so both teams built something.",
        "options": [
            "ambiguous",
            "lean",
            "cautious",
            "stubborn"
        ],
        "answer": 0,
        "why": "Ambiguous means two teams can read it two ways, so both build, and neither builds what was wanted."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "One ___ to the order of the work saves three weeks.",
        "options": [
            "adjustment",
            "obstacle",
            "endorsement",
            "uncertainty"
        ],
        "answer": 0,
        "why": "An adjustment is the small change that saves a deadline without a new plan."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The team is ___, and there is nobody left to blame.",
        "options": [
            "vague",
            "lean",
            "unclear",
            "concerned"
        ],
        "answer": 1,
        "why": "Lean means nothing on the team that is not the work, which is also why nobody is left to blame."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The director ___ the new plan in the same meeting.",
        "options": [
            "endorses",
            "trims",
            "quantifies",
            "stands"
        ],
        "answer": 0,
        "why": "To endorse is to put your name to the plan in front of the people who will do it."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses despite correctly?",
        "options": [
            "Despite the delay was serious, the team kept the date.",
            "Despite of the delay, the team kept the date.",
            "Despite the delay, the team kept the date.",
            "Despite the team kept the date, the delay."
        ],
        "answer": 2,
        "why": "despite takes a noun, never a clause and never of."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses in spite of correctly?",
        "options": [
            "In spite of losing two weeks, they finished the review.",
            "In spite of they lost two weeks, they finished the review.",
            "In spite losing two weeks, they finished the review.",
            "In spite of lose two weeks, they finished the review."
        ],
        "answer": 0,
        "why": "in spite of takes -ing, not a clause."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence uses hold in correctly?",
        "options": [
            "He held it in until the review was over.",
            "He held in it until the review was over.",
            "He held the bad news in it.",
            "He held the bad news in to the review was over."
        ],
        "answer": 0,
        "why": "With a pronoun object the pronoun goes between hold and in: held it in."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "She had been holding her opinion in since the first week.",
            "She had been holding in it since the first week.",
            "She was holding her opinion in since the first week.",
            "She had holding her opinion in since the first week."
        ],
        "answer": 0,
        "why": "hold in with the object in place, and since for the start."
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what is the obstacle the review names?",
        "options": [
            "The second payment that is not coming.",
            "The third week of the quarter is late.",
            "The invoice nobody signed in March.",
            "The second launch of the quarter."
        ],
        "answer": 0,
        "why": "\"The obstacle is the second payment and it is not coming.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the team give up?",
        "options": [
            "The second launch.",
            "The first launch.",
            "The extension.",
            "The June date."
        ],
        "answer": 0,
        "why": "\"We give up the second launch and keep the first.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the director ask after endorsing the plan?",
        "options": [
            "Who executes it.",
            "Who wrote it.",
            "Who pays for it.",
            "Who reviews it again."
        ],
        "answer": 0,
        "why": "\"He endorses it and he asks who executes it.\"",
        "listenIndex": 3
    }
];
