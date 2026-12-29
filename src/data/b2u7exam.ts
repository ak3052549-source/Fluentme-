// The 13-item unit exam for B2U7: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U7_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Money raised last year helped ___ two clinics with beds.",
        "options": [
            "equip",
            "donate",
            "distribute",
            "transport"
        ],
        "answer": 0,
        "why": "Equip means give the tools that are needed."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The clinic needs your ___ before it can share the results with your family.",
        "options": [
            "consent",
            "policy",
            "registration",
            "awareness"
        ],
        "answer": 0,
        "why": "Consent is the permission given before something happens."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "There was a ___ of flour all winter, so the bakery closed.",
        "options": [
            "shortage",
            "storage",
            "hardship",
            "isolation"
        ],
        "answer": 0,
        "why": "A shortage is a time when there is not enough of something."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Most of the ___ came to the meeting about the new road.",
        "options": [
            "shortage",
            "neighbourhood",
            "registration",
            "hygiene"
        ],
        "answer": 1,
        "why": "The neighbourhood is the area around where you live."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She is ___ and takes any shift we give her.",
        "options": [
            "sheltered",
            "flexible",
            "neighbouring",
            "isolated"
        ],
        "answer": 1,
        "why": "Flexible means able to change to fit the situation."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The farm ___ the school with milk every morning.",
        "options": [
            "supplies",
            "contributes",
            "safeguards",
            "transports"
        ],
        "answer": 0,
        "why": "To supply is to provide what is needed regularly, and the farm provides the milk each morning."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "Whoever signs the roster take the first shift.",
            "Whoever signs the roster takes the first shift.",
            "Whoever sign the roster takes the first shift.",
            "Whomever signs the roster takes the first shift."
        ],
        "answer": 1,
        "why": "Whoever is the subject of its own verb, and the whole clause is the subject of takes."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“Give the keys to whoever arrives first.” What does this mean?",
        "options": [
            "Give the keys to everyone who is there when the doors open.",
            "Give the keys before anyone arrives, and leave the door open.",
            "Give the keys to the person who arrives first.",
            "Ask who arrives first, then decide which of them gets the keys."
        ],
        "answer": 2,
        "why": "Whoever here means the person, not a question."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Two neighbours give their Saturdays to a food bank. Which sentence says this?",
        "options": [
            "Two neighbours help the food bank out with the packing.",
            "Two neighbours help the food bank out for the packing.",
            "Two neighbours help out to the food bank with the packing.",
            "Two neighbours help the food bank with out the packing."
        ],
        "answer": 0,
        "why": "Help out puts the person before out and the shared work after with: help the food bank out with the packing. For and to are the wrong words before the work, and out cannot sit between help and with.",
        "target": "help out"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The school and the clinic work together for one day. Which sentence says this?",
        "options": [
            "The school teams up with the clinic.",
            "The school teams up to the clinic for the day.",
            "The school teams up the clinic for the day.",
            "The school teams the clinic up with for the day."
        ],
        "answer": 0,
        "why": "Team up takes with before the person you join.",
        "target": "team up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why does the woman want a shorter leaflet?",
        "options": [
            "The printer is not working and the council has the only one.",
            "People close the door when they hear the word charity.",
            "The council asked for fewer lines on every leaflet.",
            "The woman cannot write four lines that fit into the space."
        ],
        "answer": 1,
        "why": "\"Others hear the word charity and close the door.\" then \"we send out a shorter leaflet\".",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what will the woman do about the second driver?",
        "options": [
            "Drive the route herself from the start of the shift.",
            "Go with them on Friday and show them the two stops.",
            "Cancel the early shift until a second driver is found.",
            "Ask the council for a driver who knows the route."
        ],
        "answer": 1,
        "why": "\"I will go with them on Friday and show them the two stops.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, why does the woman refuse the photograph?",
        "options": [
            "The light is bad in the hall.",
            "The family did not give consent.",
            "The leaflet is already printed.",
            "Photographs cost money."
        ],
        "answer": 1,
        "why": "\"And their consent for the photograph? They said no.\" then \"Then no photograph.\"",
        "listenIndex": 3
    }
];
