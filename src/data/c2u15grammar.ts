// One grammar point for C2U15: reported speech without backshift.
export const C2U15_GRAMMAR = [
    {
        "id": "C2G15",
        "unit": "C2U15",
        "level": "C2",
        "order": 315,
        "guide_before_practice": true,
        "title_ar": "النقل بلا رجوع: حين تبقى الحقيقة صحيحة",
        "title_en": "Reported speech without backshift for standing truths",
        "rule_ar": "حين تنقل كلامًا قيل قبل سنة، والفعل فيه ما زال صحيحًا الآن، لا تُرجع الفعل إلى الماضي. فـ«The road is closed» تُنقل: He said the road is closed، لا was closed، لأن الطريق ما زال مغلقًا. والرجوع إلى الماضي يبقى حين كان الكلام صحيحًا وقت قيل فقط. وفي الحقائق الثابتة والمواعيد والقوانين تُترك الأزمنة كما هي، وكذلك المضارع التام إذا كان الأثر باقيًا. والضمائر تتغيّر بحسب المتكلم، والظروف الزمنية تُزحزح إلا إذا كان الوقت ما زال يعني الشيء نفسه.",
        "pattern": "said + clause with the tense kept, when the truth still stands",
        "pattern_ar": "فعل النقل + جملة يبقى زمنها إن كانت الحقيقة قائمة",
        "forms": [
            {
                "label": "حقيقة ثابتة: المضارع يبقى",
                "example": "He said the road is closed, and it still is."
            },
            {
                "label": "قانون أو موعد: لا رجوع",
                "example": "She said the hearing starts at nine on Monday."
            },
            {
                "label": "مضارع تام بقي أثره",
                "example": "He said he has not signed it, and he still has not."
            },
            {
                "label": "كلام كان صحيحًا وقتها فقط: يرجع إلى الماضي",
                "example": "She said the levy was collected, and it was, in March."
            }
        ],
        "examples": [
            "He said the road is closed, and it still is.",
            "She said the hearing starts at nine on Monday.",
            "He said he has not signed it, and he still has not.",
            "She said the levy was collected, and it was, in March."
        ],
        "example": "He said the road is closed, and it still is. / She said the hearing starts at nine on Monday. / He said he has not signed it, and he still has not. / She said the levy was collected, and it was, in March.",
        "common_mistake_ar": "رجوع المضارع في حقيقة قائمة|he said the road was closed, and it still is|he said the road is closed, and it still is\nترك الماضي بلا رجوع حين انتهى الحكم|she said the levy is collected in March|she said the levy was collected in March\nتغيير الظرف مع بقاء معناه|he said the hearing starts at nine tomorrow, on Monday|he said the hearing starts at nine on Monday\n",
        "words_used": [
            "C2U15-1",
            "C2U15-20",
            "C2U15-15"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "he said the road is closed, and it still is.",
                    "he said the road was closed, and it still is.",
                    "he said the road is closed, and it still was.",
                    "he said that the road is closed it."
                ],
                "answer": 0,
                "why": "A truth that still stands keeps its present tense after said."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "she said the levy is collected in march, and it was.",
                    "she said the levy was collected in march, and it is.",
                    "she said the levy was collected in march, and it was.",
                    "she said the levy collected in march."
                ],
                "answer": 2,
                "why": "A statement true only at the time keeps the past tense."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "he said he had not signed it, and he still has not.",
                    "he said he has not signed it, and he still has not.",
                    "he said he has not signed it, and he still had not.",
                    "he said he not signed it, and he still has not."
                ],
                "answer": 1,
                "why": "A present perfect whose result still stands is not pushed back."
            }
        ],
        "quiz_ids": []
    }
];
