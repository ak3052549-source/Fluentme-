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
            "book_ref": "course word list",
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
                    "sentenceAr": "المحاضر الذي يعلّمنا جديد.",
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
            "book_ref": "course word list",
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
                    "sentenceAr": "إذا راجعت، ستنجح.",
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
        },
        {
            "id": "B1G23",
            "order": 336,
            "level": "B1",
            "unit": "B1U5",
            "family": "B2G17",
            "title_ar": "جملة السبب بـ -ing",
            "title_en": "the -ing clause of reason",
            "rule_ar": "نستخدم جملة تبدأ بـ -ing لبيان سبب الحدث في الجملة الرئيسية، بمعنى «إذ» أو «لأنه». وفاعلها هو فاعل الجملة الرئيسية نفسه. وتأتي في أول الجملة أو بعدها، ولا تُقدَّم عليها because: نقول Knowing the tank was low, they restricted use to four hours a day.",
            "forms": [
                {
                    "label": "بفعل بسيط",
                    "example": "Facing a second dry winter, the council banned watering in the morning."
                },
                {
                    "label": "بـ having + تصريف ثالث",
                    "example": "Having lost half the rainfall, the farmers planted barley instead of wheat."
                },
                {
                    "label": "مع know",
                    "example": "Knowing the tank was low, they restricted use to four hours a day."
                }
            ],
            "common_mistake_ar": "الخطأ|\nBecause facing a second dry winter, the council banned watering.\nالصواب|\nFacing a second dry winter, the council banned watering.\n",
            "example": "Facing a second dry winter, the council banned watering in the morning. / Having lost half the rainfall, the farmers planted barley instead of wheat. / Knowing the tank was low, they restricted use to four hours a day.",
            "examples": [
                "Facing a second dry winter, the council banned watering in the morning.",
                "Having lost half the rainfall, the farmers planted barley instead of wheat.",
                "Knowing the tank was low, they restricted use to four hours a day."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence opens with an -ing clause of reason?",
                    "options": [
                        "Having read the report twice, she changed her mind about the vote.",
                        "She changed her mind about the vote having read the report twice.",
                        "Having read the report twice, her mind changed about the vote.",
                        "Because having read the report twice, she changed her mind."
                    ],
                    "answer": 0,
                    "why": "The -ing clause carries the reason and shares its subject with the main clause."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence keeps one subject in both clauses?",
                    "options": [
                        "Knowing the road was closed, the longer way round was taken by us.",
                        "Knowing the road was closed, it took us the longer way round.",
                        "Knowing the road was closed, we took the longer way round.",
                        "Known the road was closed, we took the longer way round."
                    ],
                    "answer": 2,
                    "why": "The -ing clause and the main clause must share the same subject: we."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "essay",
                "exam",
                "revise",
                "grade"
            ],
            "guide_before_practice": true,
            "pattern": "-ing clause, main clause",
            "pattern_ar": "جملة -ing، ثم الجملة الرئيسية"
        },
        {
            "id": "B1G25",
            "order": 344,
            "level": "B1",
            "unit": "B1U5",
            "family": "B2G24",
            "title_ar": "جملة الوصل غير المحدِّدة",
            "title_en": "non-defining relative clauses",
            "rule_ar": "جملة الوصل غير المحدِّدة تضيف معلومة عن شيء معروف أصلًا، وتوضع بين فاصلتين، ولا نستخدم فيها that. ومعناها أن المعلومة إضافية: لو حذفناها بقي المعنى قائمًا.",
            "forms": [
                {
                    "label": "which بين فاصلتين",
                    "example": "The side door, which is locked after eight, is the only entrance wide enough for a wheelchair."
                },
                {
                    "label": "who بين فاصلتين",
                    "example": "The manager, who had not measured the doorway, promised a ramp."
                },
                {
                    "label": "which للمفعول به بين فاصلتين",
                    "example": "The letter, which two hundred people signed, asked for one thing."
                }
            ],
            "common_mistake_ar": "الخطأ|\nThe side door, that is locked after eight, is the only entrance wide enough for a wheelchair.\nالصواب|\nThe side door, which is locked after eight, is the only entrance wide enough for a wheelchair.\n",
            "example": "The side door, which is locked after eight, is the only entrance wide enough for a wheelchair. / The manager, who had not measured the doorway, promised a ramp. / The letter, which two hundred people signed, asked for one thing.",
            "examples": [
                "The side door, which is locked after eight, is the only entrance wide enough for a wheelchair.",
                "The manager, who had not measured the doorway, promised a ramp.",
                "The letter, which two hundred people signed, asked for one thing."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence adds extra information between commas?",
                    "options": [
                        "The caretaker, who keeps the keys, lives on the ground floor.",
                        "The caretaker, that keeps the keys, lives on the ground floor.",
                        "The caretaker, who keeps the keys, he lives on the ground floor.",
                        "The caretaker, who keeps the keys, were living on the ground floor."
                    ],
                    "answer": 0,
                    "why": "Two commas and no that: the clause adds information rather than identifying."
                },
                {
                    "kind": "choice",
                    "q": "“The letters, which arrived on Monday, are in the drawer.” What does the clause do?",
                    "options": [
                        "It tells us which of several letters is meant.",
                        "It says the letters arrived in the drawer.",
                        "It adds information about letters already identified.",
                        "It says somebody else brought the letters."
                    ],
                    "answer": 2,
                    "why": "A non-defining clause adds information; it does not identify."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "aisle",
                "stage",
                "audience",
                "step"
            ],
            "guide_before_practice": true,
            "pattern": ", which + clause,",
            "pattern_ar": "، which + جملة،"
        },
        {
            "id": "B1G27",
            "order": 347,
            "level": "B1",
            "unit": "B1U5",
            "family": "B2G31",
            "title_ar": "so that + الفعل المساعد",
            "title_en": "so that + modal",
            "rule_ar": "نستخدم so that + الفاعل + can/could/will/would + المصدر للحديث عن غرض مقصود، ويصحّ مع المضارع أن يأتي الفعل في المضارع البسيط: so that the back row sees the movement. وso + صفة + that تعطي نتيجة لا غرضًا. وbecause تعطي سببًا لا غرضًا.",
            "forms": [
                {
                    "label": "so that + can + المصدر",
                    "example": "I demonstrate it slowly so that the newcomers can copy it."
                },
                {
                    "label": "so that + would + المصدر",
                    "example": "He lowered the music so that the room would hear him."
                },
                {
                    "label": "so + صفة + that",
                    "example": "The room was so quiet that I heard my own counting."
                }
            ],
            "common_mistake_ar": "الخطأ|\nI count out loud so that everybody hearing.\nالصواب|\nI count out loud so that everybody can hear.",
            "example": "I demonstrate it slowly so that the newcomers can copy it. / He lowered the music so that the room would hear him. / The room was so quiet that I heard my own counting.",
            "examples": [
                "I demonstrate it slowly so that the newcomers can copy it.",
                "He lowered the music so that the room would hear him.",
                "The room was so quiet that I heard my own counting."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence gives the intended purpose of the instruction?",
                    "options": [
                        "I stand at the front so that the back row can see the movement.",
                        "I stand at the front so that the back row seeing the movement.",
                        "I stood at the front so loudly that the room laughed.",
                        "I stand at the front because the back row sees the movement."
                    ],
                    "answer": 0,
                    "why": "So that takes a modal: can see, not sees."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence gives a result rather than a purpose?",
                    "options": [
                        "I turned the music down so that the room could hear me.",
                        "She counts in four so that the room moves together.",
                        "The music was so loud that the room could not hear me.",
                        "He demonstrated twice so that the newcomers could copy it."
                    ],
                    "answer": 2,
                    "why": "So + adjective + that gives a result; so that + modal gives a purpose."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "subject",
                "essay",
                "revise",
                "exam"
            ],
            "guide_before_practice": true,
            "pattern": "so that + subject + can / could + base verb",
            "pattern_ar": "so that + فاعل + can / could + المصدر"
        },
        {
            "id": "B1G33",
            "order": 355,
            "level": "B1",
            "unit": "B1U5",
            "title_ar": "الجملة الوصلية بـ whose و of which",
            "title_en": "Relative clauses with whose and of which",
            "rule_ar": "نستعمل whose للمالك بدل المضاف إليه، ولا نكرر الضمير بعدها:\nThe lecturer whose essay was published teaches in the same room.\nونستعمل of which للجزء من كل بعد اسم، ويأتي بعدها العدد مباشرة بلا them:\nThe library holds nine hundred subjects, of which two are taught here.",
            "forms": [
                {
                    "label": "whose للمالك",
                    "example": "The lecturer whose essay was published teaches in the same room."
                },
                {
                    "label": "of which للجزء من كل",
                    "example": "The library holds nine hundred subjects, of which two are taught here."
                },
                {
                    "label": "of which بعد الفاصلة",
                    "example": "The notebooks, of which only one set survived, went to every pupil."
                }
            ],
            "common_mistake_ar": "تكرار المضاف إليه بعد whose|\nThe lecturer whose his essay was published teaches here.\nصياغة صحيحة|\nThe lecturer whose essay was published teaches here.\n",
            "example": "The lecturer whose essay was published teaches in the same room. / The library holds nine hundred subjects, of which two are taught here. / The notebooks, of which only one set survived, went to every pupil.",
            "examples": [
                "The lecturer whose essay was published teaches in the same room.",
                "The library holds nine hundred subjects, of which two are taught here.",
                "The notebooks, of which only one set survived, went to every pupil."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "The pupil whose grade was raised moved to the top set.",
                        "The pupil whose its grade was raised moved to the top set.",
                        "The pupil who's grade was raised moved to the top set.",
                        "The pupil which grade was raised moved to the top set."
                    ],
                    "answer": 0,
                    "why": "Whose replaces the possessive and takes no second possessive after it."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "The college has four libraries, of which two of them have no catalogue.",
                        "The college has four libraries, which of two have no catalogue.",
                        "The college has four libraries, of which two have no catalogue.",
                        "The college has four libraries, of that two have no catalogue."
                    ],
                    "answer": 2,
                    "why": "Of which already means of them, so them cannot be added."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "The lecturer whose subject we are revising it answered the same day.",
                        "The lecturer whose subject we are revising answered the same day.",
                        "The lecturer whose we are revising subject answered the same day.",
                        "The lecturer of whose subject we are revising answered the same day."
                    ],
                    "answer": 1,
                    "why": "Whose comes before the noun it possesses and the clause carries no second subject."
                }
            ],
            "words_used": [
                "lecturer",
                "essay",
                "library",
                "subject"
            ],
            "guide_before_practice": true,
            "pattern": "Noun + whose + noun ... / noun, of which + number ...",
            "pattern_ar": "اسم + whose + اسم، واسم + فاصلة + of which + عدد"
        },
        {
            "id": "B1G37",
            "order": 360,
            "level": "B1",
            "unit": "B1U5",
            "title_ar": "جمل الغرض",
            "title_en": "Purpose clauses",
            "rule_ar": "نستعمل so that + فاعل + فعل حين يختلف الفاعلان:\nThe college prints the timetable so that pupils can plan the week.\nونستعمل to + المصدر حين يكون الفاعل واحدًا:\nShe revised every evening to keep her grade.\nوالنفي so as not to، وفي الماضي in order that + could.",
            "forms": [
                {
                    "label": "فاعلان مختلفان",
                    "example": "The college prints the timetable so that pupils can plan the week."
                },
                {
                    "label": "فاعل واحد",
                    "example": "She revised every evening to keep her grade."
                },
                {
                    "label": "غرض منفي",
                    "example": "We checked the essay twice so as not to lose marks."
                },
                {
                    "label": "غرض في الماضي",
                    "example": "The library opened late in order that students could finish."
                }
            ],
            "common_mistake_ar": "for قبل المصدر|\nShe revised every evening for to keep her grade.\nصياغة صحيحة|\nShe revised every evening to keep her grade.\n",
            "example": "The college prints the timetable so that pupils can plan the week. / She revised every evening to keep her grade. / We checked the essay twice so as not to lose marks. / The library opened late in order that students could finish.",
            "examples": [
                "The college prints the timetable so that pupils can plan the week.",
                "She revised every evening to keep her grade.",
                "We checked the essay twice so as not to lose marks.",
                "The library opened late in order that students could finish."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "The college opened a second library so that pupils could reach it.",
                        "The college opened a second library so that pupils can reached it.",
                        "The college opened a second library for to reach pupils.",
                        "The college opened a second library so that to reach pupils."
                    ],
                    "answer": 0,
                    "why": "So that takes a subject and a full verb, and for to is never correct."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "She checked the essay twice for to avoid a mistake.",
                        "She checked the essay twice so that avoid a mistake.",
                        "She checked the essay twice to avoid a mistake.",
                        "She checked the essay twice so as avoid a mistake."
                    ],
                    "answer": 2,
                    "why": "One subject takes to and the infinitive; so as needs to before the verb."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "We moved the class so as not lose the notes.",
                        "We moved the class so as not to lose the notes.",
                        "We moved the class for not to lose the notes.",
                        "We moved the class so that not lose the notes."
                    ],
                    "answer": 1,
                    "why": "The negative purpose is so as not to with the infinitive."
                }
            ],
            "words_used": [
                "pupil",
                "grade",
                "essay",
                "library"
            ],
            "guide_before_practice": true,
            "pattern": "so that / in order that + subject + verb / to / so as to + infinitive",
            "pattern_ar": "so that + فاعل + فعل، أو to / so as to + مصدر"
        },
        {
            "id": "B1G38",
            "order": 362,
            "level": "B1",
            "unit": "B1U5",
            "title_ar": "شبه الجملة للمرجع والنتيجة",
            "title_en": "Participle clauses of reason and result",
            "rule_ar": "شبه الجملة بـ -ing أو having + التصريف الثالث تشرح السبب، وفاعلها هو فاعل الجملة الرئيسية:\nHaving revised every week, she kept her grade.\nوبـ -ing بعد الجملة الرئيسية تأتي النتيجة:\nThe grades were posted in June, leaving two pupils without a place.\nوحين يكون الفاعل مفعولًا تأتي -ed: Written in March, the rule reached the library in June.",
            "forms": [
                {
                    "label": "السبب بـ -ing",
                    "example": "Reading the essay twice, the tutor found the same error in both drafts."
                },
                {
                    "label": "السبب",
                    "example": "Having revised every week, she kept her grade."
                },
                {
                    "label": "النتيجة",
                    "example": "The grades were posted in June, leaving two pupils without a place."
                },
                {
                    "label": "المبني للمجهول",
                    "example": "Written in March, the rule reached the library in June."
                }
            ],
            "common_mistake_ar": "صياغة يختلف فيها فاعل شبه الجملة عن فاعل الجملة الرئيسية|\nHaving revised every week, the grade was kept.\nصياغة يكون فاعل شبه الجملة هو فاعل الجملة الرئيسية|\nHaving revised every week, she kept her grade.\n",
            "example": "Reading the essay twice, the tutor found the same error in both drafts. / Having revised every week, she kept her grade. / The grades were posted in June, leaving two pupils without a place. / Written in March, the rule reached the library in June.",
            "examples": [
                "Reading the essay twice, the tutor found the same error in both drafts.",
                "Having revised every week, she kept her grade.",
                "The grades were posted in June, leaving two pupils without a place.",
                "Written in March, the rule reached the library in June."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "Having checked the grades twice, she found the same error.",
                        "Having checked the grades twice, she find the same error.",
                        "Having check the grades twice, she found the same error.",
                        "Checked the grades twice, having she found the same error."
                    ],
                    "answer": 0,
                    "why": "Having + participle names the reason, and the main clause keeps its own tense: she found."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "The rule was written in March, left two sites out.",
                        "The rule was written in March, leaves two sites out.",
                        "The rule was written in March, leaving two sites out.",
                        "The rule was written in March, leaving two sites out it."
                    ],
                    "answer": 2,
                    "why": "The result is -ing whatever the main clause tense: leaving two sites out."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "Writing in June, the guidance reached only one region.",
                        "Written in June, the guidance reached only one region.",
                        "Written in June, the guidance reach only one region.",
                        "Written in June, the guidance was reached only one region."
                    ],
                    "answer": 1,
                    "why": "The guidance was written, so the clause is passive: written in June."
                }
            ],
            "words_used": [
                "essay",
                "revise",
                "pupil",
                "library"
            ],
            "guide_before_practice": true,
            "pattern": "-ing or having + past participle for reason, -ing for result, -ed for a passive subject",
            "pattern_ar": "شبه جملة بـ -ing أو having + التصريف الثالث للسبب، وبـ -ing للنتيجة، وبـ -ed حين يكون الفاعل مفعولًا"
        }
    ];
