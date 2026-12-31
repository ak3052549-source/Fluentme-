// C2U2 exam: 10 items, 5 word, 2 pattern, 3 listening.
export const C2U2_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "She took the remark as an ___ and stopped attending the meetings.",
        "options": [
            "offence",
            "intention",
            "mercy",
            "virtue"
        ],
        "answer": 0,
        "why": "An offence is an act that breaks a rule or a trust, named as such by the person it wronged."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "He left the name out ___, and everyone in the room knew why.",
        "options": [
            "innocent",
            "severe",
            "deliberately",
            "harmful"
        ],
        "answer": 2,
        "why": "Deliberately means the choice was made in advance, not that the result was wanted."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ was done long before the letter was written.",
        "options": [
            "vow",
            "harm",
            "tribute",
            "rage"
        ],
        "answer": 1,
        "why": "Harm is damage done to a person, whether or not it can be measured."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The judge showed ___ and reduced the fine to a warning.",
        "options": [
            "punishment",
            "abuse",
            "assault"
        ,
            "mercy"],
        "answer": 3,
        "why": "Mercy is the choice not to punish when punishment is possible."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "She reported the ___ and the file records four separate dates.",
        "options": [
            "tribute",
            "virtue",
            "harassment",
            "intention"
        ],
        "answer": 2,
        "why": "Harassment is repeated unwanted attention that makes a working day unsafe."
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses on behalf of correctly?",
        "options": [
            "He signed the letter on behalf of the committee.",
            "He signed the letter on behalf the committee.",
            "He signed the letter on behalf of that the committee agreed.",
            "He signed the letter behalf of the committee."
        ],
        "answer": 0,
        "why": "On behalf of takes the person or group it stands for, with of and no clause.",
        "target": "on behalf of"
    },
    {
        "kind": "pattern",
        "q": "Which sentence uses to the extent that correctly?",
        "options": [
            "The report is wrong to the extent of it names the wrong week.",
            "The report is wrong to the extent that naming the wrong week.",
            "The report is wrong to the extent that it names the wrong week.",
            "The report is wrong to the extent because it names the wrong week."
        ],
        "answer": 2,
        "why": "To the extent that takes a full clause and limits how far the judgement goes, rather than giving its cause.",
        "target": "to the extent that"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what did the report leave out?",
        "options": [
            "The assault and the harassment before it.",
            "The date of the meeting that was called.",
            "The name of the committee that sat on it.",
            "The camera in the corridor outside."
        ],
        "answer": 0,
        "why": "\"The report describes an assault in the corridor, and it names no one... He also left out the harassment that came before it, three times.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, who else will hear the apology?",
        "options": [
            "The two people who left.",
            "The whole team at the Thursday meeting.",
            "The committee that is hearing the case.",
            "Nobody else at all, he asks."
        ],
        "answer": 0,
        "why": "\"the apology goes to the two people who left as well. They will hear it from me on Thursday in the same words.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, how long does the file stay open?",
        "options": [
            "Until the summer.",
            "Until Monday.",
            "Until the apology is made.",
            "Until the committee meets."
        ],
        "answer": 0,
        "why": "\"it is the reason the file stays open until the summer.\""
    }
];
