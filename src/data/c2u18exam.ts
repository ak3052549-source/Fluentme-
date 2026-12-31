// C2U18 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C2U18_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ owned most of the county and supplied its officers.",
        "options": [
            "aristocracy",
            "tenantry",
            "commoner",
            "yeoman"
        ],
        "answer": 0,
        "why": "The aristocracy held its place by birth and land, not by work."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ belonged to the estate and could be sold with it.",
        "options": [
            "squire",
            "peasant",
            "serf",
            "yeoman"
        ],
        "answer": 2,
        "why": "A serf was bound to the land itself, not only to the work on it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The clock is the only ___ left, and the agent priced it with the furniture.",
        "options": [
            "vestige",
            "heirloom",
            "remnant",
            "lore"
        ],
        "answer": 1,
        "why": "An heirloom is kept because it came down the line, not because it is old."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the trade was never written down, and it died with the last man who had it.",
        "options": [
            "folklore",
            "lineage",
            "remnant"
        ,
            "lore"],
        "answer": 3,
        "why": "Lore is what a trade knows and passes on by mouth."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The title was ___ and passed to a cousin nobody had met.",
        "options": [
            "archaic",
            "obsolete",
            "hereditary",
            "bygone"
        ],
        "answer": 2,
        "why": "Hereditary means it passed down the line rather than being earned or chosen."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses the reduced relative correctly?",
        "options": [
            "The men farming that land left in 1960.",
            "The men who farming that land left in 1960.",
            "The men farmed that land left in 1960.",
            "The men farming that land, they left in 1960."
        ],
        "answer": 0,
        "why": "The clause loses who and was and keeps the -ing form after the noun.",
        "target": "the men farming that land"
    },
    {
        "kind": "pattern",
        "q": "Which sentence sets off the renaming phrase with commas on both sides?",
        "options": [
            "The last worker, a man of ninety keeps the keys.",
            "The last worker a man of ninety, keeps the keys to the yard.",
            "The last worker, a man of ninety, keeps the key.",
            "The last worker, who a man of ninety, keeps the key."
        ],
        "answer": 2,
        "why": "The renaming phrase takes a comma on both sides and no relative pronoun.",
        "target": "a man of ninety"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the speaker say they ask for first?",
        "options": [
            "The ledger.",
            "The clock in the hall.",
            "The agent's particulars.",
            "A copy of the second page."
        ],
        "answer": 0,
        "why": "\"Then we ask for the ledger first and the clock second, and you do not sign today.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the worker say his name in the record comes to?",
        "options": [
            "Once, in 1974.",
            "Twice, a season apart.",
            "In the other register.",
            "Not at all, under any year."
        ],
        "answer": 0,
        "why": "\"You worked that land for forty years, and the record has your name once, in 1974.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the speaker want put on the ninth page as a vestige?",
        "options": [
            "The key his grandmother kept.",
            "The fair and the year it stopped.",
            "The minutes of the defunct society.",
            "The roof, as the remnant of the manor."
        ],
        "answer": 0,
        "why": "\"A key is what is left when the rank is gone. Put it on the ninth page as a vestige of the household.\""
    }
];
