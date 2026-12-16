// The 13-item unit exam for B2U9: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U9_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Whoever holds the till has the ___ for the money in it.",
        "options": [
            "responsibility",
            "approval",
            "function",
            "absence"
        ],
        "answer": 0,
        "why": "Responsibility is the duty you are answerable for."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Only the manager has the ___ to change a rota.",
        "options": [
            "authority",
            "record",
            "transition",
            "coaching"
        ],
        "answer": 0,
        "why": "Authority is the right to decide."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Keep a ___ of every delivery, in case a customer complains.",
        "options": [
            "record",
            "overlap",
            "delegate",
            "deadline"
        ],
        "answer": 0,
        "why": "A record is information kept so it can be checked later."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ shadows another nurse for the first month.",
        "options": [
            "trainee",
            "trainer",
            "deputy",
            "relief"
        ],
        "answer": 0,
        "why": "A trainee is being taught the job."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He handed in his ___ after eleven years in the same post.",
        "options": [
            "resignation",
            "retirement",
            "transition",
            "absence"
        ],
        "answer": 0,
        "why": "Resignation is formally leaving a job."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Four ___ directors ran the company in three years.",
        "options": [
            "successive",
            "temporary",
            "superior",
            "administrative"
        ],
        "answer": 0,
        "why": "Successive means following one after another."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence gives a formal instruction?",
        "options": [
            "You are to hand over the keys before you leave.",
            "You are handing over the keys before you leave.",
            "You are to handing over the keys before you leave.",
            "You hand over to the keys before you leave."
        ],
        "answer": 0,
        "why": "Be to + the bare infinitive is the formal instruction form."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“Staff are not to change the rota without approval.” What does this mean?",
        "options": [
            "Staff have already changed the rota, and nobody has approved it.",
            "Staff may change the rota freely, and approval comes afterwards.",
            "Staff must not change the rota without approval.",
            "Staff do not want to change the rota, and nobody has asked them."
        ],
        "answer": 2,
        "why": "The negative be to states a rule, not a past event."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You begin doing the calls that someone else was doing, on the first of April. Which sentence puts the pronoun in the right place?",
        "options": [
            "I take them over on the first of April.",
            "I take over them on the first of April.",
            "I take over to them on the first of April.",
            "I take them on over the first of April."
        ],
        "answer": 0,
        "why": "Take over is separable: a pronoun goes between take and over.",
        "target": "take over"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The keys and the log both go to the next person on the same day. Which sentence puts the pronoun in the right place?",
        "options": [
            "Hand them over on the same day.",
            "Hand over them on the same day.",
            "Hand over to them on the same day.",
            "Hand them on over the same day."
        ],
        "answer": 0,
        "why": "Hand over is separable: a pronoun goes between hand and over.",
        "target": "hand over"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, where are the codes to be kept?",
        "options": [
            "In the log.",
            "In the safe.",
            "On the noticeboard.",
            "With the deputy."
        ],
        "answer": 1,
        "why": "\"You are to keep the codes in the safe, not in the log.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does the woman tell the man to be careful with one sentence?",
        "options": [
            "It sounds like a threat in that room.",
            "It is too long for the briefing.",
            "It repeats the first agenda item.",
            "It is written in the wrong language."
        ],
        "answer": 0,
        "why": "\"Be careful with that sentence. It sounds like a threat in this room.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what was the reason the post failed before?",
        "options": [
            "The pay was too low for the work.",
            "It carried responsibility without authority.",
            "The department had no budget for cover.",
            "The managers reached retirement together."
        ],
        "answer": 1,
        "why": "\"The post had the responsibility without the authority.\"",
        "listenIndex": 3
    }
];
