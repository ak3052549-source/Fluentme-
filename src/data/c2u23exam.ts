// C2U23 exam: thirteen items in the 5/3/2/3 shape, Reading Part 7.
export const C2U23_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The ___ is not defended here; everything that comes after it is.",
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
        "prompt": "One ___ ended a generalisation the chapter had carried for years.",
        "options": [
            "counterexample",
            "corollary",
            "inference",
            "derivation"
        ],
        "answer": 0,
        "why": "A counterexample is the single case that ends a general claim."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The whole chapter ___ a date that nobody has checked.",
        "options": [
            "rests on",
            "follows from",
            "bears out",
            "amounts to"
        ],
        "answer": 0,
        "why": "To rest on a premise is to depend on it, and the premise here is the unchecked date."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Whether the claim is ___ is the first question an editor asks.",
        "options": [
            "falsifiable",
            "tenable",
            "cogent",
            "tractable"
        ],
        "answer": 0,
        "why": "A claim is falsifiable when it is open to being shown false, which is what makes it a claim."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "The link between the two figures is ___ and both authors know it.",
        "options": [
            "tenuous",
            "speculative",
            "rigorous",
            "demonstrable"
        ],
        "answer": 0,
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
            "the reading holds to the extent that the file is complete.",
            "the reading holds to the extent the file is complete.",
            "the reading holds to the extent of the file is complete.",
            "the reading holds to the extent that because the file is complete."
        ],
        "answer": 0,
        "why": "to the extent that takes a full clause and draws the limit of the claim, so neither a bare noun nor because belongs after it."
    },
    {
        "kind": "grammar",
        "prompt": "Which sentence keeps such that for a result rather than a purpose?",
        "options": [
            "the figures are recorded such that the audit can repeat them.",
            "the figures are recorded such that to repeat them.",
            "the figures are recorded so that the audit can repeat them such.",
            "the figures are recorded such the audit can repeat them."
        ],
        "answer": 0,
        "why": "such that plus a clause states the result of the arrangement; so that would state its purpose."
    },
    {
        "kind": "pattern",
        "prompt": "Which sentence puts the clause after such that with no to in it?",
        "options": [
            "the steps are written out such that a reader can follow them.",
            "the steps are written out such to follow them.",
            "the steps are written out such that a reader can follow to them.",
            "the steps are written out such a reader can follow them."
        ],
        "answer": 0,
        "why": "such that is followed by a clause whose subject is its own: a reader can follow them.",
        "target": "such that a reader can follow"
    },
    {
        "kind": "pattern",
        "prompt": "Which sentence uses to the extent that to set the limit?",
        "options": [
            "the claim is safe to the extent that the record is complete.",
            "the claim is safe to the extent the record is complete.",
            "the claim is safe to the extent of the record complete.",
            "the claim is safe to the extent that because the record is complete."
        ],
        "answer": 0,
        "why": "to the extent that takes a full clause, and the clause states how far the claim holds.",
        "target": "to the extent that the record"
    },
    {
        "kind": "listen",
        "listenIndex": 1,
        "prompt": "In Listening 1, what does the speaker say everything after his first claim rests on?",
        "options": [
            "An axiom of the method.",
            "A figure from the file.",
            "A question from the room.",
            "A reading of the slides."
        ],
        "answer": 0,
        "why": "\"That claim is an axiom of the method, and everything I say afterwards rests on it.\""
    },
    {
        "kind": "listen",
        "listenIndex": 2,
        "prompt": "In Listening 2, what did the third trial produce?",
        "options": [
            "A counterexample.",
            "A second version.",
            "A longer abstract.",
            "A narrower objection."
        ],
        "answer": 0,
        "why": "\"Until a counterexample turns up, and one turned up in the third trial.\""
    },
    {
        "kind": "listen",
        "listenIndex": 3,
        "prompt": "In Listening 3, what does the editor say a cost must have?",
        "options": [
            "A payer named beside it.",
            "A figure attached to it.",
            "A year spent on it.",
            "A reader who checks it."
        ],
        "answer": 0,
        "why": "\"And name who pays it, because a cost with no payer is a rhetorical gesture.\""
    }
];
