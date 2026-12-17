// The 13-item unit exam for C1U1: 5 vocabulary, 3 grammar, 2 pattern, 3 listening.
export const C1U1_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "Her ___ that the figure was wrong came after the meeting, and it changed the room.",
        "options": [
            "admission",
            "conviction",
            "allegation",
            "premise"
        ],
        "answer": 0,
        "why": "An admission is saying that something is true, often something you did wrong.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The editor was ___ : no number without a source.",
        "options": [
            "explicit",
            "authentic",
            "inherent",
            "viable"
        ],
        "answer": 0,
        "why": "Explicit means said clearly and directly, leaving nothing to guess.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Under ___, the report's central table turned out to be an estimate.",
        "options": [
            "scrutiny",
            "tendency",
            "consensus",
            "testimony"
        ],
        "answer": 0,
        "why": "Scrutiny is careful examination.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The committee ___ the delay for an hour, and the answer changed twice.",
        "options": [
            "probed",
            "invoked",
            "grasped",
            "undermined"
        ],
        "answer": 0,
        "why": "To probe something is to investigate it closely.",
        "asked": true
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The paper lost ___ when it named a source that does not exist.",
        "options": [
            "credibility",
            "conviction",
            "motive",
            "bias"
        ],
        "answer": 0,
        "why": "Credibility is the quality of being believed.",
        "asked": true
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "rarely have two accounts of one meeting differed so completely.",
            "rarely two accounts of one meeting have differed so completely.",
            "rarely have two accounts of one meeting differ so completely.",
            "rarely did two accounts of one meeting have differed so completely."
        ],
        "answer": 0,
        "why": "After rarely the auxiliary comes before the subject, and the perfect needs have + past participle: have differed.",
        "target": "inversion"
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "at no point was the source named in the report.",
            "at no point the source was named in the report.",
            "at no point was the source name in the report.",
            "at no point did the source was named in the report."
        ],
        "answer": 0,
        "why": "After at no point the verb be comes before the subject: was the source named.",
        "target": "inversion"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "You considered the good and bad points of both accounts before deciding. Which sentence says this?",
        "options": [
            "We weighed up the two accounts.",
            "We weighed up them.",
            "We weighed the two accounts up on.",
            "We weighed up to the two accounts."
        ],
        "answer": 0,
        "why": "Weigh up takes the thing you are considering directly; a pronoun goes between weigh and up.",
        "target": "weigh up"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The delay explains the missing page. Which sentence says this?",
        "options": [
            "The delay accounts for the missing page.",
            "The delay accounts the missing page for.",
            "The delay accounts for to the missing page.",
            "The delay accounts on the missing page."
        ],
        "answer": 0,
        "why": "Account for keeps for attached to the verb and takes the object after it.",
        "target": "account for"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why do the two notes disagree about the decision?",
        "options": [
            "One note recorded what was expected, not what was said.",
            "One note was written from memory a week after the meeting.",
            "The two notes were taken at two different meetings.",
            "The chair asked for the notes to be written up again."
        ],
        "answer": 0,
        "why": "\"One of us wrote down what they expected rather than what was said.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why does the editor want the headline changed?",
        "options": [
            "It covers three years and four projects, not one.",
            "The auditor would not confirm the figure in writing.",
            "The council asked for the figure to be taken out.",
            "The reporter could not say where the figure came from."
        ],
        "answer": 0,
        "why": "\"So the figure covers three years and four projects, not the one in the headline.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, what does the lecturer say the finding is worth?",
        "options": [
            "It holds for the two years it measured, no further.",
            "It proves the assumption the study started from.",
            "It should be withdrawn until the sample is larger.",
            "It settles the question the paper's title raises."
        ],
        "answer": 0,
        "why": "\"It holds for the two years it measured and no further.\"",
        "listenIndex": 3
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "at no point did the report name the officer who signed.",
            "at no point the report named the officer who signed.",
            "at no point did the report named the officer who signed.",
            "at no point the report did name the officer who signed."
        ],
        "answer": 0,
        "why": "At no point takes an inverted auxiliary and then the bare verb: did the report name.",
        "target": "inversion"
    }
];
