// The 13-item unit exam for B2U34: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U34_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Two ___ umbrellas came in on the same wet day, and only one of them is hers.",
        "options": [
            "identical",
            "delicate",
            "abandoned",
            "impatient"
        ],
        "answer": 0,
        "why": "Identical means the same in every part, which is how two umbrellas come in on one wet day and only one is hers."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is not the loss but the four visits it takes to report it.",
        "options": [
            "exception",
            "dilemma",
            "burden",
            "neglect"
        ],
        "answer": 2,
        "why": "The burden is the weight of it in forms and hours: four visits, not the loss itself."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Her ___ was simple: say all of it, or say the part that gets it back.",
        "options": [
            "suspicion",
            "dilemma",
            "confession",
            "identification"
        ],
        "answer": 1,
        "why": "A dilemma is a choice with no good side: say all of it, or say only the part that gets it back."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He had his number ___ inside the lid, which no other owner could copy.",
        "options": [
            "fastened",
            "chased",
            "reclaimed",
            "inscribed"
        ],
        "answer": 3,
        "why": "To inscribe is to cut or write it into the thing, inside the lid, where no other owner could copy it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He ___ at the second visit, and the fee was cancelled.",
        "options": [
            "confessed",
            "deceived",
            "suspected",
            "lingered"
        ],
        "answer": 0,
        "why": "To confess is to say it at last, against yourself, and that is what cancels the fee."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The bag ___ between the platform and the taxi, and nobody saw it go.",
        "options": [
            "lingered",
            "fled",
            "vanished",
            "chased"
        ],
        "answer": 2,
        "why": "To vanish is to go without a trace, between one place and the next, with nobody seeing it go."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses worth correctly?",
        "options": [
            "It is worth asking the guard before the queue.",
            "It is worth to ask the guard before the queue.",
            "It is worth ask the guard before the queue.",
            "It is worth for asking the guard before the queue."
        ],
        "answer": 0,
        "why": "worth + -ing, with no to before the verb."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“The scarf is worth nothing and the trip is worth it.” What does this sentence do?",
        "options": [
            "It gives the value of two things, and both of them are low.",
            "It gives the value of two actions, and neither of them cost.",
            "It gives the value of a thing and then the value of an action.",
            "It says the trip cost nothing and the scarf was worth it."
        ],
        "answer": 2,
        "why": "worth + noun gives a thing's value, and worth it judges an action or an experience."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The thief escaped and took the case with him. Which sentence says this?",
        "options": [
            "The thief got away with the case.",
            "The thief got away the case.",
            "The thief got away to the case.",
            "The thief got the case away with."
        ],
        "answer": 0,
        "why": "Get away takes with before the thing taken; on its own it only means escape.",
        "target": "get away"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You have the thing again after losing it. Which sentence puts the pronoun in the right place?",
        "options": [
            "I got it back in April.",
            "I got back it in April.",
            "I got back to it in April.",
            "I got it in April back."
        ],
        "answer": 0,
        "why": "Get back is separable: a pronoun goes between get and back.",
        "target": "get back"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the man call the form?",
        "options": [
            "The burden, not the loss.",
            "The exception, not the rule.",
            "A waste of four pages.",
            "The only thing that decides anything."
        ],
        "answer": 0,
        "why": "\"The form is the burden, not the loss.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, how long does the kennel keep a dog?",
        "options": [
            "Four days.",
            "Seven days.",
            "Ninety days.",
            "Until the owner calls."
        ],
        "answer": 1,
        "why": "\"Seven days, and the seven days start at midnight on the day they arrive.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the man say the hole in the scarf is?",
        "options": [
            "The detail that helps.",
            "The reason it cannot be claimed.",
            "A mistake in the description.",
            "The thing that makes it worthless."
        ],
        "answer": 0,
        "why": "\"The hole is the detail that helps. Nobody describes the hole.\"",
        "listenIndex": 3
    }
];
