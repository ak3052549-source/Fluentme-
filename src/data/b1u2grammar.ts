// B1 U2's grammar: the two points the unit's texts carry.
//
// The words of the unit are the level's words; these two points are the shape
// the learner needs to say what used to be true. B1G3 is the form, B1G4 is the
// choice between it and the past simple, which is the mistake the unit exists
// to prevent: "I used to play football last Friday".
export const B1U2_GRAMMAR: any[] = [
    {
        "id": "B1G3",
        "order": 80,
        "level": "B1",
        "unit": "B1U2",
        "block": "H",
        "family": "",
        "title_ar": "used to: العادات القديمة",
        "title_en": "used to: past habits",
        "book_ref": "course word list",
        "rule_ar": "used to\n+ المصدر تحكي عن عادة كانت في الماضي وتوقفت. النفي:\ndid not use to.\nالسؤال: Did you use to...؟ ولا تستخدم\nused to\nمع الحاضر: للحال الآن تستخدم المضارع البسيط.",
        "forms": [
            {
                "label": "used to + مصدر",
                "example": "I used to keep my room tidy."
            },
            {
                "label": "النفي",
                "example": "I did not use to earn much in my first job."
            },
            {
                "label": "السؤال",
                "example": "Did you use to have a daily routine?"
            }
        ],
        "common_mistake_ar": "الخطأ|\nI used to kept my room tidy.\nالصواب|\nI used to keep my room tidy.\n",
        "example": "I used to keep my room tidy. / I did not use to earn much in my first job. / Did you use to have a daily routine?",
        "examples": [
            "I used to keep my room tidy.",
            "I did not use to earn much in my first job.",
            "Did you use to have a daily routine?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "I ___ walk to school when I was a child.",
                "options": [
                    "used to",
                    "use to",
                    "am used to",
                    "used"
                ],
                "answer": 0,
                "why": "used to + المصدر للعادة القديمة."
            },
            {
                "kind": "choice",
                "q": "She did not ___ like coffee.",
                "options": [
                    "using",
                    "use to",
                    "used to",
                    "uses to"
                ],
                "answer": 1,
                "why": "بعد did not نستخدم use to بدون d."
            },
            {
                "kind": "fix",
                "wrong": "I used to walked to work.",
                "accept": [
                    "I used to walk to work."
                ],
                "why": "بعد used to يأتي الفعل في المصدر."
            },
            {
                "kind": "order",
                "tokens": [
                    "used",
                    "I",
                    "to",
                    "swim",
                    "here"
                ],
                "answer": "I used to swim here.",
                "sentenceAr": "كنت أسبح هنا.",
                "why": "الترتيب: الفاعل + used to + المصدر."
            },
            {
                "kind": "choice",
                "q": "___ you use to live in the countryside?",
                "options": [
                    "Are",
                    "Have",
                    "Did",
                    "Do"
                ],
                "answer": 2,
                "why": "السؤال عن الماضي يبدأ بـ Did + use to."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إنك كنت تلعب كرة القدم كل يوم في المراهقة.",
                "accept": [
                    "I used to play football every day as a teenager."
                ],
                "why": "I used to play football every day as a teenager."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "daily",
            "earn",
            "job",
            "keep",
            "room",
            "routine",
            "tidy",
            "use",
            "used"
        ]
    },
    {
        "id": "B1G4",
        "order": 81,
        "level": "B1",
        "unit": "B1U2",
        "block": "H",
        "family": "",
        "title_ar": "used to أم الماضي البسيط؟",
        "title_en": "used to or the past simple",
        "book_ref": "course word list",
        "rule_ar": "used to\nللعادة المتكررة في الماضي:\nI used to walk to the factory.\nوالماضي البسيط للحدث الواحد الذي وقع في زمن معروف:\nI moved to a new flat last Friday.\nووجود زمن محدد في الجملة يرجّح الماضي البسيط.",
        "forms": [
            {
                "label": "عادة متكررة",
                "example": "I used to walk to the factory every day."
            },
            {
                "label": "حدث واحد",
                "example": "I moved to a new flat last Friday."
            }
        ],
        "common_mistake_ar": "الخطأ|\nI used to move to a new flat last Friday.\nالصواب|\nI moved to a new flat last Friday.\n",
        "example": "I used to walk to the factory every day. / I moved to a new flat last Friday.",
        "examples": [
            "I used to walk to the factory every day.",
            "I moved to a new flat last Friday."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "I ___ football every day when I was ten.",
                "options": [
                    "played",
                    "play",
                    "am playing",
                    "used to play"
                ],
                "answer": 3,
                "why": "عادة متكررة في الماضي: used to."
            },
            {
                "kind": "choice",
                "q": "I ___ football last Friday.",
                "options": [
                    "played",
                    "used to play",
                    "use to play",
                    "play"
                ],
                "answer": 0,
                "why": "حدث واحد بزمن محدد: ماضي بسيط."
            },
            {
                "kind": "fix",
                "wrong": "I used to visit my grandmother last week.",
                "accept": [
                    "I visited my grandmother last week."
                ],
                "why": "last week زمن محدد، فيأخذ الماضي البسيط."
            },
            {
                "kind": "order",
                "tokens": [
                    "to",
                    "She",
                    "used",
                    "work",
                    "here"
                ],
                "answer": "She used to work here.",
                "sentenceAr": "كانت تعمل هنا.",
                "why": "الترتيب: الفاعل + used to + المصدر."
            },
            {
                "kind": "choice",
                "q": "There ___ be a shop on this corner.",
                "options": [
                    "used",
                    "used to",
                    "use to",
                    "is used to"
                ],
                "answer": 1,
                "why": "There used to be + اسم: شيء كان ولم يبقَ."
            },
            {
                "kind": "say",
                "prompt_ar": "تحكي أنك كنت تمشي إلى العمل كل يوم قبل أن تنتقل.",
                "accept": [
                    "I used to walk to work before I moved."
                ],
                "why": "I used to walk to work before I moved."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "day",
            "every",
            "factory",
            "flat",
            "friday",
            "moved",
            "new",
            "used",
            "walk"
        ]
    }
,
{
        "id": "B1G24",
        "order": 343,
        "level": "B1",
        "unit": "B1U2",
        "family": "B2G22",
        "title_ar": "الشرط الثالث",
        "title_en": "the third conditional",
        "rule_ar": "الشرط الثالث يتحدّث عن الماضي الذي لم يحدث: if + had + التصريف الثالث، ثم would have + التصريف الثالث. ونستخدمه للندم أو للاحتجاج: «لو أنهم فعلوا كذا لكان كذا»، وهو صيغة الشكوى في الجلسة.",
        "forms": [
            {
                "label": "if + had + التصريف الثالث",
                "example": "If they had told the members, the dismissal would have been legal."
            },
            {
                "label": "would have + التصريف الثالث",
                "example": "If she had seen the list, she would have walked out sooner."
            },
            {
                "label": "if + had been + التصريف الثالث (مبني للمجهول)",
                "example": "If the union had been told, the hearing would not have been needed."
            }
        ],
        "common_mistake_ar": "الخطأ|\nIf they would have told the members, the dismissal would have been legal.\nالصواب|\nIf they had told the members, the dismissal would have been legal.\n",
        "example": "If they had told the members, the dismissal would have been legal. / If she had seen the list, she would have walked out sooner. / If the union had been told, the hearing would not have been needed.",
        "examples": [
            "If they had told the members, the dismissal would have been legal.",
            "If she had seen the list, she would have walked out sooner.",
            "If the union had been told, the hearing would not have been needed."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is a third conditional?",
                "options": [
                    "if the part had arrived, the machine would have run on Monday.",
                    "if the part arrived, the machine would run on Monday.",
                    "if the part arrives, the machine will run on Monday.",
                    "if the part had arrived, the machine would run on Monday."
                ],
                "answer": 0,
                "why": "Both halves are past: had + past participle, would have + past participle."
            },
            {
                "kind": "choice",
                "q": "“If they had answered the letter, we would have stayed.” Did they answer?",
                "options": [
                    "yes, and we stayed.",
                    "the sentence does not say.",
                    "no, and we left.",
                    "they answered but we left anyway."
                ],
                "answer": 2,
                "why": "The third conditional describes a past that did not happen."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "habit",
            "routine",
            "childhood",
            "regret"
        ],
        "guide_before_practice": true,
        "pattern": "if + had + past participle, would have + past participle",
        "pattern_ar": "if + had + التصريف الثالث، would have + التصريف الثالث"
    }];
