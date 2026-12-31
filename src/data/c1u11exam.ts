// C1U11 exam: 10 items, 5 word, 2 pattern, 3 listening.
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
            "shareholder",
            "columnist",
            "spokesman",
            "anchor"
        ],
        "answer": 2,
        "why": "A spokesman is the person whose job is to speak for an organisation."
    },
    {
        "kind": "word",
        "prompt": "The ___ above me decides which stories run.",
        "q": "The ___ above me decides which stories run.",
        "options": [
            "faction",
            "hierarchy",
            "donor",
            "archive"
        ],
        "answer": 1,
        "why": "A hierarchy is a system ranked by level."
    },
    {
        "kind": "word",
        "prompt": "The ___ here is to mark opinion as opinion, and this page does not.",
        "q": "The ___ here is to mark opinion as opinion, and this page does not.",
        "options": [
            "hierarchy",
            "coverage",
            "sponsorship"
        ,
            "convention"],
        "answer": 3,
        "why": "A convention is what is usually done."
    },
    {
        "kind": "word",
        "prompt": "Where a named source belonged, the piece carried ___.",
        "q": "Where a named source belonged, the piece carried ___.",
        "options": [
            "correction",
            "byline",
            "speculation",
            "footnote"
        ],
        "answer": 2,
        "why": "Speculation is a guess presented as fact."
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
            "The summary played up it.",
            "The summary played on the risk up.",
            "The summary played up the risk.",
            "The summary was played up the risk."
        ],
        "answer": 2,
        "why": "Play up means emphasise: played up the risk.",
        "asked": true,
        "target": "play up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the editor say the page does not say about itself?",
        "options": [
            "That it is opinion.",
            "Who paid for the page.",
            "That the claim is anonymous.",
            "Which paper printed it."
        ],
        "answer": 0,
        "why": "\"The page you are reading carries a columnist's name, and nothing on the page says opinion.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the brief tell the writer about?",
        "options": [
            "A group inside it, not the whole party.",
            "The party's full membership, in detail.",
            "The paper's own editor and owner.",
            "Nothing at all, as it happens."
        ],
        "answer": 0,
        "why": "\"So the brief tells me about that faction, and nothing about the party.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what was done to the finding?",
        "options": [
            "Cut the headline and kept the finding.",
            "Named the source in the second line.",
            "Watered it down and kept the headline.",
            "Printed the filing with the section."
        ],
        "answer": 2,
        "why": "\"The finding was watered down by the editor, and the headline stayed.\"",
        "listenIndex": 3
    }
];
