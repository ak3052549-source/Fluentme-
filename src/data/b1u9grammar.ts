// B1 U9's two grammar points: the reported statement, where the verb goes one
// step back and the person who was told follows told, and the reported
// question, where if or the question word opens it and the order stays that of
// a statement.
//
// Both points are built on the one contrast that has a wrong answer. In the
// statement it is told against said when a person follows, and would against
// will in the reported half. In the question it is the order, where he asked me
// where I lived is right and where did I live is wrong, and the auxiliary, where
// do disappears rather than turning into did.
export const B1U9_GRAMMAR: any[] = [
        {
            "id": "B1G17",
            "order": 94,
            "level": "B1",
            "unit": "B1U9",
            "block": "H",
            "family": "",
            "title_ar": "الكلام المنقول: said و told والزمن يرجع خطوة",
            "title_en": "reported statements: said and told, one step back",
            "book_ref": "course word list",
            "rule_ar": "لنقل كلام شخص نستخدم said أو told. بعد told نذكر الشخص:\nHe told me.\nوبعد said لا نذكره:\nShe said that the issue was urgent.\nونرجع الزمن خطوة إلى الوراء: am و is تصيران was، و will تصير would، و can تصير could، والماضي البسيط يصير had ثم التصريف الثالث.",
            "forms": [
                {
                    "label": "said + that",
                    "example": "She said that the issue was urgent."
                },
                {
                    "label": "told + الشخص",
                    "example": "She told me that the issue was urgent."
                },
                {
                    "label": "الزمن يرجع خطوة",
                    "example": "I will inform you. He said he would inform me."
                }
            ],
            "common_mistake_ar": "الخطأ|\nHe said me that the issue was urgent.\nالصواب|\nHe told me that the issue was urgent.\n",
            "example": "She told me that the issue was urgent. / He said he would inform the police.",
            "examples": [
                "She told me that the issue was urgent.",
                "He said he would inform the police.",
                "He said he had finished the documentary."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "She said she ___ tired that morning.",
                    "options": [
                        "was",
                        "is",
                        "will be",
                        "has been"
                    ],
                    "answer": 0,
                    "why": "that morning تثبت أن الكلام عن الماضي، فيرجع الزمن إلى was."
                },
                {
                    "kind": "choice",
                    "q": "He ___ me that the shop had closed.",
                    "options": [
                        "said",
                        "spoke",
                        "told",
                        "talked"
                    ],
                    "answer": 2,
                    "why": "بعد told نذكر الشخص، وبعد said لا نذكره."
                },
                {
                    "kind": "choice",
                    "q": "They said they ___ come later, but they never came.",
                    "options": [
                        "will",
                        "would",
                        "are",
                        "have"
                    ],
                    "answer": 1,
                    "why": "الكلام عن وعد في الماضي، فـ will تصير would."
                },
                {
                    "kind": "fix",
                    "wrong": "He said me that he was busy.",
                    "accept": [
                        "He told me that he was busy."
                    ],
                    "why": "مع ذكر الشخص نستخدم told لا said."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "said",
                        "She",
                        "that",
                        "she",
                        "had",
                        "finished"
                    ],
                    "answer": "She said that she had finished.",
                    "sentenceAr": "قالت إنها انتهت.",
                    "why": "said ثم that ثم الجملة، والماضي البسيط صار had ثم التصريف الثالث."
                },
                {
                    "kind": "say",
                    "prompt_ar": "قل إن المدير قال إنه سيتصل بي غدًا.",
                    "accept": [
                        "The manager said he would call me tomorrow.",
                        "The manager said that he would call me tomorrow.",
                        "The manager said he would call me tomorrow"
                    ],
                    "why": "will تصير would بعد said."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "documentary",
                "finished",
                "inform",
                "issue",
                "police",
                "urgent"
            ]
        },
        {
            "id": "B1G18",
            "order": 95,
            "level": "B1",
            "unit": "B1U9",
            "block": "H",
            "family": "",
            "title_ar": "السؤال المنقول: asked و if وترتيب الجملة",
            "title_en": "reported questions: asked, if and statement order",
            "book_ref": "course word list",
            "rule_ar": "لنقل سؤال نستخدم asked. إن كان السؤال بلا أداة استفهام نضع if أو whether:\nHe asked me if the enquiry was urgent.\nوإن كان فيه أداة استفهام نبدأ بها:\nShe asked me when the episode started.\nولا نستخدم do و does و did في السؤال المنقول، ويبقى ترتيب الجملة خبرًا لا سؤالًا.",
            "forms": [
                {
                    "label": "asked + if",
                    "example": "He asked me if the enquiry was urgent."
                },
                {
                    "label": "asked + أداة الاستفهام",
                    "example": "She asked me when the episode started."
                },
                {
                    "label": "بلا do و did",
                    "example": "He asked me where I worked."
                }
            ],
            "common_mistake_ar": "الخطأ|\nHe asked me where did I live.\nالصواب|\nHe asked me where I lived.\n",
            "example": "He asked me if the enquiry was urgent. / She asked me when the episode started.",
            "examples": [
                "He asked me if the enquiry was urgent.",
                "She asked me when the episode started.",
                "They asked us whether the documentary was private."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "He asked me ___ I was ready.",
                    "options": [
                        "that",
                        "what",
                        "do",
                        "if"
                    ],
                    "answer": 3,
                    "why": "سؤال بلا أداة استفهام يأخذ if أو whether."
                },
                {
                    "kind": "choice",
                    "q": "She asked me where I ___ when I was a child.",
                    "options": [
                        "did live",
                        "do live",
                        "lived",
                        "live"
                    ],
                    "answer": 2,
                    "why": "لا did في السؤال المنقول، و when I was a child تثبت الماضي، فيرجع الزمن إلى lived."
                },
                {
                    "kind": "choice",
                    "q": "They asked us ___ we had finished.",
                    "options": [
                        "whether",
                        "that",
                        "what",
                        "did"
                    ],
                    "answer": 0,
                    "why": "whether مثل if لسؤال بلا أداة استفهام."
                },
                {
                    "kind": "fix",
                    "wrong": "He asked me where did I work.",
                    "accept": [
                        "He asked me where I worked."
                    ],
                    "why": "بعد أداة الاستفهام يأتي ترتيب الجملة خبرًا، وبلا did."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "asked",
                        "She",
                        "if",
                        "me",
                        "was",
                        "I",
                        "ready"
                    ],
                    "answer": "She asked me if I was ready.",
                    "sentenceAr": "سألتني إن كنت مستعدًا.",
                    "why": "asked ثم الشخص ثم if ثم الجملة بترتيبها العادي."
                },
                {
                    "kind": "say",
                    "prompt_ar": "قل إنها سألتني إن كنت أستطيع المجيء.",
                    "accept": [
                        "She asked me if I could come.",
                        "She asked me whether I could come."
                    ],
                    "why": "can تصير could، والسؤال بلا أداة استفهام يأخذ if."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "asked",
                "documentary",
                "enquiry",
                "episode",
                "private",
                "started",
                "urgent",
                "whether",
                "worked"
            ]
        }
    ];
