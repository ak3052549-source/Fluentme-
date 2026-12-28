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
                    "sentenceAr": "سأنظّم أسبوعي.",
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
                    "sentenceAr": "سأقابل طبيب الأسنان ظهرًا.",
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
        },
        {
            "id": "A2G39",
            "order": 333,
            "level": "A2",
            "unit": "A2U8",
            "block": "A",
            "family": "B1G5",
            "title_ar": "الفعل بعد الفعل: المصدر أم -ing",
            "title_en": "gerund or infinitive after a verb",
            "book_ref": "",
            "pattern": "want / decide / plan + to + مصدر — enjoy / think of / finish + -ing",
            "rule_ar": "بعض الأفعال يأتي بعدها المصدر بـ to، وبعضها يأتي بعده -ing، والحفظ هنا ضروري:\nI want to go. / I would like to stay. / We decided to postpone.\nI enjoy meeting people. / I am thinking of leaving. / I have finished writing.\nوإذا وقع الفعل بعد حرف جر جاء -ing دائمًا: thinking of leaving، good at planning.\nوبعد would like يأتي to: I would like to book a table.",
            "forms": [
                {
                    "label": "to + مصدر",
                    "example": "want to go / decide to postpone / would like to stay"
                },
                {
                    "label": "-ing بعد الفعل",
                    "example": "enjoy meeting / finish writing / avoid calling"
                },
                {
                    "label": "-ing بعد حرف الجر",
                    "example": "thinking of leaving / good at planning"
                },
                {
                    "label": "الماضي",
                    "example": "I wanted to go. / I enjoyed meeting them."
                }
            ],
            "common_mistake_ar": "الخطأ|\nI want going to the party.\nالصواب|\nI want to go to the party.\n",
            "example": "I want to go on Friday, but I am thinking of staying until noon.",
            "examples": [
                "I want to go on Friday, but I am thinking of staying until noon.",
                "We decided to postpone the meeting.",
                "She enjoys planning her week."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I want ___ a table for two on Friday.",
                    "options": [
                        "booking",
                        "to book",
                        "book",
                        "booked"
                    ],
                    "answer": 1,
                    "why": "بعد want يأتي to ثم المصدر."
                },
                {
                    "kind": "choice",
                    "q": "She enjoys ___ her week on Sunday evening.",
                    "options": [
                        "to plan",
                        "planning",
                        "plan",
                        "planned"
                    ],
                    "answer": 1,
                    "why": "بعد enjoy يأتي -ing."
                },
                {
                    "kind": "choice",
                    "q": "We are thinking of ___ the meeting to next week.",
                    "options": [
                        "postpone",
                        "to postpone",
                        "postponing",
                        "postponed"
                    ],
                    "answer": 2,
                    "why": "بعد حرف الجر of يأتي -ing."
                },
                {
                    "kind": "fix",
                    "wrong": "I would like staying until noon.",
                    "accept": [
                        "I would like to stay until noon."
                    ],
                    "why": "بعد would like يأتي to ثم المصدر."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "to",
                        "meeting",
                        "decided",
                        "we",
                        "the",
                        "postpone",
                        "."
                    ],
                    "answer": "We decided to postpone the meeting.",
                    "sentenceAr": "قرّرنا تأجيل الاجتماع.",
                    "why": "الفاعل ثم decided ثم to ثم المصدر ثم المفعول."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك تريد أن تحجز طاولة لشخصين يوم الجمعة.",
                    "accept": [
                        "I want to book a table for two on Friday.",
                        "I'd like to book a table for two on Friday."
                    ],
                    "why": "I want to book a table for two on Friday."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "arrange",
                "plan",
                "decide",
                "spare",
                "weekday",
                "diary",
                "calendar",
                "schedule",
                "slot",
                "advance",
                "postpone",
                "reschedule",
                "delay",
                "refuse",
                "accept",
                "remind",
                "reply"
            ]
        },
        {
            "id": "A2G41",
            "order": 363,
            "level": "A2",
            "unit": "A2U8",
            "title_ar": "صيغ المستقبل للخطط",
            "title_en": "Future forms for plans",
            "rule_ar": "المضارع المستمر للخطة المرتّبة: I am meeting the dentist on Monday.\nوgoing to للنية: I am going to ask for a later slot.\nوwill للقرار في اللحظة: I will take the earlier flight.\nوbe about to لما على وشك الحدوث: The booking is about to close.",
            "forms": [
                {
                    "label": "خطة مرتّبة",
                    "example": "I am meeting the dentist on Monday."
                },
                {
                    "label": "نية",
                    "example": "I am going to ask for a later slot."
                },
                {
                    "label": "قرار في اللحظة",
                    "example": "I will take the earlier flight."
                },
                {
                    "label": "على وشك الحدوث",
                    "example": "The booking is about to close."
                }
            ],
            "common_mistake_ar": "will للخطة المرتّبة|\nThe slot is booked, so I will meet the dentist on Monday.\nصياغة صحيحة|\nThe slot is booked, so I am meeting the dentist on Monday.\n",
            "example": "I am meeting the dentist on Monday. / I am going to ask for a later slot. / I will take the earlier flight. / The booking is about to close.",
            "examples": [
                "I am meeting the dentist on Monday.",
                "I am going to ask for a later slot.",
                "I will take the earlier flight.",
                "The booking is about to close."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "We are presenting the plan on Thursday, and the room is booked.",
                        "We will presenting the plan on Thursday, and the room is booked.",
                        "We are present the plan on Thursday, and the room is booked.",
                        "We presenting the plan on Thursday, and the room is booked."
                    ],
                    "answer": 0,
                    "why": "A plan already arranged takes the present continuous: are presenting. The other three break the form itself, not the choice of form."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "I think I ask for the later slot after all.",
                        "I think I am asking for the later slot after all.",
                        "I think I will ask for the later slot after all.",
                        "I think I am about asking for the later slot after all."
                    ],
                    "answer": 2,
                    "why": "A decision made as you speak takes will. Asking and am asking describe the act, and am about asking is not a form English has."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "She will booking the venue in the spring, she has decided.",
                        "She is going to book the venue in the spring, she has decided.",
                        "She going to book the venue in the spring, she has decided.",
                        "She is going to booking the venue in the spring, she has decided."
                    ],
                    "answer": 1,
                    "why": "An intention already decided but not arranged takes going to: is going to book. The other three break the form itself."
                }
            ],
            "words_used": [
                "dentist",
                "slot",
                "flight",
                "booking"
            ],
            "guide_before_practice": true,
            "pattern": "present continuous for a fixed plan; going to for an intention; will for a decision now; be about to for the immediate future",
            "pattern_ar": "المضارع المستمر للخطة المرتّبة، وgoing to للنية، وwill للقرار الآن، وbe about to لما على وشك الحدوث"
        }
    ];
