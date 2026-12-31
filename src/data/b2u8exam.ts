// The 13-item unit exam for B2U8: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U8_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The pool's ___ is sixty swimmers, and today ninety turned up.",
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
        "prompt": "Leave a ___ on each chair: the programme and a map.",
        "options": [
            "stall",
            "amplifier",
            "handout",
            "supervisor"
        ],
        "answer": 2,
        "why": "A handout is the sheet given to people at an event."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Volunteers ___ latecomers to whatever seats are left.",
        "options": [
            "facilitate",
            "usher",
            "slide",
            "display"
        ],
        "answer": 1,
        "why": "Usher means show people to their seats."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Without the ___, the club could not pay the rent.",
        "options": [
            "register",
            "session",
            "applause"
        ,
            "grant"],
        "answer": 3,
        "why": "A grant is money given for a purpose."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ for the evening was ordered from the restaurant on the corner.",
        "options": [
            "register",
            "stall",
            "catering",
            "workshop"
        ],
        "answer": 2,
        "why": "Catering is the food and drink provided for the event."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The council ___ the market to use the square on Sundays.",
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
            "The doors are due open at six thirty.",
            "The doors are due to opening at six thirty.",
            "The doors due to open at six thirty."
        ,
            "The doors are due to open at six thirty."],
        "answer": 3,
        "why": "Due takes to + the bare infinitive, and the timetable fixes the event."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“The catering was due to arrive at five, and it did.” What does this mean?",
        "options": [
            "It did not arrive at all.",
            "It arrived at five, as planned.",
            "It arrived earlier than planned.",
            "It is arriving now."
        ],
        "answer": 1,
        "why": "Be due to states the expected time, and the second clause says it happened."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The session begins at seven with two short speeches. Which sentence is correct?",
        "options": [
            "We kick off at seven with two speeches.",
            "We kick off seven with two speeches.",
            "We kick off on seven with two speeches.",
            "We kick off to seven with two speeches."
        ],
        "answer": 0,
        "why": "Kick off takes the time with at, and no preposition before the speeches.",
        "target": "kick off"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The outdoor part will happen as planned only if the rain stops. Which sentence says this?",
        "options": [
            "It goes ahead the plan only if the rain stops.",
            "It goes ahead to happen only if the rain stops.",
            "It goes ahead only if the rain stops.",
            "It goes ahead for the plan only if the rain stops."
        ],
        "answer": 2,
        "why": "Go ahead takes no object: the thing that happens is the subject of the sentence.",
        "target": "go ahead"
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
        "en": true,
        "kind": "listen",
        "prompt": "In Listening 2, where is the second copy of the register put?",
        "options": [
            "By the north entrance, at the side of the hall.",
            "On the front row of seats kept for the guests.",
            "At the table where the speakers are sitting.",
            "It is not moved anywhere in the room at all."
        ],
        "answer": 0,
        "listenIndex": 2,
        "why": "\"There are two copies. Put the second one at the north door.\""
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the woman decide about the questions and the thanks?",
        "options": [
            "She cuts both the thanks and the questions entirely.",
            "She cuts the thanks and keeps the questions as they are.",
            "She keeps the thanks and cuts the questions to two.",
            "She moves both to the interval and shortens them."
        ],
        "answer": 2,
        "why": "\"The thanks stay, the questions go down to two.\"",
        "listenIndex": 3
    }
];
