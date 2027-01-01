// The 13-item unit exam for B2U10: 8 vocabulary, 2 pattern, 3 listening. The unit
// teaches no grammar point any more - its what-cleft moved up to C1U4 - so the
// eight words are the budget the builder would leave with grammar at zero.
// Every vocabulary item asks the sense its own card teaches.
export const B2U10_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The whole talk is in the ___, so nobody needs notes.",
        "options": [
            "deck",
            "diagram",
            "bullet",
            "finding"
        ],
        "answer": 0,
        "why": "The deck is the set of slides for a talk."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Before the meeting, ___ the report in three sentences so people can read it on the way in.",
        "options": [
            "Illustrate",
            "Conclude",
            "Summarise",
            "Engage"
        ],
        "answer": 2,
        "why": "To summarise is to state the main points briefly, and three sentences is that."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Saying 'on the other hand' is a ___ that warns the room of a contrast.",
        "options": [
            "metaphor",
            "signpost",
            "gesture",
            "highlight"
        ],
        "answer": 1,
        "why": "A signpost is a spoken phrase that tells the listener where the talk is going, such as a warning of a contrast."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ that surprised everyone was that older readers gave up first.",
        "options": [
            "statistics",
            "timing",
            "pace"
        ,
            "finding"],
        "answer": 3,
        "why": "A finding is a result discovered by research."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "His ___ improved once he slowed down and looked up.",
        "options": [
            "anxiety",
            "timing",
            "delivery",
            "humour"
        ],
        "answer": 2,
        "why": "Delivery is the way someone speaks in front of people."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ the chart to the two years that matter.",
        "options": [
            "Simplify",
            "Convince",
            "Illustrate",
            "Engage"
        ],
        "answer": 0,
        "why": "Simplify means make something easier to understand."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Before the talk, let me ___ the slides once so we both know the order.",
        "options": [
            "run through",
            "lay out",
            "put together",
            "illustrate"
        ],
        "answer": 0,
        "why": "Run through is to go over something quickly; lay out is to arrange it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ are the numbers themselves: percentages, averages and totals.",
        "options": [
            "diagrams",
            "statistics",
            "gestures",
            "signposts"
        ],
        "answer": 1,
        "why": "Statistics are the numbers; a diagram is the picture of them."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You arrange the slides on the table before the meeting. Which sentence puts the pronoun in the right place?",
        "options": [
            "Lay them out on the table.",
            "Lay out them on the table.",
            "Lay them on the table out.",
            "Lay out on the table them."
        ],
        "answer": 0,
        "why": "Lay out is separable and a pronoun goes between the two parts: lay them out, never lay out them.",
        "target": "lay out"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You join parts to make four slides and then stop. Which sentence puts the pronoun in the right place?",
        "options": [
            "Put together them before the meeting.",
            "Put together to them before the meeting.",
            "Put them together before the meeting.",
            "Put them before the meeting together."
        ],
        "answer": 2,
        "why": "Put together is separable: a pronoun goes between put and together.",
        "target": "put together"
    },    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what should happen to the introduction?",
        "options": [
            "It should keep its five minutes.",
            "It should open with the statistics.",
            "It should be cut to four minutes.",
            "It should be cut to ninety seconds."
        ],
        "answer": 3,
        "why": "\"Cut it to ninety seconds: the question, then the story.\"",
        "listenIndex": 1
    },    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what should he cut to save the time?",
        "options": [
            "The story and the third bullet both.",
            "The third bullet, and not the story.",
            "The humour at the start of the talk.",
            "The silence after the question."
        ],
        "answer": 1,
        "why": "\"Then run through it once with the clock and cut the third bullet, not the story.\"",
        "listenIndex": 2
    },
    {
        "en": true,
        "kind": "listen",
        "prompt": "In Listening 3, how many people answered the questionnaire?",
        "options": [
            "Three quarters of the people who were asked.",
            "Every single one of them replied in time.",
            "Fewer than half of the people replied.",
            "Nobody replied to it at all, in the end."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"We sent the questionnaire to forty people and thirty answered.\""
    }
];
