// One grammar point for C1U26: is to be + past participle.
export const C1U26_GRAMMAR = [
    {
        "id": "C1G26",
        "unit": "C1U26",
        "level": "C1",
        "order": 26,
        "guide_before_practice": true,
        "title_ar": "is to be + اسم مفعول",
        "title_en": "is to be + past participle",
        "rule_ar": "نستعمل is to be + الاسم المفعول في القواعد والعقود لنقول ما يجب أن يحدث بفعل مجهول الفاعل: The notice is to be sent within ten days. أي يجب إرسال الإشعار، ولا يهم من يرسله. ويأتي was to be للماضي، وare to be للجمع، وis not to be للمنع. والفرق بينه وبين must أن must أقوى وأكثر مباشرة، وهذه الصيغة أهدأ وأشبه بقاعدة مكتوبة، ولهذا تُستعمل في العقود حين لا يريد أحد الطرفين أن يبدو هو المسؤول.",
        "pattern": "is / are / was / were to be + past participle",
        "pattern_ar": "is أو are أو was أو were + to be + الاسم المفعول",
        "forms": [
            {
                "label": "قاعدة في الحاضر",
                "example": "The notice is to be sent within ten days."
            },
            {
                "label": "منع",
                "example": "The annex is not to be changed after signature."
            },
            {
                "label": "قاعدة في الماضي",
                "example": "The report was to be delivered before the audit."
            },
            {
                "label": "جمع",
                "example": "Both copies are to be kept in the same office."
            }
        ],
        "examples": [
            "The notice is to be sent within ten days.",
            "The annex is not to be changed after signature.",
            "The report was to be delivered before the audit.",
            "Both copies are to be kept in the same office."
        ],
        "example": "The notice is to be sent within ten days. / The annex is not to be changed after signature. / The report was to be delivered before the audit. / Both copies are to be kept in the same office.",
        "common_mistake_ar": "be واسم المفعول ناقصان|\\nThe notice is to send within ten days.\\nصياغة صحيحة|\\nThe notice is to be sent within ten days.\\n",
        "words_used": [
            "C1U26-4"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the invoice is to be paid before the work starts.",
                    "the invoice is to pay before the work starts.",
                    "the invoice is to being paid before the work starts.",
                    "the invoice is to paid before the work starts."
                ],
                "answer": 0,
                "why": "The form is be plus the past participle, and paid is the participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the keys are not to hand over before the deposit.",
                    "the keys are not to be hand over before the deposit.",
                    "the keys are not to be handed over before the deposit.",
                    "the keys not are to be handed over before the deposit."
                ],
                "answer": 2,
                "why": "Not goes after be, and the verb after be is a past participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the annex was to signed by both sides that morning.",
                    "the annex was to be signed by both sides that morning.",
                    "the annex was to be sign by both sides that morning.",
                    "the annex were to be signed by both sides that morning."
                ],
                "answer": 1,
                "why": "A singular subject takes was, and the participle follows be."
            }
        ]
    }
];
