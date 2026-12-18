// One grammar point for C1U31: reported speech with backshift and deixis.
export const C1U31_GRAMMAR = [
    {
        "id": "C1G31",
        "unit": "C1U31",
        "level": "C1",
        "order": 31,
        "guide_before_practice": true,
        "title_ar": "الكلام المنقول مع ردّ الأزمنة",
        "title_en": "Reported speech with backshift and deixis",
        "rule_ar": "حين ننقل كلامًا قاله أحدهم في الماضي، نرجع الفعل خطوة إلى الوراء: المضارع يصير ماضيًا، والمستقبل يصير would، والمضارع المستمر يصير ماضيًا مستمرًا. وتتغير كلمات الزمان والمكان معه: today تصير that day، وtomorrow تصير the next day، وhere تصير there، وthis تصير that. ولا نرجع الفعل إن كان ما قيل ما زال صحيحًا.",
        "pattern": "said (that) + one tense back / time and place words shift (today → that day, here → there)",
        "pattern_ar": "said + فعل مُرجَع خطوة، مع تغيير كلمات الزمان والمكان",
        "forms": [
            {
                "label": "إرجاع المستقبل",
                "example": "She said she would test it again."
            },
            {
                "label": "إرجاع المضارع المستمر",
                "example": "He said he was running the second sample."
            },
            {
                "label": "تغيير الزمان",
                "example": "They said the results would arrive the next day."
            },
            {
                "label": "بلا إرجاع لأن الأمر ما زال صحيحًا",
                "example": "She said the sample is still frozen."
            }
        ],
        "examples": [
            "She said she would test it again.",
            "He said he was running the second sample.",
            "They said the results would arrive the next day.",
            "She said the sample is still frozen."
        ],
        "example": "She said she would test it again. / He said he was running the second sample. / They said the results would arrive the next day. / She said the sample is still frozen.",
        "common_mistake_ar": "بلا إرجاع مع said في الماضي|\\nShe said she will test it again.\\nصياغة صحيحة|\\nShe said she would test it again.\\n",
        "words_used": [
            "C1U31-2"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "he said the machine had failed twice that week.",
                    "he said the machine has failed twice that week.",
                    "he said the machine failed twice this week.",
                    "he said the machine had failed twice this week."
                ],
                "answer": 0,
                "why": "Said in the past takes one tense back, and this week becomes that week."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "they said they were sending the slides the next morning.",
                    "they said they are sending the slides the next morning.",
                    "they said they were sending the slides tomorrow morning.",
                    "they said they send the slides the next morning."
                ],
                "answer": 0,
                "why": "Were sending is one step back, and tomorrow becomes the next day."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "she said the freezer was still working, which it is.",
                    "she said the freezer is still working, which it was.",
                    "she said the freezer has been still working.",
                    "she said the freezer would still working."
                ],
                "answer": 0,
                "why": "A report in the past takes was, and the comment on it stays in the present."
            }
        ]
    }
];
