// The 13-item unit exam for A2 U4 (في الفندق): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. A2's shape at its own size, and no new audio: every
// listening item points at one of the unit's three texts by its place in
// UNIT_TEXTS.A2U4. The unit teaches one grammar point, A2G35 (can for requests
// and permission), so the three grammar items ask it in three frames - a
// request for a thing, a request for someone to do something, and permission -
// rather than inventing a second point. Every vocabulary prompt is a new
// sentence rather than a copy of a card, a drill or a dialogue line.
export const A2U4_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "A2U4-1 reservation",
        "prompt": "I made a ___ for two nights under my name.",
        "options": [
            "receipt",
            "complaint",
            "reservation",
            "confirmation"
        ],
        "answer": 2,
        "why": "A reservation is the room you booked in advance. A receipt comes after you pay, a complaint is what you make when something is wrong, and a confirmation is the message that says it went through."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U4-15 towel",
        "prompt": "There are two ___ in the bathroom, but there is no soap.",
        "options": [
            "towels",
            "pillows",
            "blankets",
            "sheets"
        ],
        "answer": 0,
        "why": "A towel is the cloth you dry yourself with, and it lives in the bathroom. The pillow, the blanket and the sheet are all on the bed."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U4-11 lift",
        "prompt": "The ___ is not working, so we walked up the stairs.",
        "options": [
            "stairs",
            "lift",
            "garage",
            "corridor"
        ],
        "answer": 1,
        "why": "The lift is the machine that carries you up, so when it is broken you walk up the stairs. The stairs are what you used instead, the garage is for cars, and the corridor is the passage between rooms."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U4-32 broken",
        "prompt": "The lamp is ___, so the room is dark.",
        "options": [
            "noisy",
            "extra",
            "broken",
            "available"
        ],
        "answer": 2,
        "why": "Broken is not working, which is why the room is dark. Noisy is about sound, extra is one more than you asked for, and available is free for someone to take."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U4-40 cancel",
        "prompt": "I have to ___ my booking because my flight changed.",
        "options": [
            "confirm",
            "include",
            "charge",
            "cancel"
        ],
        "answer": 3,
        "why": "To cancel is to say you no longer want the booking. To confirm is the opposite, to include is to add it in, and to charge is to ask for the money."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G35 can (requests)",
        "prompt": "Which sentence asks for something politely?",
        "options": [
            "Can I have a towel, please?",
            "Can I having a towel, please?",
            "Can I to have a towel, please?",
            "I can have a towel, please?"
        ],
        "answer": 0,
        "why": "Can takes the plain verb, and the question form puts can first: can I have. The other three add -ing or to after can, or lose the question order."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G35 can (requests)",
        "prompt": "Which sentence is correct?",
        "options": [
            "Can you bringing more towels to room twelve?",
            "Can you bring more towels to room twelve?",
            "Can you to bring more towels to room twelve?",
            "You can bring more towels to room twelve?"
        ],
        "answer": 1,
        "why": "Can you bring is how you ask someone to do something. The -ing and the to after can are wrong, and the last one is a statement with a question mark, not a question."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G35 can (permission)",
        "prompt": "Which sentence asks permission?",
        "options": [
            "I can open the window.",
            "Can I opening the window?",
            "I can to open the window?",
            "Can I open the window?"
        ],
        "answer": 3,
        "why": "Permission is asked with can first: can I open. A statement with can says you are able to, not that you are asking, and the other two put the verb in the wrong shape after can."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U4-9 check in",
        "target": "check in",
        "prompt": "You arrive at the hotel desk in the evening with a booking. What do you say?",
        "options": [
            "I have a reservation. Can I check out of the room now, please?",
            "I have a reservation. Can I check in, please?",
            "I have a reservation. Can I cancel, please?",
            "I have a reservation. Can I fix, please?"
        ],
        "answer": 1,
        "why": "Checking in is what you do when you arrive and take the room. Checking out is what you do when you leave, cancelling is giving the booking up, and fixing is repairing something broken."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U4-44 complaint",
        "target": "complaint",
        "prompt": "The lamp in your room is broken. What do you say at the desk?",
        "options": [
            "I want to make a reservation about my room.",
            "I want to make a view about my room.",
            "I want to make a complaint about my room.",
            "I want to make a charge about my room."
        ],
        "answer": 2,
        "why": "A complaint is what you make when something is wrong. A reservation is a booking, a view is what you see from the window, and a charge is money added to your bill."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D54, line 4 (a double, please)",
        "prompt": "In Listening 1, what does the guest ask for?",
        "options": [
            "A double room for two nights.",
            "A single room for one night.",
            "A room with a balcony.",
            "A room near the lift."
        ],
        "answer": 0,
        "why": "The guest answers \"A double, please. Is one available tonight?\" after the receptionist asks single or double. The balcony comes up later, in the third text, when the room is changed."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D55, line 19 (the last bus is at nine)",
        "prompt": "In Listening 2, when is the last bus to the airport?",
        "options": [
            "At one.",
            "At noon.",
            "At nine.",
            "At six."
        ],
        "answer": 2,
        "why": "\"The last bus is at nine.\" One o'clock is the next bus, noon is check out, and six is when the manager leaves."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D56, line 6 (I can change your room)",
        "prompt": "In Listening 3, what does the clerk offer to do about the curtain?",
        "options": [
            "Fix the curtain.",
            "Change the room.",
            "Send the cleaner at nine.",
            "Cancel the extra night."
        ],
        "answer": 1,
        "why": "\"I can change your room. It has a balcony and a view of the garden.\" The lamp is what he offers to fix, and the cleaner and the extra night are mentioned later in the text."
    }
];
