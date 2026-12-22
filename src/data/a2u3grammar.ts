// A2 U3 grammar: two points from the A2 spine, and the unit's three texts.
// A2G5 is should (advice) and A2G6 is to / because / so (purpose, reason,
// result), both chosen because a clinic is where a person is told what to do
// and where he has to say why he came.
export const A2U3_GRAMMAR: any[] = [
        {
            "id": "A2G5",
            "order": 66,
            "level": "A2",
            "block": "A",
            "family": "",
            "unit": "A2U3",
            "title_ar": "should: النصيحة",
            "title_en": "should: advice",
            "rule_ar": "should تأتي مع كل الضمائر بلا تغيير، وبعدها الفعل في المصدر بلا to. للإيجاب:\nYou should rest.\nوللنفي:\nYou shouldn't work.\nوللسؤال:\nShould I take it?\nولا نضيف s مع he أو she.",
            "forms": [
                {
                    "label": "إيجاب",
                    "example": "You should rest."
                },
                {
                    "label": "نفي",
                    "example": "You shouldn't work."
                },
                {
                    "label": "سؤال",
                    "example": "Should I take it?"
                }
            ],
            "common_mistake_ar": "بعد should يأتي المصدر بلا to.\nالخطأ|\nYou should to rest.\nالصواب|\nYou should rest.\n",
            "example": "You should rest, and you shouldn't carry heavy bags. Should I take the tablets?",
            "examples": [
                "You should rest.",
                "You shouldn't work.",
                "Should I take it?"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "You ___ rest for two days.",
                    "options": [
                        "should",
                        "should to",
                        "are should",
                        "shoulds"
                    ],
                    "answer": 0,
                    "why": "should ثم المصدر بلا to."
                },
                {
                    "kind": "choice",
                    "q": "You ___ work today. You are ill.",
                    "options": [
                        "don't should",
                        "not should",
                        "shouldn't",
                        "shouldn't to"
                    ],
                    "answer": 2,
                    "why": "النفي بـ shouldn't ثم المصدر."
                },
                {
                    "kind": "fix",
                    "wrong": "You should to drink water.",
                    "accept": [
                        "You should drink water."
                    ],
                    "why": "بعد should المصدر بلا to."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "rest",
                        "You",
                        "should",
                        "today"
                    ],
                    "answer": "You should rest today.",
                    "why": "should بعد الفاعل ثم المصدر."
                },
                {
                    "kind": "choice",
                    "q": "___ I take this medicine after food?",
                    "options": [
                        "Do should",
                        "Should",
                        "Am",
                        "Have"
                    ],
                    "answer": 1,
                    "why": "السؤال يبدأ بـ Should."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تنصح صديقك بأن ينام مبكرًا.",
                    "accept": [
                        "You should sleep early.",
                        "You should go to bed early."
                    ],
                    "why": "You should sleep early."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "bags",
                "carry",
                "heavy",
                "rest",
                "shouldn't",
                "tablets",
                "work"
            ]
        },
        {
            "id": "A2G6",
            "order": 67,
            "level": "A2",
            "block": "A",
            "family": "",
            "unit": "A2U3",
            "title_ar": "to و because و so: الغرض والسبب والنتيجة",
            "title_en": "to, because and so",
            "rule_ar": "to تأتي قبل الفعل لتقول الغرض:\nI came to see the doctor.\nو because تشرح السبب وتأتي بعدها جملة كاملة:\nI am here because I have a pain.\nو so تقول النتيجة وتأتي بعدها جملة كاملة:\nI was tired\n,\nso I went home.",
            "forms": [
                {
                    "label": "الغرض",
                    "example": "I came to see the doctor."
                },
                {
                    "label": "السبب",
                    "example": "I am here because I have a pain."
                },
                {
                    "label": "النتيجة",
                    "example": "I was tired, so I went home."
                }
            ],
            "common_mistake_ar": "بعد to يأتي فعل بلا فاعل.\nالخطأ|\nI came to I see the doctor.\nالصواب|\nI came to see the doctor.\n",
            "example": "I came to see the doctor because my back hurts, so I took the morning off.",
            "examples": [
                "I came to see the doctor.",
                "I am here because I have a pain.",
                "I was tired, so I went home."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I came ___ see the doctor.",
                    "options": [
                        "for",
                        "because",
                        "so",
                        "to"
                    ],
                    "answer": 3,
                    "why": "to قبل الفعل للغرض."
                },
                {
                    "kind": "choice",
                    "q": "I am here ___ my back hurts.",
                    "options": [
                        "to",
                        "so",
                        "because",
                        "for"
                    ],
                    "answer": 2,
                    "why": "because ثم جملة كاملة."
                },
                {
                    "kind": "choice",
                    "q": "I was tired, ___ I went home.",
                    "options": [
                        "so",
                        "because",
                        "to",
                        "for"
                    ],
                    "answer": 0,
                    "why": "so تقول النتيجة."
                },
                {
                    "kind": "fix",
                    "wrong": "I came to I see the doctor.",
                    "accept": [
                        "I came to see the doctor."
                    ],
                    "why": "بعد to فعل بلا فاعل."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "to",
                        "came",
                        "I",
                        "you",
                        "see"
                    ],
                    "answer": "I came to see you.",
                    "why": "to ثم الفعل."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول لماذا جئت إلى العيادة.",
                    "accept": [
                        "I came to see the doctor.",
                        "I am here to see the doctor."
                    ],
                    "why": "I came to see the doctor."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "doctor",
                "home",
                "hurts",
                "morning",
                "pain",
                "tired"
            ]
        }
    ];

export const A2U3_DIALOGUES = [    {
        "id": "D51",
        "title_ar": "في العيادة: الموعد",
        "title_en": "At the clinic: the appointment",
        "scene_ar": "في العيادة. تريد أن يفحصك الطبيب، وموظف الاستقبال يسألك.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Good morning. Do you have an appointment?", "ar": "صباح الخير. هل لديك موعد؟" },
            { "who": "A", "en": "Yes, at ten.", "ar": "نعم، في العاشرة." },
            { "who": "B", "en": "Please wait in reception. The nurse will call you.", "ar": "انتظر في الاستقبال من فضلك. الممرض سيناديك." },
            { "who": "A", "en": "Thank you. I have a headache and a sore throat.", "ar": "شكرًا. عندي صداع والتهاب في الحلق." },
            { "who": "B", "en": "Do you have a fever?", "ar": "هل عندك حُمّى؟" },
            { "who": "A", "en": "Yes. And my stomach hurts.", "ar": "نعم. ومعدتي تؤلمني." },
            { "who": "B", "en": "Please fill in this form. What are your symptoms?", "ar": "املأ هذه الاستمارة من فضلك. ما أعراضك؟" },
            { "who": "A", "en": "My back hurts and I have a cough. Do you have my insurance?", "ar": "ظهري يؤلمني وعندي سعال. هل لديك تأميني؟" },
            { "who": "B", "en": "Yes. One patient is before you.", "ar": "نعم. هناك مريض واحد قبلك." },
            { "who": "B", "en": "The doctor will examine you now. Please lie down and breathe slowly.", "ar": "الطبيب سيفحصك الآن. استلق وتنفس ببطء من فضلك." },
            { "who": "A", "en": "Thank you. I have a pain in my chest too.", "ar": "شكرًا. عندي ألم في صدري أيضًا." }
        ]
    },
    {
        "id": "D52",
        "title_ar": "نفس الحوار، بسرعة طبيعية",
        "title_en": "The same exchange, at natural speed",
        "scene_ar": "نفس العيادة ونفس الحوار، لكن بسرعة الكلام العادية.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Good morning. Do you have an appointment?", "ar": "صباح الخير. هل لديك موعد؟" },
            { "who": "A", "en": "Yes, at ten. I called the clinic yesterday.", "ar": "نعم، في العاشرة. اتصلت بالعيادة أمس." },
            { "who": "B", "en": "Please wait in reception. The nurse needs your form and your insurance, and she will call you after the patient before you.", "ar": "انتظر في الاستقبال من فضلك. الممرض يحتاج استمارتك وتأمينك، وسيناديك بعد المريض الذي قبلك." },
            { "who": "A", "en": "Here is the form. I have a headache, a sore throat and a bad cough.", "ar": "هذه الاستمارة. عندي صداع والتهاب في الحلق وسعال شديد." },
            { "who": "B", "en": "Do you have a fever? What are your symptoms?", "ar": "هل عندك حُمّى؟ ما أعراضك؟" },
            { "who": "A", "en": "My stomach hurts, my back hurts, and I have a pain in my chest.", "ar": "معدتي تؤلمني، وظهري يؤلمني، وعندي ألم في صدري." },
            { "who": "B", "en": "The doctor will examine you now. Please lie down and breathe slowly.", "ar": "الطبيب سيفحصك الآن. استلق وتنفس ببطء من فضلك." },
            { "who": "B", "en": "Your temperature is high, but your blood pressure is fine.", "ar": "درجة حرارتك مرتفعة، لكن ضغط دمك جيد." },
            { "who": "A", "en": "Is it serious? I have to work this week.", "ar": "هل الأمر خطير؟ يجب أن أعمل هذا الأسبوع." },
            { "who": "B", "en": "You should rest for two days, drink a lot of water and sleep early.", "ar": "يجب أن ترتاح يومين، وتشرب كثيرًا من الماء، وتنام مبكرًا." },
            { "who": "A", "en": "Do I need medicine? I have an allergy to aspirin.", "ar": "هل أحتاج دواء؟ لدي حساسية من الأسبرين." },
            { "who": "B", "en": "I will write you a prescription. Take one tablet twice a day, and the dose is on the box.", "ar": "سأكتب لك وصفة. خذ حبة مرتين في اليوم، والجرعة مكتوبة على العلبة." },
            { "who": "A", "en": "Where is the pharmacy?", "ar": "أين الصيدلية؟" },
            { "who": "B", "en": "Next to the clinic. Avoid sugar and heavy bags, and light exercise is healthy. Come back in a week if it gets worse.", "ar": "بجانب العيادة. تجنب السكر والحقائب الثقيلة، والرياضة الخفيفة صحية. عُد بعد أسبوع إذا ساءت الحالة." },
            { "who": "A", "en": "Thank you for your advice. I hope I feel better soon.", "ar": "شكرًا على نصيحتك. أرجو أن أشعر بتحسن قريبًا." }
        ]
    },
    {
        "id": "D53",
        "title_ar": "بعد أسبوع: التحسن",
        "title_en": "A week later: getting better",
        "scene_ar": "بعد أسبوع. تعود إلى العيادة لتقول إنك تحسنت، والطبيب يراجع ما فعلته.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Good morning. I have an appointment at nine.", "ar": "صباح الخير. لدي موعد في التاسعة." },
            { "who": "B", "en": "Come in. How do you feel today?", "ar": "تفضل. كيف تشعر اليوم؟" },
            { "who": "A", "en": "Much better, thank you. The medicine helped.", "ar": "أفضل بكثير، شكرًا. الدواء ساعدني." },
            { "who": "B", "en": "Are you taking the tablets twice a day?", "ar": "هل تأخذ الحبوب مرتين في اليوم؟" },
            { "who": "A", "en": "Yes. I got them from the pharmacy, and the dose is the same.", "ar": "نعم. أخذتها من الصيدلية، والجرعة نفسها." },
            { "who": "B", "en": "Good. Is your blood pressure still high?", "ar": "جيد. هل ضغط دمك ما زال مرتفعًا؟" },
            { "who": "A", "en": "No, it is normal. My temperature is normal too.", "ar": "لا، إنه طبيعي. ودرجة حرارتي طبيعية أيضًا." },
            { "who": "B", "en": "Keep the rest for one more week, and sleep eight hours.", "ar": "استمر في الراحة أسبوعًا آخر، ونم ثماني ساعات." },
            { "who": "A", "en": "I do. I drink water all day, and I finished the prescription.", "ar": "أفعل. أشرب الماء طوال اليوم، وأنهيت الوصفة." },
            { "who": "B", "en": "That is healthy. Avoid sugar and heavy bags, and do light exercise every day.", "ar": "هذا صحي. تجنب السكر والحقائب الثقيلة، ومارس رياضة خفيفة كل يوم." },
            { "who": "A", "en": "Thank you for your advice. I have no allergy to the tablets.", "ar": "شكرًا على نصيحتك. ليس لدي حساسية من الحبوب." },
            { "who": "B", "en": "Good. Come back to the clinic only if it gets worse.", "ar": "جيد. عُد إلى العيادة فقط إذا ساءت الحالة." }
        ]
    }
];
