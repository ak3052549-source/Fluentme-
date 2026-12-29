// The 12-item unit exam for A1 U6 (الملابس والشراء): 6 vocabulary, 1 grammar, 2 pattern,
// 3 listening - A1's authored shape, in the order the app reads. Listening items point at the
// unit's own texts by their place in UNIT_TEXTS.U6: place 1 is D3 the clothes shop, 2 is D25
// the barber, 3 is D34 returning the shirt. No new audio.
// No comment in this file may contain an equals sign followed by a space: the content checks
// find the array by the first one in the file and parse everything after it as JSON.
export const U6_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "You wear a pair of ___ on your feet, and they have laces.",
        "options": ["trousers", "hat", "shoes", "jacket"],
        "answer": 2,
        "why": "Laces and a pair for the feet mean shoes. Trousers go on the legs, a hat on the head, and a jacket over the top."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I wear ___ on my legs, and they have two parts, one for each leg.",
        "options": ["shoes", "trousers", "shirt", "hat"],
        "answer": 1,
        "why": "The garment with one part for each leg is trousers. Shoes cover the feet, a shirt covers the top, and a hat covers the head."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Her dress is ___ like the night, not white and not red.",
        "options": ["white", "red", "black", "colour"],
        "answer": 2,
        "why": "The colour of the night is black, and the sentence rules out white and red itself. Colour is the word for all of them, not one of them."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Red is a ___, and so is black.",
        "options": ["colour", "red", "black", "dress"],
        "answer": 0,
        "why": "Red and black are both colours, so the word that holds both is colour. Red is not a red and black is not a black, and a dress is a garment."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "That watch costs a thousand dollars, so it is very ___.",
        "options": ["cheap", "expensive", "small", "white"],
        "answer": 1,
        "why": "A thousand dollars is a lot to pay, which is expensive. Cheap is the opposite, and small and white say nothing about the price."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "At the cashier you ___ for what you take, with cash or by card.",
        "options": ["cost", "try on", "pay", "change"],
        "answer": 2,
        "why": "You pay at the cashier. Cost is what the thing does to your money rather than what you do, try on happens before you decide, and change is what you get back."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "She wearing a red dress today.",
            "She is wear a red dress today.",
            "She is wearing a red dress today.",
            "She is wear red a dress today."
        ],
        "answer": 2,
        "why": "The present continuous is be plus the -ing form: she is wearing. The first has no be, the second has the plain verb after is, and the fourth puts the adjective after the noun."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You want to say that a dress is new and red. Which sentence is correct?",
        "options": [
            "She has a red new dress.",
            "She has a new red dress.",
            "She has a dress new red.",
            "She has red a new dress."
        ],
        "answer": 1,
        "target": "dress",
        "why": "English puts the age before the colour and both before the noun: a new red dress. The others reverse the two adjectives or put them after the noun."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You are in a shop and you want to ask the price of a jacket. Which question do you ask?",
        "options": [
            "How much does this jacket cost?",
            "How much this jacket costs?",
            "How many is this jacket?",
            "How much does this jacket costs?"
        ],
        "answer": 0,
        "target": "cost",
        "why": "A price question is how much plus does plus the plain verb: how much does it cost. The second has no inversion, the third asks how many, and the fourth puts -s on the verb after does."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "prompt": "In Listening 1, what size does the customer wear?",
        "options": ["Small", "Medium", "Large", "Extra large"],
        "answer": 1,
        "why": "\"What size do you wear?\" and the answer \"Medium.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the customer want?",
        "options": ["His money back", "Another size", "A different colour", "A new receipt"],
        "answer": 1,
        "why": "\"Do you want your money back, or another size?\" and the answer \"Another size, please. Do you have it in large?\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the shop assistant say about the brown one?",
        "options": ["It is cheaper and smaller.", "It is bigger and made of leather.", "It is the same price as the black one.", "It is the only one left in the shop."],
        "answer": 1,
        "why": "\"It's bigger, and it's made of leather.\" The black one is the cheaper of the two, and the assistant says the brown one costs more, not the same."
    }
];
