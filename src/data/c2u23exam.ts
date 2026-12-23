// C2U23 exam: thirteen items in the 5/3/2/3 shape, Reading Part 7.
export const C2U23_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "In this proof the ___ is the claim that two parallel lines never meet; nothing before it is argued.",
        "options": [
            "axiom",
            "postulate",
            "conjecture",
            "supposition"
        ],
        "answer": 0,
        "why": "An axiom is a starting point taken as true without argument, because the work is done after it."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A single ___ was enough to bring down a rule that had stood for a century.",
        "options": [
            "corollary",
            "inference",
            "counterexample",
            "derivation"
        ],
        "answer": 2,
        "why": "A counterexample is the single case that ends a general claim."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The whole chapter ___ a date that nobody has checked.",
        "options": [
            "follows from",
            "rests on",
            "bears out",
            "amounts to"
        ],
        "answer": 1,
        "why": "To rest on a premise is to depend on it, and the premise here is the unchecked date."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "A claim that is not ___ in any way is not a scientific claim at all.",
        "options": [
            "tenable",
            "cogent",
            "tractable"
        ,
            "falsifiable"],
        "answer": 3,
        "why": "A claim is falsifiable when it is open to being shown false, which is what makes it a claim."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The connection between the two reports is ___, and the reporter said as much.",
        "options": [
            "speculative",
            "rigorous",
            "tenuous",
            "demonstrable"
        ],
        "answer": 2,
        "why": "Tenuous means holding by a thread, and still holding."
    },
    {
        "kind": "grammar",
        "prompt": "Which sentence states the result the arrangement was made for?",
        "options": [
            "the list is ordered such that every name can be checked.",
            "the list is ordered such to check every name in the register.",
            "the list is ordered such that to check every name in it.",
            "the list is ordered such every name in the register is checked."
        ],
        "answer": 0,
        "why": "such that takes a full clause and no to: the clause names the result the arrangement was made for."
    },
    {
        "kind": "grammar",
        "prompt": "Which sentence sets a limit on the claim?",
        "options": [
            "the reading holds to the extent the file is complete.",
            "the reading holds to the extent of the file is complete.",
            "the reading holds to the extent that because the file is complete."
        ,
            "the reading holds to the extent that the file is complete."],
        "answer": 3,
        "why": "to the extent that takes a full clause and draws the limit of the claim, so neither a bare noun nor because belongs after it."
    },
    {
        "kind": "grammar",
        "prompt": "Which sentence keeps such that for a result rather than a purpose?",
        "options": [
            "the figures are recorded such that to repeat them.",
            "the figures are recorded such that the audit can repeat them.",
            "the figures are recorded so that the audit can repeat them such.",
            "the figures are recorded such the audit can repeat them."
        ],
        "answer": 1,
        "why": "such that plus a clause states the result of the arrangement; so that would state its purpose."
    },
    {
        "kind": "pattern",
        "prompt": "Which sentence puts the result after so + adjective?",
        "options": [
            "the figures were so thin that the claim could not stand.",
            "the figures were such thin that the claim could not stand.",
            "the figures were so thin the claim could not stand to.",
            "the figures were so thin that the claim could not standing."
        ],
        "answer": 0,
        "why": "so + adjective takes a full clause after that, and the clause carries the result.",
        "target": "so thin that the claim"
    },
    {
        "kind": "pattern",
        "prompt": "Which sentence states the extent an arrangement reached?",
        "options": [
            "the rule was applied to such extent that nobody could read it.",
            "the rule was applied to such an extent nobody could read it to.",
            "the rule was applied to such an extent that nobody could read it.",
            "the rule was applied to such an extent of nobody could read it."
        ],
        "answer": 2,
        "why": "to such an extent that takes a full clause and no article is dropped before extent.",
        "target": "to such an extent that nobody"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the speaker say everything after his first claim rests on?",
        "options": [
            "A figure from the file.",
            "An axiom of the method.",
            "A question from the room.",
            "A reading of the slides."
        ],
        "answer": 1,
        "why": "\"That claim is an axiom of the method, and everything I say afterwards rests on it.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what did the third trial produce?",
        "options": [
            "A second version.",
            "A longer abstract.",
            "A narrower objection."
        ,
            "A counterexample."],
        "answer": 3,
        "why": "\"Until a counterexample turns up, and one turned up in the third trial.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the editor say a cost must have?",
        "options": [
            "A figure attached to it.",
            "A year spent on it.",
            "A payer named beside it.",
            "A reader who checks it."
        ],
        "answer": 2,
        "why": "\"And name who pays it, because a cost with no payer is a rhetorical gesture.\""
    }
];
