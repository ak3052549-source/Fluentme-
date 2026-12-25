// One grammar point for B2U9: be due to + infinitive for scheduled events.
export const B2U9_GRAMMAR = [
        {
            "id": "B2G9",
            "unit": "B2U9",
            "level": "B2",
            "order": 106,
            "guide_before_practice": true,
            "title_ar": "be to + المصدر",
            "title_en": "be to + infinitive",
            "rule_ar": "نستخدم be to + المصدر للحديث عن تعليمات أو ترتيبات رسمية، بمعنى «عليه أن» أو «من المقرّر أن»، وغالبًا في التعليمات المكتوبة والإعلانات الرسمية، والنفي يكون be not to + المصدر.",
            "pattern": "be to + infinitive",
            "pattern_ar": "be to + المصدر",
            "forms": [
                {
                    "label": "تعليم",
                    "example": "You are to hand over the keys before you leave."
                },
                {
                    "label": "نفي",
                    "example": "Staff are not to change the rota without approval."
                },
                {
                    "label": "السؤال: are + to",
                    "example": "Are we to wait outside until the manager arrives?"
                }
            ],
            "examples": [
                "You are to hand over the keys before you leave.",
                "Staff are not to change the rota without approval.",
                "Are we to wait outside until the manager arrives?"
            ],
            "example": "You are to hand over the keys before you leave. / Staff are not to change the rota without approval. / Are we to wait outside until the manager arrives?",
            "common_mistake_ar": "الخطأ|\nYou are to handing over the keys before you leave.\nالصواب|\nYou are to hand over the keys before you leave.\n",
            "words_used": [
                "B2U9-33"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "you are to hand in the form at the desk.",
                        "you are to handing in the form at the desk.",
                        "you are hand in the form at the desk.",
                        "you are to handed in the form at the desk."
                    ],
                    "answer": 0,
                    "why": "Be to takes the bare infinitive: are to hand in."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence uses be to correctly?",
                    "options": [
                        "the visitors are to waiting in the hall until called.",
                        "the visitors are waiting to in the hall until called.",
                        "the visitors are to wait in the hall until called.",
                        "the visitors are to be waited in the hall until called."
                    ],
                    "answer": 2,
                    "why": "Be to + infinitive states an instruction, and the infinitive stays active here."
                }
            ],
            "quiz_ids": []
        },
        {
            "id": "B2G48",
            "unit": "B2U9",
            "level": "B2",
            "order": 357,
            "guide_before_practice": true,
            "title_ar": "is to be + اسم مفعول",
            "title_en": "is to be + past participle",
            "rule_ar": "نستعمل is to be + الاسم المفعول في القواعد والعقود لنقول ما يجب أن يحدث بفعل مجهول الفاعل:\nThe handover is to be completed before the deputy leaves.\nأي يجب إتمام التسليم، ولا يهم من يتمه. ويأتي was to be للماضي، وare to be للجمع، وis not to be للمنع:\nThe agenda is not to be changed after approval.",
            "pattern": "is / are / was / were to be + past participle",
            "pattern_ar": "is أو are أو was أو were + to be + الاسم المفعول",
            "forms": [
                {
                    "label": "قاعدة في الحاضر",
                    "example": "The handover is to be completed before the deputy leaves."
                },
                {
                    "label": "منع",
                    "example": "The agenda is not to be changed after approval."
                },
                {
                    "label": "قاعدة في الماضي",
                    "example": "The record was to be delivered before the audit."
                },
                {
                    "label": "جمع",
                    "example": "Both logs are to be kept in the same department."
                }
            ],
            "examples": [
                "The handover is to be completed before the deputy leaves.",
                "The agenda is not to be changed after approval.",
                "The record was to be delivered before the audit.",
                "Both logs are to be kept in the same department."
            ],
            "example": "The handover is to be completed before the deputy leaves. / The agenda is not to be changed after approval. / The record was to be delivered before the audit. / Both logs are to be kept in the same department.",
            "common_mistake_ar": "be واسم المفعول ناقصان|\nThe handover is to complete before the deputy leaves.\nصياغة صحيحة|\nThe handover is to be completed before the deputy leaves.\n",
            "words_used": [
                "approval",
                "agenda",
                "record",
                "department"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the deadline is to be met before the work starts.",
                        "the deadline is to meet before the work starts.",
                        "the deadline is to being met before the work starts.",
                        "the deadline is to met before the work starts."
                    ],
                    "answer": 0,
                    "why": "The form is be plus the past participle, and met is the participle."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the log is not to hand over before the meeting.",
                        "the log is not to be hand over before the meeting.",
                        "the log is not to be handed over before the meeting.",
                        "the log not is to be handed over before the meeting."
                    ],
                    "answer": 2,
                    "why": "Not goes after be, and the verb after be is a past participle."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the record was to signed by both departments.",
                        "the record was to be signed by both departments.",
                        "the record was to be sign by both departments.",
                        "the record were to be signed by both departments."
                    ],
                    "answer": 1,
                    "why": "A singular subject takes was, and the participle follows be."
                }
            ]
        }
    ];
