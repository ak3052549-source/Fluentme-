// One grammar point for C1U13: ellipsis and substitution.
export const C1U13_GRAMMAR = [
    {
        "id": "C1G13",
        "unit": "C1U13",
        "level": "C1",
        "order": 13,
        "guide_before_practice": true,
        "title_ar": "الحذف والنيابة: so do I، و not، و one",
        "title_en": "Ellipsis and substitution",
        "rule_ar": "نحذف ما تكرّر بدل أن نعيده: The first section is long and the second is not (أي not long). ونستخدم so + الفعل المساعد + الفاعل للاتفاق، والفعل المساعد يأخذ زمن الفعل الأول نفسه: The second report says so, and so does the first (مضارع)، و The first report said so, and so did the second (ماضٍ). ونستخدم one بدل الاسم المكرّر حين يأتي الاسم برابطه: The long summary is the one the panel will read، فـ one اسم قائم بذاته يأخذ جملته الصلة. والحذف لا يغيّر المعنى، وإنما يمنع التكرار.",
        "pattern": "so + auxiliary + subject; not for a negative clause; one for a repeated noun",
        "pattern_ar": "so + الفعل المساعد + الفاعل، و not للنفي، و one بدل الاسم المكرّر",
        "forms": [
            {
                "label": "الاتفاق بـ so",
                "example": "The second report says so, and so does the first."
            },
            {
                "label": "الحذف بـ not",
                "example": "The first section is long and the second is not."
            },
            {
                "label": "النيابة بـ one",
                "example": "The long summary is the one I would keep."
            }
        ],
        "examples": [
            "The second report says so, and so does the first.",
            "The first section is long and the second is not.",
            "The long summary is the one I would keep."
        ],
        "example": "The second report says so, and so does the first. / The first section is long and the second is not. / The long summary is the one I would keep.",
        "common_mistake_ar": "إعادة الفعل كاملًا بعد so|\\nThe second report says so, and so says the first.\\nصياغة صحيحة|\\nThe second report says so, and so does the first.\\n",
        "words_used": [
            "C1U13-1"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the first draft is clear and the second is not.",
                    "the first draft is clear and the second is not clear it.",
                    "the first draft is clear and the second does not.",
                    "the first draft is clear and the second not is."
                ],
                "answer": 0,
                "why": "Not stands for the whole adjective: the second is not."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the editor keeps one page and so keeps the analyst.",
                    "the editor keeps one page and so the analyst does keeps.",
                    "the editor keeps one page and so does the analyst.",
                    "the editor keeps one page and so does the analyst keeps."
                ],
                "answer": 2,
                "why": "So takes the auxiliary before the subject, and the auxiliary carries the first verb's tense: keeps is present, so does the analyst."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the short version is the one that the panel will read it.",
                    "the short version is the one the panel will read.",
                    "the short version is one the panel will read the one.",
                    "the short version is the one which panel will read."
                ],
                "answer": 1,
                "why": "One is not a substitute for a noun here; it is the head of its own relative clause, so the clause follows it without a second pronoun: the one the panel will read."
            }
        ]
    }
];
