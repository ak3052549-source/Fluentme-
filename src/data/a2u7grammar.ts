// A2 U7's two points. Written to the A1 standard: the rule opens with the
// meaning and its second sentence carries the insight, the forms table is what
// the learner copies, the mistake is written wrong form first, and the six
// exercises cover choice, fix, order and say.
export const A2U7_GRAMMAR: any[] = [
    {
        "id": "A2G13",
        "order": 74,
        "level": "A2",
        "unit": "A2U7",
        "block": "F",
        "family": "G45",
        "title_ar": "الماضي المستمر",
        "title_en": "the past continuous",
        "book_ref": "",
        "rule_ar": "الماضي المستمر يصف شيئًا كان جاريًا في وقت مضى:\nI was cooking.\nيُبنى من was أو were ثم الفعل مع ing، ويُستخدم حين يقطع حدث قصير ما كنت تفعله:\nI was cooking when the phone rang.\nوالنفي:\nI was not cooking.\nوالسؤال:\nWere you cooking?",
        "forms": [
            {
                "label": "مثبت",
                "example": "I was cooking. / They were waiting outside."
            },
            {
                "label": "نفي",
                "example": "I was not cooking. / We were not asleep."
            },
            {
                "label": "سؤال",
                "example": "Were you cooking? / Was she awake?"
            },
            {
                "label": "مع when",
                "example": "I was cooking when the phone rang."
            }
        ],
        "common_mistake_ar": "الخطأ|\nI was cook when the phone rang.\nالصواب|\nI was cooking when the phone rang.\n",
        "example": "I was cooking when the phone rang. / They were waiting outside. / Was she awake at midnight?",
        "examples": [
            "I was cooking when the phone rang.",
            "They were waiting outside.",
            "Was she awake at midnight?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "I ___ cooking when the phone rang.",
                "options": [
                    "was",
                    "were",
                    "am",
                    "did"
                ],
                "answer": 0,
                "why": "مع I نستخدم was ثم الفعل مع ing."
            },
            {
                "kind": "choice",
                "q": "They ___ waiting outside the door.",
                "options": [
                    "are",
                    "were",
                    "did",
                    "was"
                ],
                "answer": 1,
                "why": "مع they نستخدم were."
            },
            {
                "kind": "fix",
                "wrong": "She was cook when I arrived.",
                "accept": [
                    "She was cooking when I arrived."
                ],
                "why": "بعد was يأتي الفعل مع ing."
            },
            {
                "kind": "order",
                "tokens": [
                    "cooking",
                    "the",
                    "rang",
                    "phone",
                    "when",
                    ".",
                    "was",
                    "I"
                ],
                "answer": "I was cooking when the phone rang.",
                "sentenceAr": "كنت أطبخ حين رنّ الهاتف.",
                "why": "الفاعل ثم was ثم الفعل مع ing ثم when والحدث القصير."
            },
            {
                "kind": "choice",
                "q": "___ you sleeping at midnight?",
                "options": [
                    "Are",
                    "Was",
                    "Were",
                    "Did"
                ],
                "answer": 2,
                "why": "السؤال يبدأ بـ Were مع you."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إنك كنت تطبخ حين رنّ الهاتف.",
                "accept": [
                    "I was cooking when the phone rang.",
                    "I was cooking when the phone rang at midnight."
                ],
                "why": "I was cooking when the phone rang."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "asleep",
            "awake",
            "cooking",
            "midnight",
            "outside",
            "phone",
            "rang",
            "waiting"
        ]
    },
    {
        "id": "A2G14",
        "order": 75,
        "level": "A2",
        "unit": "A2U7",
        "block": "F",
        "family": "G52",
        "title_ar": "ما حدث مرة وما كان يجري",
        "title_en": "past simple against past continuous",
        "book_ref": "",
        "rule_ar": "الحدث الطويل الذي كان جاريًا يأخذ الماضي المستمر، والحدث القصير الذي قطعه يأخذ الماضي البسيط:\nI was cooking when the phone rang.\nومع while نستخدم عادةً الماضي المستمر:\nWhile I was cooking\n,\nthe phone rang.\nومع when نستخدم الماضي البسيط للحدث القصير:\nWhen the phone rang\n,\nI was cooking.",
        "forms": [
            {
                "label": "الحدث الطويل",
                "example": "I was cooking. / They were sleeping."
            },
            {
                "label": "الحدث القصير",
                "example": "The phone rang. / She knocked at the door."
            },
            {
                "label": "while",
                "example": "While I was cooking, the phone rang."
            },
            {
                "label": "when",
                "example": "When the phone rang, I was cooking."
            }
        ],
        "common_mistake_ar": "الخطأ|\nWhile I cooked, the phone rang.\nالصواب|\nWhile I was cooking, the phone rang.\n",
        "example": "While I was cooking, the phone rang. / When she arrived, we were eating. / I was asleep when he knocked.",
        "examples": [
            "While I was cooking, the phone rang.",
            "When she arrived, we were eating.",
            "I was asleep when he knocked."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "While I ___ dinner, the phone rang.",
                "options": [
                    "cooked",
                    "cook",
                    "am cooking",
                    "was cooking"
                ],
                "answer": 3,
                "why": "بعد while يأتي الحدث الطويل في الماضي المستمر."
            },
            {
                "kind": "choice",
                "q": "When she arrived, we ___ dinner.",
                "options": [
                    "were eating",
                    "are eating",
                    "ate",
                    "eat"
                ],
                "answer": 0,
                "why": "الحدث الجاري وقت وصولها: were eating."
            },
            {
                "kind": "fix",
                "wrong": "While I cooked, the phone rang.",
                "accept": [
                    "While I was cooking, the phone rang."
                ],
                "why": "بعد while نستخدم الماضي المستمر."
            },
            {
                "kind": "order",
                "tokens": [
                    "I",
                    "knocked",
                    "he",
                    ".",
                    "asleep",
                    "was",
                    "when"
                ],
                "answer": "I was asleep when he knocked.",
                "sentenceAr": "كنت نائمًا حين طرق الباب.",
                "why": "الحالة الطويلة ثم when ثم الحدث القصير."
            },
            {
                "kind": "choice",
                "q": "I was walking home when it ___ to rain.",
                "options": [
                    "start",
                    "started",
                    "will start",
                    "starts"
                ],
                "answer": 1,
                "why": "الحدث القصير الذي قطع المشي: started."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إنك كنت نائمًا حين قرع الباب.",
                "accept": [
                    "I was asleep when he knocked.",
                    "I was sleeping when he knocked at the door."
                ],
                "why": "I was asleep when he knocked."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "arrived",
            "asleep",
            "cooking",
            "door",
            "eating",
            "knocked",
            "phone",
            "rang",
            "sleeping",
            "while"
        ]
    },
    {
        "id": "A2G17",
        "order": 78,
        "level": "A2",
        "unit": "A2U7",
        "block": "F",
        "family": "G59",
        "from": "A1 U9 G59",
        "title_ar": "النفي في الماضي بـ didn't",
        "title_en": "past simple: negative with did not",
        "book_ref": "",
        "rule_ar": "نقول ما لم يحدث ليلة العاصفة بـ didn't ثم الفعل في المصدر:\nI didn't hear the doorbell.\nو didn't وحدها تحمل الماضي، فالفعل بعدها لا يأخذ ed. وهي نفسها مع كل الفاعلين: he didn't, they didn't.",
        "forms": [
            {
                "label": "منفي",
                "example": "I didn't hear the doorbell. / The power didn't come back."
            },
            {
                "label": "منفي مع فاعل غائب",
                "example": "She didn't hear the knock. / He didn't repair the tap."
            },
            {
                "label": "اختصار",
                "example": "did not -> didn't"
            },
            {
                "label": "منفي مع السبب",
                "example": "I didn't go out because the street was wet."
            }
        ],
        "common_mistake_ar": "بعد didn't يعود الفعل إلى المصدر\nالخطأ|\nI didn't heard the doorbell\nالصواب|\nI didn't hear the doorbell\n",
        "example": "I didn't hear the doorbell. / The power didn't come back until midnight. / We didn't have a torch.",
        "examples": [
            "I didn't hear the doorbell.",
            "The power didn't come back until midnight.",
            "We didn't have a torch."
        ],
        "words_used": [
            "doorbell",
            "knock",
            "power",
            "midnight",
            "torch",
            "repair",
            "tap",
            "wet",
            "street",
            "candle"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "I ___ the doorbell because I was asleep.",
                "options": [
                    "not hear",
                    "don't hear",
                    "didn't hear",
                    "didn't heard"
                ],
                "answer": 2,
                "why": "بعد didn't المصدر: hear."
            },
            {
                "kind": "choice",
                "q": "The power ___ back until midnight.",
                "options": [
                    "didn't came",
                    "not came",
                    "doesn't come",
                    "didn't come"
                ],
                "answer": 3,
                "why": "بعد didn't المصدر: come."
            },
            {
                "kind": "choice",
                "q": "We ___ a torch, so we used a candle.",
                "options": [
                    "didn't have",
                    "didn't had",
                    "not have",
                    "don't have"
                ],
                "answer": 0,
                "why": "بعد didn't المصدر: have."
            },
            {
                "kind": "fix",
                "wrong": "I didn't heard the knock.",
                "accept": [
                    "I didn't hear the knock."
                ],
                "why": "بعد didn't المصدر بلا ed."
            },
            {
                "kind": "order",
                "tokens": [
                    "The",
                    "tap",
                    "didn't",
                    "leak",
                    "last",
                    "night"
                ],
                "answer": "The tap didn't leak last night.",
                "sentenceAr": "الصنبور لم يسرّب ليلة أمس.",
                "why": "الفاعل ثم didn't ثم المصدر."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إن الكهرباء لم ترجع.",
                "accept": [
                    "The power didn't come back.",
                        "The power did not come back."
                ],
                "why": "النفي في الماضي: didn't ثم الفعل في المصدر."
            }
        ]
    },
    {
        "id": "A2G18",
        "order": 79,
        "level": "A2",
        "unit": "A2U7",
        "block": "F",
        "family": "G60",
        "from": "A1 U9 G60",
        "title_ar": "السؤال في الماضي بـ Did",
        "title_en": "past simple: questions with did",
        "book_ref": "",
        "rule_ar": "نسأل عما حدث ليلة العاصفة بـ Did ثم الفاعل ثم المصدر:\nDid you hear the doorbell?\nوبعد Did لا يأخذ الفعل ed، لأن Did تحمل الماضي. والجواب القصير Yes, I did. / No, I didn't.",
        "forms": [
            {
                "label": "سؤال",
                "example": "Did you hear the doorbell? / Did the power come back?"
            },
            {
                "label": "سؤال بأداة",
                "example": "What did you do? / Where did the water come from?"
            },
            {
                "label": "جواب قصير",
                "example": "Yes, I did. / No, I didn't. / Yes, she did."
            },
            {
                "label": "أداة ثم فاعل",
                "example": "When did the power go off?"
            }
        ],
        "common_mistake_ar": "بعد Did يعود الفعل إلى المصدر\nالخطأ|\nDid you heard the doorbell?\nالصواب|\nDid you hear the doorbell?\n",
        "example": "Did you hear the doorbell? / What did you do when the power went off? / No, I didn't.",
        "examples": [
            "Did you hear the doorbell?",
            "What did you do when the power went off?",
            "No, I didn't."
        ],
        "words_used": [
            "doorbell",
            "knock",
            "power",
            "midnight",
            "water",
            "torch",
            "candle",
            "asleep",
            "hear"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ you hear the doorbell?",
                "options": [
                    "Were",
                    "Did",
                    "Do",
                    "Was"
                ],
                "answer": 1,
                "why": "السؤال في الماضي يبدأ بـ Did."
            },
            {
                "kind": "choice",
                "q": "Did the power ___ back?",
                "options": [
                    "comes",
                    "coming",
                    "come",
                    "came"
                ],
                "answer": 2,
                "why": "بعد Did المصدر: come."
            },
            {
                "kind": "choice",
                "q": "What ___ you do when the power went off?",
                "options": [
                    "do",
                    "was",
                    "were",
                    "did"
                ],
                "answer": 3,
                "why": "أداة الاستفهام ثم did ثم الفاعل."
            },
            {
                "kind": "fix",
                "wrong": "Did you heard the knock?",
                "accept": [
                    "Did you hear the knock?"
                ],
                "why": "بعد Did المصدر بلا ed."
            },
            {
                "kind": "order",
                "tokens": [
                    "Did",
                    "the",
                    "tap",
                    "leak",
                    "last",
                    "night",
                    "?"
                ],
                "answer": "Did the tap leak last night?",
                "sentenceAr": "هل سرّب الصنبور ليلة أمس؟",
                "why": "Did ثم الفاعل ثم المصدر."
            },
            {
                "kind": "say",
                "prompt_ar": "تسأل صديقك إن كان قد سمع جرس الباب أثناء العاصفة.",
                "accept": [
                    "Did you hear the doorbell during the storm?"
                ],
                "why": "السؤال في الماضي: Did ثم الفاعل ثم الفعل في المصدر."
            }
        ]
    },
    {
        "id": "A2G38",
        "order": 332,
        "level": "A2",
        "unit": "A2U7",
        "block": "A",
        "family": "B1G1",
        "title_ar": "المضارع التام: what it is and when",
        "title_en": "the present perfect: what it is and when",
        "book_ref": "",
        "pattern": "have / has + التصريف الثالث",
        "rule_ar": "المضارع التام يربط الماضي بالآن: حدث وقع ولا نعرف متى بالضبط، أو نتيجته ظاهرة الآن.\nI have lost my key, so I can't get in. / She has just arrived.\nالترتيب: have أو has ثم التصريف الثالث: have repaired، has happened.\nولا نستخدمه مع وقت ماضٍ محدد: نقول I repaired it yesterday، لا I have repaired it yesterday.\nومعه just وalready وyet وsince وfor.",
        "forms": [
            {
                "label": "الحدث ونتيجته",
                "example": "I have lost my key, so I can't get in."
            },
            {
                "label": "قريب جدًا",
                "example": "She has just arrived. / They have already left."
            },
            {
                "label": "النفي والسؤال",
                "example": "I haven't finished yet. / Have you repaired it?"
            },
            {
                "label": "مع since وfor",
                "example": "It has leaked since Monday. / I have waited for two hours."
            }
        ],
        "common_mistake_ar": "الخطأ|\nI have repaired it yesterday.\nالصواب|\nI repaired it yesterday. / I have just repaired it.\n",
        "example": "The tap has leaked since Monday, so I have called a plumber.",
        "examples": [
            "The tap has leaked since Monday, so I have called a plumber.",
            "She has just arrived and the power has gone off.",
            "Have you repaired the switch yet?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "The tap ___ since Monday, so the floor is wet.",
                "options": [
                    "leaks",
                    "has leaked",
                    "leaked",
                    "is leaking"
                ],
                "answer": 1,
                "why": "حدث بدأ في الماضي ونتيجته الآن: has leaked."
            },
            {
                "kind": "choice",
                "q": "I ___ the switch yet.",
                "options": [
                    "haven't repaired",
                    "didn't repair",
                    "don't repair",
                    "am not repairing"
                ],
                "answer": 0,
                "why": "yet مع المضارع التام في النفي: haven't repaired."
            },
            {
                "kind": "choice",
                "q": "She ___ arrived, so she is still in the hall.",
                "options": [
                    "yet",
                    "just",
                    "ago",
                    "since"
                ],
                "answer": 1,
                "why": "just مع المضارع التام للحدث القريب."
            },
            {
                "kind": "fix",
                "wrong": "I have repaired it yesterday.",
                "accept": [
                    "I repaired it yesterday.",
                    "I have repaired it."
                ],
                "why": "مع yesterday نستخدم الماضي البسيط."
            },
            {
                "kind": "order",
                "tokens": [
                    "the",
                    "repaired",
                    "have",
                    "switch",
                    "I",
                    "."
                ],
                "answer": "I have repaired the switch.",
                "sentenceAr": "لقد أصلحت المفتاح.",
                "why": "الفاعل ثم have ثم التصريف الثالث."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إن الحنفية تسرّب منذ الاثنين.",
                "accept": [
                    "The tap has leaked since Monday.",
                    "The tap has been leaking since Monday."
                ],
                "why": "The tap has leaked since Monday."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "while",
            "during",
            "suddenly",
            "happen",
            "ago",
            "leak",
            "tap",
            "flood",
            "wet",
            "dry",
            "repair",
            "switch",
            "power",
            "electricity"
        ]
    }];

// The unit's texts live in a2u7dialogues.ts, next to the unit they belong to.
export { A2U7_DIALOGUES } from './a2u7dialogues';
