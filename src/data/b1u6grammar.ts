// B1 U6's two grammar points: the two adjective endings, and so and such.
// Both are about saying how strong a feeling is, which is the unit's subject.
export const B1U6_GRAMMAR: any[] = [
        {
            "id": "B1G11",
            "order": 88,
            "level": "B1",
            "unit": "B1U6",
            "block": "H",
            "family": "",
            "title_ar": "الصفة بـ -ed والصفة بـ -ing",
            "title_en": "adjectives ending in -ed and -ing",
            "book_ref": "Cambridge B1 Preliminary list, August 2025",
            "rule_ar": "الصفة التي تنتهي بـ -ed تصف من يشعر:\nI was annoyed.\nوالصفة التي تنتهي بـ -ing تصف الشيء الذي جعل الشخص يشعر بذلك:\nThe noise was annoying.\nالشخص يشعر، والشيء يُشعِر. ولا نقول\nI was annoying\nإن أردنا أنفسنا منزعجين، لأنها تعني أننا نُزعج الآخرين.",
            "forms": [
                {
                    "label": "من يشعر (‑ed)",
                    "example": "I was frightened when the alarm went off."
                },
                {
                    "label": "ما يُشعِر (‑ing)",
                    "example": "The alarm was frightening."
                },
                {
                    "label": "زوجان آخران",
                    "example": "She was disappointed. The result was disappointing."
                }
            ],
            "common_mistake_ar": "الخطأ|\nI was frightening when the alarm went off.\nالصواب|\nI was frightened when the alarm went off.\n",
            "example": "I was frightened when the alarm went off. / The alarm was frightening. / She was disappointed. The result was disappointing.",
            "examples": [
                "I was frightened when the alarm went off.",
                "The alarm was frightening.",
                "She was disappointed. The result was disappointing."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "The film was ___ , so we left early.",
                    "options": [
                        "frightening",
                        "frightened",
                        "frighten",
                        "fright"
                    ],
                    "answer": 0,
                    "why": "الفيلم هو ما جعلنا نخاف، فنستخدم -ing."
                },
                {
                    "kind": "choice",
                    "q": "I was ___ when the alarm went off.",
                    "options": [
                        "frightening",
                        "fright",
                        "frightened",
                        "frighten"
                    ],
                    "answer": 2,
                    "why": "أنا من شعرت بالخوف، فنستخدم -ed."
                },
                {
                    "kind": "fix",
                    "wrong": "I was frightening when the alarm went off.",
                    "accept": [
                        "I was frightened when the alarm went off."
                    ],
                    "why": "الشخص الذي يشعر يأخذ -ed، و -ing للشيء الذي يُشعِر."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "was",
                        "The",
                        "frightening",
                        "film"
                    ],
                    "answer": "The film was frightening.",
                    "why": "‑ing تصف الفيلم."
                },
                {
                    "kind": "choice",
                    "q": "The result was ___ , and she did not speak.",
                    "options": [
                        "disappointed",
                        "disappointing",
                        "disappoint",
                        "disappointment"
                    ],
                    "answer": 1,
                    "why": "النتيجة هي ما سببت الخيبة، فنستخدم -ing."
                },
                {
                    "kind": "say",
                    "prompt_ar": "قل إنك كنت منزعجًا من الضوضاء، وإن الضوضاء كانت مزعجة.",
                    "accept": [
                        "I was annoyed by the noise. The noise was annoying.",
                        "I was annoyed. The noise was annoying."
                    ],
                    "why": "‑ed لمن يشعر، و ‑ing لما يُشعِر."
                }
            ],
            "words_used": [
                "alarm",
                "disappointed",
                "disappointing",
                "frightened",
                "frightening",
                "result"
            ]
        },
        {
            "id": "B1G12",
            "order": 89,
            "level": "B1",
            "unit": "B1U6",
            "block": "H",
            "family": "",
            "title_ar": "so و such: شدة الصفة",
            "title_en": "so and such",
            "book_ref": "Cambridge B1 Preliminary list, August 2025",
            "rule_ar": "نستخدم so مع الصفة وحدها:\nThe timetable is so confusing.\nونستخدم such مع الاسم:\nIt was such a confusing timetable.\nفإذا جاء بعد الفراغ اسم مفرد نضع\nsuch a\n، وإذا جاءت صفة وحدها نضع so. ويمكن أن نكمل بـ that:\nHe was so annoyed that he left.",
            "forms": [
                {
                    "label": "so + صفة",
                    "example": "The timetable is so confusing."
                },
                {
                    "label": "such a + اسم",
                    "example": "It was such a confusing timetable."
                },
                {
                    "label": "so + صفة + that",
                    "example": "He was so annoyed that he left."
                }
            ],
            "common_mistake_ar": "الخطأ|\nIt was so confusing timetable.\nالصواب|\nIt was such a confusing timetable.\n",
            "example": "The timetable is so confusing. / It was such a confusing timetable. / He was so annoyed that he left.",
            "examples": [
                "The timetable is so confusing.",
                "It was such a confusing timetable.",
                "He was so annoyed that he left."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "The timetable is ___ confusing.",
                    "options": [
                        "such",
                        "such a",
                        "too much",
                        "so"
                    ],
                    "answer": 3,
                    "why": "بعد الفراغ صفة وحدها، فنستخدم so."
                },
                {
                    "kind": "choice",
                    "q": "It was ___ confusing timetable.",
                    "options": [
                        "so",
                        "such",
                        "such a",
                        "so a"
                    ],
                    "answer": 2,
                    "why": "بعد الفراغ اسم مفرد، فنستخدم such a."
                },
                {
                    "kind": "fix",
                    "wrong": "It was so confusing timetable.",
                    "accept": [
                        "It was such a confusing timetable."
                    ],
                    "why": "so لا تأتي قبل اسم، ومع الاسم المفرد نقول such a."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "such",
                        "It",
                        "a",
                        "was",
                        "confusing",
                        "timetable"
                    ],
                    "answer": "It was such a confusing timetable.",
                    "why": "such a قبل الاسم."
                },
                {
                    "kind": "choice",
                    "q": "He was ___ annoyed that he left the room.",
                    "options": [
                        "so",
                        "such",
                        "such a",
                        "so much"
                    ],
                    "answer": 0,
                    "why": "صفة وحدها بعد الفراغ، ثم that: so annoyed that."
                },
                {
                    "kind": "say",
                    "prompt_ar": "قل إن الجدول مزعج جدًا، وإنه جدول مزعج.",
                    "accept": [
                        "The timetable is so annoying. It is such an annoying timetable.",
                        "The timetable is so annoying."
                    ],
                    "why": "so مع الصفة، و such a مع الاسم."
                }
            ],
            "words_used": [
                "annoyed",
                "confusing",
                "left",
                "such",
                "timetable"
            ]
        }
    ];
