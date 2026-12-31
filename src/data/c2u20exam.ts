// C2U20 exam: 10 items, 5 word, 2 pattern, 3 listening.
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
        "options": ["promulgates", "waives", "infringes", "nullifies"],
        "answer": 2,
        "why": "To infringe is to go past a limit set for you, and a wall goes past a limit. To promulgate is to publish a rule so that it exists, and to waive is to give up a right you hold: a wall does neither. Nullifying makes a provision of no effect, which is an act of whoever holds it."
    },
    {
        "kind": "pattern",
        "q": "Which sentence keeps the requirement in the form a contract uses?",
        "options": [
            "The yards are to be inspected once a year.",
            "The yards are to inspect once a year.",
            "The yards are to be inspect once a year.",
            "The yards is to be inspected once a year."
        ],
        "answer": 0,
        "why": "Are to be takes the past participle, and the plural subject takes are.",
        "target": "are to be inspected"
    },
    {
        "kind": "pattern",
        "q": "Which sentence separates the duty from what the text expects?",
        "options": [
            "The landlord must to repair the roof; the tenant is to report the leak.",
            "The landlord is to must repair the roof; the tenant must to report the leak.",
            "The landlord must repair the roof; the tenant is to report the leak.",
            "The landlord must repairing the roof; the tenant is to reporting the leak."
        ],
        "answer": 2,
        "why": "Must takes the bare verb for the named person, and is to takes the bare verb for the expected act.",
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
