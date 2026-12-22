// A2 U8's two points, and the last two of the level. The unit's texts are
// about a week that has to be arranged, so the grammar is the future: going to
// for a plan the speaker already made, and the present continuous for an
// appointment two people have agreed. Will is A1's and is not taught again;
// what is new is choosing between the three for the same week.
export const A2U8_GRAMMAR: any[] = [
        {
            "id": "A2G15",
            "order": 76,
            "level": "A2",
            "unit": "A2U8",
            "block": "H",
            "family": "A2-56",
            "title_ar": "going to: الخطة التي قرّرتها",
            "title_en": "be going to: plans and intentions",
            "book_ref": "",
            "rule_ar": "نستخدم going to\nللخطة التي قرّرتها قبل أن تتكلم، وللشيء الذي تراه واضحًا أمامك:\nI am going to book the ticket.\nويُبنى من am أو is أو are ثم\ngoing to\nثم المصدر. والنفي:\nI am not going to attend.\nوالسؤال:\nAre you going to attend?\nولا نستخدم will هنا، لأن will قرار اللحظة.",
            "forms": [
                {
                    "label": "مثبت",
                    "example": "I am going to arrange an appointment."
                },
                {
                    "label": "نفي",
                    "example": "I am not going to attend the concert."
                },
                {
                    "label": "سؤال",
                    "example": "Are you going to accept the invitation?"
                },
                {
                    "label": "مع الغائب",
                    "example": "She is going to postpone the interview."
                }
            ],
            "common_mistake_ar": "الخطأ|\nI going to book the ticket.\nالصواب|\nI am going to book the ticket.\n",
            "example": "I am going to arrange an appointment. / We are not going to attend. / Is she going to accept?",
            "examples": [
                "I am going to arrange an appointment.",
                "We are not going to attend the concert.",
                "Is she going to accept the invitation?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ going to book the ticket tonight.",
                    "options": [
                        "am",
                        "is",
                        "are",
                        "be"
                    ],
                    "answer": 0,
                    "why": "مع I نستخدم am ثم going to ثم المصدر."
                },
                {
                    "kind": "choice",
                    "q": "She ___ going to postpone the interview.",
                    "options": [
                        "am",
                        "are",
                        "is",
                        "be"
                    ],
                    "answer": 2,
                    "why": "مع she نستخدم is."
                },
                {
                    "kind": "fix",
                    "wrong": "I going to arrange an appointment.",
                    "accept": [
                        "I am going to arrange an appointment."
                    ],
                    "why": "going to لا تأتي وحدها، بل تحتاج am أو is أو are قبلها."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "I",
                        "plan",
                        "to",
                        ".",
                        "going",
                        "am",
                        "week",
                        "my"
                    ],
                    "answer": "I am going to plan my week.",
                    "why": "الفاعل ثم am ثم going to ثم المصدر."
                },
                {
                    "kind": "choice",
                    "q": "___ they going to accept the invitation?",
                    "options": [
                        "Is",
                        "Are",
                        "Am",
                        "Do"
                    ],
                    "answer": 1,
                    "why": "السؤال يبدأ بـ Are مع they."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك ستخطّط أسبوعك الليلة.",
                    "accept": [
                        "I am going to plan my week tonight.",
                        "I am going to plan my week."
                    ],
                    "why": "I am going to plan my week tonight."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "accept",
                "appointment",
                "arrange",
                "attend",
                "concert",
                "going",
                "interview",
                "invitation",
                "postpone"
            ]
        },
        {
            "id": "A2G16",
            "order": 77,
            "level": "A2",
            "unit": "A2U8",
            "block": "H",
            "family": "A2-57",
            "title_ar": "موعد اتفقنا عليه",
            "title_en": "present continuous for future arrangements",
            "book_ref": "",
            "rule_ar": "المضارع المستمر يصف موعدًا اتُّفق عليه مع شخص آخر في وقت محدد:\nI am meeting the dentist at six.\nالفرق أنه ليس خطة في رأسك وحدك، بل شيء ثبت في التقويم. ويُبنى من am أو is أو are ثم الفعل مع ing، ويأتي معه وقت أو يوم:\non Tuesday, at noon.\nوللخطة وحدها نستخدم\ngoing to\n:\nI am going to plan my week.\nوالسؤال:\nAre you meeting him at noon?",
            "forms": [
                {
                    "label": "موعد",
                    "example": "I am meeting the dentist at six."
                },
                {
                    "label": "نفي",
                    "example": "She is not coming to the concert."
                },
                {
                    "label": "سؤال",
                    "example": "Are you meeting him at noon?"
                },
                {
                    "label": "الفرق",
                    "example": "I am going to plan it. (خطة) / I am meeting him at six. (موعد)"
                }
            ],
            "common_mistake_ar": "الخطأ|\nI meeting the dentist on Tuesday.\nالصواب|\nI am meeting the dentist on Tuesday.\n",
            "example": "I am meeting the dentist at six. / She is not coming to the concert. / Are you meeting him at noon?",
            "examples": [
                "I am meeting the dentist at six.",
                "She is not coming to the concert.",
                "Are you meeting him at noon?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ meeting the dentist at six.",
                    "options": [
                        "is",
                        "are",
                        "be",
                        "am"
                    ],
                    "answer": 3,
                    "why": "مع I نستخدم am ثم الفعل مع ing."
                },
                {
                    "kind": "choice",
                    "q": "We ___ having lunch with my aunt on Friday.",
                    "options": [
                        "am",
                        "is",
                        "are",
                        "be"
                    ],
                    "answer": 2,
                    "why": "مع we نستخدم are."
                },
                {
                    "kind": "fix",
                    "wrong": "She meeting the dentist on Tuesday.",
                    "accept": [
                        "She is meeting the dentist on Tuesday."
                    ],
                    "why": "المضارع المستمر يحتاج is قبل الفعل مع ing."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "noon",
                        "the",
                        "meeting",
                        "at",
                        "dentist",
                        ".",
                        "I",
                        "am"
                    ],
                    "answer": "I am meeting the dentist at noon.",
                    "why": "الفاعل ثم am ثم الفعل مع ing ثم الموعد."
                },
                {
                    "kind": "choice",
                    "q": "___ you coming to the wedding on Saturday?",
                    "options": [
                        "Are",
                        "Is",
                        "Am",
                        "Do"
                    ],
                    "answer": 0,
                    "why": "السؤال يبدأ بـ Are مع you."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك تقابل طبيب الأسنان عند الظهر.",
                    "accept": [
                        "I am meeting the dentist at noon.",
                        "I'm meeting the dentist at noon."
                    ],
                    "why": "I am meeting the dentist at noon."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "coming",
                "concert",
                "dentist",
                "going",
                "meeting",
                "noon",
                "plan"
            ]
        }
    ];
