// The 13-item unit exam for B2U5: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
export const B2U5_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Are you ___ for the reduced fee, or will you pay the full amount?",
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
        "prompt": "The office needs a ___ of your diploma, because it is not in English.",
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
        "prompt": "Attendance below eighty per cent means no ___.",
        "options": [
            "quote",
            "profile",
            "certification",
            "obligation"
        ],
        "answer": 2,
        "why": "Certification is the official document that proves you finished.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "My employer ___ the fee, so the invoice goes to the company.",
        "options": [
            "sponsors",
            "consults",
            "processes",
            "evaluates"
        ],
        "answer": 0,
        "why": "Sponsor means pay for someone's course officially.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I ___ for the evening course in March, and the first class is in October.",
        "options": [
            "signed up",
            "signed in",
            "filled in",
            "filed in"
        ],
        "answer": 0,
        "why": "Sign up means register for a course.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ in at reception before the first session, and bring your profile number.",
        "options": [
            "Sign up",
            "Sign",
            "Fill",
            "File"
        ],
        "answer": 1,
        "why": "Sign in means record that you have arrived.",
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
            "A student must not miss more than two sessions.",
            "A student may miss any number of sessions.",
            "The faculty will not miss two sessions.",
            "A student did not miss two sessions."
        ],
        "answer": 0,
        "why": "Not + bare verb states a rule, not a past event."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The corridor is crowded and the officer wants people to enter one behind another. What does she say?",
        "options": [
            "Please file in quietly.",
            "Please line up quietly.",
            "Please sign in quietly.",
            "Please fill in quietly."
        ],
        "answer": 0,
        "why": "File in is entering one behind another."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You want people to stand in a row outside the office and wait. What do you say?",
        "options": [
            "File up outside the office.",
            "Line up outside the office.",
            "Sign up outside the office.",
            "Fill up outside the office."
        ],
        "answer": 1,
        "why": "Line up is standing in a row to wait."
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
