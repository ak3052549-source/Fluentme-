// The 13-item unit exam for B2U35: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U35_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Every ___ is on the list except the one that matters.",
        "options": [
            "ingredient",
            "tablecloth",
            "compliment",
            "disposal"
        ],
        "answer": 0,
        "why": "An ingredient is one thing that goes into the pot, and the list always misses one."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Rice is ___ at two kilos for nine people.",
        "options": [
            "sour",
            "sufficient",
            "salty",
            "rough"
        ],
        "answer": 1,
        "why": "Sufficient means enough for what is needed; two kilos of rice is enough for nine people."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The guest who arrives early is given the potatoes to ___.",
        "options": [
            "chop",
            "stir",
            "peel",
            "mash"
        ],
        "answer": 2,
        "why": "To peel is to take the skin off, which is the job handed to whoever arrives early."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ needs salt, and I cannot taste it twice.",
        "options": [
            "mixture",
            "assignment",
            "courtesy",
            "recycling"
        ],
        "answer": 0,
        "why": "The mixture is everything in the bowl before it becomes one dish, and it is tasted only once."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "There was an ___ of bread and no way to keep it.",
        "options": [
            "appetite",
            "abundance",
            "assignment",
            "ingredient"
        ],
        "answer": 1,
        "why": "An abundance is more than enough of something: more bread than the kitchen can keep."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ of the rest was decided this morning.",
        "options": [
            "compliment",
            "courtesy",
            "disposal",
            "hospitality"
        ],
        "answer": 2,
        "why": "The disposal is what happens to what is left over, and it is decided before the cooking, not after."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses the quantifier correctly?",
        "options": [
            "Not all guest eat meat.",
            "Not all of guests eat meat.",
            "Not all the guest eat meat.",
            "Not all the guests eat meat."
        ],
        "answer": 3,
        "why": "not all + plural noun, and the article stays before the noun."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence means not one of them?",
        "options": [
            "None of guests eat meat.",
            "None the guests eat meat.",
            "None of the guests eat meat.",
            "None guests eat meat."
        ],
        "answer": 2,
        "why": "none of + the, and the verb is plural in this sense."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence uses take out correctly?",
        "options": [
            "Take out the trays before the guests arrive.",
            "Take out the guests to the garden.",
            "Take out it before the food.",
            "Take out to the trays."
        ],
        "answer": 0,
        "why": "take out takes the thing it removes, not a person and not a place."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Where does the pronoun go?",
        "options": [
            "Take out it now.",
            "Take it out now.",
            "Out take it now.",
            "Take out now it."
        ],
        "answer": 1,
        "why": "A pronoun goes between the verb and the particle: take it out."
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why does Yara cook for eleven when nine are coming?",
        "options": [
            "Because two always arrive without saying.",
            "Because the recipe is for four.",
            "Because Omar has no car.",
            "Because there is an abundance of rice."
        ],
        "answer": 0,
        "why": "\"Nine, or nine and the two who always arrive.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does Hoda say the parsley is?",
        "options": [
            "The last ingredient to go into the dish at the end.",
            "The difference a small thing makes to a plain dish.",
            "A waste of money that a plain dish does not need.",
            "The reason for the bunch on the table in the first place."
        ],
        "answer": 1,
        "why": "\"Parsley is the difference between a stew and a stew with parsley.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what was decided about the rest of the food?",
        "options": [
            "It goes in the recycling.",
            "It stays in the boxes.",
            "Half to Samir, half to Nour.",
            "It goes to the neighbours."
        ],
        "answer": 2,
        "why": "\"The disposal of the rest was decided this morning: half to you, half to me.\"",
        "listenIndex": 3
    }
];
