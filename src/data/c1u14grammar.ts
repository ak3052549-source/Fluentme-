// One grammar point for C1U14: approximation and rounding.
export const C1U14_GRAMMAR = [
    {
        "id": "C1G14",
        "unit": "C1U14",
        "level": "C1",
        "order": 14,
        "guide_before_practice": true,
        "title_ar": "التقريب: in the order of و roughly و some",
        "title_en": "Approximation and rounding",
        "rule_ar": "نقرّب حين لا نحتاج الرقم الدقيق أو لا نملكه. in the order of + رقم للتقريب الكبير: The cost was in the order of two million. و roughly ظرف يأتي قبل الكمية: roughly forty per cent. و some قبل الرقم للتقريب نفسه: some two hundred people. والتقريب لا يجوز أن يخفي فرقًا هو صلب الخبر.",
        "pattern": "in the order of + number; roughly + number; some + number",
        "pattern_ar": "in the order of + رقم، و roughly + رقم، و some + رقم",
        "forms": [
            {
                "label": "التقريب الكبير",
                "example": "The cost was in the order of two million."
            },
            {
                "label": "التقريب بـ roughly",
                "example": "Roughly forty per cent of the sample answered."
            },
            {
                "label": "التقريب بـ some",
                "example": "Some two hundred people were interviewed."
            }
        ],
        "examples": [
            "The cost was in the order of two million.",
            "Roughly forty per cent of the sample answered.",
            "Some two hundred people were interviewed."
        ],
        "example": "The cost was in the order of two million. / Roughly forty per cent of the sample answered. / Some two hundred people were interviewed.",
        "common_mistake_ar": "استعمال of بعد roughly مع الرقم|\\nRoughly of forty per cent answered.\\nصياغة صحيحة|\\nRoughly forty per cent answered.\\n",
        "words_used": [
            "C1U14-1"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the repair came in the order of nine thousand.",
                    "the repair came in the order of nine thousands.",
                    "the repair came in order of nine thousand.",
                    "the repair came in the order nine thousand."
                ],
                "answer": 0,
                "why": "The phrase is in the order of + number, with the article."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "roughly of a third the sample replied.",
                    "roughly a third of sample replied the.",
                    "roughly a third of the sample replied.",
                    "a third roughly of the sample replied."
                ],
                "answer": 2,
                "why": "Roughly stands before the quantity and takes no of of its own."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "some of forty people attended the second session.",
                    "some forty people attended the second session.",
                    "some forty of people attended the second session.",
                    "forty some people attended the second session."
                ],
                "answer": 1,
                "why": "Some comes before the number and takes no of."
            }
        ]
    }
];
