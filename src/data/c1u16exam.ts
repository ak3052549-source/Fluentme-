// C1U16 exam: 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U16_EXAM = [
    {
        "kind": "word",
        "prompt": "Silence in the meeting is a ___, and we can name three dates for it.",
        "q": "Silence in the meeting is a ___, and we can name three dates for it.",
        "options": [
            "trait",
            "handling",
            "delegation",
            "willingness"
        ],
        "answer": 0,
        "why": "A trait is a quality in someone's character, which is what the three dates describe."
    },
    {
        "kind": "word",
        "prompt": "The numbers are a ___, and the story behind them is what we ask for.",
        "q": "The numbers are a ___, and the story behind them is what we ask for.",
        "options": [
            "contributor",
            "counterpart",
            "indicator",
            "accomplishment"
        ],
        "answer": 2,
        "why": "An indicator is a sign that shows how something is going."
    },
    {
        "kind": "word",
        "prompt": "The gap between the two quarters is ___, and nobody can call it small.",
        "q": "The gap between the two quarters is ___, and nobody can call it small.",
        "options": [
            "subtle",
            "stark",
            "generic",
            "modest"
        ],
        "answer": 1,
        "why": "Stark means very clear and impossible to miss."
    },
    {
        "kind": "word",
        "prompt": "From June she will ___ the second team and answer for its file.",
        "q": "From June she will ___ the second team and answer for its file.",
        "options": [
            "size up",
            "flag up",
            "think over"
        ,
            "oversee"],
        "answer": 3,
        "why": "To oversee work is to watch over it and answer for it."
    },
    {
        "kind": "word",
        "prompt": "An update that names the change is ___, and one that only reassures is kind.",
        "q": "An update that names the change is ___, and one that only reassures is kind.",
        "options": [
            "passionate",
            "innovative",
            "meaningful",
            "outstanding"
        ],
        "answer": 2,
        "why": "A meaningful note has real content rather than comfort."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "it is fair that the second case is reviewed by someone else.",
            "it is fair the second case is reviewed by someone else that.",
            "it is fair to the second case is reviewed by someone else.",
            "it is fair for the second case is reviewed by someone else."
        ],
        "answer": 0,
        "why": "it + adjective + that carries a clause about an event."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "we are sure to hold the date once it is written.",
            "we are sure for the date to hold once it is written.",
            "we are sure that to hold the date once it is written."
        ,
            "we are sure that the date will hold once it is written."],
        "answer": 3,
        "why": "An adjective of judgement takes that and then a clause in its normal order."
    },
    {
        "kind": "grammar",
        "q": "Which sentence is correct?",
        "options": [
            "it is odd hearing the same hour described two ways that.",
            "it is odd to hear the same hour described two ways.",
            "it is odd to hearing the same hour described two ways.",
            "it is odd for hear the same hour described two ways."
        ],
        "answer": 1,
        "why": "it + adjective + to takes the bare infinitive."
    },
    {
        "kind": "pattern",
        "q": "They judged the case quickly before saying anything about it. Which sentence says this?",
        "options": [
            "They sized the case up before they said anything.",
            "They sized up it before they said anything.",
            "They sized up the case it before they said anything.",
            "They were sized the case up before they said anything."
        ],
        "answer": 0,
        "target": "size up",
        "why": "Size up is separable: the object follows the particle or sits between them."
    },
    {
        "kind": "pattern",
        "q": "One email pointed the second problem out before anyone missed it. Which sentence says this?",
        "options": [
            "One email flagged up it the second problem.",
            "One email flagged the second problem up it.",
            "One email flagged the second problem up.",
            "One email was flagged up the second problem."
        ],
        "answer": 2,
        "target": "flag up",
        "why": "Flag up takes its object directly: flagged the second problem up."
    },
    {
        "kind": "listen",
        "prompt": "In Listening 1, what does the speaker say the review must mention?",
        "options": [
            "The second meeting that was cut from the calendar.",
            "That client sensitivity is part of the job.",
            "The wording that the review uses for the second team.",
            "The three dates the speaker has for the behaviour."
        ],
        "answer": 1,
        "listenIndex": 1,
        "why": "\"Client sensitivity is part of this job and the review must say so.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 2, what failed because nobody knew who owned the file?",
        "options": [
            "The review.",
            "The meeting.",
            "The proposal."
        ,
            "The delegation."],
        "answer": 3,
        "listenIndex": 2,
        "why": "\"Delegation broke down over one question: who owned the file.\""
    },
    {
        "kind": "listen",
        "prompt": "In Listening 3, how many sentences does the page have?",
        "options": [
            "One.",
            "Two.",
            "Three.",
            "Five."
        ],
        "answer": 2,
        "listenIndex": 3,
        "why": "\"One page, three sentences, and no adjective without a meaningful example beside it.\""
    }
];
