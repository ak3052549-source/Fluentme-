// The 13-item unit exam for B2U15: 6 vocabulary, 2 grammar, 2 pattern, 3 listening.
// Every vocabulary item asks the sense its own card teaches.
export const B2U15_EXAM = [
    {
        "kind": "word",
        "en": true,
        "prompt": "The motor is the only ___ we do not make ourselves.",
        "options": [
            "component",
            "standard",
            "trial",
            "model"
        ],
        "answer": 0,
        "why": "A component is one part of a larger device, and this is the one part the firm does not make."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Engineers found a ___ that appears in every unit, because it is in the drawing.",
        "options": [
            "bolt",
            "flaw",
            "cable",
            "seal"
        ],
        "answer": 1,
        "why": "A flaw is a fault in the design itself, which is why it is in every unit that comes off that drawing."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "There is a ___ in the frame that should be straight.",
        "options": [
            "pump",
            "gear",
            "twist",
            "seal"
        ],
        "answer": 2,
        "why": "A twist is a turn that should not be there, and here it is in the frame."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "___ the screws until the bracket stops moving, then stop.",
        "options": [
            "Tighten",
            "Modify",
            "Cast",
            "Upgrade"
        ],
        "answer": 0,
        "why": "To tighten is to turn until firm, and the bracket stopping is the sign that it is."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Replace the ___ if water gets past the lid.",
        "options": [
            "seal",
            "engine",
            "motor",
            "hammer"
        ],
        "answer": 0,
        "why": "The seal is the part that stops water getting past the lid."
    },
    {
        "kind": "word",
        "en": true,
        "prompt": "Read the ___ before you press anything: the buttons are not obvious.",
        "options": [
            "manual",
            "instruction",
            "standard",
            "model"
        ],
        "answer": 0,
        "why": "The manual is the book that explains the device, and the buttons are not obvious without it."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "Which sentence means that somebody else replaced the seal for us?",
        "options": [
            "We had the seal replaced before the trial.",
            "We had replaced the seal before the trial.",
            "We had the seal replace before the trial.",
            "We were had the seal replaced before the trial."
        ],
        "answer": 0,
        "why": "Have + object + past participle puts the work on someone else."
    },
    {
        "kind": "grammar",
        "en": true,
        "prompt": "“I got the bracket tightened at the workshop.” What does this mean?",
        "options": [
            "I tightened the bracket myself at the workshop, without help.",
            "The bracket was tightened by nobody, and the workshop closed.",
            "Somebody at the workshop tightened the bracket for me.",
            "The bracket was never tightened, and the workshop did not see it."
        ],
        "answer": 2,
        "why": "Get + object + past participle, with the doer left unstated."
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "A second seal should ___ from the start, so the failure cannot happen again.",
        "options": [
            "be built in",
            "be built in to",
            "build in",
            "be building in"
        ],
        "answer": 0,
        "why": "Build in takes the thing you include directly, and the passive keeps the seal as the subject.",
        "target": "build in"
    },
    {
        "kind": "pattern",
        "en": true,
        "prompt": "The shelf carries the load without breaking. Which sentence says this?",
        "options": [
            "The shelf holds up under the weight of the files.",
            "The frame holds up the bench.",
            "The frame holds the bench up on.",
            "The frame holds up to the bench in the end for the whole week."
        ],
        "answer": 0,
        "why": "Hold up takes no object when it means stay strong; with an object it means delay.",
        "target": "hold up"
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 1, why does the lid come off?",
        "options": [
            "The glue is old and it gives way in the heat.",
            "The weight of the full box pulls it.",
            "The bolts are too long and they lift the lid.",
            "The rubber strip is missing from the rim."
        ],
        "answer": 1,
        "why": "\"It comes off when the box is full. The weight pulls the lid.\"",
        "listenIndex": 1
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 2, what does the inspector require before the next unit goes out?",
        "options": [
            "A corrected manual before the next unit.",
            "A new mould before the next unit ships.",
            "A second seal fitted on every unit.",
            "A week of tests on the motor first."
        ],
        "answer": 0,
        "why": "\"Then write it in the manual before the next unit goes out.\"",
        "listenIndex": 2
    },
    {
        "kind": "listen",
        "en": true,
        "prompt": "In Listening 3, why does the man accept the steel gear?",
        "options": [
            "A returned unit costs more than the gear does.",
            "The buyer asked for steel on the second order.",
            "Steel is lighter and the motor works less hard.",
            "The plastic gear is out of stock until March."
        ],
        "answer": 0,
        "why": "\"And a unit that comes back costs us eighty. Two of them and we lose.\"",
        "listenIndex": 3
    }
];
