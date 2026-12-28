// One grammar point for C1U2: hedging with modal + adverb (might well, could arguably).
export const C1U2_GRAMMAR = [
    {
        "id": "C1G2",
        "unit": "C1U2",
        "level": "C1",
        "order": 2,
        "guide_before_practice": true,
        "title_ar": "might well و could arguably: التحفّظ",
        "title_en": "might well / could arguably",
        "rule_ar": "نستخدم might well حين يكون الاحتمال قويًا لكنه ليس يقينًا، وcould arguably حين نقدّم حكمًا يمكن الدفاع عنه. كلاهما يخفّف الحكم حتى لا يبدو ادّعاءً، وهذا هو التحفّظ المهني: تقول ما تعتقده وتترك للطرف الآخر مساحة.",
        "pattern": "modal + adverb + verb",
        "pattern_ar": "فعل مساعد + ظرف + فعل",
        "forms": [
            {
                "label": "احتمال قوي",
                "example": "The delay might well cost us the March launch."
            },
            {
                "label": "حكم يمكن الدفاع عنه",
                "example": "That is arguably the strongest objection in the file."
            },
            {
                "label": "التحفّظ مع could",
                "example": "A smaller launch could arguably save the date."
            }
        ],
        "examples": [
            "The delay might well cost us the March launch.",
            "That is arguably the strongest objection in the file.",
            "A smaller launch could arguably save the date."
        ],
        "example": "The delay might well cost us the March launch. / That is arguably the strongest objection in the file. / A smaller launch could arguably save the date.",
        "common_mistake_ar": "الخطأ|\nThe delay might costs us the March launch.\nالصواب|\nThe delay might well cost us the March launch.\n",
        "words_used": [
            "C1U2-15"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "The second reading might well change the verdict.",
                    "The second reading might well changes the verdict.",
                    "The second reading might changes well the verdict.",
                    "The second reading well might change the verdict."
                ],
                "answer": 0,
                "why": "The adverb sits between the modal and the bare verb: might well change."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "A shorter report could arguably is clearer.",
                    "A shorter report could arguably been clearer.",
                    "A shorter report could arguably be clearer.",
                    "A shorter report arguably could to be clearer."
                ],
                "answer": 2,
                "why": "Could takes the bare verb, and arguably sits after it: could arguably be."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "The panel might well accepts the second option.",
                    "The panel might well accept the second option.",
                    "The panel might accepts well the second option.",
                    "The panel well might accepts the second option."
                ],
                "answer": 1,
                "why": "Might takes the bare verb and the adverb follows it: might well accept."
            }
        ]
    }
];
