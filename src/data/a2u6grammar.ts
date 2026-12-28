// A2 U6's two points. Written to the A1 standard: the rule opens with the
// meaning and its second sentence carries the insight, the forms table is what
// the learner copies, the mistake is written wrong form first, and the six
// exercises cover choice, fix, order and say.
export const A2U6_GRAMMAR: any[] = [
    {
        "id": "A2G11",
        "order": 72,
        "level": "A2",
        "unit": "A2U6",
        "block": "A",
        "family": "G38",
        "title_ar": "حروف الجر للحركة: through و across و along",
        "title_en": "prepositions of movement",
        "book_ref": "",
        "rule_ar": "حروف الجر للمكان تقول أين أنت، وحروف الحركة تقول من أين إلى أين تمشي. نقول\ngo to the station\nو\ngo into the tunnel\nو\ncome out of the station.\nو through تعني داخل شيء ثم خارجه:\nthrough the tunnel.\nو across تعني على سطح تعبره:\nacross the road.\nو along تعني بمحاذاة:\nalong the street.\nو past تعني تمر بشيء وتتركه:\npast the roundabout.\nو over و under فوق وتحت.",
        "forms": [
            {
                "label": "إلى داخل",
                "example": "Go into the station. / Come out of the tunnel."
            },
            {
                "label": "عبر",
                "example": "Walk through the tunnel. / Cross across the road."
            },
            {
                "label": "بمحاذاة",
                "example": "Go along this street."
            },
            {
                "label": "بعد شيء",
                "example": "Go past the roundabout. / The bank is past the square."
            },
            {
                "label": "فوق وتحت",
                "example": "The bus goes over the bridge. / The metro goes under it."
            }
        ],
        "common_mistake_ar": "الخطأ|\nGo across the tunnel.\nالصواب|\nGo through the tunnel.\n",
        "example": "Go through the tunnel and along the street. / The bus goes over the bridge. / Walk past the roundabout.",
        "examples": [
            "Go through the tunnel and along the street.",
            "The bus goes over the bridge.",
            "Walk past the roundabout."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Go ___ the tunnel and you will see the station.",
                "options": [
                    "through",
                    "across",
                    "on",
                    "at"
                ],
                "answer": 0,
                "why": "النفق شيء تدخل فيه ثم تخرج، فنستخدم through."
            },
            {
                "kind": "choice",
                "q": "The bus goes ___ the bridge.",
                "options": [
                    "of",
                    "over",
                    "into",
                    "at"
                ],
                "answer": 1,
                "why": "الأتوبيس يمر فوق الجسر، فنستخدم over."
            },
            {
                "kind": "fix",
                "wrong": "Walk through the street to the corner.",
                "accept": [
                    "Walk along the street to the corner.",
                    "Walk across the street to the corner."
                ],
                "why": "through تعني من داخل الشيء، فلا نمشي داخل الشارع. along تعني بمحاذاته حتى الناصية، وacross تعني إلى الجهة الأخرى. الاثنتان صحيحتان، والخطأ هو through."
            },
            {
                "kind": "order",
                "tokens": [
                    "Go",
                    "the",
                    "past",
                    "roundabout",
                    "."
                ],
                "answer": "Go past the roundabout.",
                "sentenceAr": "اذهب بعد الدوار.",
                "why": "الفعل ثم past ثم الشيء الذي تمر به."
            },
            {
                "kind": "choice",
                "q": "Come ___ of the station and turn left.",
                "options": [
                    "past",
                    "over",
                    "out",
                    "along"
                ],
                "answer": 2,
                "why": "الخروج من المحطة: out of."
            },
            {
                "kind": "say",
                "prompt_ar": "تشرح لصديقك أنه يمشي في النفق ثم على طول الشارع.",
                "accept": [
                    "Go through the tunnel and along the street.",
                    "Walk through the tunnel and along the street."
                ],
                "why": "Go through the tunnel and along the street."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "across",
            "along",
            "bank",
            "bridge",
            "bus",
            "cross",
            "goes",
            "metro",
            "past",
            "road",
            "roundabout",
            "square",
            "station",
            "street",
            "through",
            "tunnel",
            "walk"
        ]
    },
    {
        "id": "A2G12",
        "order": 73,
        "level": "A2",
        "unit": "A2U6",
        "block": "H",
        "family": "G9",
        "title_ar": "when و before و after: الجملة الزمنية",
        "title_en": "when, before and after",
        "book_ref": "",
        "rule_ar": "الجملة الزمنية تقول متى يحدث الشيء: when تحدد الوقت، و before تعني قبل، و after تعني بعد. وبعد when و before و after يأتي فعل في المضارع حتى لو كان الكلام عن الغد:\nWhen I arrive\n,\nI will call you\n، ولا نقول\nWhen I will arrive.\nويمكن أن يأتي بعدها اسم فقط:\nbefore lunch\nو\nafter work.",
        "forms": [
            {
                "label": "when",
                "example": "When you arrive, call me. / When I am late, I take the metro."
            },
            {
                "label": "before",
                "example": "Call me before you leave. / before lunch"
            },
            {
                "label": "after",
                "example": "After I eat, I go back to work. / after work"
            },
            {
                "label": "مع اسم فقط",
                "example": "before the meeting / after the film"
            }
        ],
        "common_mistake_ar": "الخطأ|\nWhen I will arrive, I will call you.\nالصواب|\nWhen I arrive, I will call you.\n",
        "example": "When you reach the square, turn left. / Call me before you leave. / After work, I go home.",
        "examples": [
            "When you reach the square, turn left.",
            "Call me before you leave.",
            "After work, I go home."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ you arrive at the station, call me.",
                "options": [
                    "Although",
                    "During",
                    "Despite",
                    "When"
                ],
                "answer": 3,
                "why": "الوقت الذي تصل فيه: When."
            },
            {
                "kind": "choice",
                "q": "I will call you ___ I leave the office.",
                "options": [
                    "before",
                    "past",
                    "although",
                    "despite"
                ],
                "answer": 0,
                "why": "المكالمة قبل الخروج، فنستخدم before."
            },
            {
                "kind": "fix",
                "wrong": "When I will arrive, I will call you.",
                "accept": [
                    "When I arrive, I will call you."
                ],
                "why": "بعد when نستخدم المضارع لا will."
            },
            {
                "kind": "order",
                "tokens": [
                    "lunch",
                    "call",
                    "me",
                    "before"
                ],
                "answer": "Call me before lunch.",
                "sentenceAr": "اتصل بي قبل الغداء.",
                "why": "before ثم الاسم مباشرة."
            },
            {
                "kind": "choice",
                "q": "___ work, I go home and eat.",
                "options": [
                    "Along",
                    "After",
                    "Past",
                    "When"
                ],
                "answer": 1,
                "why": "بعد العمل: After work."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إنك ستتصل بصديقك حين تصل إلى المحطة.",
                "accept": [
                    "When I arrive at the station, I will call you.",
                    "I will call you when I arrive at the station."
                ],
                "why": "When I arrive at the station, I will call you."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "after",
            "arrive",
            "before",
            "call",
            "eat",
            "film",
            "home",
            "late",
            "leave",
            "left",
            "lunch",
            "meeting",
            "metro",
            "reach",
            "square",
            "turn",
            "work"
        ]
    },
    {
        "id": "A2G19",
        "order": 80,
        "level": "A2",
        "unit": "A2U6",
        "block": "F",
        "family": "G55",
        "from": "A1 U8 G55",
        "title_ar": "must للالتزام و must not للمنع",
        "title_en": "must and must not",
        "book_ref": "",
        "rule_ar": "نقول ما هو واجب بـ must ثم المصدر:\nYou must turn left at the roundabout.\nونقول ما هو ممنوع بـ must not أو mustn't:\nYou mustn't park on the pavement.\nو must ليست مثل can: لا تتغير مع الفاعل، ولا يأتي بعدها to.",
        "forms": [
            {
                "label": "واجب",
                "example": "You must turn left at the roundabout. / You must cross at the crossing."
            },
            {
                "label": "ممنوع",
                "example": "You mustn't park on the pavement. / You mustn't ride a bicycle in the tunnel."
            },
            {
                "label": "اختصار",
                "example": "must not -> mustn't"
            },
            {
                "label": "سؤال عن القاعدة",
                "example": "Must I turn here? — Yes, you must. / No, you needn't."
            }
        ],
        "common_mistake_ar": "بعد must يأتي الفعل في المصدر بلا to\nالخطأ|\nYou must to turn left\nالصواب|\nYou must turn left\n",
        "example": "You must turn left at the roundabout. / You mustn't park on the pavement. / You must buy a ticket before the platform.",
        "examples": [
            "You must turn left at the roundabout.",
            "You mustn't park on the pavement.",
            "You must buy a ticket before the platform."
        ],
        "words_used": [
            "turn",
            "roundabout",
            "cross",
            "crossing",
            "park",
            "pavement",
            "bicycle",
            "tunnel",
            "ticket",
            "platform"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "You ___ turn left at the roundabout.",
                "options": [
                    "are must",
                    "musts",
                    "must",
                    "must to"
                ],
                "answer": 2,
                "why": "بعد must المصدر بلا to."
            },
            {
                "kind": "choice",
                "q": "You ___ park on the pavement.",
                "options": [
                    "don't must",
                    "must not to",
                    "not must",
                    "mustn't"
                ],
                "answer": 3,
                "why": "المنع بـ mustn't ثم المصدر."
            },
            {
                "kind": "choice",
                "q": "You must ___ a ticket before the platform.",
                "options": [
                    "buy",
                    "to buy",
                    "buying",
                    "bought"
                ],
                "answer": 0,
                "why": "بعد must المصدر: buy."
            },
            {
                "kind": "fix",
                "wrong": "You must to cross at the crossing.",
                "accept": [
                    "You must cross at the crossing."
                ],
                "why": "must ثم المصدر مباشرة."
            },
            {
                "kind": "order",
                "tokens": [
                    "You",
                    "mustn't",
                    "ride",
                    "a",
                    "bicycle",
                    "in",
                    "the",
                    "tunnel"
                ],
                "answer": "You mustn't ride a bicycle in the tunnel.",
                "sentenceAr": "لا يجوز أن تركب دراجة في النفق.",
                "why": "الفاعل ثم mustn't ثم المصدر."
            },
            {
                "kind": "say",
                "prompt_ar": "تسأل إن كان عليك أن تنعطف هنا.",
                "accept": [
                    "Must I turn here?",
                    "Do I have to turn here?"
                ],
                "why": "السؤال عن الالتزام: Must ثم الفاعل ثم الفعل في المصدر."
            }
        ]
    },
    {
        "id": "A2G36",
        "order": 330,
        "level": "A2",
        "unit": "A2U6",
        "block": "A",
        "family": "G26",
        "title_ar": "it بلا معنى: للوقت والمسافة والجو",
        "title_en": "it as an empty subject",
        "book_ref": "",
        "pattern": "It is + صفة / It takes + مدة",
        "rule_ar": "في الإنجليزية جملة بلا فاعل لا تقف، فنضع it وإن لم تكن تعني شيئًا:\nIt is far. / It takes twenty minutes. / It is raining.\nit هنا ليست شيئًا بعينه، بل تحمل الجملة عن الوقت والمسافة والجو.\nوللوصول نقول: How far is it? وHow long does it take?\nولا نقول The way is far بمعنى المسافة، بل It is far.",
        "forms": [
            {
                "label": "المسافة",
                "example": "It is far from here. / It is two kilometres."
            },
            {
                "label": "الوقت",
                "example": "It takes twenty minutes by metro."
            },
            {
                "label": "الجو",
                "example": "It is raining. / It is cold today."
            },
            {
                "label": "سؤال",
                "example": "How far is it? / How long does it take?"
            }
        ],
        "common_mistake_ar": "الخطأ|\nIs far from here.\nالصواب|\nIt is far from here.\n",
        "example": "It is far from here, so it takes twenty minutes by metro.",
        "examples": [
            "It is far from here, so it takes twenty minutes by metro.",
            "It is raining, so take the bus.",
            "How long does it take to the square?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ is far from the station, so take a taxi.",
                "options": [
                    "It",
                    "There",
                    "This",
                    "That"
                ],
                "answer": 0,
                "why": "نضع it فاعلًا للجملة بلا فاعل حقيقي."
            },
            {
                "kind": "choice",
                "q": "How long ___ it take to the square?",
                "options": [
                    "is",
                    "does",
                    "do",
                    "takes"
                ],
                "answer": 1,
                "why": "السؤال عن المدة: does it take."
            },
            {
                "kind": "choice",
                "q": "___ twenty minutes by metro from here.",
                "options": [
                    "It takes",
                    "It take",
                    "Takes it",
                    "There takes"
                ],
                "answer": 0,
                "why": "it ثم take ثم المدة."
            },
            {
                "kind": "fix",
                "wrong": "Is far from the tunnel.",
                "accept": [
                    "It is far from the tunnel."
                ],
                "why": "الجملة تحتاج فاعلًا، فنضع it."
            },
            {
                "kind": "order",
                "tokens": [
                    "minutes",
                    "twenty",
                    "takes",
                    "it",
                    "."
                ],
                "answer": "It takes twenty minutes.",
                "sentenceAr": "يستغرق عشرين دقيقة.",
                "why": "it ثم takes ثم المدة."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إن المكان بعيد وإن الطريق يستغرق عشرين دقيقة بالمترو.",
                "accept": [
                    "It is far and it takes twenty minutes by metro.",
                    "It is far, and it takes twenty minutes by metro."
                ],
                "why": "It is far and it takes twenty minutes by metro."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "way",
            "direction",
            "map",
            "straight",
            "turn",
            "corner",
            "crossing",
            "traffic",
            "bridge",
            "square",
            "tunnel",
            "exit",
            "distance",
            "kilometre"
        ]
    },
    {
        "id": "A2G37",
        "order": 331,
        "level": "A2",
        "unit": "A2U6",
        "block": "A",
        "family": "B1G14",
        "title_ar": "must وmustn't وhave to",
        "title_en": "must, mustn't, have to and don't have to",
        "book_ref": "",
        "pattern": "must / mustn't + المصدر — have to / don't have to + المصدر",
        "rule_ar": "must للواجب الذي تراه أنت قويًّا، وhave to للواجب المفروض من الخارج:\nYou must take the 12 bus. / I have to change at the square.\nوmustn't منع: You mustn't cross here.\nوdon't have to ليس منعًا بل عدم لزوم: You don't have to change - الخط مباشر.\nوبعد must وhave to يأتي الفعل في المصدر بلا to، إلا have to نفسها فيها to.",
        "forms": [
            {
                "label": "واجب من رأيك",
                "example": "You must take the 12 bus."
            },
            {
                "label": "واجب مفروض",
                "example": "I have to change at the square."
            },
            {
                "label": "منع",
                "example": "You mustn't cross here."
            },
            {
                "label": "عدم لزوم",
                "example": "You don't have to change - the line is direct."
            }
        ],
        "common_mistake_ar": "الخطأ|\nYou don't have to cross here, it is dangerous.\nالصواب|\nYou mustn't cross here, it is dangerous.\n",
        "example": "You must take the 12 bus, but you don't have to change - the line is direct.",
        "examples": [
            "You must take the 12 bus, but you don't have to change - the line is direct.",
            "You mustn't cross at the roundabout.",
            "I have to be at the bridge by nine."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "You ___ cross here; the traffic is fast.",
                "options": [
                    "mustn't",
                    "don't have to",
                    "must",
                    "have to"
                ],
                "answer": 0,
                "why": "المنع بـ mustn't، وdon't have to تعني عدم اللزوم."
            },
            {
                "kind": "choice",
                "q": "It is Sunday, so you ___ get up early.",
                "options": [
                    "mustn't",
                    "don't have to",
                    "must",
                    "have"
                ],
                "answer": 1,
                "why": "لا لزوم للاستيقاظ: don't have to."
            },
            {
                "kind": "choice",
                "q": "I ___ change at the square to reach the bridge.",
                "options": [
                    "must to",
                    "have to",
                    "have",
                    "must"
                ],
                "answer": 1,
                "why": "الواجب المفروض من الجدول: have to."
            },
            {
                "kind": "fix",
                "wrong": "You must to take the 12 bus.",
                "accept": [
                    "You must take the 12 bus."
                ],
                "why": "لا to بعد must."
            },
            {
                "kind": "order",
                "tokens": [
                    "here",
                    "mustn't",
                    "you",
                    "cross",
                    "."
                ],
                "answer": "You mustn't cross here.",
                "sentenceAr": "لا يجوز أن تعبر من هنا.",
                "why": "الفاعل ثم mustn't ثم الفعل ثم المكان."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إن عليه أن يستقل الحافلة ١٢ وإنه ليس عليه أن يغيّر الخط.",
                "accept": [
                    "You must take the 12 bus, but you don't have to change.",
                    "You must take the 12 bus but you don't have to change.",
                    "You have to take the 12 bus, but you don't have to change.",
                    "You have to take the 12 bus but you don't have to change."
                ],
                "why": "You must take the 12 bus, but you don't have to change."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "way",
            "direction",
            "straight",
            "turn",
            "corner",
            "crossing",
            "traffic",
            "roundabout",
            "bridge",
            "square",
            "exit",
            "pavement",
            "junction",
            "lane"
        ]
    }];

// The unit's texts live in a2u6dialogues.ts, next to the unit they belong to.
export { A2U6_DIALOGUES } from './a2u6dialogues';
