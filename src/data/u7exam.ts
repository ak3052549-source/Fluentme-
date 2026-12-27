// The 12-item unit exam for A1 U7 (الجسم والصحة والشعور): 6 vocabulary, 1 grammar,
// 2 pattern, 3 listening - A1's authored shape, in the order the app reads. Listening items
// point at the unit's own texts by their place in UNIT_TEXTS.U7: place 1 is D5 at the doctor,
// 2 is D6 the pharmacy, 3 is D21 the clinic appointment. No new audio.
// No comment in this file may contain an equals sign followed by a space: the content checks
// find the array by the first one in the file and parse everything after it as JSON.
export const U7_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "I cannot bite this apple because one ___ hurts at the back of my mouth.",
        "options": ["eye", "tooth", "hand", "back"],
        "answer": 1,
        "why": "Biting happens with the teeth, so the one that hurts is a tooth. An eye, a hand and a back take no part in biting."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I ate too much at dinner, and now my ___ hurts.",
        "options": ["head", "hand", "stomach", "tooth"],
        "answer": 2,
        "why": "Too much food goes to the stomach, which is what hurts after a big meal. A head, a hand and a tooth are not where food goes."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The doctor told me to take this ___ twice a day, with water.",
        "options": ["medicine", "doctor", "pain", "pharmacy"],
        "answer": 0,
        "why": "What you take twice a day with water is medicine. A doctor is a person, pain is what you feel, and a pharmacy is a shop."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I buy my medicine at the ___ near my house.",
        "options": ["doctor", "school", "pain", "pharmacy"],
        "answer": 3,
        "why": "Medicine is bought at a pharmacy. A doctor is a person you see rather than a shop, a school sells nothing, and pain is not a place at all."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She cannot sleep alone in the dark because she is ___ of it.",
        "options": ["happy", "afraid", "tired", "angry"],
        "answer": 1,
        "why": "Not being able to sleep in the dark is being afraid of it. Happy and tired do not stop anyone sleeping, and angry is about people rather than the dark."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He has not stopped crying since his dog died, so he is very ___ now.",
        "options": ["happy", "angry", "sad", "afraid"],
        "answer": 2,
        "why": "Crying that has not stopped since a death is being sad. Happy is the opposite, angry is being cross with someone rather than grieving, and afraid is about danger rather than loss."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "Yesterday I were at the doctor.",
            "Yesterday I been at the doctor.",
            "Yesterday I am at the doctor.",
            "Yesterday I was at the doctor."
        ],
        "answer": 3,
        "why": "Yesterday takes the past, and I takes was. The first uses were with I, the second has no auxiliary, and the third uses the present for a past day."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You are going to bed early and you want to say why. Which sentence do you say?",
        "options": [
            "I am going to bed early because I am tired.",
            "I am going to bed early because tired I am.",
            "I am going to bed early, because of I am tired.",
            "I am going to bed early why I am tired."
        ],
        "answer": 0,
        "target": "tired",
        "why": "A reason is because plus a whole sentence: because I am tired. The second reverses the order, the third uses because of before a sentence, and the fourth uses why as a joining word."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The doctor asks how you feel, and you want to say you are very tired and a little sick. Which sentence do you say?",
        "options": [
            "I am much tired and sick a little.",
            "I am very tired and a little sick.",
            "I am very tired and sick a little.",
            "I am tired very and little sick."
        ],
        "answer": 1,
        "target": "sick",
        "why": "Very goes before the adjective it strengthens and a little before the one it weakens: very tired and a little sick. The others put much before an adjective, or leave a little after the adjective it belongs to."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "prompt": "In Listening 1, what is wrong with the patient?",
        "options": ["A headache and a sore throat", "A broken hand and a bad cough", "A pain in the leg and the ear", "A pain in the eye and the hand"],
        "answer": 0,
        "why": "\"I have a headache and a sore throat.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "prompt": "In Listening 2, how often does she take the syrup?",
        "options": ["Twice a day", "Once a day", "Three times a day", "Four times a day"],
        "answer": 2,
        "why": "\"Three times a day after food.\""
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "prompt": "In Listening 3, what time is the appointment?",
        "options": ["Five thirty", "Three o'clock", "Two o'clock", "Half past four"],
        "answer": 1,
        "why": "\"He has three o'clock or five thirty\" and the answer \"Three o'clock is fine.\""
    }
];
