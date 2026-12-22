// A2 U4 grammar: two points from the A2 spine, and the unit's three texts.
// A2G7 is the present continuous for what is happening now and for a temporary
// arrangement, and A2G8 is there is / there are, both of which a hotel desk
// makes you use on the first night.
export const A2U4_GRAMMAR: any[] = [
        {
            "id": "A2G7",
            "order": 68,
            "level": "A2",
            "block": "A",
            "family": "",
            "unit": "A2U4",
            "title_ar": "المضارع المستمر",
            "title_en": "Present continuous: happening now",
            "rule_ar": "المضارع المستمر يُبنى من am أو is أو are ثم الفعل مع ing، ويصف ما يحدث الآن أو ترتيبًا مؤقتًا:\nI am staying in this hotel for two nights.\nوالنفي:\nI am not staying tonight.\nوالسؤال:\nAre you staying tonight?",
            "forms": [
                {
                    "label": "إيجاب",
                    "example": "I am staying for two nights."
                },
                {
                    "label": "نفي",
                    "example": "I am not staying tonight."
                },
                {
                    "label": "سؤال",
                    "example": "Are you staying tonight?"
                }
            ],
            "common_mistake_ar": "بعد am أو is أو are يأتي الفعل مع ing.\nالخطأ|\nI am stay in room twelve.\nالصواب|\nI am staying in room twelve.\n",
            "example": "I am staying in this hotel for two nights, and my friend is waiting in the room.",
            "examples": [
                "I am staying for two nights.",
                "I am not staying tonight.",
                "Are you staying tonight?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I ___ staying in room twelve.",
                    "options": [
                        "am",
                        "is",
                        "are",
                        "be"
                    ],
                    "answer": 0,
                    "why": "مع I نستخدم am."
                },
                {
                    "kind": "choice",
                    "q": "He ___ waiting in the room.",
                    "options": [
                        "am",
                        "are",
                        "is",
                        "be"
                    ],
                    "answer": 2,
                    "why": "مع he نستخدم is."
                },
                {
                    "kind": "fix",
                    "wrong": "I am stay for two nights.",
                    "accept": [
                        "I am staying for two nights."
                    ],
                    "why": "بعد am يأتي الفعل مع ing."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "staying",
                        "I",
                        "am",
                        "tonight"
                    ],
                    "answer": "I am staying tonight.",
                    "why": "am ثم الفعل مع ing."
                },
                {
                    "kind": "choice",
                    "q": "___ you staying for two nights?",
                    "options": [
                        "Do",
                        "Are",
                        "Is",
                        "Am"
                    ],
                    "answer": 1,
                    "why": "السؤال يبدأ بـ Are مع you."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك تقيم في الفندق لليلتين.",
                    "accept": [
                        "I am staying for two nights.",
                        "I'm staying for two nights."
                    ],
                    "why": "I am staying for two nights."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "friend",
                "hotel",
                "nights",
                "room",
                "staying",
                "waiting"
            ]
        },
        {
            "id": "A2G8",
            "order": 69,
            "level": "A2",
            "block": "A",
            "family": "",
            "unit": "A2U4",
            "title_ar": "there is و there are",
            "title_en": "there is and there are",
            "rule_ar": "there is\nمع المفرد وغير المعدود:\nThere is a towel.\nThere is a lot of luggage.\nو there are\nمع الجمع:\nThere are two towels.\nوالنفي:\nThere isn't\nو\nThere aren't.\nوالسؤال:\nIs there.\n..? و\nAre there.\n..?",
            "forms": [
                {
                    "label": "مفرد",
                    "example": "There is a towel in the room."
                },
                {
                    "label": "جمع",
                    "example": "There are two towels in the room."
                },
                {
                    "label": "سؤال",
                    "example": "Is there a garage?"
                }
            ],
            "common_mistake_ar": "مع الجمع نستخدم\nthere are.\nالخطأ|\nThere is two towels in the room.\nالصواب|\nThere are two towels in the room.\n",
            "example": "There is a lot of luggage in the car, and there are two towels in the room.",
            "examples": [
                "There is a towel in the room.",
                "There are two towels in the room.",
                "Is there a garage?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "___ a garage under the hotel.",
                    "options": [
                        "There are",
                        "It is",
                        "They are",
                        "There is"
                    ],
                    "answer": 3,
                    "why": "المفرد: There is."
                },
                {
                    "kind": "choice",
                    "q": "___ two towels in the bathroom.",
                    "options": [
                        "There is",
                        "It is",
                        "There are",
                        "There be"
                    ],
                    "answer": 2,
                    "why": "الجمع: There are."
                },
                {
                    "kind": "fix",
                    "wrong": "There is two towels in the room.",
                    "accept": [
                        "There are two towels in the room."
                    ],
                    "why": "مع الجمع there are."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "a",
                        "is",
                        "There",
                        "garage"
                    ],
                    "answer": "There is a garage.",
                    "why": "There is ثم المفرد."
                },
                {
                    "kind": "choice",
                    "q": "___ a lot of luggage in the car?",
                    "options": [
                        "Is there",
                        "Are there",
                        "There is",
                        "Has there"
                    ],
                    "answer": 0,
                    "why": "luggage غير معدود: Is there."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إن في الغرفة منشفتين.",
                    "accept": [
                        "There are two towels in the room."
                    ],
                    "why": "There are two towels in the room."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "car",
                "garage",
                "lot",
                "luggage",
                "room",
                "towel",
                "towels"
            ]
        }
    ];

export const A2U4_DIALOGUES = [    {
        "id": "D54",
        "title_ar": "عند الاستقبال: الحجز",
        "title_en": "At the desk: the booking",
        "scene_ar": "في الفندق عند مكتب الاستقبال. تصل مساءً وتريد غرفة.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Good morning. I am the receptionist. Do you have a reservation?", "ar": "صباح الخير. أنا موظف الاستقبال. هل لديك حجز؟" },
            { "who": "A", "en": "Yes. Here is my passport.", "ar": "نعم. هذا جواز سفري." },
            { "who": "B", "en": "Thank you. A single room or a double?", "ar": "شكرًا. غرفة مفردة أم مزدوجة؟" },
            { "who": "A", "en": "A double, please. Is one available tonight?", "ar": "مزدوجة من فضلك. هل توجد واحدة متاحة الليلة؟" },
            { "who": "B", "en": "Yes, one room is free. The hotel is not full.", "ar": "نعم، غرفة واحدة متاحة. الفندق ليس ممتلئًا." },
            { "who": "A", "en": "Good. I am the guest with the small suitcase.", "ar": "جيد. أنا الضيف صاحب حقيبة السفر الصغيرة." },
            { "who": "B", "en": "I can confirm it now. Please check in here.", "ar": "أستطيع تأكيده الآن. سجّل الوصول هنا من فضلك." },
            { "who": "A", "en": "Thank you. Where is the lift? I have a lot of luggage.", "ar": "شكرًا. أين المصعد؟ لدي أمتعة كثيرة." },
            { "who": "B", "en": "Behind you, next to the stairs.", "ar": "خلفك، بجانب السلالم." },
            { "who": "A", "en": "Good. Are there towels and soap in the room?", "ar": "جيد. هل توجد مناشف وصابون في الغرفة؟" },
            { "who": "B", "en": "Yes, and a pillow, a blanket and a clean sheet. Your safe is in the cupboard.", "ar": "نعم، ووسادة وبطانية وملاءة نظيفة. خزنتك في الخزانة." }
        ]
    },
    {
        "id": "D55",
        "title_ar": "نفس الحوار، بسرعة طبيعية",
        "title_en": "The same exchange, at natural speed",
        "scene_ar": "نفس الفندق ونفس الحوار، لكن بسرعة الكلام العادية.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Good morning. I am the receptionist. Do you have a reservation?", "ar": "صباح الخير. أنا موظف الاستقبال. هل لديك حجز؟" },
            { "who": "A", "en": "Yes, for two nights. Here is my passport.", "ar": "نعم، لليلتين. هذا جواز سفري." },
            { "who": "B", "en": "Thank you. A single room or a double? And is your luggage in the car?", "ar": "شكرًا. غرفة مفردة أم مزدوجة؟ وهل أمتعتك في السيارة؟" },
            { "who": "A", "en": "A double, please. Is one available? The hotel was full last week.", "ar": "مزدوجة من فضلك. هل توجد واحدة متاحة؟ الفندق كان ممتلئًا الأسبوع الماضي." },
            { "who": "B", "en": "It is free tonight. I can confirm it now, and you can check in here.", "ar": "إنها متاحة الليلة. أستطيع تأكيدها الآن، ويمكنك تسجيل الوصول هنا." },
            { "who": "A", "en": "Good. I am the guest with the small suitcase. Where is the lift?", "ar": "جيد. أنا الضيف صاحب حقيبة السفر الصغيرة. أين المصعد؟" },
            { "who": "B", "en": "Behind you, next to the stairs. The room is on the third floor.", "ar": "خلفك، بجانب السلالم. الغرفة في الطابق الثالث." },
            { "who": "A", "en": "Thank you. Are there towels and soap in the bathroom?", "ar": "شكرًا. هل توجد مناشف وصابون في الحمام؟" },
            { "who": "B", "en": "Yes, and a pillow, a blanket and a clean sheet. There is also a safe in the cupboard.", "ar": "نعم، ووسادة وبطانية وملاءة نظيفة. وهناك خزنة في الخزانة أيضًا." },
            { "who": "A", "en": "Good. Does the room have a balcony and a view?", "ar": "جيد. هل في الغرفة شرفة ومنظر؟" },
            { "who": "B", "en": "Yes, a small balcony with a view of the garden. The corridor is quiet, and the street is not noisy.", "ar": "نعم، شرفة صغيرة تطل على الحديقة. الممر هادئ، والشارع ليس صاخبًا." },
            { "who": "A", "en": "Is the wifi free? What is the password?", "ar": "هل الواي فاي مجاني؟ ما كلمة المرور؟" },
            { "who": "B", "en": "It is included, and the password is on the card. There is a garage under the hotel, with no charge.", "ar": "إنه مشمول، وكلمة المرور على البطاقة. وهناك مرآب تحت الفندق بلا رسوم." },
            { "who": "A", "en": "Thank you. I have laundry and an iron, and I need an adaptor and a hanger.", "ar": "شكرًا. لدي غسيل ومكواة، وأحتاج محولًا وعلاقة ملابس." },
            { "who": "B", "en": "I will send them up. If the heater or the lamp is broken, call me and we will fix it. The manager is here until six.", "ar": "سأرسلها إلى الأعلى. إذا كانت المدفأة أو المصباح معطلًا، اتصل بي وسنصلحه. المدير هنا حتى السادسة." },
            { "who": "A", "en": "One more thing: where is the remote, and does the curtain close?", "ar": "شيء آخر: أين جهاز التحكم، وهل تُغلق الستارة؟" },
            { "who": "B", "en": "The remote is next to the lamp. If you want to cancel the extra night, tell me before noon, and I will note your complaint.", "ar": "جهاز التحكم بجانب المصباح. إذا أردت إلغاء الليلة الإضافية، أخبرني قبل الظهر، وسأسجل شكواك." },
            { "who": "A", "en": "Good. What time do I check out?", "ar": "جيد. في أي ساعة أسجل المغادرة؟" },
            { "who": "B", "en": "Check out is at noon, and the next bus to the airport is at one. Look at the board in reception: the last bus is at nine.", "ar": "تسجيل المغادرة عند الظهر، والحافلة القادمة إلى المطار في الواحدة. انظر إلى اللوحة عند الاستقبال: الحافلة الأخيرة في التاسعة." },
            { "who": "A", "en": "Thank you. I go to the airport at two, and I leave on Friday. Could you help me with my bag? It is heavy, and my back hurts.", "ar": "شكرًا. أذهب إلى المطار في الثانية، وأغادر يوم الجمعة. هل يمكنك مساعدتي في حقيبتي؟ إنها ثقيلة، وظهري يؤلمني." }
        ]
    },
    {
        "id": "D56",
        "title_ar": "المشكلة والحل",
        "title_en": "The problem and the fix",
        "scene_ar": "في الصباح. شيء في الغرفة لا يعمل، وتذهب إلى الاستقبال لتشتكي.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Hello. I have a complaint about my room. It is noisy at night, and the heater is broken.", "ar": "مرحبًا. لدي شكوى عن غرفتي. إنها صاخبة في الليل، والمدفأة معطلة." },
            { "who": "B", "en": "I am sorry. I will send the manager.", "ar": "أنا آسف. سأرسل المدير." },
            { "who": "A", "en": "Thank you. The lamp and the remote do not work either.", "ar": "شكرًا. المصباح وجهاز التحكم لا يعملان أيضًا." },
            { "who": "B", "en": "We can fix the lamp today.", "ar": "يمكننا إصلاح المصباح اليوم." },
            { "who": "A", "en": "And the curtain does not close, so the light comes in.", "ar": "والستارة لا تُغلق، فيدخل الضوء." },
            { "who": "B", "en": "I can change your room. It has a balcony and a view of the garden.", "ar": "أستطيع تغيير غرفتك. لها شرفة ومنظر على الحديقة." },
            { "who": "A", "en": "Good. Is the wifi free? What is the password?", "ar": "جيد. هل الواي فاي مجاني؟ ما كلمة المرور؟" },
            { "who": "B", "en": "Yes, it is included. The password is on the card in the room.", "ar": "نعم، إنه مشمول. كلمة المرور على البطاقة في الغرفة." },
            { "who": "A", "en": "I also need an adaptor and a hanger.", "ar": "أحتاج أيضًا محولًا وعلاقة ملابس." },
            { "who": "B", "en": "The adaptor is at the desk, and the hanger is in the cupboard. Is there a car in the garage?", "ar": "المحول عند المكتب، وعلاقة الملابس في الخزانة. هل هناك سيارة في المرآب؟" },
            { "who": "A", "en": "Yes. I have laundry and an iron in my bag.", "ar": "نعم. لدي غسيل ومكواة في حقيبتي." },
            { "who": "B", "en": "The corridor is quiet after ten. If you want to cancel the extra night, tell me before noon, and there is no charge.", "ar": "الممر هادئ بعد العاشرة. إذا أردت إلغاء الليلة الإضافية، أخبرني قبل الظهر، ولا توجد رسوم." },
            { "who": "A", "en": "Good. And what time do I check out?", "ar": "جيد. وفي أي ساعة أسجل المغادرة؟" },
            { "who": "B", "en": "At noon. We clean the room after that, and the cleaner comes at nine. I will write a note for the manager about the heater.", "ar": "في الظهر. ننظف الغرفة بعد ذلك، وعامل النظافة يأتي في التاسعة. سأكتب ملاحظة للمدير عن المدفأة." }
        ]
    }
];
