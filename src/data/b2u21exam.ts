// The 13-item unit exam for B2U21: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U21_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ asked it once, quietly, and then waited.",
        "options": [
            "interviewer",
            "refusal",
            "silence",
            "defence"
        ],
        "answer": 0,
        "why": "The interviewer is the person asking the questions."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The question was ___ and it was not rude, and that is the craft.",
        "options": [
            "challenging",
            "awkward",
            "contradictory",
            "convinced"
        ],
        "answer": 0,
        "why": "Challenging means difficult in a way that tests you, and it is not the same as rude."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Do not ___ him; ask him what he did on the ninth.",
        "options": [
            "accuse",
            "deny",
            "concede",
            "assert"
        ],
        "answer": 0,
        "why": "To accuse is to say someone did it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He ___ the date and not the decision, which is half an answer.",
        "options": [
            "acknowledged",
            "refuted",
            "criticised",
            "confronted"
        ],
        "answer": 0,
        "why": "To acknowledge is to admit that a point is true."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The two statements are ___ and both were made under his name.",
        "options": [
            "contradictory",
            "intense",
            "demanding",
            "convinced"
        ],
        "answer": 0,
        "why": "Contradictory means the two statements cannot both be true."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He ___ for two seconds, and two seconds is an answer.",
        "options": [
            "hesitated",
            "pointed out",
            "brought up",
            "shot down"
        ],
        "answer": 0,
        "why": "To hesitate is to pause before answering."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses **did** to insist on something?",
        "options": [
            "I did ask him about the date.",
            "I did not ask him about the date.",
            "Did I ask him about the date?",
            "I did asking him about the date."
        ],
        "answer": 0,
        "why": "Emphatic did takes the bare infinitive in an affirmative clause."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“They do deny it, and the denial is the story.” What does **do** add?",
        "options": [
            "Emphasis: they really do deny it.",
            "A question.",
            "A negative.",
            "Nothing; it is a mistake."
        ],
        "answer": 0,
        "why": "Do in an affirmative clause adds emphasis, not a question."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence uses **go away** correctly?",
        "options": [
            "The story will not go away while the date stays wrong.",
            "They went away the story by correcting the date.",
            "The story will not go away the date stays wrong.",
            "The story was gone away by the correction."
        ],
        "answer": 0,
        "why": "Go away is intransitive: the story will not go away."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Which sentence uses **go away** without an object?",
        "options": [
            "The question will not go away until the minister answers it.",
            "The question will not go away the minister answers it.",
            "She will not go away the question until he answers.",
            "The question was gone away by the answer."
        ],
        "answer": 0,
        "why": "Go away takes no object: the thing that does not disappear is the subject."
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the interviewer catch the minister doing?",
        "options": [
            "Giving a second date after giving a first.",
            "Refusing to answer the question at all.",
            "Reading the answer from the letter.",
            "Blaming the interviewer for the delay."
        ],
        "answer": 0,
        "why": "\"That is the second date you have given.\" then \"We knew on Wednesday.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the deputy concede?",
        "options": [
            "That there was one letter, dated the ninth.",
            "That the letter decided the matter on its own.",
            "That he wrote and signed the letter himself.",
            "That no letter exists at all in the file."
        ],
        "answer": 0,
        "why": "\"One letter, one date, and a refusal for four days.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what would end the story, according to the correspondent?",
        "options": [
            "One date, on the record, from the minister.",
            "A written apology from the ministry, printed.",
            "A second correction printed in the same paper.",
            "Nothing at all; the story is over already."
        ],
        "answer": 0,
        "why": "\"One date, on the record, from the minister.\"",
        "listenIndex": 3
    }
];
