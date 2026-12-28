// A2 U3's three texts, on the level's pass structure: D51 the appointment at the clinic,
// D52 the same visit at natural speed carrying the unit's words, D53 a week later when it is
// getting better. Kept here rather than in the grammar file so the dialogue checks and the
// exam's listening quotes can read them.
export const A2U3_DIALOGUES = [    {
        "id": "D51",
        "title_ar": "في العيادة: الموعد",
        "title_en": "At the clinic: the appointment",
        "scene_ar": "في العيادة. تريد أن يفحصك الطبيب، وموظف الاستقبال يسألك.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Good morning. Do you have an appointment?", "ar": "صباح الخير. هل لديك موعد؟" },
            { "who": "A", "en": "Yes, at ten.", "ar": "نعم، في العاشرة." },
            { "who": "B", "en": "Please wait in reception. The nurse will call you.", "ar": "انتظري في الاستقبال من فضلك. الممرضة ستناديك." },
            { "who": "A", "en": "Thank you. I have a headache and a sore throat.", "ar": "شكرًا. عندي صداع والتهاب في الحلق." },
            { "who": "B", "en": "Do you have a fever?", "ar": "هل عندك حُمّى؟" },
            { "who": "A", "en": "Yes. And my stomach hurts.", "ar": "نعم. ومعدتي تؤلمني." },
            { "who": "B", "en": "Please fill in this form. What are your symptoms?", "ar": "املئي هذه الاستمارة من فضلك. ما أعراضك؟" },
            { "who": "A", "en": "My back hurts and I have a cough. Do you have my insurance?", "ar": "ظهري يؤلمني وعندي سعال. هل لديك تأميني؟" },
            { "who": "B", "en": "Yes. One patient is before you. The doctor will examine you now. Please lie down and breathe slowly.", "ar": "نعم. هناك مريض واحد قبلك. الطبيب سيفحصك الآن. استلقي وتنفسي ببطء من فضلك." },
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
            { "who": "B", "en": "Please wait in reception. The nurse needs your form and your insurance, and she will call you after the patient before you.", "ar": "انتظري في الاستقبال من فضلك. الممرضة تحتاج استمارتك وتأمينك، وستناديك بعد المريض الذي قبلك." },
            { "who": "A", "en": "Here is the form. I have a headache, a sore throat and a bad cough.", "ar": "هذه الاستمارة. عندي صداع والتهاب في الحلق وسعال شديد." },
            { "who": "B", "en": "Do you have a fever? What are your symptoms?", "ar": "هل عندك حُمّى؟ ما أعراضك؟" },
            { "who": "A", "en": "My stomach hurts, my back hurts, and I have a pain in my chest.", "ar": "معدتي تؤلمني، وظهري يؤلمني، وعندي ألم في صدري." },
            { "who": "B", "en": "The doctor will examine you now. Please lie down and breathe slowly. Your temperature is high, but your blood pressure is fine.", "ar": "الطبيب سيفحصك الآن. استلقي وتنفسي ببطء من فضلك. درجة حرارتك مرتفعة، لكن ضغط دمك جيد." },
            { "who": "A", "en": "Is it serious? I have to work this week.", "ar": "هل الأمر خطير؟ يجب أن أعمل هذا الأسبوع." },
            { "who": "B", "en": "You should rest for two days, drink a lot of water and sleep early.", "ar": "ينبغي أن ترتاحي يومين، وتشربي كثيرًا من الماء، وتنامي مبكرًا." },
            { "who": "A", "en": "Do I need medicine? I have an allergy to aspirin.", "ar": "هل أحتاج دواء؟ لدي حساسية من الأسبرين." },
            { "who": "B", "en": "I will write you a prescription. Take one tablet twice a day, and the dose is on the box.", "ar": "سأكتب لك وصفة. خذي حبة مرتين في اليوم، والجرعة مكتوبة على العلبة." },
            { "who": "A", "en": "Where is the pharmacy?", "ar": "أين الصيدلية؟" },
            { "who": "B", "en": "Next to the clinic. Avoid sugar and heavy bags, and light exercise is healthy. Come back in a week if it gets worse.", "ar": "بجانب العيادة. تجنبي السكر والحقائب الثقيلة، والرياضة الخفيفة صحية. عودي بعد أسبوع إذا ساءت الحالة." },
            { "who": "A", "en": "Thank you for your advice. I hope I feel better soon.", "ar": "شكرًا على نصيحتك. أرجو أن أشعر بتحسن قريبًا." }
        ]
    },
    {
        "id": "D53",
        "title_ar": "بعد أسبوع: التحسن",
        "title_en": "A week later: getting better",
        "scene_ar": "بعد أسبوع. عودي إلى العيادة لتقولي إنك تحسنت، والطبيب يراجع ما فعلته.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Good morning. I have an appointment at nine.", "ar": "صباح الخير. لدي موعد في التاسعة." },
            { "who": "B", "en": "Come in. How do you feel today?", "ar": "تفضّلي. كيف تشعرين اليوم؟" },
            { "who": "A", "en": "Much better, thank you. The medicine helped.", "ar": "أفضل بكثير، شكرًا. الدواء ساعدني." },
            { "who": "B", "en": "Are you taking the tablets twice a day?", "ar": "هل تأخذين الحبوب مرتين في اليوم؟" },
            { "who": "A", "en": "Yes. I got them from the pharmacy, and the dose is the same.", "ar": "نعم. أخذتها من الصيدلية، والجرعة نفسها." },
            { "who": "B", "en": "Good. Is your blood pressure still high?", "ar": "جيد. هل ضغط دمك ما زال مرتفعًا؟" },
            { "who": "A", "en": "No, it is normal. My temperature is normal too.", "ar": "لا، إنه طبيعي. ودرجة حرارتي طبيعية أيضًا." },
            { "who": "B", "en": "Keep the rest for one more week, and sleep eight hours.", "ar": "استمري في الراحة أسبوعًا آخر، ونامي ثماني ساعات." },
            { "who": "A", "en": "I do. I drink water all day, and I finished the prescription.", "ar": "أفعل. أشرب الماء طوال اليوم، وأنهيت الوصفة." },
            { "who": "B", "en": "That is healthy. Avoid sugar and heavy bags, and do light exercise every day.", "ar": "هذا صحي. تجنبي السكر والحقائب الثقيلة، ومارسي رياضة خفيفة كل يوم." },
            { "who": "A", "en": "Thank you for your advice. I have no allergy to the tablets.", "ar": "شكرًا على نصيحتك. ليس لدي حساسية من الحبوب." },
            { "who": "B", "en": "Good. Come back to the clinic only if it gets worse.", "ar": "جيد. راجعي العيادة فقط إذا ساءت الحالة." }
        ]
    }
];
