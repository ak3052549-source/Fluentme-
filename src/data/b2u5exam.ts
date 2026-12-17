// The 13-item unit exam for B2U5: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
export const B2U5_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Only students living at home are ___ for the smaller grant.",
        "options": [
            "eligible",
            "compulsory",
            "optional",
            "affordable"
        ],
        "answer": 0,
        "why": "Eligible means you meet the conditions to apply.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Send a ___ of the contract, because the original is in Arabic.",
        "options": [
            "clause",
            "translation",
            "provision",
            "rejection"
        ],
        "answer": 1,
        "why": "A translation is the same text in another language.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Her ___ from the board took two years and cost four hundred pounds.",
        "options": [
            "quote",
            "profile",
            "certification",
            "obligation"
        ],
        "answer": 2,
        "why": "Certification is the official document that proves a course or a qualification was completed, and hers took two years.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Her employer ___ the fee, so the invoice goes to the company.",
        "options": [
            "sponsors",
            "consults",
            "processes",
            "evaluates"
        ],
        "answer": 0,
        "why": "To sponsor is to pay for a course officially, which is why the invoice carries the company's name.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Forty people ___ for the trip before the notice went up.",
        "options": [
            "signed up",
            "signed in",
            "filled in",
            "filed in"
        ],
        "answer": 0,
        "why": "To sign up is to put your name down for something, and forty did it before the notice.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Every visitor has to ___ at the desk before going upstairs.",
        "options": [
            "sign up",
            "sign in",
            "sign off",
            "sign away"
        ],
        "answer": 1,
        "why": "To sign in is to record that you have arrived. Sign up enrols you on something, sign off ends a shift or a call, and sign away gives up a right.",
        "asked": true
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence follows the pattern require that + person + bare verb?",
        "options": [
            "The regulations require that every applicant attends the induction.",
            "The regulations require that every applicant attend the induction.",
            "The regulations require that every applicant to attend the induction.",
            "The regulations require that every applicant attending the induction."
        ],
        "answer": 1,
        "why": "After require that the verb stays bare whatever the subject."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“The faculty requires that a student not miss more than two sessions.” What does this mean?",
        "options": [
            "A student may miss any number of sessions if the faculty agrees.",
            "The faculty will not miss two sessions, and neither will the student.",
            "A student must not miss more than two sessions.",
            "A student did not miss two sessions, and the faculty said nothing."
        ],
        "answer": 2,
        "why": "Not + bare verb states a rule, not a past event."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "She put her name down for a first aid course in January. Which sentence says this?",
        "options": [
            "She signed up for the first aid course in January.",
            "I signed up on the evening course.",
            "I signed up the evening course.",
            "I signed the evening course up for in the end."
        ],
        "answer": 0,
        "why": "Sign up takes for before the course you register for.",
        "target": "sign up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The rule is that you record your arrival at the desk before the first session. Which sentence says this?",
        "options": [
            "Sign in at reception before the session.",
            "Sign in reception before the session.",
            "Sign reception in before the session.",
            "Sign in to reception before the session."
        ],
        "answer": 0,
        "why": "Sign in takes at before the place you arrive at.",
        "target": "sign in"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what do the regulations require of every applicant?",
        "options": [
            "That every applicant pays in four instalments.",
            "That every applicant submit two documents.",
            "That every applicant bring a recommendation.",
            "That every applicant take the preliminary test."
        ],
        "answer": 1,
        "why": "\"They say the office requires that every applicant submit two documents.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what decides the student's level?",
        "options": [
            "The interview with the tutor.",
            "The preliminary test.",
            "The number of years spent at school.",
            "The green form."
        ],
        "answer": 1,
        "why": "\"The preliminary test decides, not the interview.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what happens if attendance falls below eighty per cent?",
        "options": [
            "The student pays a fine.",
            "The student receives a warning letter.",
            "The student does not receive certification.",
            "The student moves to the Saturday group."
        ],
        "answer": 2,
        "why": "\"You do not receive certification.\"",
        "listenIndex": 3
    }
];
