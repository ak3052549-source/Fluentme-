// The 13-item unit exam for B2U28: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U28_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The city calls the bridge ___ and the car park progress.",
        "options": [
            "heritage",
            "ruin",
            "replica",
            "frame"
        ],
        "answer": 0,
        "why": "Heritage is what a city inherits and chooses to keep."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is older than the photograph inside it.",
        "options": [
            "exhibition",
            "frame",
            "portrait",
            "polish"
        ],
        "answer": 1,
        "why": "The frame is what holds a picture and keeps it flat; this one was made before the photograph in it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ is the copy, made when the original cannot travel.",
        "options": [
            "relic",
            "replica",
            "cabinet",
            "era"
        ],
        "answer": 1,
        "why": "A replica stands in for an original that cannot be moved or lent."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ lists the names in the order they were found.",
        "options": [
            "memorial",
            "wing",
            "frame",
            "myth"
        ],
        "answer": 0,
        "why": "The memorial is the place built so a name is not lost."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The objects belong to an ___ that ended with the railway.",
        "options": [
            "era",
            "inscription",
            "site",
            "antique"
        ],
        "answer": 0,
        "why": "An era is a stretch of time with one character."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Her ___ built the wall and left no name on it.",
        "options": [
            "ancestor",
            "tradition",
            "statue",
            "temple"
        ],
        "answer": 0,
        "why": "An ancestor is the person in your family before you."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses as if correctly for something that is not true now?",
        "options": [
            "He talks as if he owns the bridge.",
            "He talks as if he owned the bridge.",
            "He talks as if he is owning the bridge.",
            "He talks as if he will own the bridge."
        ],
        "answer": 1,
        "why": "as if + past simple marks an appearance that is not true now."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence looks further back than the moment of speaking?",
        "options": [
            "The guide talks as if the wall were still standing.",
            "He described the market as though he had been there.",
            "It looks as if the frame were made for another picture.",
            "She behaves as if the museum belonged to her."
        ],
        "answer": 1,
        "why": "as though + past perfect points further back than the moment of speaking."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence uses **take down** correctly?",
        "options": [
            "They took down the portrait to clean the wall behind it.",
            "They took down the wall the portrait.",
            "They took the portrait down off.",
            "They took down to the portrait."
        ],
        "answer": 0,
        "why": "take down takes the object that comes off the wall, and it can be separated."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence uses **date back** correctly?",
        "options": [
            "The stone dates back the eighteenth century.",
            "The stone dates back to the eighteenth century.",
            "The stone dates the eighteenth century back.",
            "The stone is dating back from the eighteenth century."
        ],
        "answer": 1,
        "why": "date back takes to before the date: dates back to the eighteenth century."
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why does the label call the piece “the bridge”?",
        "options": [
            "Because the last curator wrote it and nobody defended a rewrite.",
            "Because the piece is the whole bridge in the display case.",
            "Because the city ordered the label for the opening of the hall.",
            "Because the stone dates back to the bridge in the old plan."
        ],
        "answer": 0,
        "why": "\"The last curator wrote it and nobody has defended a rewrite.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does Rami refuse to polish the frame?",
        "options": [
            "The polish is too expensive for the museum's budget this year.",
            "A broken frame is a document, and a rebuilt one is furniture.",
            "The board has forbidden any work until the audit is finished.",
            "The wood is too new to take the polish without damage."
        ],
        "answer": 1,
        "why": "\"A broken frame from 1780 is a document, and a rebuilt one is furniture.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does Nadia want the museum to do?",
        "options": [
            "Open the archive on Wednesdays for the school.",
            "Bring back the panel with the two names.",
            "Give her the photograph of the panel.",
            "Rewrite the guide for the new wing."
        ],
        "answer": 1,
        "why": "\"I want the two names back on the wall\" and she asks them to bring back the panel.",
        "listenIndex": 3
    }
];
