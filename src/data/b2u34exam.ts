// The 13-item unit exam for B2U34: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U34_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "___ property is kept for ninety days and then it is not kept.",
        "options": [
            "Lost",
            "Serial",
            "Hopeless",
            "Gratitude"
        ],
        "answer": 0,
        "why": "Lost property is kept for ninety days and then it is not kept."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ number is the only part of a description that cannot be guessed.",
        "options": [
            "serial",
            "collar",
            "purse",
            "detail"
        ],
        "answer": 0,
        "why": "The serial number is the part of a description that cannot be guessed."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ says nothing and the shelf says otherwise.",
        "options": [
            "clerk",
            "system",
            "stamp",
            "guard"
        ],
        "answer": 1,
        "why": "The system is the list that is searched instead of the shelves."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ holds the dog for seven days, and the seven days start at midnight.",
        "options": [
            "leash",
            "vet",
            "pound",
            "collar"
        ],
        "answer": 2,
        "why": "The pound holds the dog for seven days, and the days start at midnight."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ changes the desk you go to and the form you fill in.",
        "options": [
            "Theft",
            "Gratitude",
            "Property",
            "Detail"
        ],
        "answer": 0,
        "why": "Theft changes the desk you go to and the form you fill in."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Each ___ in the bag was listed on the form, down to the smallest.",
        "options": [
            "item",
            "glove",
            "scarf",
            "stamp"
        ],
        "answer": 0,
        "why": "An item is one thing, and the form lists each one of them."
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
            "It gives the value of a thing and then the value of an action.",
            "It gives the value of two things.",
            "It gives the value of two actions.",
            "It says the trip cost nothing."
        ],
        "answer": 0,
        "why": "worth + noun gives the value of a thing, and worth + -ing gives the value of an action."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence uses **give back** correctly?",
        "options": [
            "Give back the form at the desk before you leave.",
            "Give back it at the desk before you leave.",
            "Give back to the form at the desk.",
            "Give the form back to at the desk."
        ],
        "answer": 0,
        "why": "give back takes the thing directly, and a pronoun goes between: give it back."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence uses **get back** correctly?",
        "options": [
            "I got it back in April and I have not lost it since.",
            "I got back it in April.",
            "I got back to it in April.",
            "I got it in April back."
        ],
        "answer": 0,
        "why": "get back means to have it again, and the pronoun goes between: got it back."
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why is the notebook a problem for the desk?",
        "options": [
            "Because anything with no name is nobody's.",
            "Because it was not in the bag.",
            "Because the system is down.",
            "Because the guard has it."
        ],
        "answer": 0,
        "why": "\"The notebook is the problem. Anything with no name is nobody's.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, how long does the pound keep a dog?",
        "options": [
            "Four days.",
            "Seven days from midnight on the day it arrives.",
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
        "prompt": "In Listening 3, what does Mariam say the hole in the scarf is?",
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
