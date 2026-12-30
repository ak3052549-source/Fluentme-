// The 13-item unit exam for B2U19: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U19_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Every ___ in the essay is listed at the end.",
        "options": [
            "source",
            "index",
            "draft",
            "extract"
        ],
        "answer": 0,
        "why": "A source is where a claim comes from."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The evidence is three photographs, a signed statement and a ___ of the phone call.",
        "options": [
            "rumour",
            "edition",
            "recording",
            "footnote"
        ],
        "answer": 2,
        "why": "A recording is the evidence kept of what was said out loud, which is what a phone call leaves."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The second ___ adds a chapter and moves every page number.",
        "options": [
            "publisher",
            "edition",
            "librarian",
            "catalogue"
        ],
        "answer": 1,
        "why": "An edition is one printing of a book, and page numbers move between printings, so the one you used is the one to cite."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The blog is ___: half its figures cannot be found anywhere else.",
        "options": [
            "accurate",
            "quotable",
            "primary",
            "unreliable"
        ],
        "answer": 3,
        "why": "Unreliable means it cannot be trusted to be right."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The book is ___ on this period: it is written by the man who kept the records.",
        "options": [
            "inaccurate",
            "original",
            "authoritative",
            "dated"
        ],
        "answer": 2,
        "why": "An authoritative source is worth trusting because of who wrote it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "We only ___ who wrote the letter when the archive opened.",
        "options": [
            "found out",
            "looked up",
            "went back",
            "sought out"
        ],
        "answer": 0,
        "why": "To find out is to discover a fact you did not know, and the archive is where the name came from."
    },
    {
        "kind": "grammar",
        "pointId": "B2G19",
        "en": true,
        "prompt": "Which sentence fronts the preposition correctly?",
        "options": [
            "The journal which the study appeared on it is not indexed.",
            "The journal on which the study appeared on is not indexed.",
            "The journal which on the study appeared is not indexed.",
            "The journal on which the study appeared is not indexed."
        ],
        "answer": 3,
        "why": "The preposition moves to the front and the pronoun is not repeated."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“The colleague to whom I sent the draft has not replied.” Who has not replied?",
        "options": [
            "The draft.",
            "The colleague.",
            "The sender.",
            "Nobody."
        ],
        "answer": 1,
        "why": "The relative clause describes the colleague, who is the subject."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You want the word found in the index before you trust the memory. Which sentence puts the pronoun in the right place?",
        "options": [
            "Look it up in the index.",
            "Look up it in the index.",
            "Look up to it in the index.",
            "Look it in the index up."
        ],
        "answer": 0,
        "why": "Look up is separable: a pronoun goes between look and up.",
        "target": "look up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "She discovered where the number came from, and it was a press release. Which sentence puts the pronoun in the right place?",
        "options": [
            "She found out it from a press release.",
            "She found out to it from a press release.",
            "She found it out from a press release.",
            "She found it from a press release out."
        ],
        "answer": 2,
        "why": "Find out is separable: a pronoun goes between find and out.",
        "target": "find out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why are the page numbers in the woman's notes wrong?",
        "options": [
            "The book was reprinted with new page numbers in the spring.",
            "The catalogue lists the second edition and the shelf has the first.",
            "The librarian moved the book to another floor of the building.",
            "She copied them from a summary instead of from the book itself."
        ],
        "answer": 1,
        "why": "\"The second, and the shelf has the first.\" The catalogue lists one edition and the shelf holds another, so the page numbers move.",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does the archivist say to start a year earlier?",
        "options": [
            "The box is arranged by year and not by month.",
            "The letters from March are missing from the box.",
            "The catalogue only lists whole years, not months.",
            "Decisions are discussed before they are taken."
        ],
        "answer": 3,
        "why": "\"Because decisions are discussed before they are taken.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, why can the editorial not be the source for the figure?",
        "options": [
            "The editorial is too old to be used for anything.",
            "The editorial quotes no numbers at all in the piece.",
            "An editorial is an opinion, not a source for a figure.",
            "The editor refused permission to quote the piece."
        ],
        "answer": 2,
        "why": "\"An editorial is an opinion. It is not a source for a figure.\"",
        "listenIndex": 3
    }
];
