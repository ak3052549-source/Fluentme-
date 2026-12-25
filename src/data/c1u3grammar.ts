// One grammar point for C1U3: passive with reporting verbs (it is widely held that).
export const C1U3_GRAMMAR = [
        {
            "id": "C1G3",
            "unit": "C1U3",
            "level": "C1",
            "order": 3,
            "guide_before_practice": true,
            "title_ar": "المبني للمجهول مع أفعال القول: it is widely held that",
            "title_en": "Passive with reporting verbs",
            "rule_ar": "نستخدم it is + التصريف الثالث + that حين ننسب حكمًا إلى جماعة لا نسمّيها، أو حين نريد أن يكون الحكم نفسه هو الموضوع: It is widely held that the constraint was the budget. ويمكن أن يبدأ الحكم بالفاعل: The date is widely held to have slipped.",
            "pattern": "it is + past participle + that + clause",
            "pattern_ar": "it is + التصريف الثالث + that + جملة",
            "forms": [
                {
                    "label": "حكم منسوب إلى جماعة",
                    "example": "It is widely held that the constraint was the budget."
                },
                {
                    "label": "مصدر الحكم مذكور",
                    "example": "It is generally agreed among the panel that the date slipped."
                },
                {
                    "label": "بالفاعل بدل that",
                    "example": "The date is widely held to have slipped in March."
                },
                {
                    "label": "فعل نقل صريح",
                    "example": "It is said that the decision was taken in June."
                }
            ],
            "examples": [
                "It is widely held that the constraint was the budget.",
                "It is generally agreed among the panel that the date slipped.",
                "The date is widely held to have slipped in March.",
                "It is said that the decision was taken in June."
            ],
            "example": "It is widely held that the constraint was the budget. / It is generally agreed among the panel that the date slipped. / The date is widely held to have slipped in March. / It is said that the decision was taken in June.",
            "common_mistake_ar": "الخطأ|\nIt is widely hold that the constraint was the budget.\nالصواب|\nIt is widely held that the constraint was the budget.\n",
            "words_used": [
                "C1U3-11"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "it is generally agreed that the second site opened late.",
                        "it is generally agree that the second site opened late.",
                        "it is generally agreed that the second site open late.",
                        "it generally is agreed that the second site opened late it."
                    ],
                    "answer": 0,
                    "why": "The pattern is it is + past participle + that + a full clause: agreed that the site opened."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "it is widely holding that the fault was in the design.",
                        "it is widely held that the fault were in the design.",
                        "it is widely held that the fault was in the design.",
                        "it widely is held that the fault was in the design."
                    ],
                    "answer": 2,
                    "why": "Held is the participle the pattern uses, and the clause keeps its own verb: was."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the second report is said to have withdrawn.",
                        "the second report is said to have been withdrawn.",
                        "the second report says to have been withdrawn.",
                        "the second report is said to being withdrawn."
                    ],
                    "answer": 1,
                    "why": "The passive reporting pattern takes to have been + participle when the report is what was withdrawn."
                }
            ]
        },
        {
            "id": "C1G38",
            "unit": "C1U3",
            "level": "C1",
            "order": 366,
            "guide_before_practice": true,
            "title_ar": "المبني للمجهول وget والمسبَّب في سلسلة واحدة",
            "title_en": "Passive and get-passive with a causative chain",
            "rule_ar": "المبني للمجهول بـ be ينقل الفعل إلى المفعول ويُبقي الفاعل خارجًا أو في آخر الجملة بـ by:\nThe submission was rewritten before the panel met.\nوget + التصريف الثالث تفعل ذلك وتزيد أن أحدًا ترك الأمر يقع: The benchmark got buried in an appendix.\nوالتسبيب have + المفعول + التصريف الثالث يقول إنك رتّبت ولم تفعل: The panel had the framework rewritten.",
            "pattern": "be + past participle | get + past participle | have + object + past participle",
            "pattern_ar": "was/were + التصريف الثالث | got + التصريف الثالث | had + المفعول + التصريف الثالث",
            "forms": [
                {
                    "label": "مجهول بـ be: الفاعل غائب",
                    "example": "The submission was rewritten before the panel met."
                },
                {
                    "label": "مجهول بـ get: أحد ترك الأمر يقع",
                    "example": "The benchmark got buried in an appendix."
                },
                {
                    "label": "تسبيب بـ have: رتّبتُ ولم أفعل",
                    "example": "The panel had the framework rewritten."
                },
                {
                    "label": "سلسلة: كل حلقة على التي قبلها",
                    "example": "The protocol got leaked, and the file was rewritten before anyone could check it."
                }
            ],
            "examples": [
                "The submission was rewritten before the panel met.",
                "The benchmark got buried in an appendix.",
                "The panel had the framework rewritten.",
                "The protocol got leaked, and the file was rewritten before anyone could check it."
            ],
            "example": "The submission was rewritten before the panel met. / The benchmark got buried in an appendix. / The panel had the framework rewritten. / The protocol got leaked, and the file was rewritten before anyone could check it.",
            "common_mistake_ar": "التصريف الأول بعد المفعول في التسبيب|\nthe panel had the framework rewrite\nصياغة صحيحة|\nthe panel had the framework rewritten\n",
            "words_used": [
                "submission",
                "benchmark",
                "framework",
                "protocol"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the panel had the figures checked before publication.",
                        "the panel had the figures check before publication.",
                        "the panel had checked the figures before publication.",
                        "the panel was had the figures checked before publication."
                    ],
                    "answer": 0,
                    "why": "have takes the object and then the past participle; the person who did it may stay unstated."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the benchmark was got buried in an appendix and nobody asked.",
                        "the benchmark got bury in an appendix and nobody asked.",
                        "the benchmark got buried in an appendix and nobody asked.",
                        "the benchmark got buried by nobody in an appendix asked."
                    ],
                    "answer": 2,
                    "why": "get takes the past participle and no was; it carries that somebody let it happen."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the draft got leaked, and the panel had checked the file.",
                        "the draft got leaked, and the panel had the file checked.",
                        "the draft was got leaked, and the panel had the file check.",
                        "the draft got leak, and the panel had the file checked."
                    ],
                    "answer": 1,
                    "why": "The first step is what happened to the draft; the second is what was arranged for the file."
                }
            ],
            "quiz_ids": []
        }
    ];
