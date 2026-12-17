// The 13-item unit exam for B2U6: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
export const B2U6_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ of unopened post covers the whole desk.",
        "options": [
            "margin",
            "stack",
            "phase",
            "backup"
        ],
        "answer": 1,
        "why": "A stack is a pile of papers."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Our ___ says the work finishes in June, a month early.",
        "options": [
            "projection",
            "feedback",
            "output",
            "outline"
        ],
        "answer": 0,
        "why": "A projection is a calculation of what happens later."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "One person cannot ___ with forty calls a day.",
        "options": [
            "cope",
            "sort",
            "track",
            "load"
        ],
        "answer": 0,
        "why": "Cope is followed by with; sort, track and load take a direct object."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I was off sick for a week, so I need tonight to ___ on the emails.",
        "options": [
            "catch up",
            "get through",
            "keep up",
            "put off"
        ],
        "answer": 0,
        "why": "Catch up is reaching the point you should be at."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She walks so fast that I cannot ___ with her.",
        "options": [
            "keep up",
            "put off",
            "fall behind",
            "give up"
        ],
        "answer": 0,
        "why": "Keep up is staying at the same speed as the person in front."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She ___ twice as many orders as the rest of the team.",
        "options": [
            "gets through",
            "catches up",
            "speeds up",
            "puts off"
        ],
        "answer": 0,
        "why": "Get through is finishing a large amount, and she finishes twice as many orders as the rest of the team."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence says the work will be finished before a future date?",
        "options": [
            "By Friday I finish the three reports.",
            "By Friday I will have finished the three reports.",
            "By Friday I have finished the three reports.",
            "By Friday I will be finish the three reports."
        ],
        "answer": 1,
        "why": "Will have + past participle puts the finishing before the deadline."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“She will not have replied by Monday.” What does this mean?",
        "options": [
            "She replied on Monday, and the answer arrived the same day.",
            "She will reply on Monday, and the answer will come later.",
            "By Monday, her reply will still not have arrived.",
            "She refused to reply, and Monday passed without an answer."
        ],
        "answer": 2,
        "why": "The negative future perfect says the reply will still be missing at that date."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You fell behind on the reports and need a quiet week to reach where you should be. Which sentence says this?",
        "options": [
            "I need a week to catch up on the reports.",
            "I need a week to catch up the reports.",
            "I need a week to catch up to the reports.",
            "I need a week to catch the reports up on."
        ],
        "answer": 0,
        "why": "Catch up takes on before the work you are behind with.",
        "target": "catch up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Two people left and the rest cannot stay at the same speed as the work. Which sentence says this?",
        "options": [
            "The rest of us cannot keep up with the work.",
            "The rest of us cannot keep up the work.",
            "The rest of us cannot keep up to the work.",
            "The rest of us cannot keep the work up with."
        ],
        "answer": 0,
        "why": "Keep up takes with before what you are keeping pace with.",
        "target": "keep up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the woman say is the real barrier?",
        "options": [
            "The number of invoices that arrive before the weekend.",
            "The supervision that is taking the man's mornings.",
            "The client's calls at the end of every working day.",
            "The open-plan desk that gives him no quiet hour."
        ],
        "answer": 1,
        "why": "\"That is the barrier, not the invoices. Supervision is taking your mornings.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does the man refuse to promise Friday?",
        "options": [
            "He wants a longer holiday before the figures arrive.",
            "The figures have not arrived and a margin is not a promise.",
            "The client changed the format of the report at short notice.",
            "He has no consultant free to check the margin this week."
        ],
        "answer": 1,
        "why": "\"Because a margin is not a promise.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the man say the problem was with the new starters?",
        "options": [
            "They need more training in writing before the next release.",
            "They are leaving the company for a better paid job in March.",
            "He gave them five hours of supervision a day when one was enough.",
            "They changed the spreadsheet format without telling him first."
        ],
        "answer": 2,
        "why": "\"One hour of supervision a day is enough, and I gave them five.\"",
        "listenIndex": 3
    }
];
