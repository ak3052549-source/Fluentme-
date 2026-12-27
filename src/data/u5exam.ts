// The 12-item unit exam for A1 U5 (البيت والأشياء اليومية): 6 vocabulary, 1 grammar,
// 2 pattern, 3 listening - A1's authored shape, in the order the app reads. Listening items
// point at the unit's own texts by their place in UNIT_TEXTS.U5: place 1 is D36 the lost keys,
// 2 is D23 the flat, 3 is D37 the stove and the door. No new audio.
// No comment in this file may contain an equals sign followed by a space: the content checks
// find the array by the first one in the file and parse everything after it as JSON.
export const U5_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "I sleep in the ___, and my bed is next to the window there.",
        "options": ["kitchen", "bathroom", "bedroom", "living room"],
        "answer": 2,
        "why": "The room with the bed in it is the bedroom. You cook in the kitchen, wash in the bathroom, and sit in the living room."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "We cook and wash the dishes in the ___.",
        "options": ["bedroom", "kitchen", "bathroom", "living room"],
        "answer": 1,
        "why": "Cooking and washing dishes happen in the kitchen. The bedroom is for sleeping, the bathroom for washing yourself, and the living room for sitting."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I sleep on a ___ with two pillows, and it is next to the wall.",
        "options": ["chair", "table", "bed", "door"],
        "answer": 2,
        "why": "You sleep on a bed with pillows. A chair is for sitting, a table for putting things on, and a door is not something anyone sleeps on."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I cannot open the door because I have lost my ___.",
        "options": ["phone", "key", "light", "window"],
        "answer": 1,
        "why": "A door is opened with a key. A phone, a light and a window do not open a door."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "It is dark in here, so please turn on the ___.",
        "options": ["light", "window", "door", "table"],
        "answer": 0,
        "why": "You turn on a light when it is dark. A window, a door and a table give no light of their own."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The floor is very dirty, so I must ___ it before my mother comes.",
        "options": ["open", "close", "clean", "inside"],
        "answer": 2,
        "why": "A dirty floor is cleaned. Open and close are for doors and windows, and inside says where something is rather than what to do with it."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "There is two chairs in the kitchen.",
            "There are two chairs in the kitchen.",
            "There have two chairs in the kitchen.",
            "There are a chair in the kitchen."
        ],
        "answer": 1,
        "why": "A plural takes there are. The first uses is with a plural, the third uses have instead of be, and the fourth uses are with one chair."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You are looking for your keys and you want to ask where they are. Which question do you ask?",
        "options": [
            "Where are my keys?",
            "Where my keys are?",
            "Where is my keys?",
            "Where are my key?"
        ],
        "answer": 0,
        "target": "key",
        "why": "A question puts are before the subject: where are my keys. The second has no inversion, the third uses is with a plural, and the fourth has one key with a plural verb."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Your friend is going out and the window is open. Which sentence do you say?",
        "options": [
            "Close the window, please.",
            "You close the window now?",
            "Closing window, please.",
            "To close a window, please."
        ],
        "answer": 0,
        "target": "window",
        "why": "An order is the plain verb first: close the window. The second is a question, and the third and fourth have no order in them at all."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "prompt": "In Listening 1, where are the keys at the end?",
        "options": ["On the table", "In the bag", "In his jacket", "Under the newspaper"],
        "answer": 2,
        "why": "\"Oh wait, they're in my jacket.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the flat have in it?",
        "options": ["A balcony", "A washing machine", "A garden", "A garage"],
        "answer": 1,
        "why": "\"Is it furnished?\" and the answer \"Yes, and there's a washing machine.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the speaker always check before going out?",
        "options": ["The window", "The stove", "The door", "The lights"],
        "answer": 1,
        "why": "\"One minute. I always check the stove.\""
    }
];
