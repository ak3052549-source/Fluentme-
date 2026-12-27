// The 12-item unit exam for A1 U9 (الماضي: ما حدث): 6 vocabulary, 1 grammar, 2 pattern,
// 3 listening - A1's authored shape, in the order the app reads. Listening items point at the
// unit's own texts by their place in UNIT_TEXTS.U9: place 1 is D44 what did you do yesterday,
// 2 is D15 the phone shop, 3 is D18 the job interview. No new audio.
// No comment in this file may contain an equals sign followed by a space: the content checks
// find the array by the first one in the file and parse everything after it as JSON.
export const U9_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Did you ___ her at the market yesterday? I did not see you two together.",
        "options": ["saw", "seen", "see", "seeing"],
        "answer": 2,
        "why": "After did the verb stays plain: did you see. Saw and seen are past forms, which did already carries, and seeing needs a be before it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Yesterday I ___ a long letter to my aunt.",
        "options": ["write", "wrote", "written", "writing"],
        "answer": 1,
        "why": "Yesterday takes the past simple, and write is irregular: I wrote. Write is the present, written needs have before it, and writing needs a be."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ came to the party, so we went home early.",
        "options": ["Anyone", "Everyone", "Somebody", "Nobody"],
        "answer": 3,
        "why": "Going home early means no person came, which is nobody. Anyone and everyone say the opposite, and somebody means at least one person was there."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "There is ___ in the fridge, so we must go shopping.",
        "options": ["nothing", "everything", "someone", "anyone"],
        "answer": 0,
        "why": "Shopping is needed because there is no food, which is nothing. Everything means the fridge is full, and someone and anyone are about people."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ do you go to the market? Twice a week, usually on Saturday.",
        "options": ["How many", "How much", "How often", "Whose"],
        "answer": 2,
        "why": "Twice a week is a frequency, which how often asks for. How many and how much ask for an amount, and whose asks who owns something."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ sisters does she have? Two, and three brothers.",
        "options": ["How much", "How often", "Whose", "How many"],
        "answer": 3,
        "why": "Sisters are counted, so the question is how many. How much is for things you cannot count, how often is for frequency, and whose asks about ownership."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "She has been to Cairo last year.",
            "She went to Cairo last year.",
            "She has gone to Cairo last year.",
            "She is been to Cairo last year."
        ],
        "answer": 1,
        "why": "A finished time like last year takes the past simple: she went. The perfect forms in the first and third cannot be used with last year, and the fourth puts is before been."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You want to ask your friend whether he saw the film yesterday. Which question do you ask?",
        "options": [
            "Did you saw the film yesterday?",
            "Do you saw the film yesterday?",
            "Did you see the film yesterday?",
            "Did you seen the film yesterday?"
        ],
        "answer": 2,
        "target": "see",
        "why": "A past question uses did plus the plain verb: did you see. The first and fourth use a past form after did, and the second uses the present do with a past day."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The doctor says the medicine is necessary. Which sentence do you say?",
        "options": [
            "I have to take this medicine twice a day.",
            "I have take this medicine twice a day.",
            "I have to taking this medicine twice a day.",
            "I has to take this medicine twice a day."
        ],
        "answer": 0,
        "target": "have to",
        "why": "Necessity is have to plus the plain verb: I have to take. The second has no to, the third uses the -ing form, and the fourth uses has with I."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "prompt": "In Listening 1, where did the speaker go yesterday?",
        "options": ["To the office", "To a cafe", "To her sister's house", "To the market"],
        "answer": 3,
        "why": "\"Where did you go?\" and the answer \"I went to the market with my sister.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "prompt": "In Listening 2, when did the customer buy the phone?",
        "options": ["In January", "In March", "Last week", "Yesterday"],
        "answer": 1,
        "why": "\"Yes, I bought it here in March.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "prompt": "In Listening 3, where did the man work before?",
        "options": ["In a school", "In a bank", "In an office", "In a hotel"],
        "answer": 3,
        "why": "\"I worked in a hotel for three years. I was at reception.\""
    }
];
