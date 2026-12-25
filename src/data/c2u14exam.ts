// C2U14 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C2U14_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Every payment is entered in the ___ on the day it is made.",
        "options": [
            "ledger",
            "escrow",
            "gratuity",
            "collateral"
        ],
        "answer": 0,
        "why": "The ledger is the book in which every movement of money is written once."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She was the ___ of the fund, so the money was hers to hold and not hers to use.",
        "options": [
            "custodian",
            "trustee",
            "auditor",
            "donor"
        ],
        "answer": 1,
        "why": "The trustee holds the money in law for somebody else."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Four payments went out with one signature, and that is a breach of ___ duty.",
        "options": [
            "fraudulent",
            "collateral",
            "fiduciary",
            "insolvent"
        ],
        "answer": 2,
        "why": "A fiduciary duty is the duty to act for another person's money and not your own."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "For two years he ___ a few pounds off each delivery, and the invoices still added up.",
        "options": ["audited", "itemised", "skimmed", "embezzled"],
        "answer": 2,
        "why": "To skim is to take a small part off the top, repeatedly, so that the total still looks right."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The supplier returned ten per cent of the contract to whoever awarded it, which is a ___.",
        "options": [
            "gratuity",
            "kickback",
            "stipend",
            "arrears"
        ],
        "answer": 1,
        "why": "A kickback is a part of a contract's value returned to whoever awarded it."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses there is no denying that correctly?",
        "options": [
            "there is no denying that the box was short by forty.",
            "there is no denying the box was short by forty it.",
            "there is no denying that was the box short by forty.",
            "there is no denying that the box short by forty."
        ],
        "answer": 0,
        "why": "There is no denying that takes a complete clause with its own subject and verb.",
        "target": "there is no denying that"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses it falls to correctly?",
        "options": [
            "it falls to the treasurer to answer for the missing quarter.",
            "it falls to the treasurer answering for the missing quarter.",
            "it falls to the treasurer for answer the missing quarter.",
            "it falls the treasurer to answer for the missing quarter."
        ],
        "answer": 0,
        "why": "It falls to plus the person plus the infinitive, and no other preposition replaces to.",
        "target": "it falls to"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the treasurer say the four single-signature payments are?",
        "options": [
            "A filing problem.",
            "A theft.",
            "A duty.",
            "A mistake in the minutes."
        ],
        "answer": 2,
        "why": "\"The procurement file is a filing problem. Four payments with one signature is a duty.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the volunteer say he did when he watched somebody skim the takings?",
        "options": [
            "He reported it to the board.",
            "He said nothing.",
            "He paid the forty back.",
            "He kept the cash box at home."
        ],
        "answer": 1,
        "why": "\"I watched somebody skim the takings and I said nothing.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the treasurer say happened to the first payment?",
        "options": [
            "The director misappropriated it and called it a loan.",
            "It went into the escrow account and stayed there.",
            "It was paid back in small instalments over a year.",
            "It was never made, and the file says it was."
        ],
        "answer": 0,
        "why": "\"The director misappropriated the first payment and called it a loan.\""
    }
];
