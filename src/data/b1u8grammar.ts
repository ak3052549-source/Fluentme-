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
            "book_ref": "course word list",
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
                    "sentenceAr": "لو كنت أعرف، لكنت أخبرتك.",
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
            "book_ref": "course word list",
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
                    "sentenceAr": "كان القطار قد غادر بالفعل.",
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
                        "The train had left before you arrived.",
                        "The train had already left before you arrived."
                    ],
                    "why": "الحدث الأسبق had left ، ثم before you arrived. تصل في العربية للمخاطب، فالجواب you arrived لا I arrived."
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
        },
        {
            "id": "B1G21",
            "order": 341,
            "level": "B1",
            "unit": "B1U8",
            "block": "C",
            "family": "B2G13",
            "title_ar": "was going to: خطة لم تتم",
            "title_en": "was/were going to",
            "book_ref": "",
            "pattern": "was / were going to + مصدر (خطة كانت، ثم لم تتم)",
            "rule_ar": "نتحدث عن خطة عزمنا عليها ثم تغيّر كل شيء:\nI was going to call you, but the phone died.\nwas going to تعني أن الخطة كانت قائمة قبل أن يمنعها شيء، ولا تقول إنها تمت.\nوللجمع were: We were going to leave early.\nوإذا أردت أن تقول إنها تمت فعلًا فاستخدم الماضي البسيط: I called you.",
            "forms": [
                {
                    "label": "خطة لم تتم",
                    "example": "I was going to call you, but the phone died."
                },
                {
                    "label": "مع الجمع",
                    "example": "We were going to leave early."
                },
                {
                    "label": "سؤال",
                    "example": "Were you going to say something?"
                }
            ],
            "common_mistake_ar": "الخطأ|\nI was going to call you, and I did.\nالصواب|\nI was going to call you, but I didn't.\n",
            "example": "I was going to call you, but the phone died. / We were going to leave early. / Were you going to say something?",
            "examples": [
                "I was going to call you, but the phone died.",
                "We were going to leave early.",
                "Were you going to say something?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ call you, but my phone died.",
                    "options": [
                        "am going to",
                        "was going to",
                        "were going to",
                        "go to"
                    ],
                    "answer": 1,
                    "why": "خطة كانت ثم لم تتم: was going to."
                },
                {
                    "kind": "choice",
                    "q": "We ___ leave early, but the train was late.",
                    "options": [
                        "was going to",
                        "were going to",
                        "are going to",
                        "going to"
                    ],
                    "answer": 1,
                    "why": "الجمع we يأخذ were going to."
                },
                {
                    "kind": "choice",
                    "q": "___ you going to say something before I interrupted?",
                    "options": [
                        "Was",
                        "Were",
                        "Are",
                        "Did"
                    ],
                    "answer": 1,
                    "why": "you مع were في السؤال."
                },
                {
                    "kind": "fix",
                    "prompt_ar": "كنت تنوي الاتصال به، لكنك لم تتصل. قل ذلك بـ was going to.",
                    "wrong": "I was going to call you, and I called.",
                    "accept": [
                        "I was going to call you, but I didn't.",
                        "I was going to call you but I didn't."
                    ],
                    "why": "was going to تعني أن الخطة لم تتم."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "to",
                        "was",
                        "call",
                        "I",
                        "you",
                        "going",
                        "."
                    ],
                    "answer": "I was going to call you.",
                    "sentenceAr": "كنت سأتصل بك.",
                    "why": "was ثم going to ثم المصدر."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك كنت تنوي الاتصال به لكن الهاتف نفد شحنه.",
                    "accept": [
                        "I was going to call him, but my phone died.",
                        "I was going to call him but my phone died."
                    ],
                    "why": "I was going to call him, but my phone died. به في العربية ضمير غائب، فالجواب him لا you."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "chance",
                "miss",
                "plan",
                "decide",
                "change",
                "luck",
                "instead",
                "almost"
            ]
        },
        {
            "id": "B1G29",
            "order": 349,
            "level": "B1",
            "unit": "B1U8",
            "family": "C1G6",
            "title_ar": "المستقبل في الماضي: was to have finished",
            "title_en": "Future in the past",
            "rule_ar": "نستخدم was/were to have + التصريف الثالث لخطة كانت مقرّرة ولم تحدث: The plan was to have finished in March. ونستخدم would have + التصريف الثالث للنتيجة التي كانت ستحدث: Had we written it down, we would have seen it in April. والفرق أن الأول يقول ما كان مقرّرًا، والثاني يقول ما كان سيحدث.",
            "forms": [
                {
                    "label": "خطة لم تحدث",
                    "example": "The plan was to have finished in March, and it has not started."
                },
                {
                    "label": "نتيجة كانت ستحدث",
                    "example": "Had we written it down, we would have seen it in April."
                },
                {
                    "label": "ترتيب كان مقرّرًا",
                    "example": "The second review was to have been signed in June."
                }
            ],
            "common_mistake_ar": "الخطأ|\nThe plan was to have finish in March.\nالصواب|\nThe plan was to have finished in March.\n",
            "example": "The plan was to have finished in March, and it has not started. / Had we written it down, we would have seen it in April. / The second review was to have been signed in June.",
            "examples": [
                "The plan was to have finished in March, and it has not started.",
                "Had we written it down, we would have seen it in April.",
                "The second review was to have been signed in June."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "The audit was to have closed in May, and it is still open.",
                        "The audit was to have close in May, and it is still open.",
                        "The audit was to closed in May, and it is still open.",
                        "The audit were to have closed in May, and it is still open."
                    ],
                    "answer": 0,
                    "why": "The pattern is was to have + past participle, and the singular subject takes was."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "The second payment was to have made in June.",
                        "The second payment was to been made in June.",
                        "The second payment was to have been made in June.",
                        "The second payment were to have been made in June."
                    ],
                    "answer": 2,
                    "why": "A payment is what was made, so the pattern needs been: was to have been made."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "The report was to have went out on Monday, and it has not.",
                        "The report was to have gone out on Monday, and it has not.",
                        "The report were to have gone out on Monday, and it has not.",
                        "The report was to have going out on Monday, and it has not."
                    ],
                    "answer": 1,
                    "why": "Have takes the participle: to have gone out."
                }
            ],
            "words_used": [
                "ambition",
                "choice",
                "intend",
                "regret"
            ],
            "guide_before_practice": true,
            "pattern": "was/were to have + past participle",
            "pattern_ar": "was/were to have + التصريف الثالث"
        },
        {
            "id": "B1G32",
            "order": 354,
            "level": "B1",
            "unit": "B1U8",
            "title_ar": "الالتزام والتحسّر في الماضي",
            "title_en": "Past obligation and regret",
            "rule_ar": "نستعمل should have + التصريف الثالث حين نقول إن شيئًا كان ينبغي أن يحدث ولم يحدث:\nWe should have judged the difficulty before we promised the date.\nونستعمل was/were to have + التصريف الثالث لخطة كان مقررًا أن تتم ولم تتم:\nThe second effort was to have started in May, and it never did.",
            "forms": [
                {
                    "label": "should have + التصريف الثالث",
                    "example": "We should have judged the difficulty before we promised the date."
                },
                {
                    "label": "was to have + التصريف الثالث",
                    "example": "The second effort was to have started in May, and it never did."
                },
                {
                    "label": "should not have + التصريف الثالث",
                    "example": "Nobody should have promised a date before the purpose was clear."
                }
            ],
            "common_mistake_ar": "should of بدل should have|\nWe should of judged the difficulty first.\nصياغة صحيحة|\nWe should have judged the difficulty first.\n",
            "example": "We should have judged the difficulty before we promised the date. / The second effort was to have started in May, and it never did. / Nobody should have promised a date before the purpose was clear.",
            "examples": [
                "We should have judged the difficulty before we promised the date.",
                "The second effort was to have started in May, and it never did.",
                "Nobody should have promised a date before the purpose was clear."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "options": [
                        "The effort should have been judged before the choice was made.",
                        "The effort should have being judged before the choice was made.",
                        "The effort should of been judged before the choice was made.",
                        "The effort should been judged before the choice was made."
                    ],
                    "answer": 0,
                    "q": "Which sentence is correct?",
                    "why": "Regret about the past takes should have + past participle."
                },
                {
                    "kind": "choice",
                    "options": [
                        "The second effort was to have start in May.",
                        "The second effort was to started in May.",
                        "The second effort was to have started in May.",
                        "The second effort was to have been starting in May."
                    ],
                    "answer": 2,
                    "q": "Which sentence is correct?",
                    "why": "A plan that did not happen takes was to have + past participle."
                },
                {
                    "kind": "choice",
                    "options": [
                        "The board should promised a date before the purpose was clear.",
                        "The board should not have promised a date before the purpose was clear.",
                        "The board should not have promise a date before the purpose was clear.",
                        "The board should not of promise a date before the purpose was clear."
                    ],
                    "answer": 1,
                    "q": "Which sentence is correct?",
                    "why": "A negative subject keeps should have + past participle."
                }
            ],
            "words_used": [
                "difficulty",
                "judge",
                "effort",
                "purpose"
            ],
            "guide_before_practice": true,
            "pattern": "should have + past participle (regret) against were to have + past participle (a plan that did not happen)",
            "pattern_ar": "should have + التصريف الثالث للتحسّر، وwere to have + التصريف الثالث لخطة لم تتم"
        }
    ];
