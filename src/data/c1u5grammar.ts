// One grammar point for C1U5: conditional inversion (Had we known ...).
export const C1U5_GRAMMAR = [
    {
        "id": "C1G5",
        "unit": "C1U5",
        "level": "C1",
        "order": 5,
        "guide_before_practice": true,
        "title_ar": "الشرط بالقلب: Had we known",
        "title_en": "Conditional inversion",
        "rule_ar": "نستخدم Had + الفاعل + التصريف الثالث بدل if + had، بلا if وبلا did: Had we known the payment was late, the order would have been different. والقلب هو ما يجعل الجملة رسمية، وهو شائع في التقارير والاجتماعات. وفي المضارع نستعمل Should + الفاعل + الفعل المجرّد.",
        "pattern": "Had + subject + past participle, subject + would have + past participle",
        "pattern_ar": "Had + الفاعل + التصريف الثالث، ثم would have + التصريف الثالث",
        "forms": [
            {
                "label": "الشرط الثالث المقلوب",
                "example": "Had we known the payment was late, the order would have been different."
            },
            {
                "label": "بالنفي",
                "example": "Had we not signed in June, the surplus would still be ours."
            },
            {
                "label": "في المضارع مع should",
                "example": "Should the payment arrive late, the review starts at once."
            }
        ],
        "examples": [
            "Had we known the payment was late, the order would have been different.",
            "Had we not signed in June, the surplus would still be ours.",
            "Should the payment arrive late, the review starts at once."
        ],
        "example": "Had we known the payment was late, the order would have been different. / Had we not signed in June, the surplus would still be ours. / Should the payment arrive late, the review starts at once.",
        "common_mistake_ar": "الخطأ|\nIf had we known the payment was late, the order would have been different.\nالصواب|\nHad we known the payment was late, the order would have been different.\n",
        "words_used": [
            "C1U5-3"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "had the board known the cost, it would have waited.",
                    "had the board knew the cost, it would have waited.",
                    "if had the board known the cost, it would have waited.",
                    "had the board known the cost, it would waited."
                ],
                "answer": 0,
                "why": "Had replaces if, takes the participle, and the result keeps would have + participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "should the review reopens, the date moves again.",
                    "if should the review reopen, the date moves again.",
                    "should the review reopen, the date moves again.",
                    "should the review reopen, the date move again."
                ],
                "answer": 2,
                "why": "Should + subject + bare verb replaces if the review reopens, and the main clause stays as it is."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "had not we printed the figure, the correction would not exist.",
                    "had we not printed the figure, the correction would not exist.",
                    "had we not print the figure, the correction would not exist.",
                    "had we not printed the figure, the correction would not existed."
                ],
                "answer": 1,
                "why": "Not follows the subject, the verb stays a participle, and the result takes the bare verb after would not."
            }
        ]
    }
];
