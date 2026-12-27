// The 12-item unit exam for A1 U4 (الطعام والشراب): 6 vocabulary, 1 grammar, 2 pattern,
// 3 listening - A1's authored shape, in the order the app reads (word, grammar, pattern,
// listening). Listening items point at the unit's own texts by their place in UNIT_TEXTS.U4:
// place 1 is D14 the restaurant order, 2 is D2 the cafe, 3 is D32 the supermarket cashier,
// which is the order the unit's step list numbers. No new audio.
// No comment in this file may contain an equals sign followed by a space: the content checks
// find the array by the first one in the file and parse everything after it as JSON.
export const U4_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "She has her tea with ___ from the cow, never with lemon.",
        "options": [
            "water",
            "coffee",
            "juice",
            "milk"
        ],
        "answer": 3,
        "why": "Milk is what comes from a cow and goes in tea. Water and juice are not from a cow, and coffee is not something you put in tea."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "For breakfast I eat one ___ boiled, and I take the shell off first.",
        "options": [
            "apple",
            "bread",
            "egg",
            "rice"
        ],
        "answer": 2,
        "why": "A shell is on an egg, and one of them boiled is a breakfast. An apple has skin rather than a shell you peel off after boiling, and bread and rice are not boiled in a shell."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "In Egypt we eat ___ with almost every meal, and it is white and comes in small grains.",
        "options": [
            "rice",
            "bread",
            "cheese",
            "fish"
        ],
        "answer": 0,
        "why": "Small white grains are rice. Bread is baked in a loaf, and cheese and fish are neither white grains nor served with every meal."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The waiter brought us the ___ and we read what the restaurant has before we chose.",
        "options": [
            "bill",
            "menu",
            "soup",
            "order"
        ],
        "answer": 1,
        "why": "You read what the restaurant has on the menu. The bill comes at the end to be paid, soup is a dish, and an order is what you say, not what you read."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "We finished eating, so the waiter brought the ___ and my friend paid it.",
        "options": [
            "menu",
            "bread",
            "juice",
            "bill"
        ],
        "answer": 3,
        "why": "The bill is what you pay at the end of a meal. A menu is read before the meal, and bread and juice are things you consume, not things you pay as a total."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I have eaten nothing since morning, so I am very ___ now.",
        "options": [
            "delicious",
            "hungry",
            "thirsty",
            "ready"
        ],
        "answer": 1,
        "why": "Having eaten nothing is being hungry. Delicious describes food rather than a person, thirsty is about drink, and ready says nothing about food."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "She drink tea every morning.",
            "She drinks tea every morning.",
            "She drinking tea every morning.",
            "She drinks tea every mornings."
        ],
        "answer": 1,
        "why": "With she the present simple takes -s: she drinks. The first has no -s, the third uses the continuous without be, and the fourth puts a plural ending on every."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You are in a cafe and you want a coffee now, politely. Which sentence do you say?",
        "options": [
            "I like a coffee right now, please.",
            "I would like a coffee, please.",
            "I am like a coffee right now.",
            "I would liking a coffee, please."
        ],
        "answer": 1,
        "target": "coffee",
        "why": "A polite request now is I would like. I like states a habit rather than asking for one, I am like is not English, and would takes the plain verb, not the -ing form."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You want to ask the waiter whether you may have the menu. Which question do you ask?",
        "options": [
            "Can I have the menu, please?",
            "Can I having the menu now?",
            "I can the menu, please?",
            "Can have I a menu, please?"
        ],
        "answer": 0,
        "target": "menu",
        "why": "Asking permission takes Can I plus the plain verb. The second uses the -ing form, the third has no verb after can, and the fourth puts the subject after the verb."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the customer have with the chicken?",
        "options": [
            "Chips",
            "Bread",
            "Rice",
            "Soup"
        ],
        "answer": 2,
        "why": "\"With rice or chips?\" and the answer \"Rice, please.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "prompt": "In Listening 2, what size coffee does the customer take?",
        "options": [
            "Small",
            "Medium",
            "No coffee",
            "Large"
        ],
        "answer": 3,
        "why": "\"Small or large?\" and the answer \"Large, please.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "prompt": "In Listening 3, how many bags does the customer ask for?",
        "options": [
            "One",
            "Two",
            "Three",
            "None"
        ],
        "answer": 1,
        "why": "\"Do you need a bag?\" and the answer \"Yes, please. Two.\""
    }
];
