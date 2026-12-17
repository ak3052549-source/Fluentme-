// The 13-item unit exam for B2U40: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U40_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The real ___ is not money but the two teams who will not meet.",
        "options": [
            "obstacle",
            "extension",
            "endorsement",
            "scope"
        ],
        "answer": 0,
        "why": "An obstacle is the thing in the way, and here it is the two teams who will not meet."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Nobody agreed the ___, so every meeting reopened it.",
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
        "prompt": "The wording is ___: 'soon' could mean a week or a year.",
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
        "prompt": "A small ___ to the plan kept the launch on Friday.",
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
        "prompt": "The team is ___: six people and no managers.",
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
        "prompt": "The board ___ the smaller scope without a vote.",
        "options": [
            "endorses",
            "trims",
            "quantifies",
            "stands"
        ],
        "answer": 0,
        "why": "To endorse is to put your name to a plan in front of the people who will do it, and the board did it without a vote."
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
        "prompt": "You leave the meeting with three decisions and one unanswered question. Which sentence puts the pronoun in the right place?",
        "options": [
            "We take them away from the meeting.",
            "We take away them from the meeting.",
            "We take away to them from the meeting.",
            "We take them from the meeting away."
        ],
        "answer": 0,
        "why": "Take away is separable: a pronoun goes between take and away.",
        "target": "take away"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You stopped trying to save the second venue. Which sentence says this?",
        "options": [
            "We gave up the second venue after the deposit went.",
            "We up gave the second launch.",
            "We gave up to the second launch in the end for the whole week.",
            "We gave the second launch up on."
        ],
        "answer": 0,
        "why": "Give up takes the thing you abandon directly: give up the launch. Up goes straight after the verb, and give up to is not English.",
        "target": "give up"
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
