// One grammar point for C2U11: restrictive and limiting clauses.
export const C2U11_GRAMMAR = [
{
        "id": "C2G11",
        "unit": "C2U11",
        "level": "C2",
        "order": 311,
        "guide_before_practice": true,
        "title_ar": "تحديد الحكم لا توسيعه: in that و insofar as",
        "title_en": "Restrictive and limiting clauses: in that and insofar as",
        "rule_ar": "حين تجادل في سبب، تحتاج صيغة تُضيّق الحكم بدل أن توسّعه. فـin that تحدّد الوجه الذي يصحّ فيه الحكم: The two failures are alike in that both began with a date. وinsofar as تحدّد المدى الذي يبلغه الحكم ولا تتجاوزه: Insofar as the delay was ours, we paid for it. وكلتاهما تليها جملة كاملة، ولا تُستعملان مع اسم مجرّد، ولا بمعنى because. والفرق بينهما أن in that تسمّي الوجه، وinsofar as تسمّي الحدّ؛ والأولى تُستعمل مع الحكم العام، والثانية مع الحكم الجزئي.",
        "pattern": "in that + clause / insofar as + clause",
        "pattern_ar": "كلتاهما تليها جملة كاملة: in that تسمّي الوجه، وinsofar as تسمّي المدى",
        "forms":     [
        {
            "label": "in that + جملة: الوجه الذي يصحّ فيه الحكم",
            "example": "The two failures are alike in that both began with a date."
        },
        {
            "label": "insofar as + جملة: المدى الذي يبلغه الحكم",
            "example": "Insofar as the delay was ours, we paid for it."
        },
        {
            "label": "insofar as + جملة في آخر الكلام: تحديد بعد الدعوى",
            "example": "The explanation holds insofar as the machinery was new."
        },
        {
            "label": "in that + جملة بعد نفي: الوجه الذي لا يصحّ فيه",
            "example": "The report is not wrong in that it counts, but in that it stops."
        }
    ],
        "examples":     [
        "The two failures are alike in that both began with a date.",
        "Insofar as the delay was ours, we paid for it.",
        "The explanation holds insofar as the machinery was new.",
        "The report is not wrong in that it counts, but in that it stops."
    ],
        "example": "The two failures are alike in that both began with a date. / Insofar as the delay was ours, we paid for it. / The explanation holds insofar as the machinery was new. / The report is not wrong in that it counts, but in that it stops.",
        "common_mistake_ar": "اسم مجرّد بعد in that|the two failures are alike in that both dates|the two failures are alike in that both began with a date\ninsofar as بمعنى because|insofar as the delay was ours because we paid|insofar as the delay was ours, we paid for it\nحذف الفاعل بعد insofar as|insofar as was ours|insofar as the delay was ours\n",
        "words_used":     [
        "C2U11-1",
        "C2U11-16",
        "C2U11-26"
    ],
        "exercises":     [
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "the two failures are alike in that both began with a date.",
                "the two failures are alike in that both dates.",
                "the two failures are alike in that because both began with a date.",
                "the two failures are alike in that of both began with a date."
            ],
            "answer": 0,
            "why": "In that takes a full clause and names the respect in which the claim holds."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "insofar as the delay was ours because we paid for it.",
                "insofar as was ours, we paid for it.",
                "insofar as the delay was ours, we paid for it.",
                "insofar as the delay, we paid for it."
            ],
            "answer": 2,
            "why": "Insofar as takes a clause with its own subject and verb, and marks how far the claim goes."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "the report is not wrong in that it counts, but in that it stopping.",
                "the report is not wrong in that it counts, but in that it stops.",
                "the report is not wrong in that counts, but in that stops.",
                "the report is not wrong in that of counting, but in that of stopping."
            ],
            "answer": 1,
            "why": "Each in that needs its own subject and finite verb, and the pair contrasts two respects."
        }
    ],
        "quiz_ids":     []
    }
];
