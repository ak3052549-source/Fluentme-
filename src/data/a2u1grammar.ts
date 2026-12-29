// A2 U1's three points. Written to the A1 standard: the rule opens with the
// meaning and its second sentence carries the insight, the forms table is what
// the learner copies, the mistake is written wrong form first, and the six
// exercises cover choice, fix, order and say.
export const A2U1_GRAMMAR: any[] = [
    {
        "id": "A2G1",
        "order": 62,
        "level": "A2",
        "unit": "A2U1",
        "block": "E",
        "family": "G8",
        "title_ar": "Could: الطلب المؤدب",
        "title_en": "could for polite requests",
        "book_ref": "",
        "rule_ar": "للطلب بلطف نستخدم Could بدل Can:\nCould you help me?\nولطلب شيء لنفسك:\nCould I borrow your pen?\nو Could أهدأ من Can، فنستخدمها مع من لا نعرفه أو مع المدير، و can تبقى مع الأصدقاء. وبعد Could يأتي الفعل في المصدر بلا to.",
        "forms": [
            {
                "label": "طلب من شخص",
                "example": "Could you help me? / Could you say that again?"
            },
            {
                "label": "طلب شيء لنفسك",
                "example": "Could I borrow your pen? / Could I have a glass of water?"
            },
            {
                "label": "موافقة",
                "example": "Sure. / Of course. / Yes, here you are."
            },
            {
                "label": "رفض مؤدب",
                "example": "Sorry, I can't. / Sorry, not now."
            }
        ],
        "common_mistake_ar": "الخطأ|\nCould you to help me?\nالصواب|\nCould you help me?\n",
        "example": "Could you help me with this form? / Could I borrow your pen? / Sorry, I can't right now.",
        "examples": [
            "Could you help me with this form?",
            "Could I borrow your pen?",
            "Sorry, I can't right now."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ you open the window, please?",
                "options": [
                    "Could",
                    "Do",
                    "Are",
                    "Is"
                ],
                "answer": 0,
                "why": "الطلب المؤدب يبدأ بـ Could you."
            },
            {
                "kind": "choice",
                "q": "___ I use your phone for a minute?",
                "options": [
                    "Have",
                    "Could",
                    "Am",
                    "Do"
                ],
                "answer": 1,
                "why": "لطلب شيء لنفسك: Could I."
            },
            {
                "kind": "fix",
                "wrong": "Could you to repeat that?",
                "accept": [
                    "Could you repeat that?",
                    "Could you repeat that, please?"
                ],
                "why": "بعد Could يأتي الفعل بلا to."
            },
            {
                "kind": "order",
                "tokens": [
                    "lend",
                    "me",
                    "?",
                    "your",
                    "you",
                    "pen",
                    "Could"
                ],
                "answer": "Could you lend me your pen?",
                "sentenceAr": "هل يمكنك أن تعيرني قلمك؟",
                "why": "Could ثم you ثم الفعل ثم me ثم الشيء."
            },
            {
                "kind": "choice",
                "q": "Could you say that again? — ___.",
                "options": [
                    "You're welcome",
                    "Yes, I am",
                    "Of course",
                    "Not at all"
                ],
                "answer": 2,
                "why": "الموافقة على الطلب: Of course."
            },
            {
                "kind": "say",
                "prompt_ar": "تطلب من زميلك أن يعيد ما قاله بلطف.",
                "accept": [
                    "Could you repeat that?",
                    "Could you repeat that, please?",
                    "Could you say that again?",
                    "Could you say that again, please?"
                ],
                "why": "Could you repeat that, please?"
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "borrow",
            "can't",
            "course",
            "form",
            "glass",
            "pen",
            "right",
            "sorry",
            "sure",
            "water"
        ]
    },
    {
        "id": "A2G2",
        "order": 63,
        "level": "A2",
        "unit": "A2U1",
        "block": "B",
        "family": "G1",
        "title_ar": "الضمائر الانعكاسية: myself و yourself و herself",
        "title_en": "reflexive pronouns",
        "book_ref": "",
        "rule_ar": "نستخدم الضمير الانعكاسي حين يكون الفاعل والمفعول شخصًا واحدًا:\nI introduced myself.\nوبعد by تعني أنك فعلت الشيء وحدك بلا مساعدة:\nI did it by myself.\nولا نضيفها بعد فعل لا يحتاج مفعولًا، فنقول\nI woke up\nوليس\nI woke up myself.",
        "forms": [
            {
                "label": "أنا",
                "example": "I introduced myself. / I did it by myself."
            },
            {
                "label": "أنت",
                "example": "Help yourself to coffee. / Did you paint it by yourself?"
            },
            {
                "label": "هو وهي",
                "example": "He hurt himself. / She introduced herself."
            },
            {
                "label": "نحن وهم",
                "example": "We enjoyed ourselves. / They introduced themselves."
            }
        ],
        "common_mistake_ar": "الخطأ|\nI introduced me to the team.\nالصواب|\nI introduced myself to the team.\n",
        "example": "I introduced myself to the team. / She introduced herself to the manager. / Did you do it by yourself?",
        "examples": [
            "I introduced myself to the team.",
            "She introduced herself to the manager.",
            "Did you do it by yourself?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "She introduced ___ to the new manager.",
                "options": [
                    "her",
                    "hers",
                    "she",
                    "herself"
                ],
                "answer": 3,
                "why": "الفاعل والمفعول شخص واحد، فنستخدم herself."
            },
            {
                "kind": "choice",
                "q": "We enjoyed ___ at the party.",
                "options": [
                    "ourselves",
                    "our",
                    "us",
                    "we"
                ],
                "answer": 0,
                "why": "مع we نستخدم ourselves."
            },
            {
                "kind": "fix",
                "wrong": "He hurt him when he fell.",
                "accept": [
                    "He hurt himself when he fell."
                ],
                "why": "هو نفسه من وقع، فنستخدم himself."
            },
            {
                "kind": "order",
                "tokens": [
                    "the",
                    ".",
                    "introduced",
                    "myself",
                    "to",
                    "I",
                    "team"
                ],
                "answer": "I introduced myself to the team.",
                "sentenceAr": "قدّمت نفسي إلى الفريق.",
                "why": "الفعل ثم الضمير الانعكاسي ثم to."
            },
            {
                "kind": "choice",
                "q": "Did you paint the room by ___?",
                "options": [
                    "myself",
                    "yourself",
                    "you",
                    "your"
                ],
                "answer": 1,
                "why": "by + الضمير الانعكاسي تعني وحدك."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إنك فعلت شيئًا وحدك بلا مساعدة.",
                "accept": [
                    "I did it by myself.",
                    "I did it myself."
                ],
                "why": "I did it by myself."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "coffee",
            "enjoyed",
            "herself",
            "himself",
            "hurt",
            "introduced",
            "manager",
            "myself",
            "ourselves",
            "paint",
            "team",
            "themselves",
            "yourself"
        ]
    },
    {
        "id": "A2G20",
        "order": 81,
        "level": "A2",
        "unit": "A2U1",
        "block": "F",
        "family": "G23",
        "from": "A1 U2 G23",
        "title_ar": "أدوات الاستفهام",
        "title_en": "question words",
        "book_ref": "",
        "rule_ar": "أدوات الاستفهام تبدأ بها الجملة لنسأل عن شيء محدّد:\nWho للأشخاص، Where للمكان، When للوقت، What للشيء، How للطريقة.\nوبعدها يأتي الفعل المساعد أو فعل be: Where is the entrance? / What does this word mean?",
        "forms": [
            {
                "label": "who عن شخص",
                "example": "Who is your manager? / Who is at reception?"
            },
            {
                "label": "where عن مكان",
                "example": "Where is the entrance? / Where is the printer?"
            },
            {
                "label": "when عن وقت",
                "example": "When is the meeting? / When is the break?"
            },
            {
                "label": "what و how",
                "example": "What does this word mean? / How do you spell your name?"
            }
        ],
        "common_mistake_ar": "أداة السؤال ثم الفعل المساعد ثم الفاعل\nالخطأ|\nWhere the entrance is?\nالصواب|\nWhere is the entrance?\n",
        "example": "Where is the entrance? / When is the meeting? / How do you spell your name?",
        "examples": [
            "Where is the entrance?",
            "When is the meeting?",
            "How do you spell your name?"
        ],
        "words_used": [
            "entrance",
            "meeting",
            "manager",
            "reception",
            "printer",
            "spell",
            "mean",
            "badge",
            "form",
            "signature"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ is the entrance? — Next to reception.",
                "options": [
                    "Who",
                    "What",
                    "Where",
                    "When"
                ],
                "answer": 2,
                "why": "السؤال عن المكان يبدأ بـ Where."
            },
            {
                "kind": "choice",
                "q": "___ is the meeting? — At ten.",
                "options": [
                    "Where",
                    "Who",
                    "How",
                    "When"
                ],
                "answer": 3,
                "why": "السؤال عن الوقت يبدأ بـ When."
            },
            {
                "kind": "choice",
                "q": "___ does this word mean?",
                "options": [
                    "What",
                    "Who",
                    "Where",
                    "When"
                ],
                "answer": 0,
                "why": "السؤال عن المعنى يبدأ بـ What."
            },
            {
                "kind": "fix",
                "wrong": "Where the printer is?",
                "accept": [
                    "Where is the printer?"
                ],
                "why": "أداة السؤال ثم is ثم الفاعل."
            },
            {
                "kind": "order",
                "tokens": [
                    "How",
                    "do",
                    "you",
                    "spell",
                    "your",
                    "name",
                    "?"
                ],
                "answer": "How do you spell your name?",
                "sentenceAr": "كيف تكتب اسمك؟",
                "why": "How ثم do ثم الفاعل ثم الفعل."
            },
            {
                "kind": "say",
                "prompt_ar": "تسأل زميلك متى تكون الاستراحة.",
                "accept": [
                    "When is the break?",
                        "When's the break?"
                ],
                "why": "السؤال عن الوقت بأداة الاستفهام: when ثم is ثم الفاعل."
            }
        ]
    },
    {
        "id": "A2G21",
        "order": 82,
        "level": "A2",
        "unit": "A2U1",
        "block": "F",
        "family": "G40",
        "from": "A1 U5 G40",
        "title_ar": "المضارع البسيط: السؤال بـ do و does",
        "title_en": "present simple: yes/no questions with do and does",
        "book_ref": "",
        "rule_ar": "نسأل سؤالًا جوابه نعم أو لا بـ Do أو Does ثم الفاعل ثم المصدر:\nDo you have your badge?\nDoes the manager know?\nو Does مع he و she و it، والفعل بعدها مصدر بلا s.",
        "forms": [
            {
                "label": "Do مع I و you و we و they",
                "example": "Do you have your badge? / Do they work here?"
            },
            {
                "label": "Does مع he و she",
                "example": "Does the manager know? / Does she need a form?"
            },
            {
                "label": "جواب قصير",
                "example": "Yes, I do. / No, she doesn't."
            },
            {
                "label": "سؤال منفي",
                "example": "Don't you have your badge?"
            }
        ],
        "common_mistake_ar": "بعد Does يعود الفعل إلى المصدر\nالخطأ|\nDoes the manager knows?\nالصواب|\nDoes the manager know?\n",
        "example": "Do you have your badge? / Does the manager know about the meeting? / No, she doesn't.",
        "examples": [
            "Do you have your badge?",
            "Does the manager know about the meeting?",
            "No, she doesn't."
        ],
        "words_used": [
            "badge",
            "manager",
            "meeting",
            "form",
            "colleague",
            "printer",
            "email",
            "signature",
            "reception",
            "visitor"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ you have your badge?",
                "options": [
                    "Have",
                    "Do",
                    "Does",
                    "Are"
                ],
                "answer": 1,
                "why": "مع you نبدأ بـ Do."
            },
            {
                "kind": "choice",
                "q": "___ the manager know about the meeting?",
                "options": [
                    "Is",
                    "Has",
                    "Does",
                    "Do"
                ],
                "answer": 2,
                "why": "مع he/she/it نبدأ بـ Does."
            },
            {
                "kind": "choice",
                "q": "Does she ___ a signature?",
                "options": [
                    "needs",
                    "needing",
                    "needed",
                    "need"
                ],
                "answer": 3,
                "why": "بعد Does المصدر: need."
            },
            {
                "kind": "fix",
                "wrong": "Does the manager knows the visitor?",
                "accept": [
                    "Does the manager know the visitor?"
                ],
                "why": "بعد Does المصدر بلا s."
            },
            {
                "kind": "order",
                "tokens": [
                    "Do",
                    "you",
                    "work",
                    "with",
                    "the",
                    "new",
                    "colleague",
                    "?"
                ],
                "answer": "Do you work with the new colleague?",
                "sentenceAr": "هل تعمل مع الزميل الجديد؟",
                "why": "Do ثم الفاعل ثم المصدر."
            },
            {
                "kind": "say",
                "prompt_ar": "تسأل زميلك إن كانت الطابعة تعمل. الطابعة آلة، والفعل هنا فعل عادي.",
                "accept": [
                    "Does the printer work?"
                ],
                "why": "مع الفعل العادي: does ثم الفاعل ثم الفعل في المصدر، بلا s."
            }
        ]
    },
    {
        "id": "A2G22",
        "order": 83,
        "level": "A2",
        "unit": "A2U1",
        "block": "F",
        "family": "G46",
        "from": "A1 U6 G46",
        "title_ar": "المضارع المستمر: المنفي",
        "title_en": "present continuous: negative",
        "book_ref": "",
        "rule_ar": "نقول إن شيئًا لا يحدث الآن بـ am/is/are + not + الفعل + ing:\nI'm not waiting for the manager.\nShe isn't using the printer.\nوالاختصار هو isn't و aren't و I'm not، ولا نقول amn't.",
        "forms": [
            {
                "label": "I",
                "example": "I'm not waiting for the manager."
            },
            {
                "label": "he / she / it",
                "example": "She isn't using the printer. / The photocopier isn't working."
            },
            {
                "label": "you / we / they",
                "example": "They aren't working today. / We aren't busy this morning."
            },
            {
                "label": "اختصار",
                "example": "is not -> isn't / are not -> aren't"
            }
        ],
        "common_mistake_ar": "الفعل بعد am/is/are يأخذ ing\nالخطأ|\nShe isn't use the printer\nالصواب|\nShe isn't using the printer\n",
        "example": "I'm not waiting for the manager. / She isn't using the printer. / They aren't working today.",
        "examples": [
            "I'm not waiting for the manager.",
            "She isn't using the printer.",
            "They aren't working today."
        ],
        "words_used": [
            "manager",
            "printer",
            "photocopy",
            "busy",
            "reception",
            "email",
            "meeting",
            "colleague"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "I ___ waiting for the manager.",
                "options": [
                    "'m not",
                    "isn't",
                    "aren't",
                    "not"
                ],
                "answer": 0,
                "why": "مع I نستخدم 'm not."
            },
            {
                "kind": "choice",
                "q": "She ___ using the printer.",
                "options": [
                    "doesn't",
                    "isn't",
                    "aren't",
                    "'m not"
                ],
                "answer": 1,
                "why": "مع she نستخدم isn't."
            },
            {
                "kind": "choice",
                "q": "They ___ working today.",
                "options": [
                    "'m not",
                    "don't",
                    "aren't",
                    "isn't"
                ],
                "answer": 2,
                "why": "مع they نستخدم aren't."
            },
            {
                "kind": "fix",
                "wrong": "She isn't use the printer.",
                "accept": [
                    "She isn't using the printer."
                ],
                "why": "بعد isn't يأتي الفعل + ing."
            },
            {
                "kind": "order",
                "tokens": [
                    "We",
                    "aren't",
                    "busy",
                    "this",
                    "morning"
                ],
                "answer": "We aren't busy this morning.",
                "sentenceAr": "نحن غير مشغولين هذا الصباح.",
                "why": "aren't ثم الصفة."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إنك لا تنتظر المدير الآن.",
                "accept": [
                    "I am not waiting for the manager.",
                        "I'm not waiting for the manager."
                ],
                "why": "النفي في المضارع المستمر: am/is/are ثم not ثم الفعل بـ ing."
            }
        ]
    },
    {
        "id": "A2G23",
        "order": 84,
        "level": "A2",
        "unit": "A2U1",
        "block": "F",
        "family": "G49",
        "from": "A1 U7 G49",
        "title_ar": "المضارع المستمر: السؤال والجواب القصير",
        "title_en": "present continuous: questions and short answers",
        "book_ref": "",
        "rule_ar": "نسأل عما يحدث الآن بـ am/is/are ثم الفاعل ثم الفعل + ing:\nAre you waiting for the manager?\nIs she using the printer?\nوالجواب القصير Yes, I am. / No, I'm not. بلا تكرار الفعل.",
        "forms": [
            {
                "label": "Are + you/we/they",
                "example": "Are you waiting for the manager? / Are they busy?"
            },
            {
                "label": "Is + he/she/it",
                "example": "Is she using the printer? / Is the photocopier working?"
            },
            {
                "label": "سؤال بأداة",
                "example": "What are you doing? / Who is waiting at reception?"
            },
            {
                "label": "جواب قصير",
                "example": "Yes, I am. / No, she isn't."
            }
        ],
        "common_mistake_ar": "في الجواب القصير نعيد am/is/are فقط\nالخطأ|\nYes, I'm waiting\nالصواب|\nYes, I am\n",
        "example": "Are you waiting for the manager? / Is she using the printer? / No, she isn't.",
        "examples": [
            "Are you waiting for the manager?",
            "Is she using the printer?",
            "No, she isn't."
        ],
        "words_used": [
            "manager",
            "printer",
            "photocopy",
            "reception",
            "busy",
            "meeting",
            "email",
            "colleague"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ you waiting for the manager?",
                "options": [
                    "Is",
                    "Do",
                    "Does",
                    "Are"
                ],
                "answer": 3,
                "why": "مع you نبدأ بـ Are."
            },
            {
                "kind": "choice",
                "q": "___ she using the printer?",
                "options": [
                    "Is",
                    "Are",
                    "Does",
                    "Do"
                ],
                "answer": 0,
                "why": "مع she نبدأ بـ Is."
            },
            {
                "kind": "choice",
                "q": "What ___ you doing?",
                "options": [
                    "does",
                    "are",
                    "is",
                    "do"
                ],
                "answer": 1,
                "why": "مع you نستخدم are."
            },
            {
                "kind": "fix",
                "prompt_ar": "صديقك سألك: Are you waiting for the manager? أجب بجواب قصير مثبت.",
                "wrong": "Yes, I'm waiting.",
                "accept": [
                    "Yes, I am."
                ],
                "why": "الجواب القصير يعيد are/is فقط."
            },
            {
                "kind": "order",
                "tokens": [
                    "Is",
                    "the",
                    "photocopier",
                    "working",
                    "?"
                ],
                "answer": "Is the photocopier working?",
                "sentenceAr": "هل آلة التصوير تعمل؟",
                "why": "Is ثم الفاعل ثم الفعل + ing."
            },
            {
                "kind": "say",
                "prompt_ar": "تسأل إن كانت هي تستخدم الطابعة الآن.",
                "accept": [
                    "Is she using the printer?"
                ],
                "why": "السؤال في المضارع المستمر: is ثم الفاعل ثم الفعل بـ ing."
            }
        ]
    },
    {
        "id": "A2G24",
        "order": 85,
        "level": "A2",
        "unit": "A2U1",
        "block": "F",
        "family": "G50",
        "from": "A1 U7 G50",
        "title_ar": "المضارع البسيط: السؤال بأداة استفهام",
        "title_en": "present simple: wh-questions",
        "book_ref": "",
        "rule_ar": "نسأل بأداة الاستفهام ثم do أو does ثم الفاعل ثم المصدر:\nWhere does the meeting start?\nWhat time do you finish?\nولا يأخذ الفعل s بعد does.",
        "forms": [
            {
                "label": "where عن المكان",
                "example": "Where does the meeting start? / Where do you work?"
            },
            {
                "label": "what عن الشيء",
                "example": "What do you need? / What time does the break start?"
            },
            {
                "label": "when و how",
                "example": "When do you finish? / How do you spell your name?"
            },
            {
                "label": "does مع he و she",
                "example": "Where does the manager sit? / When does she arrive?"
            }
        ],
        "common_mistake_ar": "بعد does يعود الفعل إلى المصدر\nالخطأ|\nWhere does the manager sits?\nالصواب|\nWhere does the manager sit?\n",
        "example": "Where does the meeting start? / What do you need? / When does the break start?",
        "examples": [
            "Where does the meeting start?",
            "What do you need?",
            "When does the break start?"
        ],
        "words_used": [
            "meeting",
            "break",
            "manager",
            "email",
            "form",
            "signature",
            "reception",
            "printer"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Where ___ the meeting start?",
                "options": [
                    "is",
                    "has",
                    "does",
                    "do"
                ],
                "answer": 2,
                "why": "مع the meeting نستخدم does."
            },
            {
                "kind": "choice",
                "q": "What ___ you need?",
                "options": [
                    "does",
                    "are",
                    "have",
                    "do"
                ],
                "answer": 3,
                "why": "مع you نستخدم do."
            },
            {
                "kind": "choice",
                "q": "Where does the manager ___?",
                "options": [
                    "sit",
                    "sits",
                    "sitting",
                    "to sit"
                ],
                "answer": 0,
                "why": "بعد does المصدر: sit."
            },
            {
                "kind": "fix",
                "wrong": "Where does the manager sits?",
                "accept": [
                    "Where does the manager sit?"
                ],
                "why": "بعد does المصدر بلا s."
            },
            {
                "kind": "order",
                "tokens": [
                    "When",
                    "does",
                    "the",
                    "break",
                    "start",
                    "?"
                ],
                "answer": "When does the break start?",
                "sentenceAr": "متى يبدأ الاستراحة؟",
                "why": "الأداة ثم does ثم الفاعل ثم المصدر."
            },
            {
                "kind": "say",
                "prompt_ar": "تسأل زميلك الجديد أين يعمل.",
                "accept": [
                    "Where do you work?"
                ],
                "why": "أداة الاستفهام where ثم do ثم الفاعل ثم الفعل في المصدر."
            }
        ]
    }
,
    {
        "id": "A2G31",
        "order": 325,
        "level": "A2",
        "unit": "A2U1",
        "block": "A",
        "family": "G1",
        "title_ar": "الضمائر: الفاعل والمفعول والملكية",
        "title_en": "subject, object and possessive pronouns",
        "book_ref": "",
        "rule_ar": "الضمير يحل مكان الاسم فلا نكرره:\nMy manager called me, so I called her back.\nفي المثال my ملكية، وme مفعول، وI فاعل، وher مفعول.\nالفاعل يأتي قبل الفعل (I, you, he, she, it, we, they)، والمفعول يأتي بعد الفعل أو بعد حرف الجر (me, you, him, her, it, us, them)، والملكية تأتي قبل الاسم (my, your, his, her, its, our, their). والفاعل لا يُستعمل مفعولًا، والمفعول لا يُستعمل فاعلًا.",
        "forms": [
            {
                "label": "فاعل",
                "example": "I / you / he / she / it / we / they"
            },
            {
                "label": "مفعول",
                "example": "me / you / him / her / it / us / them"
            },
            {
                "label": "ملكية",
                "example": "my / your / his / her / its / our / their"
            },
            {
                "label": "مع الاسم",
                "example": "my badge / our team / his meeting"
            }
        ],
        "common_mistake_ar": "الخطأ|\nI sent an email to he.\nالصواب|\nI sent an email to him.\n",
        "example": "My manager called me, so I called her back.",
        "examples": [
            "My manager called me, so I called her back.",
            "Our team meets at nine and I bring the forms.",
            "The visitor lost his badge at the entrance."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "This is my badge. Can you keep ___ for me?",
                "options": [
                    "it",
                    "its",
                    "it's",
                    "they"
                ],
                "answer": 0,
                "why": "بعد الفعل يأتي ضمير المفعول it، وهو ضمير الشيء نفسه."
            },
            {
                "kind": "choice",
                "q": "Our manager is busy. ___ is in a meeting.",
                "options": [
                    "She",
                    "Her",
                    "Hers",
                    "Him"
                ],
                "answer": 0,
                "why": "الفاعل قبل الفعل is، فنجد ضمير الفاعل She."
            },
            {
                "kind": "choice",
                "q": "The visitors are waiting. Please show ___ the entrance.",
                "options": [
                    "they",
                    "them",
                    "their",
                    "theirs"
                ],
                "answer": 1,
                "why": "المفعول بعد الفعل show، فنستخدم them."
            },
            {
                "kind": "fix",
                "wrong": "I gave the form to she.",
                "accept": [
                    "I gave the form to her."
                ],
                "why": "بعد حرف الجر to يأتي ضمير المفعول her لا ضمير الفاعل."
            },
            {
                "kind": "order",
                "tokens": [
                    "to",
                    "the",
                    "gave",
                    "I",
                    "her",
                    "form",
                    "."
                ],
                "answer": "I gave the form to her.",
                "sentenceAr": "أعطيتها النموذج.",
                "why": "الفاعل I ثم الفعل gave ثم الشيء ثم to ثم المفعول her."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إن مديرك اتصل بك وأنك أرسلت له بريدًا.",
                "accept": [
                    "My manager called me and I sent him an email.",
                    "My manager called me, so I sent him an email."
                ],
                "why": "My manager called me and I sent him an email."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "manager",
            "colleague",
            "team",
            "meeting",
            "entrance",
            "badge",
            "form",
            "visitor"
        ]
    },
    {
        "id": "A2G32",
        "order": 326,
        "level": "A2",
        "unit": "A2U1",
        "block": "A",
        "family": "G20",
        "title_ar": "السؤال بـ be: where وwho وwhat",
        "title_en": "be: wh-questions",
        "book_ref": "",
        "rule_ar": "نسأل عن المكان أو الشخص أو الشيء بـ be، فنقدّم أداة السؤال على الفعل:\nWhere is the meeting? / Who is your manager?\nالترتيب: أداة السؤال ثم be ثم الفاعل. ولا نكرر be بعد الفاعل.\nمع الجمع نستخدم are: Where are the forms? ومع I نستخدم am: Why am I here?\nوالجواب القصير يعيد be وحدها: It is in reception. / He is my manager.",
        "forms": [
            {
                "label": "عن المكان",
                "example": "Where is the entrance? / Where are the forms?"
            },
            {
                "label": "عن الشخص",
                "example": "Who is your manager? / Who are the visitors?"
            },
            {
                "label": "عن الشيء",
                "example": "What is this? / What are these?"
            },
            {
                "label": "عن الوقت",
                "example": "When is the meeting?"
            },
            {
                "label": "عن السبب",
                "example": "Why are you late?"
            }
        ],
        "common_mistake_ar": "الخطأ|\nWhere the meeting is?\nالصواب|\nWhere is the meeting?\n",
        "example": "Where is the meeting? It is in reception on the first floor.",
        "examples": [
            "Where is the meeting? It is in reception on the first floor.",
            "Who is the visitor at the entrance?",
            "What is your email address?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ is the printer? It is next to the entrance.",
                "options": [
                    "Where",
                    "Who",
                    "What",
                    "When"
                ],
                "answer": 0,
                "why": "السؤال عن المكان يبدأ بـ Where."
            },
            {
                "kind": "choice",
                "q": "___ is your manager? The man with the blue badge.",
                "options": [
                    "What",
                    "Who",
                    "Where",
                    "Why"
                ],
                "answer": 1,
                "why": "السؤال عن شخص يبدأ بـ Who."
            },
            {
                "kind": "choice",
                "q": "___ are the forms? They are on your desk.",
                "options": [
                    "Where",
                    "Who",
                    "What",
                    "Why"
                ],
                "answer": 0,
                "why": "الجمع forms يحتاج are، والسؤال عن مكانها Where."
            },
            {
                "kind": "fix",
                "wrong": "Where the reception is?",
                "accept": [
                    "Where is the reception?"
                ],
                "why": "be يأتي قبل الفاعل في السؤال: Where is the reception?"
            },
            {
                "kind": "order",
                "tokens": [
                    "?",
                    "the",
                    "is",
                    "Where",
                    "meeting"
                ],
                "answer": "Where is the meeting?",
                "sentenceAr": "أين الاجتماع؟",
                "why": "أداة السؤال ثم be ثم الفاعل."
            },
            {
                "kind": "say",
                "prompt_ar": "تسأل زميلك عن مكان الاجتماع.",
                "accept": [
                    "Where is the meeting?",
                    "Where is the meeting, please?"
                ],
                "why": "Where is the meeting?"
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "manager",
            "colleague",
            "team",
            "meeting",
            "entrance",
            "badge",
            "form",
            "email",
            "visitor",
            "reception",
            "printer"
        ]
    }];

// The unit's texts live in a2u1dialogues.ts, next to the unit they belong to.
export { A2U1_DIALOGUES } from './a2u1dialogues';
