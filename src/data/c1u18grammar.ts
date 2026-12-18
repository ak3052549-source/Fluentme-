// One grammar point for C1U18: the future perfect continuous.
export const C1U18_GRAMMAR = [
    {
        "id": "C1G18",
        "unit": "C1U18",
        "level": "C1",
        "order": 18,
        "guide_before_practice": true,
        "title_ar": "المستقبل التام المستمر",
        "title_en": "The future perfect continuous",
        "rule_ar": "نستعمل will have been + -ing حين ننظر إلى وقت في المستقبل ونقول كم استمرّ فعل حتى ذلك الوقت: By December we will have been running one system for six months. ونستعمل will have + التصريف الثالث حين ننظر إلى نتيجة مكتملة: By December the move will have been completed. والفرق أن الأول يقيس مدة والثاني يقيس اكتمالًا، والخطأ الشائع أن تُستعمل for مع الصيغة الثانية.",
        "pattern": "will have been + -ing (duration) against will have + past participle (completion)",
        "pattern_ar": "will have been + -ing للمدة، وwill have + التصريف الثالث للاكتمال",
        "forms": [
            {
                "label": "مدة حتى وقت مستقبلي",
                "example": "By December we will have been running one system for six months."
            },
            {
                "label": "اكتمال بحلول وقت مستقبلي",
                "example": "By December the move will have been completed."
            },
            {
                "label": "مدة في سؤال",
                "example": "How long will the second desk have been running by then?"
            }
        ],
        "examples": [
            "By December we will have been running one system for six months.",
            "By December the move will have been completed.",
            "How long will the second desk have been running by then?"
        ],
        "example": "By December we will have been running one system for six months. / By December the move will have been completed. / How long will the second desk have been running by then?",
        "common_mistake_ar": "will have + التصريف الثالث مع for للمدة|\\nBy June we will have completed the move for four months.\\nصياغة صحيحة|\\nBy June we will have been completing the move for four months.\\n",
        "words_used": [
            "C1U18-2"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "by March the two desks will have been sharing one file for a year.",
                    "by March the two desks will have shared one file for a year been.",
                    "by March the two desks will have been share one file for a year.",
                    "by March the two desks will been sharing one file for a year."
                ],
                "answer": 0,
                "why": "A duration up to a future point takes will have been + -ing."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "by July the second office will have closed.",
                    "by July the second office will have been closing.",
                    "by July the second office will has closed.",
                    "by July the second office will have close."
                ],
                "answer": 0,
                "why": "A completed result takes will have + past participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "how long will the new team have been working by June?",
                    "how long will the new team have worked by June been?",
                    "how long will the new team have been work by June?",
                    "how long the new team will have been working by June?"
                ],
                "answer": 0,
                "why": "The question takes will have been + -ing and keeps the subject before will."
            }
        ]
    }
];
