// C1U27 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U27_EXAM = [
    {
        "kind": "word",
        "prompt": "Two of the interns ___ in the evening course this term.",
        "q": "Two of the interns ___ in the evening course this term.",
        "options": [
            "enrol",
            "opt",
            "empower",
            "embed"
        ],
        "answer": 0,
        "why": "To enrol is to put yourself on a course or a list."
    },
    {
        "kind": "word",
        "prompt": "They ___ the training in the weekly call instead of a course.",
        "q": "They ___ the training in the weekly call instead of a course.",
        "options": [
            "minimise",
            "chase up",
            "embed",
            "opt"
        ],
        "answer": 2,
        "why": "To embed something is to fix it inside something else."
    },
    {
        "kind": "word",
        "prompt": "Keep the ___ short: one question, one answer, one person told.",
        "q": "Keep the ___ short: one question, one answer, one person told.",
        "options": [
            "hub",
            "loop",
            "interface",
            "gathering"
        ],
        "answer": 1,
        "why": "A loop here is the cycle from question to answer."
    },
    {
        "kind": "word",
        "prompt": "After the fourth unanswered message she called it ___ and stopped asking.",
        "q": "After the fourth unanswered message she called it ___ and stopped asking.",
        "options": [
            "amusing",
            "astonishing",
            "handy"
        ,
            "frustrating"],
        "answer": 3,
        "why": "Frustrating means making you feel annoyed and stuck."
    },
    {
        "kind": "word",
        "prompt": "Nobody will ___ me about the change until Thursday.",
        "q": "Nobody will ___ me about the change until Thursday.",
        "options": [
            "chase up",
            "loop in",
            "get back to",
            "opt for"
        ],
        "answer": 2,
        "why": "To get back to someone is to reply to them later."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "we told the two leads to send their notes by noon.",
            "we asked the team sending the notes before noon.",
            "we asked the team send the notes before noon.",
            "we asked for the team to send the notes before noon."
        ],
        "answer": 0,
        "why": "Ask takes an object and then to with the infinitive."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "I suggest to meet on Thursday instead of Friday.",
            "I suggest meet on Thursday instead of Friday.",
            "I suggest that meeting on Thursday instead of Friday."
        ,
            "I suggest booking the room before Thursday."],
        "answer": 3,
        "why": "Suggest takes -ing; suggest that needs a full clause with its own subject, so suggest that keeping is wrong."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "she avoided to say anything about the delay.",
            "she avoided naming the person responsible.",
            "she avoided say anything about the delay.",
            "she avoided that saying anything about the delay."
        ],
        "answer": 1,
        "why": "Avoid takes -ing and cannot take a to-infinitive."
    },
    {
        "kind": "pattern",
        "q": "You should include the finance office in this message. Which sentence says this?",
        "options": [
            "Loop in the finance office.",
            "Loop in to the finance office.",
            "Loop the finance office in to.",
            "Loop in for the finance office."
        ],
        "answer": 0,
        "target": "loop in",
        "why": "Loop in takes its object directly, with no preposition."
    },
    {
        "kind": "pattern",
        "q": "The invoice has not arrived and nobody has asked again. Which sentence says this?",
        "options": [
            "Chase up to the invoice.",
            "Chase the invoice up to.",
            "Chase up the invoice.",
            "Chase up for the invoice."
        ],
        "answer": 2,
        "target": "chase up",
        "why": "Chase up takes its object directly and may be split."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what do new joiners enrol in?",
        "options": [
            "One long course.",
            "Two short courses.",
            "A weekly call.",
            "A written exam."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"New joiners enrol in two short courses in their first month.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, how many loops are open?",
        "options": [
            "Four.",
            "Two.",
            "None."
        ,
            "Nine."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"Nine in all. And four of them need people brought in from outside.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what is the brake on the team?",
        "options": [
            "A meeting nobody attends.",
            "A file nobody owns.",
            "A question nobody answers.",
            "A call nobody chairs."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"The brake on this team is a question nobody answers.\""
    }
];
