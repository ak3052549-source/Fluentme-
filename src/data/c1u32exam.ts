// C1U32 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U32_EXAM = [
    {
        "kind": "word",
        "prompt": "Attention arrived in March and was gone by June. She was in the ___.",
        "q": "Which word names that attention? ___",
        "options": [
            "spotlight",
            "sequel",
            "medal",
            "hack"
        ],
        "answer": 0,
        "why": "The spotlight is public attention."
    },
    {
        "kind": "word",
        "prompt": "People tell stories about his temper as if it were a myth. His temper is ___.",
        "q": "Which word describes a fame of that kind? ___",
        "options": [
            "prestigious",
            "enjoyable",
            "legendary",
            "colourful"
        ],
        "answer": 2,
        "why": "Legendary means famous in a way that has become a story."
    },
    {
        "kind": "word",
        "prompt": "The man on the microphone got the street wrong twice. He is a ___.",
        "q": "Which word names his job? ___",
        "options": [
            "nominee",
            "commentator",
            "fool",
            "producer"
        ],
        "answer": 1,
        "why": "A commentator talks about events as they happen."
    },
    {
        "kind": "word",
        "prompt": "The ticket took the money and gave nothing back. It was a ___.",
        "q": "Which word names what it was? ___",
        "options": [
            "cult",
            "debut",
            "serial"
        ,
            "scam"],
        "answer": 3,
        "why": "A scam is a dishonest plan to take money."
    },
    {
        "kind": "word",
        "prompt": "Her name went forward for a prize in a year nobody watched. It was a ___.",
        "q": "Which word names that? ___",
        "options": [
            "obsession",
            "sensation",
            "nomination",
            "footage"
        ],
        "answer": 2,
        "why": "A nomination is being named for a prize."
    },
    {
        "kind": "grammar",
        "q": "The audience has fallen silent and the review is going badly. Which sentence is correct?",
        "options": [
            "However famous the writer is, the room decides tonight.",
            "However famous is the writer, the room decides tonight.",
            "However the writer is famous, the room decides tonight.",
            "However famous the writer, the room decides tonight."
        ],
        "answer": 0,
        "why": "However takes the adjective, then the subject, then the verb."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "however they apologise often, the date stays wrong.",
            "however often do they apologise, the date stays wrong.",
            "however often they apologise it, the date stays wrong."
        ,
            "however often they apologise, the date stays wrong."],
        "answer": 3,
        "why": "However often plus subject and verb is the concessive form."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "Although nobody had read the file, but the room agreed.",
            "Although nobody had read the file, the room agreed.",
            "Although nobody read the file had, the room agreed.",
            "Although nobody the file read, the room agreed."
        ],
        "answer": 1,
        "why": "Although takes a full clause and never pairs with but."
    },
    {
        "kind": "pattern",
        "q": "The figures suggest nobody under thirty is watching. Which sentence says this?",
        "options": [
            "The figures point to a much younger audience.",
            "The figures point a much younger audience to.",
            "The figures point for a much younger audience.",
            "The figures point to at a much younger audience."
        ],
        "answer": 0,
        "target": "point to",
        "why": "Point to takes to before the thing it indicates."
    },
    {
        "kind": "pattern",
        "q": "She refused the first figure and waited for a better one. Which sentence says this?",
        "options": [
            "She held out a better offer for.",
            "She held out to a better offer.",
            "She held out until the offer improved.",
            "She was held out by a better offer."
        ],
        "answer": 2,
        "target": "hold out",
        "why": "Hold out is intransitive and takes for before what is wanted."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, who wants paying for the clip?",
        "options": [
            "The theatre that hosted it.",
            "The person who filmed it.",
            "The paper that printed it.",
            "A security recording."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"The footage is from a phone in row three, and its owner wants paying.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what repeated the wrong street name?",
        "options": [
            "The correction printed on Sunday.",
            "The interview given in March.",
            "The letter from the lawyer."
        ,
            "The trailer for the next part."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"No, and the trailer repeats the same mistake.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what did the paper finally give her?",
        "options": [
            "A printed apology.",
            "A second interview.",
            "A share of the advertising.",
            "The name of the source."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"She will point to the letters and hold out until they offer a share.\""
    }
];
