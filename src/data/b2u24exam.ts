// The 13-item unit exam for B2U24: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U24_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "He could not get the chair through the ___, so he used the fire door.",
        "options": [
            "doorway",
            "aisle",
            "slope",
            "stage"
        ],
        "answer": 0,
        "why": "The doorway is the frame you pass through, and the one he could not pass through is why he used the fire door."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A wooden ___ leads to the side door, so a chair can get in.",
        "options": [
            "ramp",
            "stair",
            "crowd",
            "width"
        ],
        "answer": 0,
        "why": "A ramp is the slope that replaces a step."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Measure the ___ of the doorway before you order the chair.",
        "options": [
            "width",
            "slope",
            "audience",
            "support"
        ],
        "answer": 0,
        "why": "The width is how wide it is, measured."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The reply was ___: it listed a phone number that nobody answers.",
        "options": [
            "unhelpful",
            "supportive",
            "helpful",
            "helpless"
        ],
        "answer": 0,
        "why": "Unhelpful means it gives no help, and the answer here gives none."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Loud music ___ hearing slowly, and nobody notices in the first year.",
        "options": [
            "impairs",
            "assists",
            "widens",
            "backs up"
        ],
        "answer": 0,
        "why": "To impair is to weaken a sense or a function, and loud music does it slowly."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The film had ___ in Arabic and captions for the deaf audience.",
        "options": [
            "Subtitles",
            "Stairs",
            "Companions",
            "Aisles"
        ],
        "answer": 0,
        "why": "Subtitles translate the speech into another language, which is what the Arabic is here; captions are the other thing the film also had."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses a non-defining relative clause correctly?",
        "options": [
            "The side door, which is locked after eight, is the only entrance for a chair.",
            "The side door, which is locked after eight, are the only entrance for a chair.",
            "The side door, that is locked after eight, is the only entrance for a chair.",
            "The side door, which is locked after eight, it is the only entrance for a chair."
        ],
        "answer": 0,
        "why": "Two commas and no that: the clause is extra information."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“The manager, who had not measured the doorway, promised a ramp.” What does the clause tell us?",
        "options": [
            "Which of several managers promised the ramp, and when.",
            "Extra information about a manager already identified.",
            "That the manager measured the doorway before promising it.",
            "That the ramp was promised by somebody else entirely."
        ],
        "answer": 1,
        "why": "A non-defining clause adds information; it does not identify."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The manager took action when the queue reached the door. Which sentence says this?",
        "options": [
            "The manager stepped in when the queue reached the door.",
            "The council stepped in the letter.",
            "The council stepped in to the letter in the end for the whole week.",
            "The council stepped the letter in."
        ],
        "answer": 0,
        "why": "Step in takes no object when it means take action to help.",
        "target": "step in"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The photographs support every sentence in the letter. Which sentence puts the pronoun in the right place?",
        "options": [
            "The photographs back it up.",
            "The photographs back up it.",
            "The photographs back it up to.",
            "The photographs back up to it."
        ],
        "answer": 0,
        "why": "Back up is separable: a pronoun goes between back and up.",
        "target": "back up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the woman ask for this week and this year?",
        "options": [
            "The door opened this week and the builder this year.",
            "The ramp this week and the door at the end of the year.",
            "A new plan this week and a builder before the winter.",
            "A sign this week and a ramp built before the winter."
        ],
        "answer": 0,
        "why": "\"Then the door this week and the builder this year.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does the aisle have to be cleared?",
        "options": [
            "Two chairs for the sponsors are standing in it.",
            "The aisle is too narrow for the seats.",
            "The performers need it for the stage.",
            "The audience walks through it at the interval."
        ],
        "answer": 0,
        "why": "\"the aisle cleared of the two chairs\" and \"The sponsors can sit in row two.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the woman ask to be written on the new sign?",
        "options": [
            "The door that is open, the desk that is here, and the person who will step in.",
            "The opening hours, the ticket price for the season, and the name of the desk.",
            "The regulation on ramp slopes, the width of the door, and the aisle width.",
            "The name of the manager, the number of the office, and the opening hours."
        ],
        "answer": 0,
        "why": "\"the door that is open, the desk that is here, and the person who will step in.\"",
        "listenIndex": 3
    }
];
