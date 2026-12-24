// A2 U4 keeps no grammar point of its own, and its three texts.
// A2G7, the present continuous for what is happening now, and A2G8, there is /
// there are, were both A2 and the sources place both at A1, so both left this
// unit on 24 December 2026. The unit keeps its cards, its sections, its three
// dialogues and its exam, and the app draws no grammar group for it.
export const A2U4_GRAMMAR: any[] = [
    {
        "id": "A2G35",
        "order": 329,
        "level": "A2",
        "unit": "A2U4",
        "block": "A",
        "family": "G53",
        "title_ar": "can للطلب والإذن",
        "title_en": "can for permission",
        "book_ref": "",
        "pattern": "Can I + المصدر؟ / Can you + المصدر؟",
        "rule_ar": "نطلب الإذن أو الخدمة بـ Can:\nCan I have a double room? / Can I see the room first?\nCan I للشيء الذي تريده أنت، وCan you لما تطلبه من غيرك: Can you call me at seven?\nوبعد Can يأتي الفعل في المصدر بلا to.\nوالجواب: Yes, of course. أو Sorry, I'm afraid not.",
        "forms": [
            {
                "label": "طلب شيء لنفسك",
                "example": "Can I have a double room? / Can I see the room first?"
            },
            {
                "label": "طلب من غيرك",
                "example": "Can you call me at seven? / Can you help me with my luggage?"
            },
            {
                "label": "موافقة",
                "example": "Yes, of course. / Certainly."
            },
            {
                "label": "رفض مؤدب",
                "example": "Sorry, I'm afraid not. / Sorry, we're full."
            }
        ],
        "common_mistake_ar": "الخطأ|\nCan I to have a double room?\nالصواب|\nCan I have a double room?\n",
        "example": "Can I have a double room for two nights? Can you call me at seven?",
        "examples": [
            "Can I have a double room for two nights? Can you call me at seven?",
            "Can I leave my luggage at reception?",
            "Can you help me with my suitcase?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ I have a room with a balcony?",
                "options": [
                    "Can",
                    "Do",
                    "Am",
                    "Is"
                ],
                "answer": 0,
                "why": "طلب الإذن يبدأ بـ Can I."
            },
            {
                "kind": "choice",
                "q": "___ you call me at seven, please?",
                "options": [
                    "Are",
                    "Do",
                    "Can",
                    "Is"
                ],
                "answer": 2,
                "why": "طلب من غيرك يبدأ بـ Can you."
            },
            {
                "kind": "choice",
                "q": "Can I ___ my luggage here until noon?",
                "options": [
                    "to leave",
                    "leaving",
                    "left",
                    "leave"
                ],
                "answer": 3,
                "why": "بعد Can يأتي المصدر بلا to."
            },
            {
                "kind": "fix",
                "wrong": "Can I to see the room first?",
                "accept": [
                    "Can I see the room first?"
                ],
                "why": "لا to بعد Can."
            },
            {
                "kind": "order",
                "tokens": [
                    "have",
                    "I",
                    "a",
                    "can",
                    "room",
                    "double",
                    "?"
                ],
                "answer": "Can I have a double room?",
                "why": "Can ثم I ثم have ثم الشيء."
            },
            {
                "kind": "say",
                "prompt_ar": "تطلب غرفة بسريرين لليلتين.",
                "accept": [
                    "Can I have a double room for two nights?",
                    "Could I have a double room for two nights?"
                ],
                "why": "Can I have a double room for two nights?"
            }
        ],
        "quiz_ids": [],
        "words_used": [
            "reservation",
            "guest",
            "double",
            "single",
            "available",
            "confirm",
            "check in",
            "receptionist",
            "luggage",
            "suitcase",
            "balcony",
            "view"
        ]
    }];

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
