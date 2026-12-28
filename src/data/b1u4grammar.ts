// B1 U4's two grammar points: the present perfect continuous, which the unit's
// three texts carry from their first line, and the question tag that asks for
// confirmation rather than for news.
export const B1U4_GRAMMAR: any[] = [
        {
            "id": "B1G7",
            "order": 84,
            "level": "B1",
            "unit": "B1U4",
            "block": "H",
            "family": "",
            "title_ar": "المضارع التام المستمر",
            "title_en": "the present perfect continuous",
            "book_ref": "course word list",
            "rule_ar": "نتكلم عن شيء بدأ في الماضي وما زال مستمرًا الآن: have أو has + been + الفعل + ing. مع since نذكر نقطة البداية\nsince six\n، ومع for نذكر المدة\nfor two hours\n. الشكل لا يتغير مع الضمائر:\nI have been waiting\n، و\nhe has been working.",
            "forms": [
                {
                    "label": "since + نقطة بداية",
                    "example": "I have been waiting at the gate since six."
                },
                {
                    "label": "for + مدة",
                    "example": "The crew has been working for two hours."
                },
                {
                    "label": "سؤال",
                    "example": "How long have you been waiting for your baggage?"
                }
            ],
            "common_mistake_ar": "الخطأ|\nI am waiting at the gate since six.\nالصواب|\nI have been waiting at the gate since six.\n",
            "example": "I have been waiting at the gate since six. / The crew has been working for two hours. / How long have you been waiting for your baggage?",
            "examples": [
                "I have been waiting at the gate since six.",
                "The crew has been working for two hours.",
                "How long have you been waiting for your baggage?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ for the bus since seven.",
                    "options": [
                        "have been waiting",
                        "am waiting",
                        "wait",
                        "waited"
                    ],
                    "answer": 0,
                    "why": "بدأ في الماضي وما زال مستمرًا: have been + -ing."
                },
                {
                    "kind": "choice",
                    "q": "She ___ on the car since nine.",
                    "options": [
                        "is working",
                        "works",
                        "has been working",
                        "worked"
                    ],
                    "answer": 2,
                    "why": "مع she نستخدم has been + -ing."
                },
                {
                    "kind": "fix",
                    "wrong": "I am waiting for you since this morning.",
                    "accept": [
                        "I have been waiting for you since this morning."
                    ],
                    "why": "مع since نستخدم have been + -ing، لا المضارع المستمر."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "have",
                        "waiting",
                        "I",
                        "been",
                        "since",
                        "seven"
                    ],
                    "answer": "I have been waiting since seven.",
                    "sentenceAr": "أنتظر منذ السابعة.",
                    "why": "الترتيب: الفاعل، ثم have been ، ثم الفعل + ing، ثم since."
                },
                {
                    "kind": "choice",
                    "q": "How long ___ here? I'm sorry I'm late.",
                    "options": [
                        "are you waiting",
                        "have you been waiting",
                        "do you wait",
                        "did you wait"
                    ],
                    "answer": 1,
                    "why": "سؤال عن مدة مستمرة إلى الآن."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك تنتظر الأتوبيس منذ السابعة.",
                    "accept": [
                        "I have been waiting for the bus since seven.",
                        "I have been waiting since seven."
                    ],
                    "why": "have been + -ing مع since."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "baggage",
                "crew",
                "gate",
                "hours",
                "long",
                "since",
                "waiting",
                "working"
            ]
        },
        {
            "id": "B1G8",
            "order": 85,
            "level": "B1",
            "unit": "B1U4",
            "block": "H",
            "family": "",
            "title_ar": "السؤال القصير في آخر الجملة",
            "title_en": "question tags",
            "book_ref": "course word list",
            "rule_ar": "نضيف سؤالًا قصيرًا في آخر الجملة عندما نكون شبه متأكدين ونريد التأكيد. الجملة المثبتة تأخذ سؤالًا منفيًا:\nThe flight is delayed\n,\nisn't it?\nوالجملة المنفية تأخذ سؤالًا مثبتًا:\nYou haven't lost your baggage\n,\nhave you?\nنعيد نفس الفعل المساعد: is, are, was, were, do, does, did, have, has, can, will.",
            "forms": [
                {
                    "label": "مثبت ثم منفي",
                    "example": "The flight is delayed, isn't it?"
                },
                {
                    "label": "منفي ثم مثبت",
                    "example": "You haven't lost your baggage, have you?"
                },
                {
                    "label": "طلب مؤدب",
                    "example": "Send me a postcard, will you?"
                }
            ],
            "common_mistake_ar": "الخطأ|\nThe flight is delayed, doesn't it?\nالصواب|\nThe flight is delayed, isn't it?\n",
            "example": "The flight is delayed, isn't it? / You haven't lost your baggage, have you? / Send me a postcard, will you?",
            "examples": [
                "The flight is delayed, isn't it?",
                "You haven't lost your baggage, have you?",
                "Send me a postcard, will you?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "You can pay by card, ___?",
                    "options": [
                        "can you",
                        "don't you",
                        "isn't it",
                        "can't you"
                    ],
                    "answer": 3,
                    "why": "الجملة مثبتة وفيها can، فالسؤال منفي بـ can't."
                },
                {
                    "kind": "choice",
                    "q": "It arrived this morning, ___?",
                    "options": [
                        "did it",
                        "doesn't it",
                        "didn't it",
                        "wasn't it"
                    ],
                    "answer": 2,
                    "why": "الماضي البسيط يأخذ didn't."
                },
                {
                    "kind": "fix",
                    "wrong": "She has been calling all morning, isn't she?",
                    "accept": [
                        "She has been calling all morning, hasn't she?"
                    ],
                    "why": "الفعل المساعد هو has، فيعود في السؤال القصير."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "take",
                        "don't",
                        "You",
                        "off",
                        "at",
                        "four",
                        "you"
                    ],
                    "answer": "You take off at four, don't you?",
                    "sentenceAr": "أنت تقلع في الرابعة، أليس كذلك؟",
                    "why": "الجملة أولًا، ثم السؤال القصير في آخرها."
                },
                {
                    "kind": "choice",
                    "q": "The bus has been delayed, ___?",
                    "options": [
                        "hasn't it",
                        "has it",
                        "didn't it",
                        "isn't it"
                    ],
                    "answer": 0,
                    "why": "المضارع التام يأخذ hasn't."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تؤكد أن صديقك يقلع في الرابعة، وأنه حجز غرفة مزدوجة.",
                    "accept": [
                        "You take off at four, don't you? You booked a double, didn't you?",
                    "You take off at four, don't you? You booked a double room, didn't you?",
                        "You take off at four, don't you?"
                    ],
                    "why": "جملة مثبتة ثم سؤال قصير منفي."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "baggage",
                "delayed",
                "flight",
                "haven't",
                "isn't",
                "lost",
                "postcard",
                "send"
            ]
        },
        {
            "id": "B1G20",
            "order": 97,
            "level": "B1",
            "unit": "B1U4",
            "block": "H",
            "family": "A2-60",
            "title_ar": "ما تمّ وما زال يجري",
            "title_en": "the present perfect or the present continuous",
            "book_ref": "book B1 unit 1, p33",
            "rule_ar": "المضارع التام يقول إن الأمر تمّ:\nI have delivered the parcel.\nوالمضارع المستمر يقول إنه ما زال يجري:\nThe mechanic is still fixing the car.\nوكلمة still علامة على المضارع المستمر، لأن العمل لم ينتهِ.\nوalready و just علامتان على المضارع التام، لأن العمل انتهى:\nI have just signed the contract. وأفعال الحالة مثل know لا تأخذ ing، فنقول I have known him for ten years ولا نقول I am knowing.",
            "forms": [
                {
                    "label": "تمّ",
                    "example": "I have delivered the parcel."
                },
                {
                    "label": "ما زال يجري",
                    "example": "The mechanic is still fixing the car."
                },
                {
                    "label": "علامة التام",
                    "example": "I have already paid the fee. / I have just signed the contract."
                },
                {
                    "label": "علامة المستمر",
                    "example": "He is still working at the branch."
                }
            ],
            "common_mistake_ar": "الخطأ|\nI am knowing him for ten years.\nالصواب|\nI have known him for ten years.\n",
            "example": "I have delivered the parcel. / The mechanic is still fixing the car. / I have just signed the contract.",
            "examples": [
                "I have delivered the parcel.",
                "The mechanic is still fixing the car.",
                "I have just signed the contract."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "The match is over. We ___ watched all of it.",
                    "options": [
                        "are",
                        "is",
                        "were",
                        "have"
                    ],
                    "answer": 3,
                    "why": "انتهى الفيلم، فنستخدم المضارع التام."
                },
                {
                    "kind": "choice",
                    "q": "I am ___ reading the book you lent me.",
                    "options": [
                        "yet",
                        "still",
                        "already",
                        "just"
                    ],
                    "answer": 1,
                    "why": "still علامة على أن العمل ما زال يجري."
                },
                {
                    "kind": "fix",
                    "wrong": "I am knowing him for ten years.",
                    "accept": [
                        "I have known him for ten years."
                    ],
                    "why": "know لا تأتي في المستمر مع مدة، بل في المضارع التام."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "still",
                        "She",
                        "is",
                        "waiting"
                    ],
                    "answer": "She is still waiting.",
                    "sentenceAr": "هي ما زالت تنتظر.",
                    "why": "still بين is والفعل."
                },
                {
                    "kind": "choice",
                    "q": "I have ___ finished, so the report is ready.",
                    "options": [
                        "just",
                        "still",
                        "yet",
                        "now"
                    ],
                    "answer": 0,
                    "why": "just علامة على أن العمل انتهى الآن."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك ما زلت تكتب التقرير.",
                    "accept": [
                        "I am still writing the report."
                    ],
                    "why": "I am still writing the report."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "already",
                "branch",
                "car",
                "contract",
                "delivered",
                "fee",
                "fixing",
                "mechanic",
                "paid",
                "parcel",
                "signed",
                "working"
            ]
        },
        {
            "id": "B1G28",
            "order": 348,
            "level": "B1",
            "unit": "B1U4",
            "family": "B2G39",
            "title_ar": "الماضي التام المستمر",
            "title_en": "Past perfect continuous for activity in progress before a past event",
            "rule_ar": "had been + -ing تصف نشاطًا كان جاريًا قبل حدث ماضٍ، وتقول عادةً كم استمر أو كم كان شاقًا: I had been reading for an hour before I noticed the narrator. والحدث الماضي يأتي بعدها عادةً بـ before أو when. ولا نستخدم was been، ولا had + المصدر وحده.",
            "forms": [
                {
                    "label": "had been + -ing + مدة",
                    "example": "I had been reading for an hour before I noticed the narrator."
                },
                {
                    "label": "had been + -ing + before",
                    "example": "She had been carrying the letter for two days before she opened it."
                },
                {
                    "label": "had been + -ing مع فاعل جمع",
                    "example": "We had been arguing about the ending for an hour before we gave up."
                }
            ],
            "common_mistake_ar": "الخطأ|\nI was been reading for an hour before I noticed the narrator.\nالصواب|\nI had been reading for an hour before I noticed the narrator.\n",
            "example": "I had been reading for an hour before I noticed the narrator. / She had been carrying the letter for two days before she opened it. / We had been arguing about the ending for an hour before we gave up.",
            "examples": [
                "I had been reading for an hour before I noticed the narrator.",
                "She had been carrying the letter for two days before she opened it.",
                "We had been arguing about the ending for an hour before we gave up."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct about the wait?",
                    "options": [
                        "I had been waiting for the motive since chapter three.",
                        "I had waiting for the motive since chapter three.",
                        "I was been waiting for the motive since chapter three.",
                        "I had been wait for the motive since chapter three."
                    ],
                    "answer": 0,
                    "why": "had been + -ing, and since marks where the activity started."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence uses the past perfect continuous to say how long the activity had gone on?",
                    "options": [
                        "She had been running when the dog moved.",
                        "She had been running for two pages before the dog moved.",
                        "She was been running for two pages.",
                        "She had run for two pages before the dog moved."
                    ],
                    "answer": 1,
                    "why": "for two pages before the event is the duration the past perfect continuous carries."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "delayed",
                "crew",
                "passenger",
                "destination"
            ],
            "guide_before_practice": true,
            "pattern": "had been + -ing",
            "pattern_ar": "had been + الفعل + ing"
        }
    ];;
