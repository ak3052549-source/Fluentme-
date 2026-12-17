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
                    "having read the review twice, i agree with the first half of it.",
                    "having read the review twice, the first half of it is right.",
                    "having read the review twice, it agrees with the first half.",
                    "having read the review twice, the first half agreed with me."
                ],
                "answer": 0,
                "why": "The subject of the participle clause is the subject of the sentence: I read it, and I agree."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the figures were checked in June, leaving two errors in the second table.",
                    "the figures were checked in June, left two errors in the second table.",
                    "the figures were checked in June, leave two errors in the second table.",
                    "the figures were checked in June, having left two errors in the second table."
                ],
                "answer": 0,
                "why": "A result is expressed with -ing: leaving two errors."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "written in March, the rule reached the north in June.",
                    "writing in March, the rule reached the north in June.",
                    "written in March, the north reached the rule in June.",
                    "wrote in March, the rule reached the north in June."
                ],
                "answer": 0,
                "why": "The rule was written, so the clause is passive: written in March."
            }
        ]
    }
];
