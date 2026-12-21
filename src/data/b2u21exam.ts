// The 13-item unit exam for B2U21: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U21_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ let the pause run for ten seconds before the next question.",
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
        "prompt": "The exam was ___: it asked for things the course never covered.",
        "options": [
            "awkward",
            "contradictory",
            "challenging",
            "convinced"
        ],
        "answer": 2,
        "why": "Challenging means difficult in a way that tests you."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She will ___ anyone who arrives late, before hearing why.",
        "options": [
            "deny",
            "accuse",
            "concede",
            "assert"
        ],
        "answer": 1,
        "why": "To accuse is to say someone did it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He ___ the delay before anyone had to raise it.",
        "options": [
            "refuted",
            "criticised",
            "confronted"
        ,
            "acknowledged"],
        "answer": 3,
        "why": "To acknowledge is to admit that a point is true, and he admitted the delay before anyone raised it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "His two answers are ___: one says yes and the other says never.",
        "options": [
            "intense",
            "demanding",
            "contradictory",
            "convinced"
        ],
        "answer": 2,
        "why": "Contradictory means the two statements cannot both be true."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She ___ before naming the date, and the room noticed.",
        "options": [
            "hesitated",
            "pointed out",
            "brought up",
            "shot down"
        ],
        "answer": 0,
        "why": "To hesitate is to pause before answering, and the pause before the date is what the room noticed."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence uses did to insist on something?",
        "options": [
            "I did not ask him about the date.",
            "Did I ask him about the date?",
            "I did asking him about the date."
        ,
            "I did ask him about the date."],
        "answer": 3,
        "why": "Emphatic did takes the bare infinitive in an affirmative clause."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“They do deny it, and the denial is the story.” What does do add?",
        "options": [
            "A question about whether they deny it.",
            "Emphasis: they really do deny it.",
            "A negative, so they do not deny it.",
            "Nothing; it is a mistake in the sentence."
        ],
        "answer": 1,
        "why": "Do in an affirmative clause adds emphasis, not a question."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "She drew attention to the fact that the figure had been corrected. Which sentence puts the pronoun in the right place?",
        "options": [
            "She pointed it out to the minister.",
            "She pointed out it to the minister.",
            "She pointed out to it to the minister.",
            "She pointed it to the minister out."
        ],
        "answer": 0,
        "why": "Point out is separable: a pronoun goes between point and out.",
        "target": "point out"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "He raised the report for discussion and the minister changed the subject. Which sentence puts the pronoun in the right place?",
        "options": [
            "He brought up it at the meeting.",
            "He brought up to it at the meeting.",
            "He brought it up at the meeting.",
            "He brought it at the meeting up."
        ],
        "answer": 2,
        "why": "Bring up is separable: a pronoun goes between bring and up.",
        "target": "bring up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what does the interviewer catch the minister doing?",
        "options": [
            "Refusing to answer the question at all.",
            "Giving a second date after giving a first.",
            "Reading the answer from the letter.",
            "Blaming the interviewer for the delay."
        ],
        "answer": 1,
        "why": "\"That is the second date you have given.\" then \"We knew on Wednesday.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the minister concede?",
        "options": [
            "That the letter decided the matter on its own.",
            "That he wrote and signed the letter himself.",
            "That no letter exists at all in the file."
        ,
            "That there was one letter, dated the ninth."],
        "answer": 3,
        "why": "\"I concede the ninth.\" and \"Then the answer is one.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what would end the story, according to the correspondent?",
        "options": [
            "A written apology from the ministry, printed.",
            "A second correction printed in the same paper.",
            "One date, on the record, from the minister.",
            "Nothing at all; the story is over already."
        ],
        "answer": 2,
        "why": "\"One date, on the record, from the minister.\"",
        "listenIndex": 3
    }
];
