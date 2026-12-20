// C2U20 exam: 13 items in the 5/3/2/3 shape.
export const C2U20_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ names the register and the officer who keeps it.",
        "options": [
            "statute",
            "ordinance",
            "decree",
            "bylaw"
        ],
        "answer": 0,
        "why": "The statute is the law as written and passed, which is the thing that can be read."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The city passed an ___ about the yards and never printed it.",
        "options": [
            "ordinance",
            "statute",
            "enactment",
            "decree"
        ],
        "answer": 0,
        "why": "An ordinance is a rule a local body makes for its own ground."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A ___ closed the market and no vote was taken.",
        "options": [
            "decree",
            "bylaw",
            "writ",
            "summons"
        ],
        "answer": 0,
        "why": "A decree stands without a vote, which is what the sentence says about it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The rule is a ___ and has been since 1961.",
        "options": [
            "dead letter",
            "loophole",
            "exemption",
            "waiver"
        ],
        "answer": 0,
        "why": "A dead letter is a provision everyone knows and nobody applies."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The wall ___ the limit by two metres.",
        "options": [
            "infringes",
            "contravenes",
            "flouts",
            "nullifies"
        ],
        "answer": 0,
        "why": "To infringe is to go past a limit set for you, and a wall goes past a limit."
    },
    {
        "kind": "grammar",
        "q": "Which sentence states a requirement of the text without naming who does it?",
        "options": [
            "the register is to be kept at the town hall.",
            "the register is to keep at the town hall.",
            "the register is to be keep at the town hall.",
            "the register must to be kept at the town hall."
        ],
        "answer": 0,
        "why": "is to be takes the past participle and leaves the doer unnamed, which is the form contracts use."
    },
    {
        "kind": "grammar",
        "q": "Which sentence puts the duty on a named person?",
        "options": [
            "the landlord must repair the roof before the winter.",
            "the landlord must to repair the roof before the winter.",
            "the landlord must repairing the roof before the winter.",
            "the landlord is to repairing the roof before the winter."
        ],
        "answer": 0,
        "why": "must takes the bare verb and names the person who carries the duty."
    },
    {
        "kind": "grammar",
        "q": "Which sentence says what the text expects to happen?",
        "options": [
            "the tenant is to report the leak within two days.",
            "the tenant is to reporting the leak within two days.",
            "the tenant is to be report the leak within two days.",
            "the tenant must to report the leak within two days."
        ],
        "answer": 0,
        "why": "is to with the bare verb states the expectation rather than the duty on a named person."
    },
    {
        "kind": "pattern",
        "q": "Which sentence keeps the requirement in the form a contract uses?",
        "options": [
            "the yards are to be inspected once a year.",
            "the yards are to inspect once a year.",
            "the yards are to be inspect once a year.",
            "the yards is to be inspected once a year."
        ],
        "answer": 0,
        "why": "are to be takes the past participle, and the plural subject takes are.",
        "target": "are to be inspected"
    },
    {
        "kind": "pattern",
        "q": "Which sentence separates the duty from what the text expects?",
        "options": [
            "the landlord must repair the roof; the tenant is to report the leak.",
            "the landlord must to repair the roof; the tenant is to report the leak.",
            "the landlord is to must repair the roof; the tenant must to report the leak.",
            "the landlord must repairing the roof; the tenant is to reporting the leak."
        ],
        "answer": 0,
        "why": "must takes the bare verb for the named person, and is to takes the bare verb for the expected act.",
        "target": "must repair the roof"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the inspector say the power is?",
        "options": [
            "In force and held by nobody.",
            "Dead, because the committee stopped meeting in 1998.",
            "Void, because the decree was never printed anywhere.",
            "Unenforceable, because it names no officer at all."
        ],
        "answer": 0,
        "why": "\"So the power is in force and nobody holds it.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the agent say the contract is?",
        "options": [
            "Binding whether or not it is applied.",
            "Dormant until the council wakes it with an inspection.",
            "Void because the tenant signed a waiver of the survey.",
            "Unenforceable because it names no officer of the council."
        ],
        "answer": 0,
        "why": "\"The contract is binding whether or not it is applied.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the campaigner ask the clerk to record?",
        "options": [
            "That the bylaw is in force and unenforced.",
            "That the injunction stopped the works in the valley.",
            "That the committee took no decision on the report.",
            "That the decree of 1961 was never promulgated anywhere."
        ],
        "answer": 0,
        "why": "\"I am asking it to record that the bylaw is in force and unenforced, in those words, in the minutes.\""
    }
];
