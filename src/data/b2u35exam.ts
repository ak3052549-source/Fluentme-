// The 13-item unit exam for B2U35: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U35_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "One ___ was missing, so the sauce tasted of nothing.",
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
        "prompt": "The hall seats forty, and forty chairs are ___ for the meeting.",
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
        "prompt": "Wash the carrots but do not ___ them; the skin is the best part.",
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
        "prompt": "The ___ stood in the bowl for an hour before anyone touched it.",
        "options": [
            "mixture",
            "assignment",
            "courtesy",
            "recycling"
        ],
        "answer": 0,
        "why": "The mixture is everything in the bowl before it becomes one dish."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The garden produces an ___ of tomatoes every August.",
        "options": [
            "appetite",
            "abundance",
            "assignment",
            "ingredient"
        ],
        "answer": 1,
        "why": "An abundance is more than enough of something, and the garden gives more tomatoes than the kitchen can use."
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
        "why": "None of takes of + the + a plural noun, and the verb may be singular or plural."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "We come into one place on purpose twice a year, and both times we cook for twelve. Which sentence says this?",
        "options": [
            "We get together with them twice a year.",
            "We get together them twice a year.",
            "We get together to them twice a year.",
            "We get together on them twice a year."
        ],
        "answer": 0,
        "why": "Get together takes with before the people you meet.",
        "target": "get together"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You put the whole list together from the recipes and not from memory. Which sentence puts the pronoun in the right place?",
        "options": [
            "Make it up from the recipes.",
            "Make up it from the recipes.",
            "Make up to it from the recipes.",
            "Make it from the recipes up."
        ],
        "answer": 0,
        "why": "Make up is separable: a pronoun goes between make and up.",
        "target": "make up"
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "prompt": "In Listening 1, how does the man say the shopping list should be made?",
        "options": [
            "From the recipes, not from memory.",
            "From the number of chairs in the hall.",
            "From last week's list, with two added.",
            "From the shopping the driver has already done."
        ],
        "answer": 0,
        "why": "\"Then make up the list from the recipes, not from memory.\""
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the woman say the parsley is?",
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
            "It goes in the recycling with the boxes.",
            "Half to each of the two of them.",
            "It stays in the boxes for the next event.",
            "It goes to the neighbours on the same day."
        ],
        "answer": 1,
        "why": "\"The disposal of the rest was decided this morning: half to you, half to me.\"",
        "listenIndex": 3
    }
];
