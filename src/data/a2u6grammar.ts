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
                "wrong": "Walk across the street to the corner.",
                "accept": [
                    "Walk along the street to the corner."
                ],
                "why": "المشي بمحاذاة الشارع حتى الناصية، فنستخدم along."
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
                "why": "الفاعل ثم mustn't ثم المصدر."
            },
            {
                "kind": "answer",
                "q": "Must I turn here?",
                "accept": [
                    "Yes, you must.",
                    "No, you needn't.",
                    "No, you don't have to."
                ],
                "why": "الجواب: Yes, you must. / No, you needn't."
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
                "why": "الفاعل ثم mustn't ثم الفعل ثم المكان."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إن عليه أن يستقل الحافلة ١٢ وإنه ليس عليه أن يغيّر الخط.",
                "accept": [
                    "You must take the 12 bus, but you don't have to change.",
                    "You must take the 12 bus but you don't have to change."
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

export const A2U6_DIALOGUES = [
    {
        "id": "D60",
        "title_ar": "السؤال عن الطريق إلى المترو",
        "title_en": "Asking the way to the metro",
        "scene_ar": "في الشارع. تسأل رجلًا عن طريق محطة المترو، فيشرح لك الاتجاهات والمسافة.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Excuse me. Could you tell me the way to the metro station?", "ar": "عفوًا. هل يمكنك أن تدلني على طريق محطة المترو؟" },
            { "who": "B", "en": "Yes. Go straight along this street, then turn left at the traffic lights.", "ar": "نعم. امشِ على طول هذا الشارع، ثم انعطف يسارًا عند إشارة المرور." },
            { "who": "A", "en": "Straight, then left at the lights. Is it far?", "ar": "على طول، ثم يسارًا عند الإشارة. هل هي بعيدة؟" },
            { "who": "B", "en": "Not far. Three blocks, about five hundred metres. The station is opposite the square.", "ar": "ليست بعيدة. ثلاث عمارات، نحو خمس مئة متر. المحطة مقابل الميدان." },
            { "who": "A", "en": "Is there a crossing before the square?", "ar": "هل هناك معبر قبل الميدان؟" },
            { "who": "B", "en": "Yes, after the bridge. Cross there, not at the corner, and never in the lane.", "ar": "نعم، بعد الجسر. اعبر هناك، لا عند الناصية، ولا في الحارة المرورية أبدًا." },
            { "who": "A", "en": "And after the crossing?", "ar": "وبعد المعبر؟" },
            { "who": "B", "en": "Go through the tunnel under the bridge, and the entrance is on your right, after the junction. The platform is on the ground floor.", "ar": "امشِ عبر النفق تحت الجسر، والمدخل على يمينك بعد التقاطع. رصيف المحطة في الأسفل." },
            { "who": "A", "en": "Through the tunnel. What is the distance from here?", "ar": "عبر النفق. ما المسافة من هنا؟" },
            { "who": "B", "en": "About one kilometre. If you are in a hurry, take the bus. The stop is on the other side, past the roundabout.", "ar": "نحو كيلومتر. إن كنت في عجلة، خذ الأتوبيس. الموقف على الجانب الآخر، بعد الدوّار." },
            { "who": "A", "en": "I have a map, but the directions are not clear. The pavement is good, so I will walk.", "ar": "لديّ خريطة، لكن الاتجاهات غير واضحة. الرصيف جيد، فسأمشي." },
            { "who": "B", "en": "Good. There is a park next to the station, and the traffic is heavy now.", "ar": "جيد. هناك حديقة عامة بجوار المحطة، وحركة المرور كثيفة الآن." }
        ]
    },
    {
        "id": "D61",
        "title_ar": "نفس الطريق، بسرعة طبيعية",
        "title_en": "The same way, at natural speed",
        "scene_ar": "نفس الشارع ونفس السؤال، بسرعة الكلام العادية، وفيه الأتوبيس والتذكرة والأجرة والرصيف.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Excuse me. Could you tell me the way to the metro station?", "ar": "عفوًا. هل يمكنك أن تدلني على طريق محطة المترو؟" },
            { "who": "B", "en": "Of course. Go straight along this street until you reach the square.", "ar": "بالتأكيد. امشِ على طول هذا الشارع حتى تصل إلى الميدان." },
            { "who": "A", "en": "Straight to the square. Is the station on the left or the right?", "ar": "على طول حتى الميدان. هل المحطة على اليسار أم اليمين؟" },
            { "who": "B", "en": "Turn left at the junction after the tunnel, and the station is opposite the square, next to a park.", "ar": "انعطف يسارًا عند التقاطع بعد النفق، والمحطة مقابل الميدان، بجوار حديقة عامة." },
            { "who": "A", "en": "Turn left after the tunnel. Is there a crossing near the corner?", "ar": "يسارًا بعد النفق. هل هناك معبر قريب من الناصية؟" },
            { "who": "B", "en": "Yes, there is a crossing and traffic lights at the corner. Cross there, not in the middle of the lane.", "ar": "نعم، هناك معبر وإشارة مرور عند الناصية. اعبر هناك، لا في وسط الحارة المرورية." },
            { "who": "A", "en": "Good. I have a map, but the directions are not clear. What is the distance?", "ar": "جيد. لديّ خريطة، لكن الاتجاهات غير واضحة. ما المسافة؟" },
            { "who": "B", "en": "It is about six blocks, one kilometre, and there is a crossing every two hundred metres. The pavement is good all the way.", "ar": "إنها نحو ست عمارات، كيلومتر واحد، وهناك معبر كل مئتي متر. الرصيف جيد على الطول كله." },
            { "who": "A", "en": "I am in a hurry, so I will take the bus. Where is the stop?", "ar": "أنا في عجلة، فسآخذ الأتوبيس. أين الموقف؟" },
            { "who": "B", "en": "On the other side, past the roundabout. The route number is twelve, and the bus goes through the centre.", "ar": "على الجانب الآخر، بعد الدوّار. رقم خط السير اثنا عشر، والأتوبيس يمر بالمركز." },
            { "who": "A", "en": "Do I need a ticket from the driver?", "ar": "هل أحتاج تذكرة من السائق؟" },
            { "who": "B", "en": "Yes, or you can pay at the stop. The fare is ten dollars.", "ar": "نعم، أو يمكنك الدفع عند الموقف. الأجرة عشرة دولارات." },
            { "who": "A", "en": "And where is the platform for the metro?", "ar": "وأين رصيف المترو؟" },
            { "who": "B", "en": "On the ground floor, on the left. The timetable is on the wall, and the last train leaves late in the evening.", "ar": "في الأسفل، على اليسار. جدول المواعيد على الحائط، وآخر قطار يغادر في وقت متأخر من المساء." },
            { "who": "A", "en": "Is the metro faster than the bus to the centre?", "ar": "هل المترو أسرع من الأتوبيس إلى المركز؟" },
            { "who": "B", "en": "Yes, but the bus goes over the bridge, and the metro goes through it. The trip is ten minutes.", "ar": "نعم، لكن الأتوبيس يعبر فوق الجسر، والمترو يمر عبره. الرحلة عشر دقائق." },
            { "who": "A", "en": "Tomorrow I want to go to the port. It is a long trip, so is there a ferry?", "ar": "غدًا أريد الذهاب إلى الميناء. إنها رحلة طويلة، فهل هناك معدية؟" },
            { "who": "B", "en": "Yes, and the port is north of the centre, near the motorway exit.", "ar": "نعم، والميناء شمال المركز، قريبًا من مخرج الطريق السريع." },
            { "who": "A", "en": "Good. Where can I hire a bicycle? I do not want a car.", "ar": "جيد. من أين أستأجر دراجة؟ لا أريد أن أقود سيارة." },
            { "who": "B", "en": "There is a shop next to the petrol station. The guide at the port gives a tour of the old town, and a bicycle is cheap for one day.", "ar": "هناك متجر بجوار محطة البنزين. المرشد في الميناء يعطي جولة في المدينة القديمة، والدراجة رخيصة ليوم واحد." }
        ]
    },
    {
        "id": "D62",
        "title_ar": "في الصباح التالي: الميناء والمعدية",
        "title_en": "The next morning: the port and the ferry",
        "scene_ar": "في الصباح التالي عند الميناء. تسأل عن الأجرة والمواعيد وتستأجر دراجة.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Good morning. Is this the port?", "ar": "صباح الخير. هل هذا الميناء؟" },
            { "who": "B", "en": "Yes. The ferry to the island leaves at nine, and the bus to the centre leaves at eight.", "ar": "نعم. المعدية إلى الجزيرة تنطلق في التاسعة، والأتوبيس إلى المركز في الثامنة." },
            { "who": "A", "en": "How much is the fare?", "ar": "كم الأجرة؟" },
            { "who": "B", "en": "Twenty dollars for one person, and a bicycle is five more.", "ar": "عشرون دولارًا للشخص الواحد، والدراجة بخمسة دولارات إضافية." },
            { "who": "A", "en": "Good. I want to hire a bicycle for the day. Is there a shop near here?", "ar": "جيد. أريد استئجار دراجة لليوم. هل هناك متجر قريب من هنا؟" },
            { "who": "B", "en": "Yes, next to the petrol station, north of the port.", "ar": "نعم، بجوار محطة البنزين، شمال الميناء." },
            { "who": "A", "en": "And the motorway, is it far?", "ar": "والطريق السريع، هل هو بعيد؟" },
            { "who": "B", "en": "About two kilometres. Take the bus from the stop outside. The route number is four.", "ar": "نحو كيلومترين. خذ الأتوبيس من الموقف في الخارج. رقم خط السير أربعة." },
            { "who": "A", "en": "I have a map, but I do not see the island on it.", "ar": "لديّ خريطة، لكني لا أرى الجزيرة عليها." },
            { "who": "B", "en": "It is small. The ferry goes through the centre first, and the trip takes forty minutes.", "ar": "إنها صغيرة. المعدية تمر بالمركز أولًا، والرحلة تستغرق أربعين دقيقة." },
            { "who": "A", "en": "Is there a guide on the ferry?", "ar": "هل هناك مرشد على المعدية؟" },
            { "who": "B", "en": "Yes, and a tour of the island in the afternoon.", "ar": "نعم، وجولة في الجزيرة بعد الظهر." },
            { "who": "A", "en": "Good. I will take the bicycle and the tour. What time does the ferry come back?", "ar": "جيد. سآخذ الدراجة والجولة. في أي ساعة تعود المعدية؟" },
            { "who": "B", "en": "At six. The timetable is at the exit, and the trip back is faster.", "ar": "في السادسة. جدول المواعيد عند المخرج، والرحلة في العودة أسرع." }
        ]
    }
];
