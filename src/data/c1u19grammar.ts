// One grammar point for C1U19: should + inversion.
export const C1U19_GRAMMAR = [
    {
        "id": "C1G19",
        "unit": "C1U19",
        "level": "C1",
        "order": 19,
        "guide_before_practice": true,
        "title_ar": "Should + القلب في الشرط الرسمي",
        "title_en": "Should + inversion in a formal condition",
        "rule_ar": "في الكتابة الرسمية نستعمل Should + الفاعل + المصدر بدل if، ونحذف if: Should the board need more time, the rule stands. وهذا أسلوب أرقى من if في القرارات والرسائل. ونستعمل Had + الفاعل + التصريف الثالث للماضي: Had we known in March, the rule would have been different. والقلب لا يجوز مع النفي الكامل، فيبقى if: If the board does not need more time, the rule stands.",
        "pattern": "Should + subject + infinitive (formal condition, no if)",
        "pattern_ar": "Should + الفاعل + المصدر بدل if",
        "forms": [
            {
                "label": "شرط محتمل بصيغة رسمية",
                "example": "Should the board need more time, the rule stands."
            },
            {
                "label": "شرط ماضٍ لم يتحقّق",
                "example": "Had we known in March, the rule would have been different."
            },
            {
                "label": "شرط منفٍ يبقى بـ if",
                "example": "If the board does not need more time, the rule stands."
            }
        ],
        "examples": [
            "Should the board need more time, the rule stands.",
            "Had we known in March, the rule would have been different.",
            "If the board does not need more time, the rule stands."
        ],
        "example": "Should the board need more time, the rule stands. / Had we known in March, the rule would have been different. / If the board does not need more time, the rule stands.",
        "common_mistake_ar": "if مع القلب|\\nIf should the board need more time, the rule stands.\\nصياغة صحيحة|\\nShould the board need more time, the rule stands.\\n",
        "words_used": [
            "C1U19-15"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "should the second audit find the same fault, the rule will be reviewed.",
                    "if should the second audit find the same fault, the rule will be reviewed.",
                    "should the second audit finds the same fault, the rule will be reviewed.",
                    "should find the second audit the same fault, the rule will be reviewed."
                ],
                "answer": 0,
                "why": "Should + subject + infinitive replaces if and keeps the bare infinitive."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "had the board met in March, the rule would have been different.",
                    "had the board met in March, the rule would been different.",
                    "if had the board met in March, the rule would have been different.",
                    "had met the board in March, the rule would have been different."
                ],
                "answer": 0,
                "why": "Had + subject + past participle is the third conditional without if."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "if the second office does not need more time, the rule stands.",
                    "if the second office does not need more time, does the rule stand.",
                    "should the second office does not need more time, the rule stands.",
                    "if does not the second office need more time, the rule stands."
                ],
                "answer": 0,
                "why": "A full negative keeps if; inversion is for the positive form."
            }
        ]
    }
];
