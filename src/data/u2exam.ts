// The 12-item unit exam for A1 U2 (العائلة والناس): 6 vocabulary, 1 grammar,
// 2 pattern, 3 listening - A1's authored shape at its own size, in the order the
// app reads (word, grammar, pattern, listening). No new audio: every listening
// item points at a dialogue the unit already has, by its place in UNIT_TEXTS.U2
// (place 1 is D31 the wedding, 2 is D28 inviting a friend out, 3 is D29
// apologising for being late), which is the order the unit's step list numbers.
// No comment here may contain an equals sign followed by a space: the content
// checks find the array by the first one in the file and JSON-parse the rest.
export const U2_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "My ___ lives in Cairo with her husband, and she is a doctor.",
        "options": [
            "brother",
            "sister",
            "uncle",
            "son"
        ],
        "answer": 1,
        "why": "A sister is a woman with the same parents. Brother and son are male, and an uncle is a parent's brother."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Her ___ cooks very well, and he makes the bread on Fridays.",
        "options": [
            "wife",
            "aunt",
            "husband",
            "daughter"
        ],
        "answer": 2,
        "why": "A husband is a woman's male partner. Wife and daughter are female, and an aunt is a parent's sister."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Their ___ is at school now, and she is their youngest child.",
        "options": [
            "son",
            "daughter",
            "cousin",
            "father"
        ],
        "answer": 1,
        "why": "She is their own child and she is female, so daughter. A son is male, a cousin is not their child, and a father is not a child."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "My ___ is eighty-two, and he is my mother's father.",
        "options": [
            "uncle",
            "grandfather",
            "cousin",
            "brother"
        ],
        "answer": 1,
        "why": "The sentence says whose father he is: my mother's father is my grandfather. An uncle is my mother's brother, not her father."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "My ___ has three children, and they are my cousins.",
        "options": [
            "aunt",
            "mother",
            "sister",
            "daughter"
        ],
        "answer": 0,
        "why": "Her children are my cousins, so she is my parent's sister: my aunt. A mother's children are me and my siblings, a sister's children are my nieces and nephews, and a daughter's children are my grandchildren."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "They have two ___, a boy and a girl, and both are at school.",
        "options": [
            "children",
            "parents",
            "siblings",
            "grandparents"
        ],
        "answer": 0,
        "why": "Children are the young people in a family. Parents and grandparents are the older ones."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "This is my friend car.",
            "This is my friends car.",
            "This is my friend's car.",
            "This is car my friend's."
        ],
        "answer": 2,
        "why": "Ownership takes 's on the owner: my friend's car. Without it the two nouns sit next to each other with nothing joining them."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You want to know someone's age. Which question do you ask?",
        "options": [
            "How many is your sister?",
            "How old is your sister?",
            "How years is your sister?",
            "How much old is your sister?"
        ],
        "answer": 1,
        "target": "how old",
        "why": "Age is asked with how old. The others join how to the wrong word, which is a question no English speaker asks."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Someone asks about the people in your home. Which sentence is right?",
        "options": [
            "There is five people in my family.",
            "There have five people in my family.",
            "There are five people in my family.",
            "There are five people in my family's."
        ],
        "answer": 2,
        "target": "family",
        "why": "Five people is plural, so the sentence takes there are. There is goes with one, and have does not follow there."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "prompt": "In Listening 1, how many brothers does the host have?",
        "options": [
            "Three",
            "Two",
            "One",
            "Four"
        ],
        "answer": 1,
        "why": "\"Two brothers. And my daughter is the little girl dancing.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "prompt": "In Listening 2, what time are they meeting?",
        "options": [
            "Six",
            "Eight",
            "Seven",
            "Ten"
        ],
        "answer": 2,
        "why": "\"Seven, if that's OK.\" and the answer \"Seven is perfect.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "prompt": "In Listening 3, why is the speaker late?",
        "options": [
            "The traffic was terrible.",
            "The bus did not come.",
            "They forgot the time.",
            "It was raining heavily."
        ],
        "answer": 0,
        "why": "\"Sorry I'm late. The traffic was terrible.\""
    }
];
