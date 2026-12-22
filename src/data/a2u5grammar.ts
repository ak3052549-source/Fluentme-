// A2 U5's two points. Written to the A1 standard: the rule opens with the
// meaning and its second sentence carries the insight, the forms table is what
// the learner copies, the mistake is written wrong form first, and the six
// exercises cover choice, fix, order and say.
export const A2U5_GRAMMAR: any[] = [
        {
            "id": "A2G9",
            "order": 70,
            "level": "A2",
            "unit": "A2U5",
            "block": "A",
            "family": "G42",
            "title_ar": "المعدود وغير المعدود: much و many",
            "title_en": "countable and uncountable in negatives and questions",
            "book_ref": "",
            "rule_ar": "الأسماء غير المعدودة مثل sauce و pasta و pepper لا تُجمع ولا نضع قبلها a، ونسأل عنها بـ How much.\nوالأسماء المعدودة مثل plate و fork لها جمع، ونسأل عنها بـ\nHow many.\nوفي النفي نقول\nI don't want much pepper\nو\nI don't want many plates.\nو\nHow much\nوحدها تسأل عن السعر أيضًا:\nHow much is the salad\n؟",
            "forms": [
                {
                    "label": "غير معدود",
                    "example": "How much sauce? / Not much. / I don't want much pepper."
                },
                {
                    "label": "معدود",
                    "example": "How many plates? / Not many. / There aren't many forks."
                },
                {
                    "label": "المثبت",
                    "example": "I want a lot of pasta. / There are a lot of nuts."
                },
                {
                    "label": "السعر",
                    "example": "How much is the salad? / How much are the starters?"
                }
            ],
            "common_mistake_ar": "الخطأ|\nHow much plates do you want?\nالصواب|\nHow many plates do you want?\n",
            "example": "How much sauce do you want? / How many plates are there? / I don't want much pepper.",
            "examples": [
                "How much sauce do you want?",
                "How many plates are there?",
                "I don't want much pepper."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ water do you want?",
                    "options": [
                        "How much",
                        "How many",
                        "How long",
                        "How often"
                    ],
                    "answer": 0,
                    "why": "water غير معدود، فنسأل عنه بـ How much."
                },
                {
                    "kind": "choice",
                    "q": "How ___ eggs are there in the kitchen?",
                    "options": [
                        "much",
                        "long",
                        "many",
                        "old"
                    ],
                    "answer": 2,
                    "why": "eggs جمع معدود، فنسأل عنه بـ How many."
                },
                {
                    "kind": "fix",
                    "wrong": "I don't want many sugar in my tea.",
                    "accept": [
                        "I don't want much sugar in my tea."
                    ],
                    "why": "sugar غير معدود، فنقول much لا many."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "much",
                        "don't",
                        "rice",
                        "I",
                        "want"
                    ],
                    "answer": "I don't want much rice.",
                    "why": "النفي ثم الفاعل ثم الفعل ثم much ثم الاسم غير المعدود."
                },
                {
                    "kind": "choice",
                    "q": "How ___ is the soup? Twelve pounds.",
                    "options": [
                        "many",
                        "much",
                        "long",
                        "far"
                    ],
                    "answer": 1,
                    "why": "السعر نسأل عنه بـ How much."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تسأل صديقك عن كمية الماء التي يريدها.",
                    "accept": [
                        "How much water do you want?",
                        "How much water would you like?"
                    ],
                    "why": "How much water do you want?"
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "aren't",
                "don't",
                "forks",
                "lot",
                "nuts",
                "pasta",
                "pepper",
                "plates",
                "salad",
                "sauce",
                "starters"
            ]
        },
        {
            "id": "A2G10",
            "order": 71,
            "level": "A2",
            "unit": "A2U5",
            "block": "A",
            "family": "G30",
            "title_ar": "some و any: العرض والطلب",
            "title_en": "some and any in offers and requests",
            "book_ref": "",
            "rule_ar": "نستخدم some في العرض والطلب حين نتوقع أن الجواب نعم:\nWould you like some bread\n؟ و Can I have some water\n؟ ونستخدم any في النفي والسؤال الذي لا نعرف جوابه:\nI don't want any sugar.\nو\nIs there any ice\n؟ فالفرق ليس في الجملة بل في نيتك: some حين تريد أن يُقبل الطلب، و any حين تسأل ولا تدري.",
            "forms": [
                {
                    "label": "عرض",
                    "example": "Would you like some coffee? / Would you like some bread?"
                },
                {
                    "label": "طلب",
                    "example": "Can I have some water, please? / Could I have some sauce?"
                },
                {
                    "label": "نفي",
                    "example": "I don't want any sugar. / There isn't any ice."
                },
                {
                    "label": "سؤال",
                    "example": "Is there any milk? / Are there any nuts in this dish?"
                }
            ],
            "common_mistake_ar": "الخطأ|\nI don't want some pepper.\nالصواب|\nI don't want any pepper.\n",
            "example": "Would you like some bread? / Can I have some water, please? / I don't want any sugar.",
            "examples": [
                "Would you like some bread?",
                "Can I have some water, please?",
                "I don't want any sugar."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Would you like ___ bread?",
                    "options": [
                        "any",
                        "many",
                        "much",
                        "some"
                    ],
                    "answer": 3,
                    "why": "هذا عرض نتوقع له نعم، فنستخدم some."
                },
                {
                    "kind": "choice",
                    "q": "Is there ___ ice in the water?",
                    "options": [
                        "many",
                        "an",
                        "any",
                        "a"
                    ],
                    "answer": 2,
                    "why": "سؤال لا نعرف جوابه، فنستخدم any."
                },
                {
                    "kind": "fix",
                    "wrong": "I don't want some pepper on the salad.",
                    "accept": [
                        "I don't want any pepper on the salad."
                    ],
                    "why": "في النفي نستخدم any لا some."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "any",
                        "nuts",
                        "there",
                        "the",
                        "Are",
                        "sauce",
                        "?",
                        "in"
                    ],
                    "answer": "Are there any nuts in the sauce?",
                    "why": "السؤال يبدأ بـ Are there ثم any ثم الاسم."
                },
                {
                    "kind": "choice",
                    "q": "Can I have ___ water, please?",
                    "options": [
                        "some",
                        "any",
                        "many",
                        "a"
                    ],
                    "answer": 0,
                    "why": "طلب نتوقع له نعم، فنستخدم some."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تعرض على ضيفك بعض الخبز.",
                    "accept": [
                        "Would you like some bread?",
                        "Would you like some bread, please?"
                    ],
                    "why": "Would you like some bread?"
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "bread",
                "coffee",
                "dish",
                "don't",
                "ice",
                "isn't",
                "milk",
                "nuts",
                "please",
                "sauce",
                "sugar",
                "water"
            ]
        }
    ];

export const A2U5_DIALOGUES = [
    {
        "id": "D57",
        "title_ar": "في المطعم: الطاولة والطلب",
        "title_en": "In the restaurant: the table and the order",
        "scene_ar": "مساء في مطعم صغير. تسأل عن طاولة، وتطلب الماء والشوربة والطبق الرئيسي.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Good evening. A table for two?", "ar": "مساء الخير. طاولة لشخصين؟" },
            { "who": "A", "en": "Yes, please. Can we sit near the window?", "ar": "نعم من فضلك. هل يمكننا الجلوس قرب النافذة؟" },
            { "who": "B", "en": "Of course. Here is the menu. Would you like still or sparkling water?", "ar": "بالتأكيد. هذه قائمة الطعام. تريد ماءً بلا غاز أم ماءً فوارًا؟" },
            { "who": "A", "en": "Still water, please. A bottle, not a glass.", "ar": "ماء بلا غاز من فضلك. زجاجة لا كوبًا." },
            { "who": "B", "en": "Are you ready to order?", "ar": "هل أنت مستعد للطلب؟" },
            { "who": "A", "en": "Not yet. What is the soup today? Do you have a pasta dish?", "ar": "ليس بعد. ما هي الشوربة اليوم؟ هل عندكم طبق معكرونة؟" },
            { "who": "B", "en": "Tomato soup, in a bowl, a little spicy, with fresh bread. And we have pasta with tomato sauce.", "ar": "شوربة طماطم، في سلطانية، حارة قليلًا، مع خبز طازج. وعندنا معكرونة بصلصة الطماطم." },
            { "who": "A", "en": "Good. I would like the soup as a starter, and the meat, rare, as a main. Is the meat grilled or fried?", "ar": "جيد. أريد الشوربة مقبلات، واللحم غير مكتمل النضج طبقًا رئيسيًا. هل اللحم مشوي أم مقلي؟" },
            { "who": "B", "en": "It is grilled, not fried. The chef grills the chicken too.", "ar": "إنه مشوي. الطاهي لا يقليه، والدجاج مشوي أيضًا." },
            { "who": "A", "en": "My friend is vegetarian, so she wants the pasta. A salad for her, please, with no onion and no pepper, and the sauce in a small bowl. What is the dessert today?", "ar": "صديقتي نباتية، فهي تريد المعكرونة. سلطة لها من فضلك، بلا بصل وبلا فلفل، والصلصة على الجانب. ما هي الحلوى اليوم؟" },
            { "who": "B", "en": "The special today is a lemon cake, and the main comes with potato or rice. The portion is big, so one dish is enough for two.", "ar": "طبق اليوم كعكة ليمون، والطبق الرئيسي يأتي مع بطاطس أو أرز. الحصة كبيرة، فالطبق الواحد يكفي لشخصين." },
            { "who": "A", "en": "Then one cake for us, please.", "ar": "إذن كعكة واحدة لنا من فضلك." }
        ]
    },
    {
        "id": "D58",
        "title_ar": "نفس الطلب، بسرعة طبيعية",
        "title_en": "The same order, at natural speed",
        "scene_ar": "نفس المساء ونفس المطعم، بسرعة الكلام العادية، وفيه كل ما يحتاجه الطلب: الحساسية، وأدوات المائدة، والحجز.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Good evening. A table for two, or would you like to sit outside?", "ar": "مساء الخير. طاولة لشخصين، أم تفضلان الجلوس في الخارج؟" },
            { "who": "A", "en": "Inside, please, near the window, if you have a free seat there.", "ar": "في الداخل من فضلك، قرب النافذة، إن كان لديكم مقعد فارغ هناك." },
            { "who": "B", "en": "Of course. Here is the menu. Would you like still or sparkling water to start?", "ar": "بالتأكيد. هذه قائمة الطعام. تريد ماءً بلا غاز أم ماءً فوارًا للبداية؟" },
            { "who": "A", "en": "A bottle of still water, please, and two glasses.", "ar": "زجاجة ماء بلا غاز من فضلك، وكوبان." },
            { "who": "B", "en": "Are you ready to order, or do you need a few minutes?", "ar": "هل أنت مستعد للطلب، أم تحتاج بضع دقائق؟" },
            { "who": "A", "en": "A few minutes, please. What do you recommend tonight?", "ar": "بضع دقائق من فضلك. بماذا تنصح الليلة؟" },
            { "who": "B", "en": "Would you like to taste the soup? It is fresh today, and the chef's special is grilled meat with lemon.", "ar": "تريد أن تتذوق الشوربة؟ إنها طازجة اليوم، وطبق الطاهي المميز لحم مشوي مع ليمون." },
            { "who": "A", "en": "I am thirsty, so the soup first. I will have it as a starter, and the special as a main, rare.", "ar": "أنا عطشان، فالشوربة أولًا. سآخذها مقبلات، والطبق المميز رئيسيًا، غير مكتمل النضج." },
            { "who": "B", "en": "The main comes with potato, rice, or a small salad. The salad has onion and pepper in it.", "ar": "الطبق الرئيسي يأتي مع بطاطس أو أرز أو سلطة صغيرة. السلطة فيها بصل وفلفل." },
            { "who": "A", "en": "Potato, please, and the salad with no onion. I am allergic to nuts, so are there nuts in the sauce?", "ar": "بطاطس من فضلك، والسلطة بلا بصل. لديّ حساسية من المكسرات، فهل في الصلصة مكسرات؟" },
            { "who": "B", "en": "No, the sauce has no nuts. It is a little spicy, not sweet.", "ar": "لا، الصلصة بلا مكسرات. إنها حارة قليلًا وليست حلوة." },
            { "who": "A", "en": "That is fine. I like spicy food. Could I have a fork, a knife, and a spoon, with a napkin?", "ar": "هذا حسن. أحب الطعام الحار. هل يمكنني الحصول على شوكة وسكين وملعقة، مع منديل؟" },
            { "who": "B", "en": "Of course. Here is a plate for the bread, and a bowl for the soup.", "ar": "بالتأكيد. هذا طبق للخبز، وسلطانية للشوربة." },
            { "who": "A", "en": "Thank you. Is the pasta fresh? My friend is vegetarian, and she wants a dish with no meat.", "ar": "شكرًا. هل المعكرونة طازجة؟ صديقتي نباتية، وتريد طبقًا بلا لحم." },
            { "who": "B", "en": "It is fresh. The vegetarian dish is pasta with tomato sauce, and the potato is fried, not grilled.", "ar": "إنها طازجة. الطبق النباتي معكرونة بصلصة طماطم، والبطاطس مقلية لا مشوية." },
            { "who": "A", "en": "Good. Could we have a slice of lemon with the meat? And some ice in the water?", "ar": "جيد. هل يمكننا الحصول على شريحة ليمون مع اللحم؟ وبعض الثلج في الماء؟" },
            { "who": "B", "en": "Yes. Would you like a snack first? The portion is big, so one dish is enough for two.", "ar": "نعم. تريد وجبة خفيفة أثناء الانتظار؟ الحصة كبيرة، فالطبق الواحد يكفي لشخصين." },
            { "who": "A", "en": "A small snack, please. And after the main we would like a dessert. What is sweet and cold?", "ar": "وجبة خفيفة صغيرة من فضلك. وبعد الرئيسي نريد حلوى. ما الحلو والبارد؟" },
            { "who": "B", "en": "The lemon cake is very good. There is a takeaway box if you cannot finish.", "ar": "كعكة الليمون جيدة جدًا. وهناك علبة للطلب الخارجي إن لم تستطع أن تُنهي." },
            { "who": "A", "en": "Thank you. Is the tip in the bill? And could we reserve a table for Friday? A refill of the water too, please.", "ar": "ممتاز. هل البقشيش مشمول في الحساب؟ وهل يمكننا حجز طاولة للجمعة؟ وإعادة تعبئة للماء أيضًا من فضلك." }
        ]
    },
    {
        "id": "D59",
        "title_ar": "في الصباح التالي: القهوة والحساب",
        "title_en": "The next morning: the coffee and the bill",
        "scene_ar": "في الصباح التالي، في مقهى صغير. قهوة وكعكة، وسؤال عن الحساب والبقشيش.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Good morning. Is this seat free?", "ar": "صباح الخير. هل هذا المقعد فارغ؟" },
            { "who": "B", "en": "Yes. What would you like today?", "ar": "نعم. ماذا تريد اليوم؟" },
            { "who": "A", "en": "What do you recommend for breakfast? I am thirsty, so a coffee first.", "ar": "بماذا تنصح للفطور؟ أنا عطشان، فقهوة أولًا." },
            { "who": "B", "en": "The special today is a lemon cake, and we have fresh bread with cheese.", "ar": "طبق اليوم كعكة ليمون، وعندنا خبز طازج مع جبن." },
            { "who": "A", "en": "I am vegetarian and allergic to nuts. Is there meat or nuts in the cake?", "ar": "أنا نباتي ولديّ حساسية من المكسرات. هل في الكعكة لحم أو مكسرات؟" },
            { "who": "B", "en": "No meat and no nuts. The cake is sweet, with a slice of lemon on it.", "ar": "لا لحم ولا مكسرات. الكعكة حلوة، وفوقها شريحة ليمون." },
            { "who": "A", "en": "Good. A small portion, please. And can I have a fork, a knife, and a spoon?", "ar": "جيد. حصة صغيرة من فضلك. وهل يمكنني الحصول على شوكة وسكين وملعقة؟" },
            { "who": "B", "en": "Of course. Here is a napkin and a plate for the cake.", "ar": "بالتأكيد. هذا منديل وطبق للكعكة." },
            { "who": "A", "en": "Thank you. Is the coffee hot? And do you have ice?", "ar": "شكرًا. هل القهوة ساخنة؟ وهل عندكم ثلج؟" },
            { "who": "B", "en": "Yes. Would you like a snack with the coffee? A takeaway box is free if you want one.", "ar": "نعم. تريد وجبة خفيفة مع القهوة؟ علبة الطلب الخارجي مجانية إن أردت واحدة." },
            { "who": "A", "en": "No snack, thank you. Can I have a refill of the coffee later?", "ar": "لا وجبة خفيفة، شكرًا. هل يمكنني الحصول على إعادة تعبئة للقهوة لاحقًا؟" },
            { "who": "B", "en": "Yes. Is this table for one? You can reserve it for tomorrow too.", "ar": "نعم. هل هذه الطاولة لشخص واحد؟ يمكنك حجزها للغد أيضًا." },
            { "who": "A", "en": "Good. The cake tastes very good. What is the bill?", "ar": "جيد. الكعكة طعمها جيد جدًا. كم الحساب؟" },
            { "who": "B", "en": "Twelve dollars, and the tip is in the bill.", "ar": "اثنا عشر دولارًا، والبقشيش في الحساب." }
        ]
    }
];
