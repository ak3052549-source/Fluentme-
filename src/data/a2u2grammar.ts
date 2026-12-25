// A2 U2's points: one and ones (the shop's way of naming an item without
// repeating it), too / enough (the shop's way of saying a size is wrong), and the
// reduced passive relative - the shoes made in Italy - which came down from B2U2
// because that is where the band judgement puts it.
export const A2U2_GRAMMAR: any[] = [
    {
        "id": "A2G3",
        "order": 64,
        "level": "A2",
        "unit": "A2U2",
        "block": "A",
        "family": "G4",
        "title_ar": "one و ones بدل تكرار الاسم",
        "title_en": "one and ones instead of repeating the noun",
        "book_ref": "",
        "rule_ar": "نستخدم one بدل الاسم المفرد الذي ذكرناه من قبل، و ones بدل الجمع:\nI'd like the leather one.\nوبعد الصفة أو بعد this و that و the نضع one ولا نكرر الاسم:\nthe large one\n،\nthese ones.\nوفي السؤال عن الاختيار نقول\nwhich one\n؟",
        "forms": [
            {
                "label": "مفرد",
                "example": "the leather one / a large one / this one"
            },
            {
                "label": "جمع",
                "example": "the wool ones / looser ones / these ones"
            },
            {
                "label": "سؤال",
                "example": "Which one? / Which ones do you want?"
            },
            {
                "label": "بعد صفة",
                "example": "I'd like a large one. / Do you have cotton ones?"
            }
        ],
        "common_mistake_ar": "الخطأ|\nI'd like the leather.\nالصواب|\nI'd like the leather one.\n",
        "example": "I'd like the leather one. / These socks are too tight. Do you have looser ones? / Which one do you prefer, the cotton or the wool?",
        "examples": [
            "I'd like the leather one.",
            "These socks are too tight. Do you have looser ones?",
            "Which one do you prefer, the cotton or the wool?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "I'd like the blue ___.",
                "options": [
                    "one",
                    "ones",
                    "it",
                    "them"
                ],
                "answer": 0,
                "why": "المفرد المذكور سابقًا يعود بـ one."
            },
            {
                "kind": "choice",
                "q": "These shoes are small. Do you have larger ___?",
                "options": [
                    "them",
                    "ones",
                    "some",
                    "one"
                ],
                "answer": 1,
                "why": "الجمع يعود بـ ones."
            },
            {
                "kind": "fix",
                "wrong": "I'd like the black.",
                "accept": [
                    "I'd like the black one.",
                    "I'd like the black one"
                ],
                "why": "بعد الصفة نضع one بدل تكرار الاسم."
            },
            {
                "kind": "order",
                "tokens": [
                    "do",
                    "you",
                    "one",
                    "Which",
                    "?",
                    "prefer"
                ],
                "answer": "Which one do you prefer?",
                "why": "السؤال عن الاختيار: Which one."
            },
            {
                "kind": "choice",
                "q": "This shirt is too big. Could I see a smaller ___?",
                "options": [
                    "this",
                    "ones",
                    "one",
                    "it"
                ],
                "answer": 2,
                "why": "المفرد يعود بـ one."
            },
            {
                "kind": "say",
                "prompt_ar": "تطلب من البائع مقاسًا أكبر من دون تكرار كلمة القميص.",
                "accept": [
                    "Do you have a larger one?",
                    "Could I have a larger one?",
                    "Do you have larger ones?"
                ],
                "why": "Do you have a larger one?"
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "cotton",
            "i'd",
            "large",
            "leather",
            "looser",
            "ones",
            "prefer",
            "socks",
            "tight",
            "wool"
        ]
    },
    {
        "id": "A2G4",
        "order": 65,
        "level": "A2",
        "unit": "A2U2",
        "block": "E",
        "family": "G48",
        "title_ar": "too و enough",
        "title_en": "too and enough",
        "book_ref": "",
        "rule_ar": "too تعني أكثر من اللازم، فتقول إن الشيء لا يناسبك:\nIt's too tight.\nو enough تعني بالقدر الكافي، وتأتي بعد الصفة:\nIt's not big enough.\nولا نستخدم very مكان too، لأن very تصف ولا تشكو.",
        "forms": [
            {
                "label": "أكثر من اللازم",
                "example": "It's too tight. / These are too small."
            },
            {
                "label": "ليس بالقدر الكافي",
                "example": "It's not big enough. / The queue is not short enough."
            },
            {
                "label": "كمية",
                "example": "too much money / too many people"
            },
            {
                "label": "بعدها",
                "example": "too + صفة / صفة + enough"
            }
        ],
        "common_mistake_ar": "الخطأ|\nIt's very tight for me.\nالصواب|\nIt's too tight for me.\n",
        "example": "It's too tight. / It's not big enough. / These shoes are too small for me.",
        "examples": [
            "It's too tight.",
            "It's not big enough.",
            "These shoes are too small for me."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "This jacket is ___ small. I need a larger size.",
                "options": [
                    "very",
                    "enough",
                    "much",
                    "too"
                ],
                "answer": 3,
                "why": "الشكوى من المقاس تكون بـ too."
            },
            {
                "kind": "choice",
                "q": "The shirt is not big ___.",
                "options": [
                    "enough",
                    "much",
                    "too",
                    "very"
                ],
                "answer": 0,
                "why": "enough تأتي بعد الصفة."
            },
            {
                "kind": "fix",
                "wrong": "It's very expensive for me.",
                "accept": [
                    "It's too expensive for me."
                ],
                "why": "الشكوى من السعر تكون بـ too لا very."
            },
            {
                "kind": "order",
                "tokens": [
                    "enough",
                    "not",
                    "It's",
                    "big"
                ],
                "answer": "It's not big enough.",
                "why": "not ثم الصفة ثم enough."
            },
            {
                "kind": "choice",
                "q": "There are ___ people in the queue today.",
                "options": [
                    "very much",
                    "too many",
                    "too much",
                    "enough many"
                ],
                "answer": 1,
                "why": "مع الجمع المعدود نستخدم too many."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول للبائع إن المقاس ضيّق جدًا.",
                "accept": [
                    "It's too tight.",
                    "This one is too tight.",
                    "It is too tight."
                ],
                "why": "It's too tight."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "big",
            "enough",
            "it's",
            "money",
            "people",
            "queue",
            "shoes",
            "short",
            "small",
            "tight"
        ]
    },
    {
        "id": "A2G25",
        "order": 86,
        "level": "A2",
        "unit": "A2U2",
        "block": "F",
        "family": "G14",
        "from": "A1 U1 G14",
        "title_ar": "أسماء الإشارة: this و that و these و those",
        "title_en": "this, that, these and those",
        "book_ref": "",
        "rule_ar": "نشير إلى القريب بـ this للمفرد و these للجمع، وإلى البعيد بـ that للمفرد و those للجمع:\nThese boots are tight.\nThat belt is leather.\nوالاسم بعدها يكون مفردًا مع this و that وجمعًا مع these و those.",
        "forms": [
            {
                "label": "قريب مفرد",
                "example": "This shirt is cotton."
            },
            {
                "label": "قريب جمع",
                "example": "These boots are tight."
            },
            {
                "label": "بعيد مفرد",
                "example": "That belt is leather."
            },
            {
                "label": "بعيد جمع",
                "example": "Those socks are wool."
            }
        ],
        "common_mistake_ar": "الاسم بعد these و those جمع\nالخطأ|\nThese boot are tight\nالصواب|\nThese boots are tight\n",
        "example": "These boots are tight. / That belt is leather. / Those socks are wool.",
        "examples": [
            "These boots are tight.",
            "That belt is leather.",
            "Those socks are wool."
        ],
        "words_used": [
            "boots",
            "belt",
            "socks",
            "cotton",
            "wool",
            "leather",
            "shirt",
            "tight"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ boots are tight.",
                "options": [
                    "That",
                    "It",
                    "These",
                    "This"
                ],
                "answer": 2,
                "why": "boots جمع قريب فنستخدم These."
            },
            {
                "kind": "choice",
                "q": "___ belt is leather.",
                "options": [
                    "Those",
                    "These",
                    "They",
                    "That"
                ],
                "answer": 3,
                "why": "belt مفرد بعيد فنستخدم That."
            },
            {
                "kind": "choice",
                "q": "___ socks are wool.",
                "options": [
                    "Those",
                    "That",
                    "This",
                    "It"
                ],
                "answer": 0,
                "why": "socks جمع بعيد فنستخدم Those."
            },
            {
                "kind": "fix",
                "wrong": "These boot are tight.",
                "accept": [
                    "These boots are tight."
                ],
                "why": "بعد These يأتي الاسم جمعًا."
            },
            {
                "kind": "order",
                "tokens": [
                    "That",
                    "belt",
                    "is",
                    "leather"
                ],
                "answer": "That belt is leather.",
                "why": "That ثم الاسم المفرد."
            },
            {
                "kind": "answer",
                "q": "Are these boots leather?",
                "accept": [
                    "Yes, they are.",
                    "No, they aren't."
                ],
                "why": "الجواب القصير: Yes, they are."
            }
        ]
    },
    {
        "id": "A2G26",
        "order": 87,
        "level": "A2",
        "unit": "A2U2",
        "block": "F",
        "family": "G16",
        "from": "A1 U2 G16",
        "title_ar": "الجمع الشاذ",
        "title_en": "irregular plurals",
        "book_ref": "",
        "rule_ar": "بعض الأسماء لا تأخذ s في الجمع بل تتغير:\none shelf -> two shelves\none woman -> two women\none child -> two children\none foot -> two feet\nونستخدم معها فعلًا جمعًا: The shelves are full.",
        "forms": [
            {
                "label": "f إلى ves",
                "example": "shelf -> shelves / knife -> knives"
            },
            {
                "label": "تغيّر الحرف",
                "example": "woman -> women / man -> men"
            },
            {
                "label": "جمع مختلف",
                "example": "child -> children / foot -> feet / tooth -> teeth"
            },
            {
                "label": "مع الفعل الجمع",
                "example": "The shelves are full. / Two women work at the counter."
            }
        ],
        "common_mistake_ar": "الجمع الشاذ لا يأخذ s\nالخطأ|\nThe shelves is full\nالصواب|\nThe shelves are full\n",
        "example": "The shelves are full. / Two women work at the counter. / The children are at the fitting room.",
        "examples": [
            "The shelves are full.",
            "Two women work at the counter.",
            "The children are at the fitting room."
        ],
        "words_used": [
            "shelf",
            "shelves",
            "counter",
            "assistant",
            "child",
            "children",
            "woman",
            "women"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "The ___ are full.",
                "options": [
                    "shelf",
                    "shelves",
                    "shelfs",
                    "shelfes"
                ],
                "answer": 1,
                "why": "جمع shelf هو shelves."
            },
            {
                "kind": "choice",
                "q": "Two ___ work at the counter.",
                "options": [
                    "womens",
                    "woman",
                    "women",
                    "womans"
                ],
                "answer": 2,
                "why": "جمع woman هو women."
            },
            {
                "kind": "choice",
                "q": "The ___ are at the fitting room.",
                "options": [
                    "childs",
                    "childes",
                    "child",
                    "children"
                ],
                "answer": 3,
                "why": "جمع child هو children."
            },
            {
                "kind": "fix",
                "wrong": "The shelves is full.",
                "accept": [
                    "The shelves are full."
                ],
                "why": "الجمع يأخذ are."
            },
            {
                "kind": "order",
                "tokens": [
                    "The",
                    "shelves",
                    "are",
                    "full"
                ],
                "answer": "The shelves are full.",
                "why": "The ثم الاسم الجمع ثم are."
            },
            {
                "kind": "answer",
                "q": "Are the shelves full?",
                "accept": [
                    "Yes, they are.",
                    "No, they aren't."
                ],
                "why": "الجواب القصير: Yes, they are."
            }
        ]
    },
    {
        "id": "A2G27",
        "order": 88,
        "level": "A2",
        "unit": "A2U2",
        "block": "F",
        "family": "G30",
        "from": "A1 U4 G30",
        "title_ar": "some و any",
        "title_en": "some and any",
        "book_ref": "",
        "rule_ar": "نستخدم some في المثبت و any في النفي والسؤال:\nI need some cash.\nWe don't have any socks in the sale.\nAre there any boots in your size?\nو some أيضًا في العرض والطلب المؤدب: Would you like some help?",
        "forms": [
            {
                "label": "some مثبت",
                "example": "I need some cash. / There are some boots on the shelf."
            },
            {
                "label": "any نفي",
                "example": "We don't have any socks in the sale."
            },
            {
                "label": "any سؤال",
                "example": "Are there any boots in your size?"
            },
            {
                "label": "some في العرض",
                "example": "Would you like some help?"
            }
        ],
        "common_mistake_ar": "any في النفي والسؤال\nالخطأ|\nI need any cash\nالصواب|\nI need some cash\n",
        "example": "I need some cash. / We don't have any socks in the sale. / Are there any boots in your size?",
        "examples": [
            "I need some cash.",
            "We don't have any socks in the sale.",
            "Are there any boots in your size?"
        ],
        "words_used": [
            "cash",
            "socks",
            "boots",
            "sale",
            "shelf",
            "size",
            "help",
            "counter"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "I need ___ cash.",
                "options": [
                    "some",
                    "any",
                    "a",
                    "many"
                ],
                "answer": 0,
                "why": "في المثبت نستخدم some."
            },
            {
                "kind": "choice",
                "q": "We don't have ___ socks in the sale.",
                "options": [
                    "much",
                    "any",
                    "some",
                    "a"
                ],
                "answer": 1,
                "why": "في النفي نستخدم any."
            },
            {
                "kind": "choice",
                "q": "Are there ___ boots in your size?",
                "options": [
                    "a",
                    "much",
                    "any",
                    "some"
                ],
                "answer": 2,
                "why": "في السؤال نستخدم any."
            },
            {
                "kind": "fix",
                "wrong": "I need any cash.",
                "accept": [
                    "I need some cash."
                ],
                "why": "المثبت يأخذ some."
            },
            {
                "kind": "order",
                "tokens": [
                    "Are",
                    "there",
                    "any",
                    "boots",
                    "in",
                    "your",
                    "size",
                    "?"
                ],
                "answer": "Are there any boots in your size?",
                "why": "any في السؤال."
            },
            {
                "kind": "answer",
                "q": "Do you have any socks in the sale?",
                "accept": [
                    "Yes, we do.",
                    "No, we don't."
                ],
                "why": "الجواب القصير: Yes, we do."
            }
        ]
    },
    {
        "id": "A2G28",
        "order": 89,
        "level": "A2",
        "unit": "A2U2",
        "block": "F",
        "family": "G42",
        "from": "A1 U6 G42",
        "title_ar": "much و many و a lot of",
        "title_en": "much, many and a lot of",
        "book_ref": "",
        "rule_ar": "نستخدم many مع الجمع و much مع غير المعدود، و a lot of مع الاثنين في المثبت:\nHow many boots are there?\nHow much is the total?\nThere are a lot of things in the sale.",
        "forms": [
            {
                "label": "many مع الجمع",
                "example": "How many boots are there? / There aren't many in the sale."
            },
            {
                "label": "much مع غير المعدود",
                "example": "How much is the total? / We don't have much time."
            },
            {
                "label": "a lot of مع الاثنين",
                "example": "There are a lot of things in the sale. / She spends a lot of cash."
            },
            {
                "label": "السؤال عن الثمن",
                "example": "How much does it cost?"
            }
        ],
        "common_mistake_ar": "many للجمع و much لغير المعدود\nالخطأ|\nHow much boots are there?\nالصواب|\nHow many boots are there?\n",
        "example": "How many boots are there? / How much is the total? / There are a lot of things in the sale.",
        "examples": [
            "How many boots are there?",
            "How much is the total?",
            "There are a lot of things in the sale."
        ],
        "words_used": [
            "boots",
            "total",
            "sale",
            "cash",
            "price",
            "discount",
            "things",
            "cost"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "How ___ boots are there?",
                "options": [
                    "much",
                    "a lot",
                    "any",
                    "many"
                ],
                "answer": 3,
                "why": "boots جمع فنستخدم many."
            },
            {
                "kind": "choice",
                "q": "How ___ is the total?",
                "options": [
                    "much",
                    "many",
                    "a lot",
                    "any"
                ],
                "answer": 0,
                "why": "total غير معدود فنستخدم much."
            },
            {
                "kind": "choice",
                "q": "There are ___ things in the sale.",
                "options": [
                    "a",
                    "a lot of",
                    "much",
                    "any"
                ],
                "answer": 1,
                "why": "a lot of مع الجمع في المثبت."
            },
            {
                "kind": "fix",
                "wrong": "How much boots are there?",
                "accept": [
                    "How many boots are there?"
                ],
                "why": "الجمع يأخذ many."
            },
            {
                "kind": "order",
                "tokens": [
                    "How",
                    "much",
                    "is",
                    "the",
                    "total",
                    "?"
                ],
                "answer": "How much is the total?",
                "why": "much مع غير المعدود."
            },
            {
                "kind": "answer",
                "q": "How much does it cost?",
                "accept": [
                    "It costs twenty pounds.",
                    "Twenty pounds."
                ],
                "why": "الجواب يذكر الثمن."
            }
        ]
    },
    {
        "id": "A2G29",
        "order": 90,
        "level": "A2",
        "unit": "A2U2",
        "block": "F",
        "family": "G43",
        "from": "A1 U6 G43",
        "title_ar": "المقارنة بـ than",
        "title_en": "comparative adjectives",
        "book_ref": "",
        "rule_ar": "نقارن بين شيئين بإضافة er للصفة القصيرة أو more للطويلة ثم than:\nThis one is cheaper than that one.\nThe leather belt is more expensive than the cotton one.\nو good تصبح better.",
        "forms": [
            {
                "label": "-er + than",
                "example": "cheaper than / tighter than"
            },
            {
                "label": "more + than",
                "example": "more expensive than / more comfortable than"
            },
            {
                "label": "شاذ",
                "example": "good -> better / bad -> worse"
            },
            {
                "label": "than في الجملة",
                "example": "This one is cheaper than that one."
            }
        ],
        "common_mistake_ar": "الصفة القصيرة تأخذ er وحدها\nالخطأ|\nmore cheaper than\nالصواب|\ncheaper than\n",
        "example": "This one is cheaper than that one. / The leather belt is more expensive than the cotton one.",
        "examples": [
            "This one is cheaper than that one.",
            "The leather belt is more expensive than the cotton one."
        ],
        "words_used": [
            "cheap",
            "expensive",
            "leather",
            "cotton",
            "belt",
            "price",
            "quality",
            "comfortable"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "This one is ___ than that one.",
                "options": [
                    "cheapest",
                    "cheap",
                    "cheaper",
                    "more cheap"
                ],
                "answer": 2,
                "why": "الصفة القصيرة تأخذ er."
            },
            {
                "kind": "choice",
                "q": "The leather belt is ___ than the cotton one.",
                "options": [
                    "expensiver",
                    "most expensive",
                    "expensive",
                    "more expensive"
                ],
                "answer": 3,
                "why": "الصفة الطويلة تأخذ more."
            },
            {
                "kind": "choice",
                "q": "The quality is ___ than the price.",
                "options": [
                    "better",
                    "gooder",
                    "more good",
                    "best"
                ],
                "answer": 0,
                "why": "good تصبح better."
            },
            {
                "kind": "fix",
                "wrong": "This one is more cheaper than that one.",
                "accept": [
                    "This one is cheaper than that one."
                ],
                "why": "لا نجمع more مع er."
            },
            {
                "kind": "order",
                "tokens": [
                    "This",
                    "bag",
                    "is",
                    "cheaper",
                    "than",
                    "that",
                    "one"
                ],
                "answer": "This bag is cheaper than that one.",
                "why": "الصفة + er ثم than."
            },
            {
                "kind": "answer",
                "q": "Is the leather belt more expensive?",
                "accept": [
                    "Yes, it is.",
                    "No, it isn't."
                ],
                "why": "الجواب القصير: Yes, it is."
            }
        ]
    },
    {
        "id": "A2G30",
        "order": 91,
        "level": "A2",
        "unit": "A2U2",
        "block": "F",
        "family": "G44",
        "from": "A1 U6 G44",
        "title_ar": "التفضيل بـ the",
        "title_en": "superlative adjectives",
        "book_ref": "",
        "rule_ar": "نقول إن شيئًا الأفضل بين مجموعة بـ the + الصفة + est أو the most + الصفة الطويلة:\nThis is the cheapest bag in the store.\nIt's the most expensive brand.\nو good تصبح the best.",
        "forms": [
            {
                "label": "the + est",
                "example": "the cheapest bag / the largest size"
            },
            {
                "label": "the most + صفة طويلة",
                "example": "the most expensive brand"
            },
            {
                "label": "شاذ",
                "example": "good -> the best / bad -> the worst"
            },
            {
                "label": "in + المكان",
                "example": "the cheapest bag in the store"
            }
        ],
        "common_mistake_ar": "التفضيل يحتاج the\nالخطأ|\nIt is most expensive brand\nالصواب|\nIt is the most expensive brand\n",
        "example": "This is the cheapest bag in the store. / It's the most expensive brand. / She chose the best quality.",
        "examples": [
            "This is the cheapest bag in the store.",
            "It's the most expensive brand.",
            "She chose the best quality."
        ],
        "words_used": [
            "cheap",
            "expensive",
            "brand",
            "store",
            "quality",
            "size",
            "choose",
            "bag"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "This is ___ bag in the store.",
                "options": [
                    "cheap",
                    "the cheapest",
                    "cheapest",
                    "the cheaper"
                ],
                "answer": 1,
                "why": "التفضيل يحتاج the + est."
            },
            {
                "kind": "order",
                "tokens": [
                    "It",
                    "is",
                    "the",
                    "most",
                    "expensive",
                    "brand"
                ],
                "answer": "It is the most expensive brand.",
                "why": "الصفة الطويلة تأخذ the most."
            },
            {
                "kind": "choice",
                "q": "She chose ___ quality.",
                "options": [
                    "best",
                    "good",
                    "the best",
                    "the better"
                ],
                "answer": 2,
                "why": "good تصبح the best."
            },
            {
                "kind": "fix",
                "wrong": "It is most expensive brand.",
                "accept": [
                    "It is the most expensive brand."
                ],
                "why": "التفضيل يحتاج the."
            },
            {
                "kind": "order",
                "tokens": [
                    "This",
                    "is",
                    "the",
                    "cheapest",
                    "bag",
                    "in",
                    "the",
                    "store"
                ],
                "answer": "This is the cheapest bag in the store.",
                "why": "the + est ثم in + المكان."
            },
            {
                "kind": "answer",
                "q": "Is it the most expensive brand?",
                "accept": [
                    "Yes, it is.",
                    "No, it isn't."
                ],
                "why": "الجواب القصير: Yes, it is."
            }
        ]
    }
,
    {
        "id": "A2G33",
        "order": 327,
        "level": "A2",
        "unit": "A2U2",
        "block": "A",
        "family": "G61",
        "title_ar": "something وanything وnothing",
        "title_en": "something / anything / nothing",
        "book_ref": "",
        "pattern": "something (إثبات وعرض) / anything (سؤال ونفي) / nothing (نفي بلا not)",
        "rule_ar": "نتحدث عن شيء بلا أن نسميه:\nDo you have anything cheaper? / There is nothing on the shelf.\nsomething في الإثبات والعرض، وanything في النفي والسؤال، وnothing في النفي وحده بلا not.\nولا نضيف صفة بعدها إلا بعدها: something cheaper لا cheaper something.\nوكلها مفردة: anything is fine، لا anything are.",
        "forms": [
            {
                "label": "إثبات",
                "example": "I want something cheaper."
            },
            {
                "label": "سؤال",
                "example": "Do you have anything in blue?"
            },
            {
                "label": "نفي",
                "example": "There is nothing on the shelf."
            },
            {
                "label": "عرض",
                "example": "Would you like something to drink?"
            },
            {
                "label": "صفة بعدها",
                "example": "something small / nothing new"
            }
        ],
        "common_mistake_ar": "الخطأ|\nI don't want nothing.\nالصواب|\nI don't want anything. / I want nothing.\n",
        "example": "Do you have anything cheaper? There is nothing on the shelf, but I can order something.",
        "examples": [
            "Do you have anything cheaper? There is nothing on the shelf, but I can order something.",
            "Would you like something to drink while you wait?",
            "There is something wrong with the receipt."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Do you have ___ cheaper in this size?",
                "options": [
                    "anything",
                    "something",
                    "nothing",
                    "everything"
                ],
                "answer": 0,
                "why": "في السؤال نستخدم anything."
            },
            {
                "kind": "choice",
                "q": "There is ___ on the shelf, so I will order it.",
                "options": [
                    "anything",
                    "nothing",
                    "something",
                    "any"
                ],
                "answer": 1,
                "why": "الجملة نفي بالمعنى: الرفّ خالٍ، فنستخدم nothing بلا not."
            },
            {
                "kind": "choice",
                "q": "Would you like ___ to drink?",
                "options": [
                    "anything",
                    "nothing",
                    "something",
                    "any"
                ],
                "answer": 2,
                "why": "العرض بـ Would you like يأخذ something."
            },
            {
                "kind": "fix",
                "wrong": "I don't need nothing else.",
                "accept": [
                    "I don't need anything else.",
                    "I need nothing else."
                ],
                "why": "لا نستخدم nothing مع don't: إما anything مع النفي أو nothing وحدها."
            },
            {
                "kind": "order",
                "tokens": [
                    "cheaper",
                    "anything",
                    "have",
                    "you",
                    "do",
                    "?"
                ],
                "answer": "Do you have anything cheaper?",
                "why": "السؤال بـ Do ثم you ثم have ثم anything ثم الصفة."
            },
            {
                "kind": "say",
                "prompt_ar": "تسأل البائع إن كان عنده شيء أرخص.",
                "accept": [
                    "Do you have anything cheaper?",
                    "Do you have anything cheaper than this?"
                ],
                "why": "Do you have anything cheaper?"
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "shelf",
            "receipt",
            "cheap",
            "size",
            "order",
            "counter",
            "store"
        ]
    },
    {
        "id": "A2G34",
        "order": 328,
        "level": "A2",
        "unit": "A2U2",
        "block": "A",
        "family": "B1G13",
        "title_ar": "المبني للمجهول: is made وwas built",
        "title_en": "the passive: is made and was built",
        "book_ref": "",
        "pattern": "شيء + be + التصريف الثالث (made / built / sold)",
        "rule_ar": "نستخدم المبني للمجهول عندما يكون الشيء أهم من الفاعل:\nThis bag is made in Italy. / The shop was built in 1990.\nالترتيب: الشيء ثم be ثم الفعل في التصريف الثالث، والفاعل لا يلزم.\nوالزمن يتبع be: is made الآن، was made في الماضي، are sold للجمع.\nوإذا ذكرنا الفاعل جاء بعد by: It is made by a small company.",
        "forms": [
            {
                "label": "المضارع",
                "example": "It is made in Italy. / They are sold here."
            },
            {
                "label": "الماضي",
                "example": "The shop was built in 1990. / The boots were made by hand."
            },
            {
                "label": "مع الفاعل",
                "example": "It is made by a small company."
            },
            {
                "label": "سؤال",
                "example": "Where is it made? / When was it built?"
            }
        ],
        "common_mistake_ar": "الخطأ|\nIt is make in Italy.\nالصواب|\nIt is made in Italy.\n",
        "example": "This bag is made in Italy and the shop was built in 1990.",
        "examples": [
            "This bag is made in Italy and the shop was built in 1990.",
            "The boots are sold in every store in the mall.",
            "Where is this brand made?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "This label says the shirt ___ in Egypt.",
                "options": [
                    "is made",
                    "is make",
                    "makes",
                    "made"
                ],
                "answer": 0,
                "why": "المبني للمجهول: be ثم التصريف الثالث made."
            },
            {
                "kind": "choice",
                "q": "The store ___ in 1990, before the mall opened.",
                "options": [
                    "was build",
                    "was built",
                    "is built",
                    "built"
                ],
                "answer": 1,
                "why": "الماضي المجهول: was ثم built."
            },
            {
                "kind": "choice",
                "q": "These boots ___ by hand, so they cost more.",
                "options": [
                    "is made",
                    "are made",
                    "are make",
                    "makes"
                ],
                "answer": 1,
                "why": "الجمع boots يأخذ are ثم made."
            },
            {
                "kind": "fix",
                "wrong": "The receipt is print at the counter.",
                "accept": [
                    "The receipt is printed at the counter."
                ],
                "why": "التصريف الثالث printed بعد is."
            },
            {
                "kind": "order",
                "tokens": [
                    "in",
                    "made",
                    "is",
                    "Italy",
                    "it",
                    "."
                ],
                "answer": "It is made in Italy.",
                "why": "الشيء ثم is ثم made ثم المكان."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إن هذه الحقيبة صُنعت في إيطاليا.",
                "accept": [
                    "This bag is made in Italy.",
                    "The bag is made in Italy."
                ],
                "why": "This bag is made in Italy."
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "label",
            "receipt",
            "counter",
            "store",
            "mall",
            "brand",
            "boots",
            "shelf"
        ]
    },
    {
        "id": "A2G40",
        "order": 334,
        "level": "A2",
        "unit": "A2U2",
        "block": "A",
        "family": "B2G2",
        "title_ar": "نصف شيئًا بما حدث له",
        "title_en": "Describing something by what happened to it",
        "book_ref": "",
        "pattern": "noun + past participle (+ by + agent)",
        "pattern_ar": "اسم + التصريف الثالث (+ by + الفاعل)",
        "rule_ar": "لوصف شيء بما جرى له نضع التصريف الثالث بعد الاسم مباشرة، من غير who أو which أو that، ومن غير was أو were:\nthe shoes made in Italy\nthe price reduced yesterday\nونذكر من فعلها بعد by:\nthe receipt given by the assistant",
        "forms": [
            {
                "label": "التصريف الثالث بعد الاسم",
                "example": "The shoes made in Italy are cheaper."
            },
            {
                "label": "مع by",
                "example": "The receipt given by the assistant is in the bag."
            },
            {
                "label": "مع عبارة زمان",
                "example": "The price reduced last week is still on the label."
            }
        ],
        "common_mistake_ar": "الخطأ|\nThe shoes which made in Italy are cheaper.\nالصواب|\nThe shoes made in Italy are cheaper.\n",
        "example": "The shoes made in Italy are cheaper. / The receipt given by the assistant is in the bag. / The price reduced last week is still on the label.",
        "examples": [
            "The shoes made in Italy are cheaper.",
            "The receipt given by the assistant is in the bag.",
            "The price reduced last week is still on the label."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Choose the correct sentence.",
                "options": [
                    "I like the table made by my uncle.",
                    "I like the table making by my uncle.",
                    "I like the table which made by my uncle.",
                    "I like the table is made by my uncle."
                ],
                "answer": 0,
                "why": "Made by my uncle describes the table: the participle follows the noun, with no which and no was."
            },
            {
                "kind": "choice",
                "q": "\u201cThe window broken in the storm is being repaired.\u201d What does it mean?",
                "options": [
                    "someone broke the window and then repaired it.",
                    "the window that was broken in the storm is being repaired.",
                    "the window broke the storm.",
                    "the window will break in the storm."
                ],
                "answer": 1,
                "why": "Broken in the storm describes the window; the window did not break anything."
            },
            {
                "kind": "choice",
                "q": "Complete: We stayed in a hotel ___ last year.",
                "options": [
                    "building",
                    "which built",
                    "built",
                    "was built"
                ],
                "answer": 2,
                "why": "Built last year describes the hotel. No which and no was: the participle does the work alone."
            }
        ]
    }
];

export const A2U2_DIALOGUES = [
    {
        "id": "D48",
        "title_ar": "في المتجر: المقاس",
        "title_en": "In the shop: the size",
        "scene_ar": "أنت في متجر ملابس. تريد قميصًا بمقاسك، والموظف يساعدك.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Hello. The assistant is busy, but I can help you.", "ar": "مرحبًا. الموظف مشغول، لكنني أستطيع مساعدتك." },
            { "who": "A", "en": "Thank you. Do you have this shirt in a medium?", "ar": "شكرًا. هل لديكم هذا القميص بمقاس وسط؟" },
            { "who": "B", "en": "Let me check the label and the tag. This one is a large.", "ar": "دعني أتحقق من البطاقة والبطاقة المعلّقة. هذا مقاس كبير." },
            { "who": "A", "en": "It's too tight. Do you have a larger one?", "ar": "إنه ضيّق جدًا. هل لديكم واحد أكبر؟" },
            { "who": "B", "en": "Yes. The fitting room is next to the mirror.", "ar": "نعم. غرفة القياس بجانب المرآة." },
            { "who": "A", "en": "Thank you. Could I try it on?", "ar": "شكرًا. هل يمكنني تجربته؟" },
            { "who": "B", "en": "Of course. How does it fit?", "ar": "طبعًا. كيف يناسبك المقاس؟" },
            { "who": "A", "en": "It's a little loose. And where are the boots and the socks?", "ar": "إنه واسع قليلًا. وأين الأحذية الطويلة والجوارب؟" },
            { "who": "B", "en": "On the shelf, next to the belts.", "ar": "على الرف، بجانب الأحزمة." }
        ]
    },
    {
        "id": "D49",
        "title_ar": "نفس الحوار، بسرعة طبيعية",
        "title_en": "The same exchange, at natural speed",
        "scene_ar": "نفس المتجر ونفس الحوار، لكن بسرعة الكلام العادية.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Hello. The assistant at the door said you were looking for a shirt.", "ar": "مرحبًا. قال الموظف عند الباب إنك تبحث عن قميص." },
            { "who": "A", "en": "Yes. Do you have this one in a medium?", "ar": "نعم. هل لديكم هذا بمقاس وسط؟" },
            { "who": "B", "en": "Let me check the label and the tag. This one is a large.", "ar": "دعني أتحقق من البطاقة والبطاقة المعلّقة. هذا مقاس كبير." },
            { "who": "A", "en": "It's too tight around the shoulders. Do you have a larger size?", "ar": "إنه ضيّق جدًا عند الكتفين. هل لديكم مقاس أكبر؟" },
            { "who": "B", "en": "Here is a large. The boots and the belts are on the shelf behind you, and the fitting room is next to the mirror.", "ar": "هذا مقاس كبير. الأحذية الطويلة والأحزمة على الرف خلفك، وغرفة القياس بجانب المرآة." },
            { "who": "A", "en": "Thank you. Could I try it on?", "ar": "شكرًا. هل يمكنني تجربته؟" },
            { "who": "B", "en": "Of course. How does it fit?", "ar": "طبعًا. كيف يناسبك المقاس؟" },
            { "who": "A", "en": "It's a little loose, but the quality is good. Is it cotton or wool?", "ar": "إنه واسع قليلًا، لكن الجودة جيدة. هل هو قطن أم صوف؟" },
            { "who": "B", "en": "That one is cotton. We sell the wool ones too, and the leather jackets are near the door. Which brand do you want?", "ar": "هذا قطن. نحن نبيع الصوف أيضًا، والسترات الجلدية قرب الباب. أي ماركة تريد؟" },
            { "who": "A", "en": "I can't choose. Could you pick one for me?", "ar": "لا أستطيع الاختيار. هل يمكنك أن تنتقي واحدة لي؟" },
            { "who": "B", "en": "Take it to the counter. The cashier will tell you the total, and there is a discount on the second one. The socks are on sale today.", "ar": "خذه إلى الطاولة. أمين الصندوق سيخبرك بالمجموع، وهناك خصم على الثاني. الجوارب في التخفيضات اليوم." },
            { "who": "A", "en": "Is the queue long? Can I pay by card, or do I need cash?", "ar": "هل الطابور طويل؟ هل يمكنني الدفع بالبطاقة، أم أحتاج نقدًا؟" },
            { "who": "B", "en": "Card or cash, both are fine. Keep the receipt, because you can return it, get a refund, or exchange it, and every coat has a warranty.", "ar": "البطاقة أو النقد، كلاهما مناسب. احتفظ بالإيصال، لأنك تستطيع إرجاعه أو استرداد المال أو استبداله، ولكل معطف ضمان." },
            { "who": "A", "en": "Good. I don't want to spend too much today, and I left my wallet at home. And the basket and the trolley are by the door?", "ar": "جيد. لا أريد أن أصرف كثيرًا اليوم، وتركت محفظتي في البيت. والسلّة وعربة التسوّق قرب الباب؟" },
            { "who": "B", "en": "Yes. The service here is slow, but the offer lasts all week, and this store is bigger than the one in the mall.", "ar": "نعم. الخدمة هنا بطيئة، لكن العرض مستمر طوال الأسبوع، وهذا المتجر أكبر من الذي في المركز التجاري." }
        ]
    },
    {
        "id": "D50",
        "title_ar": "الإرجاع والاستبدال",
        "title_en": "Returning and exchanging",
        "scene_ar": "بعد يومين. تعود إلى المتجر لإرجاع سترة لم تناسبك.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Hello. I'd like to return this jacket.", "ar": "مرحبًا. أريد إرجاع هذه السترة." },
            { "who": "B", "en": "Do you have the receipt?", "ar": "هل معك الإيصال؟" },
            { "who": "A", "en": "Yes, here it is. Can I exchange it for a larger one?", "ar": "نعم، تفضل. هل يمكنني استبدالها بواحدة أكبر؟" },
            { "who": "B", "en": "Of course, or a refund in cash if you prefer. The total is on the receipt.", "ar": "طبعًا، أو استرداد المال نقدًا إن فضّلت. المجموع مكتوب على الإيصال." },
            { "who": "A", "en": "I'd like the same one in wool. Is this one wool?", "ar": "أريد نفسها من الصوف. هل هذه صوف؟" },
            { "who": "B", "en": "That one is cotton. We only sell the wool ones in this store, and they are better quality. The leather jackets are near the door.", "ar": "تلك قطن. نحن نبيع الصوف فقط في هذا المتجر، وجودته أفضل. السترات الجلدية قرب الباب." },
            { "who": "A", "en": "Could you pick a medium for me? I can't choose between the two brands.", "ar": "هل يمكنك أن تنتقي لي مقاس وسط؟ لا أستطيع الاختيار بين الماركتين." },
            { "who": "B", "en": "Take your time. The offer lasts all week, there is a discount on the second one, and every coat has a warranty.", "ar": "خذ وقتك. العرض مستمر طوال الأسبوع، وهناك خصم على الثاني، ولكل معطف ضمان." },
            { "who": "A", "en": "I paid by card last time. Do I get the money back on the card?", "ar": "دفعت بالبطاقة آخر مرة. هل يعود المال إلى البطاقة؟" },
            { "who": "B", "en": "Yes. The cashier at the counter will do it, and the queue is short now.", "ar": "نعم. أمين الصندوق عند الطاولة سيفعل ذلك، والطابور قصير الآن." },
            { "who": "A", "en": "Thank you. I don't want to spend more today, and I forgot my wallet.", "ar": "شكرًا. لا أريد أن أصرف أكثر اليوم، وقد نسيت محفظتي." },
            { "who": "B", "en": "No problem. The basket and the trolley go by the door, the sale items are at the back, and the service desk is there. This store is bigger than the one in the mall.", "ar": "لا مشكلة. السلّة وعربة التسوّق عند الباب، وسلع التخفيضات في الخلف، ومكتب الخدمة هناك. هذا المتجر أكبر من الذي في المركز التجاري." }
        ]
    }
];
