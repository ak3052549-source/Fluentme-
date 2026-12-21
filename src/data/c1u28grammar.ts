// One grammar point for C1U28: the get-passive.
export const C1U28_GRAMMAR = [
    {
        "id": "C1G28",
        "unit": "C1U28",
        "level": "C1",
        "order": 28,
        "guide_before_practice": true,
        "title_ar": "المبني للمجهول بـ get",
        "title_en": "The get-passive",
        "rule_ar": "نستعمل get + الاسم المفعول بدل be + الاسم المفعول حين يحدث الشيء لنا أو بنا، لا حين نفعلها: The village got evacuated at midnight. وThree streets got flooded twice. والفرق أن get تقول إن شيئًا جرى للفاعل نفسه، وغالبًا جرى عليه لا له: The village got evacuated أي أُخرج أهله، وThe roof got blown off أي ذهب السقف. وbe محايدة تصف ما وقع بلا أثر شخصي. ولهذا تنتمي get إلى الكلام والحكايات، وbe إلى التقرير الرسمي.",
        "pattern": "get + past participle (got evacuated, got rebuilt, got flooded)",
        "pattern_ar": "get + الاسم المفعول",
        "forms": [
            {
                "label": "ما جرى للناس",
                "example": "The village got evacuated at midnight."
            },
            {
                "label": "ما جرى للمكان",
                "example": "Three streets got flooded twice that winter."
            },
            {
                "label": "ما جرى في الماضي",
                "example": "The bridge got rebuilt, and it cost more the second time."
            },
            {
                "label": "في الحاضر",
                "example": "The files get checked every Friday, and nobody minds."
            }
        ],
        "examples": [
            "The village got evacuated at midnight.",
            "Three streets got flooded twice that winter.",
            "The bridge got rebuilt, and it cost more the second time.",
            "The files get checked every Friday, and nobody minds."
        ],
        "example": "The village got evacuated at midnight. / Three streets got flooded twice that winter. / The bridge got rebuilt, and it cost more the second time. / The files get checked every Friday, and nobody minds.",
        "common_mistake_ar": "المبني للمجهول بـ get في التقرير الرسمي|\\nThe losses got estimated at two million.\\nصياغة أنسب|\\nThe losses were estimated at two million.\\n",
        "words_used": [
            "C1U28-1"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the school got closed for three weeks.",
                    "the school got close for three weeks.",
                    "the school got closing for three weeks.",
                    "the school got shut for three weeks."
                ],
                "answer": 0,
                "why": "Get takes a past participle, and closed is the participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "two families got move to the same street.",
                    "two families got moving to the same street.",
                    "two families got moved to the same street.",
                    "two families got to moved to the same street."
                ],
                "answer": 2,
                "why": "The get-passive is get plus the past participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the water got test before anyone drank it.",
                    "the water got tested before anyone drank it.",
                    "the water got testing before anyone drank it.",
                    "the water got to test before anyone drank it."
                ],
                "answer": 1,
                "why": "Tested is the past participle the get-passive needs."
            }
        ]
    }
];
