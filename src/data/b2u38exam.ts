// The 13-item unit exam for B2U38: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U38_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The first ___ is the lake and the second is the hill.",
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
        "prompt": "The ___ says two hours and the trail says four.",
        "options": [
            "forecast",
            "brochure",
            "viewpoint",
            "stopover"
        ],
        "answer": 1,
        "why": "A brochure is the paper that makes every route look short, which is why it disagrees with the trail."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ part is the second mile, where the path climbs and nobody warns you.",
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
        "prompt": "We ___ from the station at seven, so there are two cars.",
        "options": [
            "carpool",
            "unpack",
            "fetch",
            "slip"
        ],
        "answer": 0,
        "why": "To carpool is to share cars and fuel, which is why the group needs two cars and not four."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is the reason for the rules on the gate.",
        "options": [
            "wildlife",
            "handshake",
            "farewell",
            "thirst"
        ],
        "answer": 0,
        "why": "Wildlife is what lives there and does not want the picnic, which is what the rules are for."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The path is ___ from Thursday, so the walk takes longer.",
        "options": [
            "steep",
            "muddy",
            "enthusiastic",
            "tiring"
        ],
        "answer": 1,
        "why": "Muddy is the state of a path after two days of rain, and it makes the walk longer."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses need correctly?",
        "options": [
            "The route needs checking before Friday.",
            "The route needs to check before Friday.",
            "The route needs check before Friday.",
            "The route needs checked before Friday."
        ],
        "answer": 0,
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
        "prompt": "Two more people want to join the group that is already going, and there is one seat. Which sentence says this?",
        "options": [
            "Two more want to come along.",
            "Two more want to come along it.",
            "Two more want to come us along.",
            "Two more want to come along to."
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
            "Get in the car and shut the door.",
            "Get on the car and shut the door.",
            "Get in to the car and shut the door.",
            "Get the car in and shut the door."
        ],
        "answer": 0,
        "why": "Get in is for a car; get on is for a bus, a train or a ferry.",
        "target": "get in"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why do they take the road without the toll?",
        "options": [
            "Because the toll queue is twenty minutes.",
            "Because the toll is closed for repairs.",
            "Because the coach cannot stop there.",
            "Because the brochure says the road is quicker."
        ],
        "answer": 0,
        "why": "\"The toll is four pounds and the queue for it is twenty minutes.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, who has to fetch the missing person?",
        "options": [
            "The man.",
            "The woman.",
            "The driver of the second car.",
            "Nobody, he arrives alone."
        ],
        "answer": 0,
        "why": "\"I will fetch him, and we lose fifteen minutes.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what did the pond cost them?",
        "options": [
            "An hour and the best photograph.",
            "Two hours and a flask.",
            "Nothing, they walked past it.",
            "A mile of the trail."
        ],
        "answer": 0,
        "why": "\"The pond cost us an hour and gave us the best photograph.\"",
        "listenIndex": 3
    }
];
