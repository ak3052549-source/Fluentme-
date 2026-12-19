// C1U11 exam: 13 items, 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U11_EXAM = [
    {
        "kind": "word",
        "prompt": "Every claim in the story came from an ___ official: no name, no title, no department.",
        "q": "Every claim in the story came from an ___ official: no name, no title, no department.",
        "options": [
            "anonymous",
            "influential",
            "sceptical",
            "reluctant"
        ],
        "answer": 0,
        "why": "Anonymous means with no name given."
    },
    {
        "kind": "word",
        "prompt": "The company's own ___ gave its line to the press; his job is to speak for it.",
        "q": "The company's own ___ gave its line to the press; his job is to speak for it.",
        "options": [
            "spokesman",
            "shareholder",
            "columnist",
            "anchor"
        ],
        "answer": 0,
        "why": "A spokesman is the person whose job is to speak for an organisation."
    },
    {
        "kind": "word",
        "prompt": "The ___ above me decides which stories run.",
        "q": "The ___ above me decides which stories run.",
        "options": [
            "hierarchy",
            "faction",
            "donor",
            "archive"
        ],
        "answer": 0,
        "why": "A hierarchy is a system ranked by level."
    },
    {
        "kind": "word",
        "prompt": "The ___ here is to mark opinion as opinion, and this page does not.",
        "q": "The ___ here is to mark opinion as opinion, and this page does not.",
        "options": [
            "convention",
            "hierarchy",
            "coverage",
            "sponsorship"
        ],
        "answer": 0,
        "why": "A convention is what is usually done."
    },
    {
        "kind": "word",
        "prompt": "Where a named source belonged, the piece carried ___.",
        "q": "Where a named source belonged, the piece carried ___.",
        "options": [
            "speculation",
            "correction",
            "byline",
            "footnote"
        ],
        "answer": 0,
        "why": "Speculation is a guess presented as fact."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The review accused the office of ignoring the second warning.",
            "The review accused the office to ignore the second warning.",
            "The review accused that the office ignored the second warning.",
            "The review accused of the office ignoring the second warning."
        ],
        "answer": 0,
        "why": "Accuse takes the body, then of + -ing."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The chair denied signing the second letter.",
            "The chair denied of signing the second letter.",
            "The chair denied to sign the second letter.",
            "The chair denied sign the second letter."
        ],
        "answer": 0,
        "why": "Deny takes -ing with no preposition."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The clerk admitted losing the first file.",
            "The clerk admitted to lose the first file.",
            "The clerk admitted of losing the first file.",
            "The clerk admitted lose the first file."
        ],
        "answer": 0,
        "why": "Admit takes -ing: admitted losing."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The magazine promoted the film enthusiastically for a month. Which sentence says this?",
        "options": [
            "The magazine talked the film up for a month.",
            "The magazine talked up it for a month.",
            "The magazine talked on the film up for a month.",
            "The magazine was talked up the film for a month."
        ],
        "answer": 0,
        "why": "Talk up takes its object between the verb and up, or after it: talked the film up. A pronoun must go between: talked it up, never talked up it.",
        "asked": true,
        "target": "talk up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The summary gave the risk more weight than it deserved. Which sentence says this?",
        "options": [
            "The summary played up the risk.",
            "The summary played up it.",
            "The summary played on the risk up.",
            "The summary was played up the risk."
        ],
        "answer": 0,
        "why": "Play up means emphasise: played up the risk.",
        "asked": true,
        "target": "play up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the editor say about the spin?",
        "options": [
            "It sat in the headline, and the paragraph was careful.",
            "It sat in the paragraph, and the headline was careful.",
            "It sat in the archive, and the filing was careful.",
            "It sat in the filing, and the archive was careful."
        ],
        "answer": 0,
        "why": "\"The spin sat in the headline while the paragraph was careful.\"",
        "listenIndex": 1,
        "q": "In Listening 1, what does the editor say about the spin?"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what is the norm in that newsroom?",
        "options": [
            "Two sources.",
            "One source.",
            "No sources.",
            "A filing."
        ],
        "answer": 0,
        "why": "\"The norm in this building is two sources, and you had one.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what was done to the finding?",
        "options": [
            "Watered it down and kept the headline.",
            "Cut the headline and kept the finding.",
            "Named the source in the second line.",
            "Printed the filing with the section."
        ],
        "answer": 0,
        "why": "\"The finding was watered down by the editor, and the headline stayed.\"",
        "listenIndex": 3
    }
];
