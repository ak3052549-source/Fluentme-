// The 13-item unit exam for B1 U7 (التقنية والصناعة): 5 vocabulary, 3 grammar,
// 2 pattern, 3 listening. No new audio: the listening items point at D87, D88 and
// D89 by their place in the unit.
//
// Grammar: B1G26 (would rather), B1G30 (the get-passive) and B1G35 (verb +
// object + infinitive). Patterns: B1U7-P3 (It is used for + -ing) and B1U7-P5
// (You mustn't + verb), two different targets.
export const B1U7_EXAM = [
    {
        "kind": "word",
        "en": true,
        "covers": "B1U7-1 battery",
        "prompt": "My phone dies by lunchtime because the ___ is old.",
        "options": ["keyboard", "signal", "battery", "version"],
        "answer": 2,
        "why": "The battery is what holds the charge, which is why an old one dies early. The keyboard is for typing, the signal is the connection, and a version is a release of software."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U7-11 powerful",
        "prompt": "This laptop runs the software quickly because it is very ___.",
        "options": ["powerful", "tiny", "smart", "smooth"],
        "answer": 0,
        "why": "Powerful is having a lot of computing strength, which is what runs heavy software quickly. Tiny is about size, smart is about behaving intelligently, and smooth is about even movement."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U7-12 laboratory",
        "prompt": "The scientists test the fuel in a ___ before it is used.",
        "options": ["harbour", "laboratory", "production", "version"],
        "answer": 1,
        "why": "A laboratory is the room where tests are done. A harbour is where ships tie up, production is making things in quantity, and a version is one release of something."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U7-23 goods",
        "prompt": "The train carries ___ from the factory to the shops.",
        "options": ["pipes", "signals", "files", "goods"],
        "answer": 3,
        "why": "Goods are the things made to be sold, which is what a train carries from a factory. A pipe carries liquid, a signal carries information, and a file is a document on a computer."
    },
    {
        "kind": "word",
        "en": true,
        "covers": "B1U7-33 pour",
        "prompt": "___ the water slowly into the tin, or it will spill.",
        "options": ["Fold", "Hang", "Pour", "Press"],
        "answer": 2,
        "why": "Pour is to make liquid flow into something. Fold is to bend cloth or paper over, hang is to fix something from above, and press is to push down."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "B1G26 would rather + base verb",
        "prompt": "Which sentence is correct?",
        "options": [
            "I would rather walk than wait for the bus.",
            "I would rather walking than waiting for the bus.",
            "I would rather to walk than wait for the bus.",
            "I would rather walked than waited for the bus."
        ],
        "answer": 0,
        "why": "Would rather takes the base verb, and than introduces the thing you do not want. The others use the -ing form, add to, and put both verbs in the past."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "B1G30 the get-passive",
        "prompt": "Which sentence is correct?",
        "options": [
            "The window got break in the storm.",
            "The window got breaking in the storm.",
            "The window got broken in the storm.",
            "The window got to break in the storm."
        ],
        "answer": 2,
        "why": "The get-passive is get plus the past participle, and broken is the participle. The others use the base verb, the -ing form, and to with the base verb."
    },
    {
        "kind": "grammar",
        "en": true,
        "covers": "B1G35 verb + object + infinitive",
        "prompt": "Which sentence is correct?",
        "options": [
            "She asked me cleaning the lab.",
            "She asked me to clean the lab.",
            "She asked to me to clean the lab.",
            "She asked me clean the lab."
        ],
        "answer": 1,
        "why": "Ask takes an object and then to with the base verb: asked me to clean. The others use the -ing form, put to before the object, and drop the to altogether."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U7-P3 It is used for + -ing",
        "target": "used for",
        "prompt": "You are explaining what the robot does. It picks up small parts. What do you say?",
        "options": [
            "It is used for picking up small parts.",
            "It is used for pick up small parts.",
            "It is used to picking up small parts.",
            "It is used for to pick up small parts."
        ],
        "answer": 0,
        "why": "Used for takes the -ing form. The second uses the base verb, the third mixes used to with the -ing form, and the fourth keeps for and adds to."
    },
    {
        "kind": "pattern",
        "en": true,
        "covers": "B1U7-P5 You mustn't + verb",
        "target": "mustn't",
        "prompt": "The machine is dangerous. You tell a colleague not to touch it. What do you say?",
        "options": [
            "You mustn't to touch the machine.",
            "You mustn't touching the machine.",
            "You mustn't touch the machine.",
            "You mustn't touched the machine."
        ],
        "answer": 2,
        "why": "Mustn't takes the base verb and forbids the act. The others add to, use the -ing form, and use the past form after it."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 1,
        "covers": "D87, line 6 (small parts are picked up)",
        "prompt": "In Listening 1, what does the robot do?",
        "options": ["It cuts the metal.", "It picks up small parts.", "It drives the machines.", "It checks the boxes."],
        "answer": 1,
        "why": "\"Small parts are picked up and put into boxes.\" The cutting and the driving are not in the text, and the boxes are what the parts go into rather than what the robot inspects."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 2,
        "covers": "D88, line 3 (made in Italy)",
        "prompt": "In Listening 2, where was the coffee machine made?",
        "options": ["In Italy.", "In Germany.", "In Spain.", "In France."],
        "answer": 0,
        "why": "\"It was made in Italy, and it was half price.\" No other country is named in the text."
    },
    {
        "kind": "listen",
        "en": true,
        "listenIndex": 3,
        "covers": "D89, line 3 (the keyboard doesn't work)",
        "prompt": "In Listening 3, what is wrong with the laptop?",
        "options": ["The screen is broken.", "The software is old.", "The keyboard does not work.", "The battery is missing."],
        "answer": 2,
        "why": "\"The keyboard doesn't work.\" The software is said to be fine, and the screen and the battery are not mentioned."
    }
];
