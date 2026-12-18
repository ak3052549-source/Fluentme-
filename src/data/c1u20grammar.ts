// One grammar point for C1U20: past obligation and regret.
export const C1U20_GRAMMAR = [
    {
        "id": "C1G20",
        "unit": "C1U20",
        "level": "C1",
        "order": 20,
        "guide_before_practice": true,
        "title_ar": "الالتزام والتحسّر في الماضي",
        "title_en": "Past obligation and regret",
        "rule_ar": "نستعمل should have + التصريف الثالث حين نقول إن شيئًا كان ينبغي أن يحدث ولم يحدث: We should have tested the second district in March. ونستعمل were to have + التصريف الثالث حين كان مقرّرًا أن يحدث شيء ثم لم يحدث: The second clinic was to have opened in May. والفرق أن should have يحمل حكمًا أخلاقيًا، وwere to have يحمل خطة لم تتم في وقتها. وللنفي: should not have + التصريف الثالث حين وقع ما لم يكن ينبغي.",
        "pattern": "should have + past participle (regret) against were to have + past participle (a plan that did not happen)",
        "pattern_ar": "should have + التصريف الثالث للتحسّر، وwere to have + التصريف الثالث لخطة لم تتم",
        "forms": [
            {
                "label": "ما كان ينبغي فعله",
                "example": "We should have tested the second district in March."
            },
            {
                "label": "خطة لم تتم في وقتها",
                "example": "The second clinic was to have opened in May."
            },
            {
                "label": "ما وقع ولم يكن ينبغي",
                "example": "The board should not have promised a date it did not have."
            }
        ],
        "examples": [
            "We should have tested the second district in March.",
            "The second clinic was to have opened in May.",
            "The board should not have promised a date it did not have."
        ],
        "example": "We should have tested the second district in March. / The second clinic was to have opened in May. / The board should not have promised a date it did not have.",
        "common_mistake_ar": "should of بدل should have|\\nWe should of tested the second district in March.\\nصياغة صحيحة|\\nWe should have tested the second district in March.\\n",
        "words_used": [
            "C1U20-33"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the ward should have been closed a week earlier.",
                    "the ward should have being closed a week earlier.",
                    "the ward should of been closed a week earlier.",
                    "the ward should been closed a week earlier."
                ],
                "answer": 0,
                "why": "Regret about the past takes should have + past participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the ward was to have opened in April.",
                    "the ward was to have open in April.",
                    "the ward was to opened in April.",
                    "the ward was to have been opening in April."
                ],
                "answer": 0,
                "why": "A plan that did not happen takes was to have + past participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "nobody should have promised a date before the trial ended.",
                    "nobody should promised a date before the trial ended.",
                    "nobody should have promise a date before the trial ended.",
                    "nobody should of promise a date before the trial ended."
                ],
                "answer": 0,
                "why": "A negative subject keeps should have + past participle."
            }
        ]
    }
];
