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
                    "the second form must have been printed before June.",
                    "the second form must have printed before June.",
                    "the second form must had been printed before June.",
                    "the second form must have being printed before June."
                ],
                "answer": 0,
                "why": "Deduction about a past passive needs must have been + participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the note can't have reach the second office in time.",
                    "the note can't has reached the second office in time.",
                    "the note can't have reached the second office in time.",
                    "the note can't have been reached the second office in time."
                ],
                "answer": 2,
                "why": "Can't have + participle says the thing did not happen: can't have reached."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "they needn't have book two rooms.",
                    "they needn't have booked two rooms.",
                    "they needn't booked two rooms.",
                    "they needn't have been booked two rooms."
                ],
                "answer": 1,
                "why": "Needn't have + participle says it was done and did not need to be: needn't have booked."
            }
        ]
    }
];
