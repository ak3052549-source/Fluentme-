// The 13-item unit exam for A2 U5 (في المطعم): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. A2's shape at its own size, and no new audio: every
// listening item points at one of the unit's three texts by its place in
// UNIT_TEXTS.A2U5. The unit teaches two grammar points, A2G9 (much and many)
// and A2G10 (some and any), so the grammar items ask A2G9 twice - the count
// question and the negative - and A2G10 once. Every vocabulary prompt is a new
// sentence rather than a copy of a card, a drill or a dialogue line.
export const A2U5_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "A2U5-1 starter",
        "prompt": "For a ___ we shared a small salad.",
        "options": [
            "dessert",
            "portion",
            "starter",
            "bill"
        ],
        "answer": 2,
        "why": "The starter is the small dish before the main. The dessert comes at the end, a portion is how much of one dish you get, and the bill is what you pay."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U5-6 recommend",
        "prompt": "The waiter can ___ a dish without onion.",
        "options": [
            "recommend",
            "understand",
            "reserve",
            "refill"
        ],
        "answer": 0,
        "why": "To recommend is to say what is good, which is what you ask a waiter for. To reserve is to book a table, and to refill is to fill a glass again."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U5-7 portion",
        "prompt": "The ___ was too big, so we shared it.",
        "options": [
            "bill",
            "portion",
            "dessert",
            "napkin"
        ],
        "answer": 1,
        "why": "The portion is how much food one dish holds. The bill is the money, the dessert is a sweet dish, and the napkin is for your hands."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U5-33 allergic",
        "prompt": "I cannot eat nuts because I am ___ to them.",
        "options": [
            "spicy",
            "fresh",
            "allergic",
            "vegetarian"
        ],
        "answer": 2,
        "why": "Allergic means the food makes you ill, so you must not eat it. Spicy and fresh describe the food itself, and vegetarian means no meat, not no nuts."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U5-35 tip",
        "prompt": "We left a ___ because the waiter was kind.",
        "options": [
            "bill",
            "menu",
            "bowl",
            "tip"
        ],
        "answer": 3,
        "why": "A tip is the extra money you leave for good service. The bill is what you owe, the menu is the list of dishes, and the bowl is what the soup comes in."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G9 much and many",
        "prompt": "Which sentence is correct?",
        "options": [
            "There are too many forks on the table.",
            "There are too much forks on the table.",
            "There are too many fork on the table.",
            "There are too much fork on the table."
        ],
        "answer": 0,
        "why": "Plates can be counted, so the question word is many. Much is for things you cannot count, and some and any are not used in this question."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G9 much and many",
        "prompt": "Which sentence is correct?",
        "options": [
            "I do not have many time before the film.",
            "I do not have much time before the film.",
            "I do not have much times before the film.",
            "I do not have many times before the film."
        ],
        "answer": 1,
        "why": "Sauce cannot be counted, so the negative takes much. Many, a few and several all go with things you can count."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G10 some and any",
        "prompt": "Which sentence is correct?",
        "options": [
            "We need any bread for the soup.",
            "We need many bread for the soup.",
            "We need some bread for the soup.",
            "We need much breads for the soup."
        ],
        "answer": 2,
        "why": "A request takes some. Any belongs in a negative or a question about whether something exists, many needs a countable noun, and much is for negatives and questions about amount."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U5-31 vegetarian",
        "target": "vegetarian",
        "prompt": "You do not eat meat. What do you say when you order?",
        "options": [
            "Do you have a spicy dish?",
            "Do you have a vegetarian dish?",
            "Do you have a fresh dish?",
            "Do you have a grilled dish?"
        ],
        "answer": 1,
        "why": "A vegetarian dish has no meat, which is what you need. Spicy, fresh and grilled describe how the food is cooked or tastes, not what is in it."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U5-43 bill",
        "target": "bill",
        "prompt": "You want to pay now. What do you say to the waiter?",
        "options": [
            "Could we have the menu, please?",
            "Could we have the napkin, please?",
            "Could we have the bowl, please?",
            "Could you bring us the bill, please?"
        ],
        "answer": 3,
        "why": "The bill is the paper that says what you owe. The menu is what you read before ordering, the napkin is for your hands, and the bowl is what the soup came in."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D57, line 4 (still water, a bottle)",
        "prompt": "In Listening 1, what water does the guest ask for?",
        "options": [
            "A bottle of still water.",
            "A glass of sparkling water.",
            "A bottle of sparkling water.",
            "Two glasses of still water."
        ],
        "answer": 0,
        "why": "\"Still water, please. A bottle, not a glass.\" The waiter offers still or sparkling, and the guest chooses still in a bottle."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D58, line 10 (allergic to nuts)",
        "prompt": "In Listening 2, why does the guest ask about nuts in the sauce?",
        "options": [
            "Because she does not like them.",
            "Because she is allergic to them.",
            "Because the sauce is spicy.",
            "Because the salad has onion in it."
        ],
        "answer": 1,
        "why": "\"I am allergic to nuts, so are there nuts in the sauce?\" The onion is a separate request about the salad, and the sauce being spicy is the waiter's answer, not her reason."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D59, line 14 (twelve dollars)",
        "prompt": "In Listening 3, what does the bill come to?",
        "options": [
            "Ten dollars.",
            "Twenty dollars.",
            "Twelve dollars.",
            "Twelve dollars without the tip."
        ],
        "answer": 2,
        "why": "\"Twelve dollars, and the tip is in the bill.\" The tip is already inside the twelve, so it is not added on top."
    }
];
