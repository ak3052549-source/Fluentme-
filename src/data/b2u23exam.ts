// The 13-item unit exam for B2U23: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U23_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Can you ___ my Saturday shift? My sister is getting married.",
        "options": [
            "cover",
            "rearrange",
            "qualify",
            "congratulate"
        ],
        "answer": 0,
        "why": "To cover is to do somebody's shift while they are away."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She has the certificate and a year in the post, so she is fully ___ for it.",
        "options": [
            "part-time",
            "absent",
            "qualified",
            "eager"
        ],
        "answer": 2,
        "why": "Qualified means having the paper that allows the job."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ stayed open for two months before anyone applied.",
        "options": [
            "task",
            "vacancy",
            "error",
            "praise"
        ],
        "answer": 1,
        "why": "A vacancy is the post that is open."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She works ___ around her children's school hours.",
        "options": [
            "patiently",
            "confidently",
            "thoroughly"
        ,
            "flexibly"],
        "answer": 3,
        "why": "Flexibly means in hours that move when the work moves."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The report was ___: it covered every step and left nothing out.",
        "options": [
            "junior",
            "part-time",
            "thorough",
            "irresponsible"
        ],
        "answer": 2,
        "why": "Thorough means every part of it done."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "When the supervisor went to a funeral, a nurse from the next ward ___ for her until Friday.",
        "options": [
            "stood in",
            "moved up",
            "gave in",
            "got up"
        ],
        "answer": 0,
        "why": "To stand in is to do somebody's job for a short time; gave in and got up take no for."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "She is getting used to work nights.",
            "She is getting used to worked nights.",
            "She is getting use to working nights."
        ,
            "She is getting used to working nights."],
        "answer": 3,
        "why": "Used to is followed by a noun or an -ing form."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“I am used to the early shift now.” What does this mean?",
        "options": [
            "I used the early shift last week.",
            "The early shift has become normal for me.",
            "I am starting to learn the early shift.",
            "I usually take the early shift but dislike it."
        ],
        "answer": 1,
        "why": "Be used to describes a state: it is familiar now."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "She did the receptionist shift for one day. Which sentence says this?",
        "options": [
            "She stood in on Friday.",
            "She stood in the receptionist.",
            "She stood in to the receptionist.",
            "She stood the receptionist in for."
        ],
        "answer": 0,
        "why": "Stand in takes for before the person whose job you take.",
        "target": "stand in"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "He was given a higher post, the day shift, in June. Which sentence says this?",
        "options": [
            "He moved up the day shift.",
            "They moved up him to the day shift.",
            "He moved up to the day shift in June.",
            "He moved up to in June."
        ],
        "answer": 2,
        "why": "Move up takes no object when it means go to a higher post.",
        "target": "move up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what is the error in the rota?",
        "options": [
            "Two people are on the same shift on Friday night and Monday.",
            "One name appears twice on Friday and one not at all on Monday.",
            "The senior person was left off the rota entirely for a week.",
            "Friday and Monday are swapped on the printed rota on the wall."
        ],
        "answer": 1,
        "why": "\"One name is on Friday twice, and one is missing from Monday altogether.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does the woman move the learner from Friday to Monday?",
        "options": [
            "Friday is the learner's day off in the rota.",
            "The supervisor refused to sign the Friday shift.",
            "The rota changed overnight and nobody told her."
        ,
            "Monday is quiet, and the improvement shows there."],
        "answer": 3,
        "why": "\"Monday is quiet and Friday is not, and quiet days are where the improvement shows.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the woman ask for before accepting the post?",
        "options": [
            "A higher salary and a title to match the work.",
            "Fewer meetings in the first month of the post.",
            "The first month's responsibilities written down.",
            "The rota changed before she starts in the post."
        ],
        "answer": 2,
        "why": "\"I want it, and I want the first month written down.\"",
        "listenIndex": 3
    }
];
