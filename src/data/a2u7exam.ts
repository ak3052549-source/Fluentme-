// The 13-item unit exam for A2 U7 (ليلة في البيت): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. A2's shape at its own size, and no new audio: every
// listening item points at one of the unit's three texts by its place in
// UNIT_TEXTS.A2U7. The unit carries five grammar points; the three items take the
// past continuous (A2G13), the past question with did (A2G18) and the past
// negative (A2G17), which are the three its own texts lean on. Word items sit 3
// from section 1 and 2 from section 2, the share this unit's sections allow.
// Every vocabulary prompt is a new sentence, and every grammar option is a whole
// sentence, so no item can be answered by recognising a bare option.
export const A2U7_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "A2U7-2 during",
        "prompt": "The storm started ___ the night.",
        "options": [
            "while",
            "during",
            "almost",
            "suddenly"
        ],
        "answer": 1,
        "why": "During takes a noun: during the night. While takes a clause with a verb, almost and suddenly are adverbs of degree and manner, not of time within a period."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U7-24 candle",
        "prompt": "We had no electricity, so we lit a ___.",
        "options": [
            "candle",
            "torch",
            "mirror",
            "towel"
        ],
        "answer": 0,
        "why": "A candle is what you light when the power is gone. A torch needs a battery, and an umbrella and a towel have nothing to do with light."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U7-8 alone",
        "prompt": "She lives ___ in a small flat near the station.",
        "options": [
            "alone",
            "awake",
            "dry",
            "whole"
        ],
        "answer": 0,
        "why": "Alone means with nobody else, which is what living by yourself means. Awake and dry describe a state, and whole describes how much of something there is."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U7-42 umbrella",
        "prompt": "Take an ___ with you; the sky is grey.",
        "options": [
            "candle",
            "torch",
            "umbrella",
            "towel"
        ],
        "answer": 2,
        "why": "An umbrella keeps the rain off. A candle and a torch are for light, and a towel is for drying."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "A2U7-26 awake",
        "prompt": "I was ___ until three because of the storm.",
        "options": [
            "asleep",
            "awake",
            "alone",
            "dry"
        ],
        "answer": 1,
        "why": "Awake is not sleeping, which is why the baby wants milk. Asleep is the opposite, alone is about being without people, and dry is about water."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G13 past continuous",
        "prompt": "Which sentence is correct?",
        "options": [
            "I was cook when the phone rang.",
            "I was cooking when the doorbell rang.",
            "I cooking when the phone rang.",
            "I were cooking when the phone rang."
        ],
        "answer": 1,
        "why": "The past continuous is was or were plus the -ing form: I was cooking. The bare verb, the missing was, and were with I are all wrong."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G18 past questions with did",
        "prompt": "Which question is correct?",
        "options": [
            "Did you heard the doorbell?",
            "Did you hear the doorbell?",
            "You heard the doorbell?",
            "Did you hearing the doorbell?"
        ],
        "answer": 1,
        "why": "After did the verb stays plain: did you hear. The past form heard, the -ing form and the question without did are all wrong."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "A2G17 past negative with didn't",
        "prompt": "Which sentence is correct?",
        "options": [
            "I didn't heard the taxi.",
            "I didn't hear the taxi.",
            "I not heard the taxi.",
            "I didn't hearing the taxi."
        ],
        "answer": 1,
        "why": "Didn't takes the plain verb: didn't hear. The other three keep the past form after didn't, drop the auxiliary, or use -ing."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U7-19 switch",
        "target": "switch",
        "prompt": "Water is coming into the kitchen from the flat above. What do you do first?",
        "options": [
            "Switch off the electricity.",
            "Switch on the radio.",
            "Switch off the tap in the bathroom.",
            "Switch on the light."
        ],
        "answer": 0,
        "why": "Water and electricity together are dangerous, so the electricity goes off first. The radio and the light are the wrong way, and the tap that is leaking is not yours."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "A2U7-27 dream",
        "target": "dream",
        "prompt": "You slept badly and one thing was in your head all night. What do you say in the morning?",
        "options": [
            "I dreamt about the storm all night.",
            "I dreamt about the bus all night.",
            "I dreamt about the umbrella all night.",
            "I dreamt about the doorbell all night."
        ],
        "answer": 0,
        "why": "The storm is what the night was about, so that is the dream. The bus, the umbrella and the doorbell are other things in the same story, not the thing that kept the speaker awake."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D63, line 3 (water coming into my kitchen)",
        "prompt": "In Listening 1, where was the water coming from?",
        "options": [
            "From the flat above.",
            "From the bathroom.",
            "From the street.",
            "From the roof."
        ],
        "answer": 0,
        "why": "The neighbour had a leak under her tap, and the water came into the speaker's kitchen from there - the flat above. Nothing is said about the street or the roof."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D64, line 12 (he came at midnight)",
        "prompt": "In Listening 2, when did the repair man arrive?",
        "options": [
            "At eight.",
            "At ten.",
            "At midnight.",
            "At two."
        ],
        "answer": 2,
        "why": "\"He came at midnight.\" Eight is when the electricity was cut, and two is when the speaker finally slept."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D65, line 2 (awake until two)",
        "prompt": "In Listening 3, why is the man tired?",
        "options": [
            "He was awake until two.",
            "He worked all night.",
            "He walked to work.",
            "He was at a party."
        ],
        "answer": 0,
        "why": "\"I was awake until two.\" The repair man worked for an hour, not all night, and the walking is the next morning's problem, not the reason he is tired."
    }
];
