// The 13-item unit exam for C1U4: 5 vocabulary, 3 grammar, 2 pattern, 3 listening.
export const C1U4_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Trading after the deadline was a ___ of the agreement.",
        "options": [
            "breach",
            "pledge",
            "denial",
            "contempt"
        ],
        "answer": 0,
        "why": "A breach is a failure to keep a rule or an agreement.",
        "asked": true
    },
    {
        "kind": "word",
        "prompt": "A promise made on camera and never written down is only a ___.",
        "q": "A promise made on camera and never written down is only a ___.",
        "options": [
            "fraud",
            "scandal",
            "pledge",
            "disclosure"
        ],
        "answer": 2,
        "why": "A pledge is a serious promise."
    },
    {
        "kind": "word",
        "prompt": "Three payments late in a row is what turned a delay into a ___.",
        "q": "Three payments late in a row is what turned a delay into a ___.",
        "options": [
            "disclosure",
            "scandal",
            "satisfaction",
            "publicity"
        ],
        "answer": 1,
        "why": "A scandal is a shocking event that becomes public."
    },
    {
        "kind": "word",
        "prompt": "They learned of it by choice, not under pressure: the ___ came from them.",
        "q": "They learned of it by choice, not under pressure: the ___ came from them.",
        "options": [
            "dismissal",
            "fraud",
            "suffering",
            "disclosure"
        ],
        "answer": 3,
        "why": "A disclosure is the act of making something known."
    },
    {
        "kind": "word",
        "prompt": "What the families went through never appears in the report. There is cost and no ___.",
        "q": "What the families went through never appears in the report. There is cost and no ___.",
        "options": [
            "publicity",
            "satisfaction",
            "suffering",
            "dismissal"
        ],
        "answer": 2,
        "why": "Suffering is pain or hardship someone goes through."
    },
    {
        "kind": "grammar",
        "pointId": "C1G4",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "It was the auditor who asked for the second survey.",
            "It was the auditor asked for the second survey.",
            "It was the auditor who ask for the second survey.",
            "It were the auditor who asked for the second survey."
        ],
        "answer": 0,
        "why": "A person takes who, and the clause keeps its own tense."
    },
    {
        "kind": "grammar",
        "pointId": "C1G4",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "It is the dates the panel will remember.",
            "It is the dates that the panel will remembers.",
            "It are the dates that the panel will remember.",
            "It is the dates that the panel will remember."
        ],
        "answer": 3,
        "why": "The cleft needs that, and it takes is."
    },
    {
        "kind": "grammar",
        "pointId": "C1G4",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "It was in June the second team was paid.",
            "It was in June that the second team was paid.",
            "It was in June that the second team were paid.",
            "It was June that the second team was paid in."
        ],
        "answer": 1,
        "why": "The time phrase follows was directly, and that introduces the clause."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The manager kept the complaint out of the monthly report. Which sentence says this?",
        "options": [
            "The manager covered up the complaint.",
            "The manager covered up it.",
            "The manager covered the complaint up it.",
            "The manager was covered up the complaint."
        ],
        "answer": 0,
        "why": "Cover up takes the object after it, and a pronoun goes between cover and up.",
        "target": "cover up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The supplier admitted that the batch had been late. Which sentence says this?",
        "options": [
            "The supplier owned up the late batch.",
            "The supplier owned up to it the late batch.",
            "The supplier owned up to the late batch.",
            "The supplier was owned up to the late batch."
        ],
        "answer": 2,
        "why": "Own up takes to before what was admitted, and it is not used in the passive.",
        "target": "own up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the speaker want said about the file?",
        "options": [
            "The drawer, and who had the key.",
            "That nobody tried to conceal it.",
            "That the inspection was missed twice.",
            "That the panel will blame us for the delay."
        ],
        "answer": 0,
        "why": "\"That is worse. Say the drawer, and say who had the key.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the speaker say a single letter would have done?",
        "options": [
            "Explained the delay.",
            "Saved the second contract.",
            "Prevented the second payment.",
            "Ended the panel's questions."
        ],
        "answer": 0,
        "why": "\"A single letter would have explained the delay, and they covered it up instead.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the speaker say a pledge without a date is?",
        "options": [
            "Just a sentence.",
            "A trick of the letter.",
            "An apology without dates.",
            "A promise the panel ignores."
        ],
        "answer": 0,
        "why": "\"Without a date, a pledge is just a sentence.\"",
        "listenIndex": 3
    }
];
