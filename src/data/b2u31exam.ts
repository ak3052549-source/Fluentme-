// The 13-item unit exam for B2U31: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U31_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ stopped the class halfway to check everyone's knees.",
        "options": [
            "instructor",
            "participant",
            "newcomer",
            "target"
        ],
        "answer": 0,
        "why": "The instructor is the person who runs the class and stops it to check the movement."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Ask for a ___ if the movement hurts your shoulder.",
        "options": [
            "stopwatch",
            "pulse",
            "modification",
            "circuit"
        ],
        "answer": 2,
        "why": "A modification is the easier version of the same movement, offered before it is needed."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "It was not speed that won it but ___, built over two winters.",
        "options": [
            "Sweat",
            "Endurance",
            "Rhythm",
            "Nutrition"
        ],
        "answer": 1,
        "why": "Endurance is how long you can keep going, and two winters of it won rather than speed."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "My ___ gave way on the last two lifts.",
        "options": [
            "core",
            "sequence",
            "level"
        ,
            "grip"],
        "answer": 3,
        "why": "The grip is how the hand holds the weight, and it gives out before the arm does."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Check your ___ after the second round, not during it.",
        "options": [
            "target",
            "sweat",
            "pulse",
            "variation"
        ],
        "answer": 2,
        "why": "The pulse is taken at the wrist so that the neck stays free."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I was completely ___ in January and could not climb the stairs.",
        "options": [
            "unfit",
            "steady",
            "intermediate",
            "rhythm"
        ],
        "answer": 0,
        "why": "Unfit means not strong enough for the work, and someone who cannot climb the stairs is unfit."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence gives an intended purpose?",
        "options": [
            "I count out loud so that everybody hearing.",
            "I counted so loudly that the room laughed.",
            "I count out loud because everybody hears."
        ,
            "I count out loud so that everybody can hear."],
        "answer": 3,
        "why": "so that + can + infinitive gives an intended purpose."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence gives a result rather than a purpose?",
        "options": [
            "I demonstrate slowly so that the newcomers can copy it.",
            "The room was so quiet that I heard my own counting.",
            "He lowered the music so that the room would hear him.",
            "She counts in four so that the room moves together."
        ],
        "answer": 1,
        "why": "so + adjective + that gives a result rather than a purpose."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The body is prepared before the work, so the first movement is not the injury. Which sentence puts the pronoun in the right place?",
        "options": [
            "Warm them up for eight minutes.",
            "Warm up them for eight minutes.",
            "Warm up to them for eight minutes.",
            "Warm them for eight minutes up."
        ],
        "answer": 0,
        "why": "Warm up is separable: a pronoun goes between warm and up.",
        "target": "warm up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You go through every movement twice before the class. Which sentence says this?",
        "options": [
            "We work through to the sequence twice.",
            "We work through of the sequence twice.",
            "We work through the sequence twice.",
            "We works through the sequence twice."
        ],
        "answer": 2,
        "why": "Work through takes the thing you go through directly, with no preposition.",
        "target": "work through"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why does the instructor say the warm-up comes first?",
        "options": [
            "So that the room is warm before the session.",
            "So that the first movement is not the injury.",
            "So that the newcomers can arrive late.",
            "So that the music starts on time for once."
        ],
        "answer": 1,
        "why": "\"Eight minutes of warm-up, so that the first movement is not the injury.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the instructor say about the grip?",
        "options": [
            "It is stronger than the arm.",
            "It should be as tight as possible.",
            "It does not matter on the second station."
        ,
            "It fails before the arm does."],
        "answer": 3,
        "why": "\"The grip fails before the arm does.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the instructor say two sessions a week is?",
        "options": [
            "A failure, twice over.",
            "The target for the month.",
            "Two more than last month.",
            "A modification of the plan."
        ],
        "answer": 2,
        "why": "\"Two is not a failure. It is still two more than last month.\"",
        "listenIndex": 3
    }
];
