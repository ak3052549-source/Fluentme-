// One grammar point for C2U16: absolute constructions.
export const C2U16_GRAMMAR = [
    {
        "id": "C2G16",
        "unit": "C2U16",
        "level": "C2",
        "order": 316,
        "guide_before_practice": true,
        "title_ar": "البناء المطلق: العملُ منجزًا",
        "title_en": "Absolute constructions",
        "rule_ar": "حين تريد أن تضع عملًا منتهيًا قبل الحكم عليه، تجعل له جملة صغيرة بلا فعل تام: اسم ثم اسم مفعول، أو اسم ثم صفة. فـThe work done, she counted the trays تعني: بعد أن انتهى العمل، عدّت الصواني. ولهذا البناء فاعل مخالف لفاعل الجملة الرئيسية، ولا يصح أن يكون هو هو؛ فإن كان هو، استعملت after + المصدر. ويأتي البناء في أول الجملة أو في آخرها، ويُفصل بفاصلة دائمًا، ولا تدخل عليه and ولا that.",
        "pattern": "noun + past participle, + main clause",
        "pattern_ar": "اسم + اسم مفعول، ثم فاصلة، ثم الجملة الرئيسية",
        "forms": [
            {
                "label": "اسم + اسم مفعول: العمل منتهيًا",
                "example": "The work done, she counted the trays and left."
            },
            {
                "label": "اسم + اسم مفعول: المكان",
                "example": "The floor swept, he turned off the lights."
            },
            {
                "label": "اسم + اسم مفعول: الحساب",
                "example": "The hours counted, the pay is still short."
            },
            {
                "label": "فاعل مخالف: لا يصح أن يكون هو فاعل الجملة",
                "example": "The shift finished, the porter locked the door."
            }
        ],
        "examples": [
            "The work done, she counted the trays and left.",
            "The floor swept, he turned off the lights.",
            "The hours counted, the pay is still short.",
            "The shift finished, the porter locked the door."
        ],
        "example": "The work done, she counted the trays and left. / The floor swept, he turned off the lights. / The hours counted, the pay is still short. / The shift finished, the porter locked the door.",
        "common_mistake_ar": "فعل تام بدل اسم مفعول|the work did, she counted the trays|the work done, she counted the trays\nحذف الفاصلة|the work done she counted the trays|the work done, she counted the trays\nربط البناء بـand|the work done and she counted the trays|the work done, she counted the trays\n",
        "words_used": [
            "C2U16-1",
            "C2U16-6",
            "C2U16-23"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the work done, she counted the trays and left.",
                    "the work did, she counted the trays and left.",
                    "the work done and she counted the trays and left.",
                    "the work done, she counted the tray and leave."
                ],
                "answer": 0,
                "why": "An absolute construction takes a past participle, then a comma, then the main clause."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the floor swept, he turned off the lights.",
                    "the floor sweeping, he turned off the lights.",
                    "the floor swept and he turned off the lights.",
                    "the floor swept, he turns off the light."
                ],
                "answer": 0,
                "why": "The floor is swept by someone else, so the participle is passive and the comma stays."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the hours counted, the pay is still short.",
                    "the hours counting, the pay is still short.",
                    "the hours counted and the pay is still short.",
                    "the hour counted, the pay is still short."
                ],
                "answer": 0,
                "why": "The absolute takes the participle alone, with no finite verb of its own."
            }
        ],
        "quiz_ids": []
    }
];
