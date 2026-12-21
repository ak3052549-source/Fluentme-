// C1U15 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U15_EXAM = [
    {
        "kind": "word",
        "prompt": "Each side will ___ for the earlier slot, and neither will move.",
        "q": "Each side will ___ for the earlier slot, and neither will move.",
        "options": [
            "plead",
            "prevail",
            "provoke",
            "preside"
        ],
        "answer": 0,
        "why": "Plead is to ask for something in a serious way."
    },
    {
        "kind": "word",
        "prompt": "Ask each manager to ___ the hour in order, and the gap appears.",
        "q": "Ask each manager to ___ the hour in order, and the gap appears.",
        "options": [
            "compound",
            "exclude",
            "recount",
            "embrace"
        ],
        "answer": 2,
        "why": "Recount is to tell what happened in order."
    },
    {
        "kind": "word",
        "prompt": "What separates them is a ___, not a date.",
        "q": "What separates them is a ___, not a date.",
        "options": [
            "momentum",
            "mindset",
            "privilege",
            "formation"
        ],
        "answer": 1,
        "why": "A mindset is a way of thinking, which is what divides the two teams."
    },
    {
        "kind": "word",
        "prompt": "The one step was ___ by both sides before the hour ended.",
        "q": "The one step was ___ by both sides before the hour ended.",
        "options": [
            "excluded",
            "provoked",
            "recounted"
        ,
            "embraced"],
        "answer": 3,
        "why": "Embrace is to accept something willingly."
    },
    {
        "kind": "word",
        "prompt": "It takes a ___ move to propose the smallest step and stop there.",
        "q": "It takes a ___ move to propose the smallest step and stop there.",
        "options": [
            "casual",
            "diverse",
            "bold",
            "profound"
        ],
        "answer": 2,
        "why": "Bold is brave and confident, which is what the small proposal needs."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "the second complaint seems to have reached the wrong office.",
            "the second complaint seems to reach the wrong office last week.",
            "the second complaint seems have reached the wrong office.",
            "the second complaint seems to reaching the wrong office."
        ],
        "answer": 0,
        "why": "A past event that is not asserted takes seem + to have + past participle."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "one side appears waiting for an answer nobody will give.",
            "one side appears to waiting for an answer nobody will give.",
            "one side appears be waiting for an answer nobody will give."
        ,
            "one side appears to be waiting for an answer nobody will give."],
        "answer": 3,
        "why": "An event still going on takes appear + to be + -ing."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "both managers appear to read the same sentence differently last month.",
            "both managers appear to have read the same sentence differently.",
            "both managers appear have read the same sentence differently.",
            "both managers appear to reading the same sentence differently."
        ],
        "answer": 1,
        "why": "The perfect infinitive carries the past event without asserting it."
    },
    {
        "kind": "pattern",
        "q": "They discussed the hour in detail until nothing was vague. Which sentence says this?",
        "options": [
            "They talked the hour through until nothing was vague.",
            "They talked through the hour it until nothing was vague.",
            "They talked through until nothing was vague the hour.",
            "They were talked the hour through until nothing was vague."
        ],
        "answer": 0,
        "target": "talk through",
        "why": "Talk through takes its object before or after the particle, and the pronoun between them."
    },
    {
        "kind": "pattern",
        "q": "One call removed the confusion about the date. Which sentence says this?",
        "options": [
            "One call cleared the confusion up it about the date.",
            "One call cleared up of the confusion about the date.",
            "One call cleared up the confusion about the date.",
            "One call was cleared up the confusion about the date."
        ],
        "answer": 2,
        "target": "clear up",
        "why": "Clear up is separable: the object follows the particle, or a pronoun sits between them."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what does the speaker say he wants before the meeting?",
        "options": [
            "The room.",
            "The file.",
            "The minutes.",
            "The date."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"I want the file before the meeting, not after it.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what does the speaker say set the whole dispute off?",
        "options": [
            "A missed deadline.",
            "A written plan.",
            "A second meeting."
        ,
            "A casual remark."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"Here is the line: the minutes record no agreed date, only a casual word in the corridor.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, what does the speaker say goes in the minutes?",
        "options": [
            "The meaning.",
            "The apology.",
            "The date.",
            "The proposal."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"The date goes in the minutes and the meaning stays in the room.\""
    }
];
