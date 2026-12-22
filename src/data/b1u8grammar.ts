// B1 U8's two grammar points: the second conditional for what is not real, and
// the past perfect for what had already happened.
//
// Both points are built on the one contrast that has a wrong answer. In the
// second conditional it is would against will after if. In the past perfect it
// is had against has, and had against the plain past, in a sentence whose two
// events only have one true order.
export const B1U8_GRAMMAR: any[] = [
        {
            "id": "B1G15",
            "order": 92,
            "level": "B1",
            "unit": "B1U8",
            "block": "H",
            "family": "",
            "title_ar": "الشرط الثاني: if مع الماضي و would",
            "title_en": "the second conditional: if with the past, would with the verb",
            "book_ref": "Cambridge B1 Preliminary list, August 2025",
            "rule_ar": "نستخدم الشرط الثاني للأشياء غير الواقعية في الحاضر أو المستقبل: If ثم الماضي البسيط، ثم would والفعل.\nIf I had a choice\n,\nI would remain here.\nولا نستخدم will بعد if: لا نقول\nIf I will have a choice.",
            "forms": [
                {
                    "label": "الشرط",
                    "example": "If I had a choice,"
                },
                {
                    "label": "النتيجة",
                    "example": "I would remain here."
                },
                {
                    "label": "سؤال",
                    "example": "Would you blame me if I made a mistake?"
                }
            ],
            "common_mistake_ar": "الخطأ|\nIf I had a choice, I will remain here.\nالصواب|\nIf I had a choice, I would remain here.\n",
            "example": "If I had a choice, I would remain here. / Would you blame me if I made a mistake?",
            "examples": [
                "If I had a choice, I would remain here.",
                "Would you blame me if I made a mistake?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "If I ___ more time, I would call them.",
                    "options": [
                        "had",
                        "have",
                        "will have",
                        "would have"
                    ],
                    "answer": 0,
                    "why": "النتيجة فيها would، فالشرط يأخذ الماضي البسيط had."
                },
                {
                    "kind": "choice",
                    "q": "If she lived nearer, she ___ walk to work.",
                    "options": [
                        "will",
                        "did",
                        "would",
                        "was"
                    ],
                    "answer": 2,
                    "why": "الشرط في الماضي، فالنتيجة would."
                },
                {
                    "kind": "fix",
                    "wrong": "If I had more money, I will buy a car.",
                    "accept": [
                        "If I had more money, I would buy a car."
                    ],
                    "why": "بعد if لا نستخدم will، والنتيجة في الشرط الثاني would."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "would",
                        "If",
                        "I",
                        "knew",
                        "I",
                        "tell",
                        "you"
                    ],
                    "answer": "If I knew, I would tell you.",
                    "why": "الشرط أولًا في الماضي knew، ثم would والفعل."
                },
                {
                    "kind": "choice",
                    "q": "We ___ go if the road were open.",
                    "options": [
                        "will",
                        "would",
                        "did",
                        "are"
                    ],
                    "answer": 1,
                    "why": "were في الشرط، فالنتيجة would."
                },
                {
                    "kind": "say",
                    "prompt_ar": "قل إنك لو كنت مكانه لانتظرت.",
                    "accept": [
                        "If I were him, I would wait.",
                        "If I was him, I would wait."
                    ],
                    "why": "الشرط الثاني: were أو was، ثم would."
                }
            ],
            "words_used": [
                "blame",
                "choice",
                "mistake",
                "remain"
            ]
        },
        {
            "id": "B1G16",
            "order": 93,
            "level": "B1",
            "unit": "B1U8",
            "block": "H",
            "family": "",
            "title_ar": "الماضي التام: had مع التصريف الثالث",
            "title_en": "the past perfect: had with the past participle",
            "book_ref": "Cambridge B1 Preliminary list, August 2025",
            "rule_ar": "نستخدم الماضي التام (had ثم التصريف الثالث) للحدث الذي وقع قبل حدث آخر في الماضي.\nWhen I arrived\n,\nthe meeting had started.\nالبداية وقعت أولًا، ثم الوصول. ولا نقول\nhas started\nفي جملة ماضيها ماضٍ.",
            "forms": [
                {
                    "label": "الحدث الأول",
                    "example": "The previous plan had failed."
                },
                {
                    "label": "الحدث الثاني",
                    "example": "We began."
                },
                {
                    "label": "الترتيب",
                    "example": "The previous plan had failed before we began."
                }
            ],
            "common_mistake_ar": "الخطأ|\nWhen I arrived, the meeting has started.\nالصواب|\nWhen I arrived, the meeting had started.\n",
            "example": "I had hardly arrived when the meeting started. / The previous plan had failed before we began.",
            "examples": [
                "The previous plan had failed before we began.",
                "I had hardly arrived when the meeting started."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "The shop ___ before I arrived, so I went home.",
                    "options": [
                        "has closed",
                        "closes",
                        "was closing",
                        "had closed"
                    ],
                    "answer": 3,
                    "why": "الإغلاق وقع قبل الوصول، فهو الحدث الأول: had closed."
                },
                {
                    "kind": "choice",
                    "q": "She had already left when I ___.",
                    "options": [
                        "had called",
                        "call",
                        "called",
                        "was calling"
                    ],
                    "answer": 2,
                    "why": "الحدث الثاني في الماضي البسيط called، والأول في had left."
                },
                {
                    "kind": "fix",
                    "wrong": "When I came home, my brother has eaten the cake.",
                    "accept": [
                        "When I came home, my brother had eaten the cake."
                    ],
                    "why": "الجملة في الماضي، فالحدث الأسبق يأخذ had لا has."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "had",
                        "The",
                        "left",
                        "train",
                        "already"
                    ],
                    "answer": "The train had already left.",
                    "why": "had ثم already ثم التصريف الثالث left."
                },
                {
                    "kind": "choice",
                    "q": "He ___ the letter before I asked for it.",
                    "options": [
                        "had sent",
                        "has sent",
                        "sends",
                        "was sending"
                    ],
                    "answer": 0,
                    "why": "before I asked يجعله حدثًا أسبق، فيأخذ had sent."
                },
                {
                    "kind": "say",
                    "prompt_ar": "قل إن القطار كان قد غادر قبل أن تصل.",
                    "accept": [
                        "The train had left before I arrived.",
                        "The train had already left before I arrived."
                    ],
                    "why": "الحدث الأسبق had left ، ثم before I arrived."
                }
            ],
            "words_used": [
                "arrived",
                "before",
                "began",
                "failed",
                "hardly",
                "meeting",
                "plan",
                "previous",
                "started"
            ]
        }
    ];
