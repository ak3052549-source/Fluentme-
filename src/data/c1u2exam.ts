// The 13-item unit exam for C1U2: 5 vocabulary, 3 grammar, 2 pattern, 3 listening.
export const C1U2_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The gap is ___ : eleven of the forty files were never opened.",
        "options": [
            "substantial",
            "timely",
            "neutral",
            "evident"
        ],
        "answer": 0,
        "why": "Substantial means large in amount or importance.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The changes were accepted, ___ minor ones.",
        "options": [
            "although",
            "however",
            "albeit",
            "therefore"
        ],
        "answer": 2,
        "why": "Albeit is the one that can stand before a bare noun phrase with no verb: albeit minor ones. Although and however need a clause, and therefore gives a result rather than a concession."
    },
    {
        "kind": "word",
        "prompt": "Whether we publish early is left to our ___.",
        "q": "Whether we publish early is left to our ___.",
        "options": [
            "certainty",
            "discretion",
            "threshold",
            "justification"
        ],
        "answer": 1,
        "why": "Discretion is the right to decide something yourself."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Nobody wanted to ___ the objection while the director was in the room.",
        "options": [
            "hold off",
            "step back",
            "tackle",
            "put forward"
        ],
        "answer": 3,
        "why": "Put forward means suggest an idea for others to consider.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "No ___ was offered for the change of supplier.",
        "options": [
            "assurance",
            "certainty",
            "justification",
            "precedent"
        ],
        "answer": 2,
        "why": "A justification is a good reason for something.",
        "asked": true
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The review might well delay the March launch.",
            "The review might well delays the March launch.",
            "The review might delays the March launch well.",
            "The review might well to delay the March launch."
        ],
        "answer": 0,
        "why": "After might the verb takes no -s and no to."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The second figure might well is the wrong one.",
            "The second figure might be well the wrong one.",
            "The second figure well might be the wrong one.",
            "The second figure might well be the wrong one."
        ],
        "answer": 3,
        "why": "The adverb sits between the modal and the bare verb: might well be."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The board might well asks for a second review.",
            "The board might well ask for a second review.",
            "The board might asks for a second review well.",
            "The board might well to ask for a second review."
        ],
        "answer": 1,
        "why": "The adverb sits after the modal and the verb stays bare."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You suggested an alternative for the group to consider. Which sentence says this?",
        "options": [
            "I put forward an alternative.",
            "I put forward it an alternative.",
            "I put it an alternative forward.",
            "I putted forward an alternative."
        ],
        "answer": 0,
        "why": "Put forward takes the object after it, and the pronoun goes between put and forward.",
        "target": "put forward"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The supplier stopped asking for the higher price after the review. Which sentence says this?",
        "options": [
            "The supplier stepped the price back after the review.",
            "The supplier was stepped back after the review.",
            "The supplier stepped back after the review.",
            "The supplier stepped back the price after the review."
        ],
        "answer": 2,
        "why": "Step back is intransitive: the person steps back, and nothing is stepped back.",
        "target": "step back"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the speaker say would mitigate most of the cost?",
        "options": [
            "Two more days.",
            "A second review in June.",
            "Keeping the second team.",
            "A smaller launch."
        ],
        "answer": 0,
        "why": "\"Two more days would mitigate most of it.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what did the supplier lose over two dates?",
        "options": [
            "The second licence and the drivers' hours.",
            "Nothing; the supplier kept both.",
            "The file and the covering note.",
            "The order and the account."
        ],
        "answer": 3,
        "why": "\"That supplier lost the order, and consequently the account, over two dates.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the chair say the board should be given instead of certainty?",
        "options": [
            "A written promise about the March launch date.",
            "A second review of the whole plan in March.",
            "The precedent of two launches held on time.",
            "A new date agreed with the panel this week."
        ],
        "answer": 2,
        "why": "\"Then give them the precedent instead: two launches held on time.\"",
        "listenIndex": 3
    }
];
