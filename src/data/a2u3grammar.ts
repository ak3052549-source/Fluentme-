// A2 U3 grammar: two points from the A2 spine, and the unit's three texts.
// A2G5 is should (advice) and A2G6 is to / because / so (purpose, reason,
// result), both chosen because a clinic is where a person is told what to do
// and where he has to say why he came.
export const A2U3_GRAMMAR: any[] = [
        {
            "id": "A2G5",
            "order": 66,
            "level": "A2",
            "block": "A",
            "family": "",
            "unit": "A2U3",
            "title_ar": "should: النصيحة",
            "title_en": "should: advice",
            "rule_ar": "should تأتي مع كل الضمائر بلا تغيير، وبعدها الفعل في المصدر بلا to. للإيجاب:\nYou should rest.\nوللنفي:\nYou shouldn't work.\nوللسؤال:\nShould I take it?\nولا نضيف s مع he أو she.",
            "forms": [
                {
                    "label": "إيجاب",
                    "example": "You should rest."
                },
                {
                    "label": "نفي",
                    "example": "You shouldn't work."
                },
                {
                    "label": "سؤال",
                    "example": "Should I take it?"
                }
            ],
            "common_mistake_ar": "بعد should يأتي المصدر بلا to.\nالخطأ|\nYou should to rest.\nالصواب|\nYou should rest.\n",
            "example": "You should rest, and you shouldn't carry heavy bags. Should I take the tablets?",
            "examples": [
                "You should rest.",
                "You shouldn't work.",
                "Should I take it?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "You ___ rest for two days.",
                    "options": [
                        "should",
                        "should to",
                        "are should",
                        "shoulds"
                    ],
                    "answer": 0,
                    "why": "should ثم المصدر بلا to."
                },
                {
                    "kind": "choice",
                    "q": "You ___ work today. You are ill.",
                    "options": [
                        "don't should",
                        "not should",
                        "shouldn't",
                        "shouldn't to"
                    ],
                    "answer": 2,
                    "why": "النفي بـ shouldn't ثم المصدر."
                },
                {
                    "kind": "fix",
                    "wrong": "You should to drink water.",
                    "accept": [
                        "You should drink water."
                    ],
                    "why": "بعد should المصدر بلا to."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "rest",
                        "You",
                        "should",
                        "today"
                    ],
                    "answer": "You should rest today.",
                    "sentenceAr": "يجب أن ترتاح اليوم.",
                    "why": "should بعد الفاعل ثم المصدر."
                },
                {
                    "kind": "choice",
                    "q": "___ I take this medicine after food?",
                    "options": [
                        "Do should",
                        "Should",
                        "Am",
                        "Have"
                    ],
                    "answer": 1,
                    "why": "السؤال يبدأ بـ Should."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تنصح صديقك بأن ينام مبكرًا.",
                    "accept": [
                        "You should sleep early.",
                        "You should go to bed early."
                    ],
                    "why": "You should sleep early."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "bags",
                "carry",
                "heavy",
                "rest",
                "shouldn't",
                "tablets",
                "work"
            ]
        },
        {
            "id": "A2G6",
            "order": 67,
            "level": "A2",
            "block": "A",
            "family": "",
            "unit": "A2U3",
            "title_ar": "to و because و so: الغرض والسبب والنتيجة",
            "title_en": "to, because and so",
            "rule_ar": "to تأتي قبل الفعل لتقول الغرض:\nI came to see the doctor.\nو because تشرح السبب وتأتي بعدها جملة كاملة:\nI am here because I have a pain.\nو so تقول النتيجة وتأتي بعدها جملة كاملة:\nI was tired\n,\nso I went home.",
            "forms": [
                {
                    "label": "الغرض",
                    "example": "I came to see the doctor."
                },
                {
                    "label": "السبب",
                    "example": "I am here because I have a pain."
                },
                {
                    "label": "النتيجة",
                    "example": "I was tired, so I went home."
                }
            ],
            "common_mistake_ar": "بعد to يأتي فعل بلا فاعل.\nالخطأ|\nI came to I see the doctor.\nالصواب|\nI came to see the doctor.\n",
            "example": "I came to see the doctor because my back hurts, so I took the morning off.",
            "examples": [
                "I came to see the doctor.",
                "I am here because I have a pain.",
                "I was tired, so I went home."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I came ___ see the doctor.",
                    "options": [
                        "for",
                        "because",
                        "so",
                        "to"
                    ],
                    "answer": 3,
                    "why": "to قبل الفعل للغرض."
                },
                {
                    "kind": "choice",
                    "q": "I am here ___ my back hurts.",
                    "options": [
                        "to",
                        "so",
                        "because",
                        "for"
                    ],
                    "answer": 2,
                    "why": "because ثم جملة كاملة."
                },
                {
                    "kind": "choice",
                    "q": "I was tired, ___ I went home.",
                    "options": [
                        "so",
                        "because",
                        "to",
                        "for"
                    ],
                    "answer": 0,
                    "why": "so تقول النتيجة."
                },
                {
                    "kind": "fix",
                    "wrong": "I came to I see the doctor.",
                    "accept": [
                        "I came to see the doctor."
                    ],
                    "why": "بعد to فعل بلا فاعل."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "to",
                        "came",
                        "I",
                        "you",
                        "see"
                    ],
                    "answer": "I came to see you.",
                    "sentenceAr": "جئت لأراك.",
                    "why": "to ثم الفعل."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول لماذا جئت إلى العيادة.",
                    "accept": [
                        "I came to see the doctor.",
                        "I am here to see the doctor."
                    ],
                    "why": "I came to see the doctor."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "doctor",
                "home",
                "hurts",
                "morning",
                "pain",
                "tired"
            ]
        }
    ];

// The unit's texts live in a2u3dialogues.ts, next to the unit they belong to.
export { A2U3_DIALOGUES } from './a2u3dialogues';
