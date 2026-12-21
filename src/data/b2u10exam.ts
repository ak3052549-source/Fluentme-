// The 13-item unit exam for B2U10: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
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
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence puts the emphasis on one number?",
        "options": [
            "The room remembers one number.",
            "What does the room remember is one number.",
            "What the room remember is one number."
        ,
            "What the room remembers is one number."],
        "answer": 3,
        "why": "The what-clause carries the rest of the sentence and be carries the point."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“What changed the talk was the story at the start.” What does this mean?",
        "options": [
            "The talk changed the story at the start, and the ending stayed.",
            "The story at the start was the thing that changed the talk.",
            "The start of the talk changed nothing, and the story came later.",
            "Nothing changed the talk after the start, and the story was cut."
        ],
        "answer": 1,
        "why": "The what-clause names the thing that did the changing."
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
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the man say the fourth slide should be?",
        "options": [
            "The graph with three years on it.",
            "One number alone.",
            "The diagram of the process.",
            "The list of bullets."
        ],
        "answer": 1,
        "why": "\"The room will remember one number, so let the fourth slide be that number alone.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the man say about the analogy?",
        "options": [
            "Drop it completely.",
            "Use it on every slide.",
            "Replace it with a diagram."
        ,
            "Use it twice, not four times."],
        "answer": 3,
        "why": "\"Then use the analogy twice, not four times, and drop it before it wears out.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what did the questionnaires say convinced people?",
        "options": [
            "The numbers.",
            "The diagram.",
            "The story.",
            "The signposts."
        ],
        "answer": 2,
        "why": "\"The numbers informed; the story convinced.\"",
        "listenIndex": 3
    }
];
