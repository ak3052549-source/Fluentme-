// The 13-item unit exam for B2U38: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U38_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "We had two choices, and the cheaper ___ was the longer road.",
        "options": [
            "option",
            "toll",
            "cliff",
            "pond"
        ],
        "answer": 0,
        "why": "An option is one of the ways the day could go, before anybody has chosen."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Everything in the ___ looked close together on the map.",
        "options": [
            "forecast",
            "viewpoint",
            "brochure",
            "stopover"
        ],
        "answer": 2,
        "why": "A brochure is the paper that makes every route look short, which is why it disagrees with the trail."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The last mile is so ___ that everyone stops talking.",
        "options": [
            "narrow",
            "steep",
            "steady",
            "freezing"
        ],
        "answer": 1,
        "why": "Steep is the part of the walk where the talking stops, and nobody warns you about it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Four of us ___ to the office, so only one car parks.",
        "options": [
            "unpack",
            "fetch",
            "slip"
        ,
            "carpool"],
        "answer": 3,
        "why": "To carpool is for several people to travel in one car and split the fuel, so one car parks instead of four."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ comes out at dusk, so keep the food in the car.",
        "options": [
            "handshake",
            "farewell",
            "wildlife",
            "thirst"
        ],
        "answer": 2,
        "why": "Wildlife is what lives there and does not want the picnic, which is what the rules are for."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The path is ___ from Thursday, so the walk takes longer.",
        "options": [
            "muddy",
            "steep",
            "enthusiastic",
            "tiring"
        ],
        "answer": 0,
        "why": "Muddy is the state of a path after two days of rain, and it makes the walk longer."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses need correctly?",
        "options": [
            "The route needs to check before Friday.",
            "The route needs check before Friday.",
            "The route needs checked before Friday."
        ,
            "The route needs checking before Friday."],
        "answer": 3,
        "why": "need + -ing for the passive meaning."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct about the car?",
        "options": [
            "The car needs to fill before the toll.",
            "The car needs filling before the toll.",
            "The car needs fill before the toll.",
            "The car needs filled before the toll."
        ],
        "answer": 1,
        "why": "need + -ing when the car is acted on."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Three neighbours want to join you at the meeting. Which sentence says this?",
        "options": [
            "Three neighbours want to come along.",
            "Three neighbours want to come along it.",
            "Three neighbours want to come us along.",
            "Three neighbours want to come along to."
        ],
        "answer": 0,
        "why": "Come along takes no object: the people who join are the subject.",
        "target": "come along"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The ferry will not wait, so you enter the car and shut the door. Which sentence says this?",
        "options": [
            "Get on the car and shut the door.",
            "Get in to the car and shut the door.",
            "Get in the car and shut the door.",
            "Get the car in and shut the door."
        ],
        "answer": 2,
        "why": "Get in is for a car; get on is for a bus, a train or a ferry.",
        "target": "get in"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why do they take the road without the toll?",
        "options": [
            "Because the queue for the toll is twenty minutes.",
            "Because the toll costs four pounds.",
            "Because the toll road is closed for repairs.",
            "Because the coach cannot stop on that road."
        ],
        "answer": 1,
        "why": "\"The toll is four pounds and the queue for it is twenty minutes.\" / \"Then we take the road without the toll and lose the twenty minutes there.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, who has to fetch the missing person?",
        "options": [
            "The woman.",
            "The driver of the second car.",
            "Nobody, he arrives alone."
        ,
            "The man."],
        "answer": 3,
        "why": "\"I will fetch him, and we lose fifteen minutes.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what did the pond cost them?",
        "options": [
            "Two hours, a flask, and the last of the daylight.",
            "Nothing, they walked past it.",
            "An hour, and it gave them the best photograph.",
            "A mile of the trail."
        ],
        "answer": 2,
        "why": "\"The pond cost us an hour and gave us the best photograph.\"",
        "listenIndex": 3
    }
];
