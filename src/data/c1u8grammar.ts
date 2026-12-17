// One grammar point for C1U8: past modals of deduction.
export const C1U8_GRAMMAR = [
    {
        "id": "C1G8",
        "unit": "C1U8",
        "level": "C1",
        "order": 8,
        "guide_before_practice": true,
        "title_ar": "استنتاج الماضي: must have و can't have و needn't have",
        "title_en": "Past modals of deduction",
        "rule_ar": "نستخدم must have + التصريف الثالث حين نستنتج أن شيئًا حدث: The rule must have been written before the second office opened. ونستخدم can't have + التصريف الثالث حين نستنتج أنه لم يحدث: The guidance can't have reached the north in time. ونستخدم needn't have + التصريف الثالث حين حدث شيء لم يكن ضروريًا: They needn't have printed two million forms. والفرق بين must have و should have أن الأول استنتاج، والثاني قد يكون لومًا وقد يكون توقّعًا.",
        "pattern": "must have / can't have / needn't have + past participle",
        "pattern_ar": "must have و can't have و needn't have + التصريف الثالث",
        "forms": [
            {
                "label": "استنتاج أنه حدث",
                "example": "The rule must have been written before the second office opened."
            },
            {
                "label": "استنتاج أنه لم يحدث",
                "example": "The guidance can't have reached the north in time."
            },
            {
                "label": "حدث بلا ضرورة",
                "example": "They needn't have printed two million forms."
            }
        ],
        "examples": [
            "The rule must have been written before the second office opened.",
            "The guidance can't have reached the north in time.",
            "They needn't have printed two million forms."
        ],
        "example": "The rule must have been written before the second office opened. / The guidance can't have reached the north in time. / They needn't have printed two million forms.",
        "common_mistake_ar": "الخطأ|\nThe rule must have wrote before the second office opened.\nالصواب|\nThe rule must have been written before the second office opened.\n",
        "words_used": [
            "C1U8-1",
            "C1U8-9"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the rule must have been written before the second office opened.",
                    "the rule must have wrote before the second office opened.",
                    "the rule must been written before the second office opened.",
                    "the rule must have be written before the second office opened."
                ],
                "answer": 0,
                "why": "must have takes the past participle: must have been written."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the guidance can't have reached the north in time.",
                    "the guidance can't have reach the north in time.",
                    "the guidance can't has reached the north in time.",
                    "the guidance can't reached the north in time."
                ],
                "answer": 0,
                "why": "can't have takes the past participle: can't have reached."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "they needn't have printed two million forms.",
                    "they needn't have print two million forms.",
                    "they needn't printed two million forms.",
                    "they didn't need have printed two million forms."
                ],
                "answer": 0,
                "why": "needn't have takes the past participle, and the sentence says the printing happened."
            }
        ]
    }
];
