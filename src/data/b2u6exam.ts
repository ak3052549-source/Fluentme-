// The 13-item unit exam for B2U6: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
export const B2U6_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ of unopened post covers the whole desk.",
        "options": [
            "stack",
            "margin",
            "phase",
            "backup"
        ],
        "answer": 0,
        "why": "A stack is a pile of papers."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Our ___ says the work finishes in June, a month early.",
        "options": [
            "feedback",
            "output",
            "projection",
            "outline"
        ],
        "answer": 2,
        "why": "A projection is a calculation of what happens later."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "One person cannot ___ with forty calls a day.",
        "options": [
            "sort",
            "cope",
            "track",
            "load"
        ],
        "answer": 1,
        "why": "Cope is followed by with; sort, track and load take a direct object."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "I was off sick for a week, so I need tonight to ___ on the emails.",
        "options": [
            "get through",
            "keep up",
            "put off",
            "catch up"
        ],
        "answer": 3,
        "why": "Catch up is reaching the point you should be at."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She walks so fast that I cannot ___ with her.",
        "options": [
            "put off",
            "fall behind",
            "keep up",
            "give up"
        ],
        "answer": 2,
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
        "pointId": "B2G6",
        "en": true,
        "prompt": "Which sentence says the work will be finished before a future date?",
        "options": [
            "By Friday I finish the three reports.",
            "By Friday I have finished the three reports.",
            "By Friday I will be finish the three reports.",
            "By Friday I will have finished the three reports."
        ],
        "answer": 3,
        "why": "Will have + past participle puts the finishing before the deadline."
    },
    {
        "kind": "grammar",
        "pointId": "B2G6",
        "en": true,
        "prompt": "“She will not have replied by Monday.” What does this mean?",
        "options": [
            "She replied on Monday, and the answer arrived the same day.",
            "By Monday, her reply will still not have arrived.",
            "She will reply on Monday, and the answer will come later.",
            "She refused to reply, and Monday passed without an answer."
        ],
        "answer": 1,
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
            "The rest of us cannot keep up the work.",
            "The rest of us cannot keep up to the work.",
            "The rest of us cannot keep up with the work.",
            "The rest of us cannot keep the work up with."
        ],
        "answer": 2,
        "why": "Keep up takes with before what you are keeping pace with.",
        "target": "keep up"
    },    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the review need before the invoices go out?",
        "options": [
            "A second reviewer for the client calls.",
            "Someone to cover while he supervises.",
            "A longer deadline from the client.",
            "Ten invoices cleared every morning."
        ],
        "answer": 1,
        "why": "\"I do, but there is no backup for me while I supervise the new starters.\"",
        "listenIndex": 1
    },    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what will loading the new format cost?",
        "options": [
            "One hour, once the format is agreed.",
            "Two days, because both formats are loaded.",
            "Half a day that was not planned.",
            "Nothing, because the consultant will convert them."
        ],
        "answer": 2,
        "why": "\"Then loading them will take half a day that I have not planned.\"",
        "listenIndex": 2
    },    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what did the client's feedback save him?",
        "options": [
            "Two days on the data clean, because the format changed.",
            "An hour of supervision every morning, as before.",
            "Nothing, because the format changed again at short notice.",
            "One day, because the outline became the template."
        ],
        "answer": 3,
        "why": "\"Her feedback on the outline saved me a day, and the outline is now the template.\"",
        "listenIndex": 3
    }
];
