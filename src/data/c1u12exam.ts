// C1U12 exam: 13 items, 5 word, 3 grammar, 2 pattern, 3 listening.
export const C1U12_EXAM = [
    {
        "kind": "word",
        "prompt": "Without the consent record, the participants' ___ would rest on nothing.",
        "q": "Without the consent record, the participants' ___ would rest on nothing.",
        "options": [
            "autonomy",
            "equality",
            "competence",
            "distress"
        ],
        "answer": 0,
        "why": "Autonomy is the right to make your own decisions."
    },
    {
        "kind": "word",
        "prompt": "The second group's treatment is called ___ in the report.",
        "q": "The second group's treatment is called ___ in the report.",
        "options": [
            "documentation",
            "coordination",
            "exploitation",
            "effectiveness"
        ],
        "answer": 2,
        "why": "Exploitation is using someone unfairly."
    },
    {
        "kind": "word",
        "prompt": "Both sites knew they had not ___ to the consent rules.",
        "q": "Both sites knew they had not ___ to the consent rules.",
        "options": [
            "entitled",
            "adhered",
            "confined",
            "disposed"
        ],
        "answer": 1,
        "why": "To adhere to a rule is to follow it."
    },
    {
        "kind": "word",
        "prompt": "The second site could ___ no more than half of the group.",
        "q": "The second site could ___ no more than half of the group.",
        "options": [
            "accomplish",
            "classify",
            "coordinate",
            "accommodate"
        ],
        "answer": 3,
        "why": "To accommodate is to have room for."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The contract does not ___ who may dispose of the equipment.",
        "options": [
            "opt out",
            "pull out",
            "spell out",
            "differ"
        ],
        "answer": 2,
        "why": "To spell out is to explain in full, which is what a contract does with a rule. Opt out and pull out are about withdrawing, and differ is about being unlike."
    },
    {
        "kind": "grammar",
        "pointId": "C1G12",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The board's decision to close the site came in June.",
            "The board decided to close the site came in June.",
            "The board's decide to close the site came in June.",
            "The board's decision to closing the site came in June."
        ],
        "answer": 0,
        "why": "The act is named by a noun: decision, with to + base verb after it."
    },
    {
        "kind": "grammar",
        "pointId": "C1G12",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "The refuse of the office to answer was recorded twice.",
            "The refusal of the office to answering was recorded twice.",
            "The office refused to answer was recorded twice.",
            "The refusal of the office to answer was recorded twice."
        ],
        "answer": 3,
        "why": "Refuse becomes refusal, and the doer follows with of."
    },
    {
        "kind": "grammar",
        "pointId": "C1G12",
        "en": true,
        "prompt": "Which sentence is correct?",
        "options": [
            "Their fail to send the file delayed the audit.",
            "Their failure to send the file delayed the audit.",
            "Their failure to sending the file delayed the audit.",
            "They failed to send the file delayed the audit."
        ],
        "answer": 1,
        "why": "Fail becomes failure, with to + base verb."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "Two people left the trial before it began, without giving a reason. Which sentence says this?",
        "options": [
            "Two participants opted out before the trial began.",
            "Two participants opted out of before the trial began.",
            "Two participants opted out it before the trial began.",
            "Two participants opted the trial out before it began."
        ],
        "answer": 0,
        "why": "Opt out takes of when it names what is left: opt out of the trial, and opt out at any time with nothing after it.",
        "asked": true,
        "target": "spell out",
        "q": "Two people left the trial before it began, without giving a reason. Which sentence says this?"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The form explains in full what will happen to the samples. Which sentence says this?",
        "options": [
            "The form sums up what happens to the samples.",
            "The form leaves out what happens to the samples.",
            "The form spells out what happens to the samples.",
            "The form plays down what happens to the samples."
        ],
        "answer": 2,
        "why": "Spell out means explain in full, and the other three mean the opposite or something else.",
        "asked": true,
        "target": "pull out"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, what did the committee see as the first problem?",
        "options": [
            "The consent form was much too long to read.",
            "Work had already started when the committee first sat.",
            "The samples were kept in a locked room.",
            "The sponsor wrote the abstract without the committee."
        ],
        "answer": 1,
        "why": "\"The clinical trial started before this committee ever met, and that is the first thing wrong.\"",
        "listenIndex": 1,
        "q": "In Listening 1, what did the committee see as the first problem?"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, why were there two consent forms?",
        "options": [
            "The committee asked for a second version.",
            "The two sites never coordinated them.",
            "The participants lost the first one.",
            "The sponsor rewrote the form in June."
        ],
        "answer": 1,
        "why": "\"The consent forms were never coordinated across the two sites, so there were two of them.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, where should the statement that leaving costs nothing be written?",
        "options": [
            "In the last paragraph.",
            "In the attachment.",
            "In the second paragraph.",
            "In the abstract."
        ],
        "answer": 2,
        "why": "\"Then the promise goes in the second paragraph, not the last.\"",
        "listenIndex": 3
    }
];
