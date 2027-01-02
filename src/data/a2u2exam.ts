// The 13-item unit exam for A2 U2 (في المتجر): 5 vocabulary, 3 grammar, 2 pattern,
// 3 listening. A2's shape at its own size, and no new audio: every listening item
// points at one of the unit's three texts by its place in UNIT_TEXTS.A2U2. The
// grammar items take the three points the shopping scene itself uses - one and
// ones, too and enough, and the comparative - and every vocabulary prompt is a
// new sentence rather than a copy of a card, a drill or a dialogue line.
export const A2U2_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "A2U2-6 try",
        "prompt": "Could I ___ this jacket on before I pay for it?",
        "options": [
            "try",
            "pick",
            "spend",
            "sell"
        ],
        "answer": 0,
        "why": "Try on is what you do with clothes in a shop to see if they fit. Pick is choosing, spend is paying money, and sell is what the shop does."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U2-3 tight (against A2U2-4 loose)",
        "prompt": "These boots are too ___ for my feet. Do you have a bigger pair?",
        "options": [
            "loose",
            "tight",
            "old",
            "leather"
        ],
        "answer": 1,
        "why": "Tight is the size that does not fit, which is why she asks for a bigger pair. Loose is the opposite fault, old is about age, and leather is what the boots are made of."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U2-21 queue",
        "prompt": "There are ten people in the ___, so we will have to wait a long time.",
        "options": [
            "queue",
            "counter",
            "receipt",
            "sale"
        ],
        "answer": 0,
        "why": "A queue is the line of people waiting. The counter is where you pay, a receipt is the paper you get after, and a sale is when the prices are low."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U2-16 receipt",
        "prompt": "Keep the ___, because you need it if you want your money back.",
        "options": [
            "refund",
            "exchange",
            "receipt",
            "wallet"
        ],
        "answer": 2,
        "why": "The receipt is the paper that proves you bought it, and it is what the shop asks for. A refund is the money itself, an exchange is a different item, and a wallet is where you keep your money."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U2-31 refund",
        "prompt": "The jacket was torn, so the shop gave me a ___ and I took my money back.",
        "options": [
            "discount",
            "refund",
            "warranty",
            "offer"
        ],
        "answer": 1,
        "why": "A refund is your money coming back. A discount is a lower price, a warranty is a promise to repair, and an offer is a special price."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G3 one and ones instead of repeating the noun",
        "prompt": "Which question is correct?",
        "options": [
            "These shoes are too small; do you have bigger one?",
            "These shoes are too small; do you have a bigger ones?",
            "These shoes are too small; do you have any bigger one, please?",
            "These shoes are too small; do you have bigger ones?"
        ],
        "answer": 3,
        "why": "Ones replaces the plural noun shoes, so it takes no article: bigger ones. The first leaves out ones altogether, the second puts a singular article with a plural, and the third does the same with any."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G4 too and enough",
        "prompt": "Which sentence is correct?",
        "options": [
            "This shirt is too small for me.",
            "This shirt is enough small for me.",
            "This shirt is too much small for me.",
            "This shirt is small too for me."
        ],
        "answer": 0,
        "why": "Too goes before the adjective: too small. Enough goes after it, so enough small is the wrong order, too much small doubles the degree word, and the last puts too after the adjective."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G29 comparative adjectives",
        "prompt": "Which sentence is correct?",
        "options": [
            "My new coat is more warm than the old one.",
            "My new coat is warmer than the old one.",
            "My new coat is more warmer than the old one.",
            "My new coat is warm more than the old one."
        ],
        "answer": 1,
        "why": "A short adjective takes -er, not more: bigger than. The first and the third use more with a form that already carries the comparison, and the fourth puts more after the adjective."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U2-31 refund, phrases: could I have a refund",
        "prompt": "The coat you bought last week does not fit and you want your money back. What do you say in the shop?",
        "options": [
            "Is it possible to get a refund?",
            "Is it possible to get a receipt?",
            "Is it possible to get a discount?",
            "Is it possible to get a warranty?"
        ],
        "answer": 0,
        "target": "refund",
        "why": "A refund is the money back, which is what you ask for when you do not want the coat. A receipt is the paper you already have, a discount is a lower price on something you are buying, and a warranty is a promise to repair."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U2-8 fitting, phrases: where is the fitting room",
        "prompt": "You want to see whether the trousers fit before you pay for them. What do you ask?",
        "options": [
            "Where is the fitting room?",
            "Where is the cashier?",
            "Where is the receipt?",
            "Where is the discount today?"
        ],
        "answer": 0,
        "target": "fitting",
        "why": "The fitting room is where you put clothes on to see if they fit. The cashier takes the money, a receipt is paper, and a discount is a price."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D48, line 5 (the fitting room is next to the mirror)",
        "prompt": "In Listening 1, what is on the shelf next to the belts?",
        "options": [
            "The belts and the shirts.",
            "The fitting room and the mirror.",
            "The boots and the socks.",
            "The cashier and the counter."
        ],
        "answer": 2,
        "why": "\"On the shelf, next to the belts.\" The mirror is where the fitting room is, and the counter is where the cashier stands."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D49, line 4 (too tight around the shoulders)",
        "prompt": "In Listening 2, why does the customer ask for a larger size?",
        "options": [
            "It is too short in the sleeves and across the back.",
            "It is too tight around the shoulders.",
            "The colour is not the one in the window.",
            "The label with the size has been cut out."
        ],
        "answer": 1,
        "why": "\"It's too tight around the shoulders. Do you have a larger size?\" - nothing is said about the sleeves or the colour, and the assistant reads the label and the tag to find the size."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D50, line 2 (do you have the receipt)",
        "prompt": "In Listening 3, what does the shop ask for before it takes the jacket back?",
        "options": [
            "The receipt.",
            "The warranty.",
            "The label.",
            "The bag."
        ],
        "answer": 0,
        "why": "\"Do you have the receipt?\" and the customer answers \"Yes, here it is.\" The warranty is mentioned later, about the coats, and not as something to hand over."
    }
];
