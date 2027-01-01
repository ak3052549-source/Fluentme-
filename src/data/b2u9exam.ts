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
            "record",
            "transition",
            "authority",
            "coaching"
        ],
        "answer": 2,
        "why": "Authority is the right to decide."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "There is no ___ of what was agreed on the phone.",
        "options": [
            "overlap",
            "record",
            "delegate",
            "deadline"
        ],
        "answer": 1,
        "why": "A record is information kept so it can be checked later."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ shadows another nurse for the first month.",
        "options": [
            "trainer",
            "deputy",
            "relief",
            "trainee"
        ],
        "answer": 3,
        "why": "A trainee is being taught the job."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He handed in his ___ after eleven years in the same post.",
        "options": [
            "retirement",
            "transition",
            "resignation",
            "absence"
        ],
        "answer": 2,
        "why": "Resignation is formally leaving a job."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The team lost four ___ matches in October.",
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
        "pointId": "B2G9",
        "en": true,
        "prompt": "Which sentence gives a formal instruction?",
        "options": [
            "You are handing over the keys before you leave.",
            "You are to handing over the keys before you leave.",
            "You hand over to the keys before you leave.",
            "You are to hand over the keys before you leave."
        ],
        "answer": 3,
        "why": "Be to + the bare infinitive is the formal instruction form."
    },
    {
        "kind": "grammar",
        "pointId": "B2G48",
        "en": true,
        "prompt": "“Staff are not to change the rota without approval.” What does this mean?",
        "options": [
            "Staff have already changed the rota, and nobody has approved it.",
            "Staff must not change the rota without approval.",
            "Staff may change the rota freely, and approval comes afterwards.",
            "Staff do not want to change the rota, and nobody has asked them."
        ],
        "answer": 1,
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
            "Hand over them on the same day.",
            "Hand over to them on the same day.",
            "Hand them over on the same day.",
            "Hand them on over the same day."
        ],
        "answer": 2,
        "why": "Hand over is separable: a pronoun goes between hand and over.",
        "target": "hand over"
    },
    {
        "en": true,
        "kind": "listen",
        "prompt": "In Listening 1, who does the rule about the codes come from?",
        "options": [
            "The administration.",
            "The previous holder of the post.",
            "The manager at the depot.",
            "Nobody; it is only a habit."
        ],
        "answer": 0,
        "listenIndex": 1,
        "why": "\"That is the rule, and it comes from administration, not from the log.\""
    },    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does he decide to say instead of that sentence?",
        "options": [
            "That the rota changes from Monday with the title.",
            "That the deputy will hold the rota while he is on leave.",
            "That the trainees will shadow the rota for two weeks.",
            "That he will not change the rota without asking first."
        ],
        "answer": 3,
        "why": "\"I will not change the rota without asking each of you first.\"",
        "listenIndex": 2
    },
    {
        "en": true,
        "kind": "listen",
        "prompt": "In Listening 3, when does the replacement take over?",
        "options": [
            "On the first.",
            "A week ahead of the changeover.",
            "At the end of the quarter.",
            "Nobody has been named."
        ],
        "answer": 0,
        "listenIndex": 3,
        "why": "\"My replacement takes over on the first, and I step down from the rota a week before.\""
    }
];
