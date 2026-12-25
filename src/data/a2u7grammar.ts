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
                "why": "الفاعل ثم didn't ثم المصدر."
            },
            {
                "kind": "answer",
                "q": "Did the power come back?",
                "accept": [
                    "No, it didn't.",
                    "No, the power didn't come back."
                ],
                "why": "الجواب القصير المنفي: No, it didn't."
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
                "why": "Did ثم الفاعل ثم المصدر."
            },
            {
                "kind": "answer",
                "q": "Did you hear the doorbell during the storm?",
                "accept": [
                    "Yes, I did.",
                    "No, I didn't."
                ],
                "why": "الجواب القصير: Yes, I did. / No, I didn't."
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

export const A2U7_DIALOGUES = [
    {
        "id": "D63",
        "title_ar": "في المطبخ: الهاتف يرن",
        "title_en": "In the kitchen: the phone rings",
        "scene_ar": "في المساء. تطبخ وحدك في البيت حين يرن الهاتف، فيحكي لك جارك عن تسريب.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "You look tired. What happened?", "ar": "تبدو متعبًا. ماذا حدث؟" },
            { "who": "A", "en": "I was alone at home and cooking when the phone rang.", "ar": "كنت وحدي في البيت وأطبخ حين رن الهاتف." },
            { "who": "B", "en": "Who was it?", "ar": "من كان؟" },
            { "who": "A", "en": "My neighbour. She was shouting, and the noise was terrible.", "ar": "جاري. كانت تصيح، والضوضاء كانت فظيعة." },
            { "who": "B", "en": "What was the problem?", "ar": "ما كانت المشكلة؟" },
            { "who": "A", "en": "There was a leak under her tap, and suddenly water was coming into my kitchen. Was it an accident?", "ar": "كان هناك تسريب تحت الصنبور، وفجأة صار الماء يدخل مطبخي. هل كان حادثًا؟" },
            { "who": "B", "en": "What did you do?", "ar": "ماذا فعلت؟" },
            { "who": "A", "en": "I switched off the electricity and put a bowl under the leak, because I spilled some water on the floor.", "ar": "أطفأت الكهرباء ووضعت وعاءً تحت التسريب، لأني سكبت بعض الماء على الأرض." },
            { "who": "B", "en": "And then?", "ar": "ثم ماذا؟" },
            { "who": "A", "en": "I lit a candle, and I was careful not to burn my hand.", "ar": "أشعلت شمعة، وكنت حريصًا ألا أحرق يدي." },
            { "who": "A", "en": "I called a repair man, and he came at midnight. I was almost asleep when he knocked.", "ar": "اتصلت برجل إصلاح، وجاء في منتصف الليل. كنت على وشك النوم حين قرع الباب." },
            { "who": "B", "en": "You were lucky he came.", "ar": "كنت محظوظًا لأنه جاء." },
            { "who": "A", "en": "Yes. Now the floor is dry, and I am tired.", "ar": "نعم. الآن الأرض جافة، وأنا متعب." }
        ]
    },
    {
        "id": "D64",
        "title_ar": "نفس الليلة، بسرعة طبيعية",
        "title_en": "The same night, at natural speed",
        "scene_ar": "نفس المساء ونفس المكالمة، بسرعة الكلام العادية، وفيه انقطاع الكهرباء والعاصفة ووصول رجل الإصلاح.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "You look tired this morning. What happened last night?", "ar": "تبدو متعبًا هذا الصباح. ماذا حدث ليلة أمس؟" },
            { "who": "A", "en": "I was cooking dinner while the radio was on. Then the phone rang, and after that everything happened at once.", "ar": "كنت أطبخ العشاء بينما المذياع يعمل. ثم رن الهاتف، وبعد ذلك حدث كل شيء في وقت واحد." },
            { "who": "B", "en": "Who called you?", "ar": "من اتصل بك؟" },
            { "who": "A", "en": "My neighbour from the flat above. She was shouting over the noise of the water.", "ar": "جاري من الشقة العليا. كانت تصيح فوق ضوضاء الماء." },
            { "who": "B", "en": "What was she saying?", "ar": "ماذا كانت تقول؟" },
            { "who": "A", "en": "There was a leak under her kitchen tap, and suddenly water was coming through the ceiling into my kitchen.", "ar": "كان هناك تسريب تحت صنبور مطبخها، وفجأة صار الماء ينزل من السقف إلى مطبخي." },
            { "who": "B", "en": "So you had a flood too. Was it an accident?", "ar": "إذن حدث عندك فيضان أيضًا. هل كان حادثًا؟" },
            { "who": "A", "en": "A small one. I put a bowl under the leak and a towel where the water spilled, and I nearly fell on the wet floor.", "ar": "فيضان صغير. وضعت وعاءً تحت التسريب ومنشفة حيث انسكب الماء، وكدت أسقط على الأرض المبللة." },
            { "who": "B", "en": "What did you do next?", "ar": "ماذا فعلت بعد ذلك؟" },
            { "who": "A", "en": "I switched off the electricity during the storm, because water and power together are dangerous, and I lit a candle.", "ar": "أطفأت الكهرباء خلال العاصفة، لأن الماء والكهرباء خطران معًا، وأشعلت شمعة." },
            { "who": "B", "en": "Was the light still working?", "ar": "هل كان النور ما زال يعمل؟" },
            { "who": "A", "en": "No, the electricity was cut at eight, and my torch was in the car. I was looking for the candle when the doorbell rang, and then someone knocked at the door.", "ar": "لا، قُطع التيار في الثامنة، وكان مصباحي اليدوي في السيارة. كنت أبحث عن الشمعة حين رن جرس الباب، ثم قرع أحدهم الباب." },
            { "who": "B", "en": "Who was it?", "ar": "من كان؟" },
            { "who": "A", "en": "The repair man. He was almost an hour late, and he came at midnight.", "ar": "رجل الإصلاح. كان متأخرًا نحو ساعة، وجاء في منتصف الليل." },
            { "who": "B", "en": "Did he repair the leak?", "ar": "هل أصلح التسريب؟" },
            { "who": "A", "en": "Yes, he did. He worked for a whole hour, and now the tap is dry. My daughter was crying about the water, and I was afraid she would burn her hand on the candle.", "ar": "نعم. عمل ساعة كاملة، والآن الصنبور جاف. كانت ابنتي تبكي بسبب الماء، وكنت خائفًا أن تحرق يدها بالشمعة." },
            { "who": "B", "en": "You were lucky he came.", "ar": "كنت محظوظًا لأنه جاء." },
            { "who": "A", "en": "I was nearly asleep on the chair when he finished, and then I was awake until two. I dreamt about water all night.", "ar": "كنت على وشك النوم على الكرسي حين انتهى، ثم بقيت مستيقظًا حتى الثانية. حلمت بالماء طوال الليل." },
            { "who": "B", "en": "And the storm? The wind was very strong, and the children were laughing outside.", "ar": "والعاصفة؟ كانت الريح قوية جدًا، وكان الأطفال يضحكون في الخارج." },
            { "who": "A", "en": "I know. I locked the door, my umbrella is broken, and I walked alone to work this morning instead of taking the bus, because I did not catch it. The storm finished an hour ago.", "ar": "أعرف. أقفلت الباب، ومظلتي مكسورة، ومشيت وحدي إلى العمل هذا الصباح بدلًا من أن آخذ الأتوبيس، لأني لم ألحق به. انتهت العاصفة قبل ساعة." }
        ]
    },
    {
        "id": "D65",
        "title_ar": "في الصباح التالي: عند جارك",
        "title_en": "The next morning: at your neighbour's door",
        "scene_ar": "في الصباح التالي. تحكي لجارك ما حدث في الليل، وتسأله عن انقطاع الكهرباء.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Good morning. Did you sleep well?", "ar": "صباح الخير. هل نمت جيدًا؟" },
            { "who": "B", "en": "Not really. I was awake until two.", "ar": "ليس حقًا. بقيت مستيقظًا حتى الثانية." },
            { "who": "A", "en": "What happened?", "ar": "ماذا حدث؟" },
            { "who": "B", "en": "The storm last night. The wind was very strong during the night, and the electricity was cut at eight.", "ar": "عاصفة أمس. كانت الريح قوية جدًا خلال الليل، وقُطع التيار في الثامنة." },
            { "who": "A", "en": "Was it a power cut in the whole street?", "ar": "هل كان انقطاعًا للكهرباء في الشارع كله؟" },
            { "who": "B", "en": "Yes. I was looking for a torch when the doorbell rang.", "ar": "نعم. كنت أبحث عن مصباح يدوي حين رن جرس الباب." },
            { "who": "A", "en": "Who was it?", "ar": "من كان؟" },
            { "who": "B", "en": "My neighbour. She had a leak under the tap, and water was coming into my kitchen. It was an accident, not a fault in the building.", "ar": "جاري. كان عندها تسريب تحت الصنبور، وكان الماء يدخل مطبخي. كان حادثًا، لا عيبًا في المبنى." },
            { "who": "A", "en": "What did you do?", "ar": "ماذا فعلت؟" },
            { "who": "B", "en": "I switched off the electricity and put a bowl under the leak. It was a small flood, not a big one. Then I called a repair man.", "ar": "أطفأت الكهرباء ووضعت وعاءً تحت التسريب. كان فيضانًا صغيرًا لا كبيرًا. ثم اتصلت برجل إصلاح." },
            { "who": "A", "en": "Did he come?", "ar": "هل جاء؟" },
            { "who": "B", "en": "He came at midnight. He worked for a whole hour, and now the tap is dry. I nearly fell on the wet floor while he was working, and my daughter was crying about the water. I locked the door after him.", "ar": "جاء في منتصف الليل. عمل ساعة كاملة، والآن الصنبور جاف. كدت أسقط على الأرض المبللة وهو يعمل، وكانت ابنتي تبكي بسبب الماء. أقفلت الباب بعده." },
            { "who": "A", "en": "You were lucky. We were laughing about it this morning.", "ar": "كنت محظوظًا. كنا نضحك على الأمر هذا الصباح." },
            { "who": "B", "en": "I was almost asleep when he finished, and I dreamt about water all night. I did not catch the bus this morning, so I walked instead. My umbrella is broken too, and the storm finished an hour ago.", "ar": "كنت على وشك النوم حين انتهى، وحلمت بالماء طوال الليل. لم ألحق بالأتوبيس هذا الصباح، فمشيت بدلًا من ذلك. مظلتي مكسورة أيضًا، وانتهت العاصفة قبل ساعة." }
        ]
    }
];
