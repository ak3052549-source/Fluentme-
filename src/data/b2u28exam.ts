// The 13-item unit exam for B2U28: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U28_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The old market is listed as ___ and cannot be pulled down.",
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
        "prompt": "The ___ is chipped at one corner, but the picture is perfect.",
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
        "prompt": "A ___ of the vase stands in the hall; the real one is locked away.",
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
        "prompt": "A stone ___ stands where the school used to be.",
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
        "prompt": "The railway ended an ___ and began another.",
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
        "prompt": "Her ___ arrived here in 1890 and built the first school.",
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
        "prompt": "The letters have existed since the year the bridge opened. Which sentence says this?",
        "options": [
            "The letters date back to that year.",
            "The letters date back that year.",
            "The letters date back from that year.",
            "The letters date back in that year."
        ],
        "answer": 0,
        "why": "Date back takes to before the year something began.",
        "target": "date back"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The museum will return the two panels it borrowed in 1970. Which sentence puts the pronoun in the right place?",
        "options": [
            "The museum will bring them back.",
            "The museum will bring back them.",
            "The museum will bring back to them.",
            "The museum will bring them back to."
        ],
        "answer": 0,
        "why": "Bring back is separable: a pronoun goes between bring and back.",
        "target": "bring back"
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
        "prompt": "In Listening 2, why does the woman refuse to polish the frame?",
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
        "prompt": "In Listening 3, what does the woman want the museum to do?",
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
