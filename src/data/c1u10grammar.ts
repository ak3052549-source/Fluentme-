// One grammar point for C1U10: participle clauses of reason and result.
export const C1U10_GRAMMAR = [
    {
        "id": "C1G10",
        "unit": "C1U10",
        "level": "C1",
        "order": 10,
        "guide_before_practice": true,
        "title_ar": "شبه الجملة للمرجع والنتيجة",
        "title_en": "Participle clauses of reason and result",
        "rule_ar": "نستخدم شبه الجملة بـ -ing لبيان السبب: Reading the review twice, I found the same error in both tables. ونستخدم Having + التصريف الثالث حين يكون السبب أسبق من النتيجة: Having read the review twice, I agree with the first half of it. ونستخدمها لبيان النتيجة: The figures were checked in June, leaving two errors in the second table. ونستخدم -ed حين يكون فاعل شبه الجملة هو المفعول: Written in March, the rule reached the north in June. والفاعل في شبه الجملة هو فاعل الجملة الرئيسية نفسه، وإلا صار المعنى مضحكًا.",
        "pattern": "-ing or having + past participle for reason, -ing for result, -ed for a passive subject",
        "pattern_ar": "شبه جملة بـ -ing أو having + التصريف الثالث للسبب، وبـ -ing للنتيجة، وبـ -ed حين يكون الفاعل مفعولًا",
        "forms": [
            {
                "label": "السبب بـ -ing",
                "example": "Reading the review twice, I found the same error in both tables."
            },
            {
                "label": "السبب",
                "example": "Having read the review twice, I agree with the first half of it."
            },
            {
                "label": "النتيجة",
                "example": "The figures were checked in June, leaving two errors in the second table."
            },
            {
                "label": "المبني للمجهول",
                "example": "Written in March, the rule reached the north in June."
            }
        ],
        "examples": [
            "Reading the review twice, I found the same error in both tables.",
            "Having read the review twice, I agree with the first half of it.",
            "The figures were checked in June, leaving two errors in the second table.",
            "Written in March, the rule reached the north in June."
        ],
        "example": "Reading the review twice, I found the same error in both tables. / Having read the review twice, I agree with the first half of it. / The figures were checked in June, leaving two errors in the second table. / Written in March, the rule reached the north in June.",
        "common_mistake_ar": "صياغة يختلف فيها فاعل شبه الجملة عن فاعل الجملة الرئيسية|\\nHaving read the review twice, the figures were wrong.\\nصياغة يكون فاعل شبه الجملة فاعل الجملة نفسه|\\nHaving read the review twice, I found the figures were wrong.\\n",
        "words_used": [
            "C1U10-4",
            "C1U10-16"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "having checked the figures twice, she found the same error.",
                    "having checked the figures twice, she find the same error.",
                    "having check the figures twice, she found the same error.",
                    "checked the figures twice, having she found the same error."
                ],
                "answer": 0,
                "why": "Having + participle names the reason, and the main clause keeps its own tense: she found."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the rule was written in March, left two sites out.",
                    "the rule was written in March, leaves two sites out.",
                    "the rule was written in March, leaving two sites out.",
                    "the rule was written in March, leaving two sites out it."
                ],
                "answer": 2,
                "why": "The result is -ing whatever the main clause tense: leaving two sites out."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "writing in June, the guidance reached only one region.",
                    "written in June, the guidance reached only one region.",
                    "written in June, the guidance reach only one region.",
                    "written in June, the guidance was reached only one region."
                ],
                "answer": 1,
                "why": "The guidance was written, so the clause is passive: written in June."
            }
        ]
    }
];
