// The 13-item unit exam for B2U36: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U36_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Never leave a ___ alone on the ring.",
        "options": [
            "chip pan",
            "sand",
            "ash",
            "debris"
        ],
        "answer": 0,
        "why": "A chip pan is a deep pan of oil for frying chips, and it catches fire before anything else in a flat does."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Keeping paint next to the boiler is ___.",
        "options": [
            "risky",
            "calm",
            "dry",
            "quiet"
        ],
        "answer": 0,
        "why": "Risky means likely to go wrong, and paint beside a boiler is a risk nobody has removed."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "One ___ is all it takes in a room full of paint.",
        "options": [
            "ladder",
            "spark",
            "helmet",
            "operator"
        ],
        "answer": 1,
        "why": "A spark is the smallest thing that starts a fire, and one is enough in a room of paint."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The dust ___ everyone who went back in for the files.",
        "options": [
            "melts",
            "chokes",
            "collapses",
            "patrols"
        ],
        "answer": 1,
        "why": "To choke is to take the air away, and dust does it to everyone who went back in."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Ask the ___ to trace the call and stay with you.",
        "options": [
            "victim",
            "survivor",
            "operator",
            "firefighter"
        ],
        "answer": 2,
        "why": "The operator is the voice at the other end of the alarm call, who traces the call and stays with you."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Everything in the drawer was ___ by morning.",
        "options": [
            "ash",
            "rubble",
            "debris",
            "sand"
        ],
        "answer": 0,
        "why": "Ash is what is left when the fire has finished, and paper leaves nothing else."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses in case correctly?",
        "options": [
            "Keep a torch by the door in case the lights will go out.",
            "Keep a torch by the door in case the lights would go out.",
            "Keep a torch by the door in case the lights go out.",
            "Keep a torch by the door in case the lights went out."
        ],
        "answer": 2,
        "why": "In case takes the present, and it follows the instruction."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence about the lift uses in case correctly?",
        "options": [
            "Do not use the lift in case there will be a fire.",
            "Do not use the lift in case there was a fire.",
            "Do not use the lift in case there is a fire.",
            "Do not use the lift in case a fire there is."
        ],
        "answer": 2,
        "why": "In case + present, and it follows the instruction."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Somebody has to take the responsibility when nobody else does. Which sentence says this?",
        "options": [
            "Somebody has to step up and take charge.",
            "Somebody has to step down and take charge.",
            "Somebody has to step aside and take charge.",
            "Somebody has to step back and take charge."
        ],
        "answer": 0,
        "why": "Step up means take the responsibility; step down, step aside and step back all mean giving it up, which is the opposite of what the sentence asks for.",
        "target": "step up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "A fire can start suddenly in a flat nobody is using. Which sentence says this?",
        "options": [
            "A fire can break out in an empty flat.",
            "A fire can break out an empty flat.",
            "A fire can break an empty flat out.",
            "A fire can break out to an empty flat."
        ],
        "answer": 0,
        "why": "Break out takes no object when a fire starts: the fire is the subject.",
        "target": "break out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the woman call the hazard in three flats?",
        "options": [
            "The paint.",
            "The chip pan.",
            "The boiler.",
            "The door."
        ],
        "answer": 1,
        "why": "\"The chip pan is the hazard in this building, and it is in three flats.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what did the guard do before he called?",
        "options": [
            "He opened the basement door first.",
            "He took the ladder from the yard.",
            "He cut off the gas at the meter.",
            "He counted the flats on the way out."
        ],
        "answer": 2,
        "why": "\"The guard cut it off at the meter before he called.\"",
        "listenIndex": 2
    },
    {
        "en": true,
        "kind": "listen",
        "prompt": "In Listening 3, how long did the operator keep the line open?",
        "options": [
            "Just under a quarter of an hour.",
            "A couple of minutes, no more.",
            "Half an hour, or slightly longer.",
            "Nobody kept it open at all."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"The operator kept the line open for eleven minutes and that is why nobody ran.\""
    }
];
