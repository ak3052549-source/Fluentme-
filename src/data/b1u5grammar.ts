// B1 U5's two grammar points: the relative clause that says which person, thing
// or place, and the first conditional that says what follows from what.
export const B1U5_GRAMMAR: any[] = [
        {
            "id": "B1G9",
            "order": 86,
            "level": "B1",
            "unit": "B1U5",
            "block": "H",
            "family": "",
            "title_ar": "الجملة الواصلة: who و which و where",
            "title_en": "relative clauses: who, which and where",
            "book_ref": "Cambridge B1 Preliminary list, August 2025",
            "rule_ar": "نضع جملة صغيرة بعد الاسم لنقول أي شخص أو أي شيء أو أي مكان نقصده. للأشخاص who، وللأشياء which أو that، وللأماكن where. ولا نعيد الاسم بعدها: نقول\nthe teacher who taught us\n، لا\nthe teacher who he taught us.",
            "forms": [
                {
                    "label": "للشخص",
                    "example": "The lecturer who teaches us is new."
                },
                {
                    "label": "للشيء",
                    "example": "The book that helped me is cheap."
                },
                {
                    "label": "للمكان",
                    "example": "The library where I study is quiet."
                }
            ],
            "common_mistake_ar": "الخطأ|\nThe teacher who he taught us was kind.\nالصواب|\nThe teacher who taught us was kind.\n",
            "example": "The lecturer who teaches us is new. / The book that helped me is cheap. / The library where I study is quiet.",
            "examples": [
                "The lecturer who teaches us is new.",
                "The book that helped me is cheap.",
                "The library where I study is quiet."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "The lecturer ___ teaches us is new.",
                    "options": [
                        "who",
                        "which",
                        "where",
                        "what"
                    ],
                    "answer": 0,
                    "why": "للشخص نستخدم who."
                },
                {
                    "kind": "choice",
                    "q": "The library ___ I study is quiet.",
                    "options": [
                        "who",
                        "which",
                        "where",
                        "what"
                    ],
                    "answer": 2,
                    "why": "للمكان نستخدم where."
                },
                {
                    "kind": "fix",
                    "wrong": "The book who helped me is cheap.",
                    "accept": [
                        "The book that helped me is cheap.",
                        "The book which helped me is cheap."
                    ],
                    "why": "للشيء that أو which، لا who."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "who",
                        "The",
                        "teaches",
                        "lecturer",
                        "us",
                        "is",
                        "new"
                    ],
                    "answer": "The lecturer who teaches us is new.",
                    "why": "الجملة الواصلة تأتي بعد الاسم مباشرة."
                },
                {
                    "kind": "choice",
                    "q": "She is the one ___ translated the poem.",
                    "options": [
                        "which",
                        "who",
                        "where",
                        "whose"
                    ],
                    "answer": 1,
                    "why": "للشخص who."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تصف المعلّمة التي ساعدتك، والمكتبة التي تدرس فيها.",
                    "accept": [
                        "The teacher who helped me is kind. The library where I study is quiet.",
                        "The teacher who helped me is kind."
                    ],
                    "why": "who للشخص، و where للمكان."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "book",
                "cheap",
                "lecturer",
                "library",
                "new",
                "quiet",
                "study",
                "teaches"
            ]
        },
        {
            "id": "B1G10",
            "order": 87,
            "level": "B1",
            "unit": "B1U5",
            "block": "H",
            "family": "",
            "title_ar": "الشرط الأول: إن فعلت هذا، سيحدث ذاك",
            "title_en": "the first conditional",
            "book_ref": "Cambridge B1 Preliminary list, August 2025",
            "rule_ar": "نتكلم عن شيء محتمل في المستقبل: if + المضارع البسيط، ثم will + المصدر. لا نستخدم will بعد if: نقول\nif you revise\n,\nyou will pass\n، لا\nif you will revise.\nوالجزء الثاني يمكن أن يكون can أو أمرًا.",
            "forms": [
                {
                    "label": "if + مضارع، will",
                    "example": "If you revise every week, you will pass."
                },
                {
                    "label": "if + مضارع، can",
                    "example": "If you take biology, you can study medicine."
                },
                {
                    "label": "if + مضارع، أمر",
                    "example": "If you read aloud, correct the spelling."
                }
            ],
            "common_mistake_ar": "الخطأ|\nIf you will revise, you will pass.\nالصواب|\nIf you revise, you will pass.\n",
            "example": "If you revise every week, you will pass. / If you take biology, you can study medicine. / If you read aloud, correct the spelling.",
            "examples": [
                "If you revise every week, you will pass.",
                "If you take biology, you can study medicine.",
                "If you read aloud, correct the spelling."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "If you ___ every week, you will pass.",
                    "options": [
                        "will revise",
                        "revised",
                        "revising",
                        "revise"
                    ],
                    "answer": 3,
                    "why": "بعد if نستخدم المضارع البسيط."
                },
                {
                    "kind": "choice",
                    "q": "If you take biology, you ___ study medicine.",
                    "options": [
                        "will can",
                        "were",
                        "can",
                        "are"
                    ],
                    "answer": 2,
                    "why": "بعد if لا نستخدم will، والفعل المساعد can هو الذي ينقل المعنى."
                },
                {
                    "kind": "fix",
                    "wrong": "If you will read aloud, your spelling will improve.",
                    "accept": [
                        "If you read aloud, your spelling will improve."
                    ],
                    "why": "لا نستخدم will بعد if."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "you",
                        "If",
                        "revise",
                        "will",
                        "you",
                        "pass"
                    ],
                    "answer": "If you revise, you will pass.",
                    "why": "if أولًا، ثم المضارع، ثم will."
                },
                {
                    "kind": "choice",
                    "q": "If the library ___ late, I will study there.",
                    "options": [
                        "opens",
                        "will open",
                        "opened",
                        "opening"
                    ],
                    "answer": 0,
                    "why": "بعد if مضارع بسيط."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك ستنجح إن راجعت كل أسبوع.",
                    "accept": [
                        "If I revise every week, I will pass.",
                        "If I revise every week I will pass."
                    ],
                    "why": "if + مضارع، ثم will."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "aloud",
                "biology",
                "correct",
                "every",
                "medicine",
                "pass",
                "read",
                "revise",
                "spelling",
                "study",
                "week"
            ]
        }
    ];
