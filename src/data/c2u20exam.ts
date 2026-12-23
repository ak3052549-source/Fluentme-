// C2U20 exam: 13 items in the 5/3/2/3 shape.
export const C2U20_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The right to see the file comes from a ___ passed by parliament, not from the office's own practice.",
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
        "prompt": "The ___ was passed by the city council and applies only inside the old city wall.",
        "options": ["statute", "bill", "ordinance", "decree"],
        "answer": 2,
        "why": "An ordinance is a rule a local body makes for its own ground."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ was issued by the president at midnight, and no vote was taken in any chamber.",
        "options": [
            "bylaw",
            "decree",
            "writ",
            "summons"
        ],
        "answer": 1,
        "why": "A decree stands without a vote, which is what the sentence says about it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The clause about annual inspections is a ___ and no school has ever been visited.",
        "options": [
            "loophole",
            "exemption",
            "waiver"
        ,
            "dead letter"],
        "answer": 3,
        "why": "A dead letter is a provision everyone knows and nobody applies."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "By two metres the extension ___ the limit set in the permit.",
        "options": [
            "contravenes",
            "flouts",
            "infringes",
            "nullifies"
        ],
        "answer": 2,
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
            "the landlord must to repair the roof before the winter.",
            "the landlord must repairing the roof before the winter.",
            "the landlord is to repairing the roof before the winter."
        ,
            "the landlord must repair the roof before the winter."],
        "answer": 3,
        "why": "must takes the bare verb and names the person who carries the duty."
    },
    {
        "kind": "grammar",
        "q": "Which sentence says what the text expects to happen?",
        "options": [
            "the tenant is to reporting the leak within two days.",
            "the tenant is to report the leak within two days.",
            "the tenant is to be report the leak within two days.",
            "the tenant must to report the leak within two days."
        ],
        "answer": 1,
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
            "the landlord must to repair the roof; the tenant is to report the leak.",
            "the landlord is to must repair the roof; the tenant must to report the leak.",
            "the landlord must repair the roof; the tenant is to report the leak.",
            "the landlord must repairing the roof; the tenant is to reporting the leak."
        ],
        "answer": 2,
        "why": "must takes the bare verb for the named person, and is to takes the bare verb for the expected act.",
        "target": "must repair the roof"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the inspector say the power is?",
        "options": [
            "Dead, because the committee stopped meeting in 1998.",
            "In force and held by nobody.",
            "Void, because the decree was never printed anywhere.",
            "Unenforceable, because it names no officer at all."
        ],
        "answer": 1,
        "why": "\"So the power is in force and nobody holds it.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what does the agent say the contract is?",
        "options": [
            "Dormant until the council wakes it with an inspection.",
            "Void because the tenant signed a waiver of the survey.",
            "Unenforceable because it names no officer of the council."
        ,
            "Binding whether or not it is applied."],
        "answer": 3,
        "why": "\"The contract is binding whether or not it is applied.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the campaigner ask the clerk to record?",
        "options": [
            "That the injunction stopped the works in the valley.",
            "That the committee took no decision on the report.",
            "That the bylaw is in force and unenforced.",
            "That the decree of 1961 was never promulgated anywhere."
        ],
        "answer": 2,
        "why": "\"I am asking it to record that the bylaw is in force and unenforced, in those words, in the minutes.\""
    }
];
