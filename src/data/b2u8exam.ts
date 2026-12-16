// The 13-item unit exam for B2U8: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U8_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The hall's ___ is two hundred, and we have sold two hundred and ten.",
        "options": [
            "capacity",
            "interval",
            "entry",
            "closure"
        ],
        "answer": 0,
        "why": "Capacity is the most a place can hold."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is on every seat before the doors open.",
        "options": [
            "handout",
            "stall",
            "amplifier",
            "supervisor"
        ],
        "answer": 0,
        "why": "A handout is the sheet given to people at an event."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Two students ___ the guests to the front rows.",
        "options": [
            "usher",
            "facilitate",
            "slide",
            "display"
        ],
        "answer": 0,
        "why": "Usher means show people to their seats."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ paid for the lighting and the amplifier.",
        "options": [
            "grant",
            "register",
            "session",
            "applause"
        ],
        "answer": 0,
        "why": "A grant is money given for a purpose."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ for the evening was ordered from the restaurant on the corner.",
        "options": [
            "catering",
            "register",
            "stall",
            "workshop"
        ],
        "answer": 0,
        "why": "Catering is the food and drink provided for the event."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The council ___ two hundred people in this hall.",
        "options": [
            "permits",
            "facilitates",
            "displays",
            "slides"
        ],
        "answer": 0,
        "why": "Permit means allow officially."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence says that something is scheduled to happen?",
        "options": [
            "The doors are due to open at six thirty.",
            "The doors are due open at six thirty.",
            "The doors are due to opening at six thirty.",
            "The doors due to open at six thirty."
        ],
        "answer": 0,
        "why": "Due takes to + the bare infinitive, and the timetable fixes the event."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“The catering was due to arrive at five, and it did.” What does this mean?",
        "options": [
            "It arrived at five, as planned.",
            "It did not arrive at all.",
            "It arrived earlier than planned.",
            "It is arriving now."
        ],
        "answer": 0,
        "why": "Be due to states the expected time, and the second clause says it happened."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The guests are at the door and the hall is ready. What do you say?",
        "options": [
            "Come in and take the first free seat.",
            "Come in the hall and take a seat.",
            "Enter in and take a seat.",
            "Come into and take a seat."
        ],
        "answer": 0,
        "why": "Come in takes no place of its own; the place needs into."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence uses **sit down** correctly?",
        "options": [
            "Sit down you on the chair and wait.",
            "Sit down and wait for the first speech.",
            "We sit down us at seven.",
            "Sit down yourself the chair."
        ],
        "answer": 1,
        "why": "Sit down needs no object and no preposition with the chair."
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what happens if the catering is late?",
        "options": [
            "The evening is cancelled and the tickets are refunded.",
            "They go ahead with the second session and eat afterwards.",
            "The interval is cancelled and the food is served then.",
            "The catering is sent back and the second session is cut."
        ],
        "answer": 1,
        "why": "\"If the catering is late, we go ahead with the second session and eat after.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why is the aisle cleared?",
        "options": [
            "A wheelchair is coming at seven.",
            "The boxes are too heavy to move later.",
            "The supervisor asked for it at six.",
            "The screen is in the way."
        ],
        "answer": 0,
        "why": "\"A wheelchair is coming at seven, and the boxes are in it.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does Huda decide about the questions and the thanks?",
        "options": [
            "She cuts both the thanks and the questions entirely.",
            "She keeps the thanks and cuts the questions to two.",
            "She cuts the thanks and keeps the questions as they are.",
            "She moves both to the interval and shortens them."
        ],
        "answer": 1,
        "why": "\"The thanks stay, the questions go to two.\"",
        "listenIndex": 3
    }
];
