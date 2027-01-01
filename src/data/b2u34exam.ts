// The 13-item unit exam for B2U34: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U34_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The two coats were ___, so we wrote our names inside.",
        "options": [
            "identical",
            "delicate",
            "abandoned",
            "impatient"
        ],
        "answer": 0,
        "why": "Identical means the same in every part, which is how two coats look on the rack until you write your name inside."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the paperwork fell on the daughter, not the office.",
        "options": [
            "exception",
            "dilemma",
            "burden",
            "neglect"
        ],
        "answer": 2,
        "why": "The burden is the weight of the paperwork in forms and hours."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "His ___ was whether to tell her before or after the funeral.",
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
        "prompt": "The watchmaker ___ her initials on the back of the case.",
        "options": [
            "fastened",
            "chased",
            "reclaimed",
            "inscribed"
        ],
        "answer": 3,
        "why": "To inscribe is to cut writing into a surface, which is what the watchmaker did to the case."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She ___ to taking the wrong bag before anyone asked.",
        "options": [
            "deceived",
            "suspected",
            "confessed",
            "lingered"
        ],
        "answer": 2,
        "why": "To confess is to say it at last, against yourself, and she did it before anyone asked."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Her passport ___ from the desk sometime after lunch, and nobody saw it go.",
        "options": [
            "vanished",
            "lingered",
            "fled",
            "chased"
        ],
        "answer": 0,
        "why": "To vanish is to go without a trace, and nobody seeing it go is that."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses worth correctly?",
        "options": [
            "It is worth to ask the guard before the queue.",
            "It is worth ask the guard before the queue.",
            "It is worth for asking the guard before the queue."
        ,
            "It is worth asking the guard before the queue."],
        "answer": 3,
        "why": "Worth + -ing, with no to before the verb."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“The scarf is worth nothing and the trip is worth it.” What does this sentence do?",
        "options": [
            "It gives the value of two things, and both of them are low.",
            "It gives the value of a thing and then the value of an action.",
            "It gives the value of two actions, and neither of them cost.",
            "It says the trip cost nothing and the scarf was worth it."
        ],
        "answer": 1,
        "why": "Worth + noun gives a thing's value, and worth it judges an action or an experience."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The van left before anyone wrote the number down. Which sentence says this?",
        "options": [
            "The van got away.",
            "The van got away the number.",
            "The van got away to the number.",
            "The van got the number away with."
        ],
        "answer": 0,
        "why": "Get away takes with before the thing taken; on its own it only means escape.",
        "target": "get away"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The deposit was returned to you in May. Which sentence says this?",
        "options": [
            "I got back it in April.",
            "I got back to it in April.",
            "I got my deposit back in May.",
            "I got it in April back."
        ],
        "answer": 2,
        "why": "Get back is separable: a pronoun goes between get and back.",
        "target": "get back"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what is the form called?",
        "options": [
            "The exception, not the rule.",
            "The burden, not the loss.",
            "A waste of four pages.",
            "The only thing that decides anything."
        ],
        "answer": 1,
        "why": "\"The form is the burden, not the loss.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what did the dog do to the burglar?",
        "options": [
            "Chased him down the stairs.",
            "Bit him at the door.",
            "Hid under the bed.",
            "Barked until the police came."
        ],        "answer": 0,
        "why": "\"the dog chased him down the stairs, but the burglar got away.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the woman say the hole in the scarf is?",
        "options": [
            "The reason it cannot be claimed.",
            "A mistake in the description.",
            "The detail that helps.",
            "The thing that makes it worthless."
        ],
        "answer": 2,
        "why": "\"The hole is the detail that helps. Nobody describes the hole.\"",
        "listenIndex": 3
    }
];
