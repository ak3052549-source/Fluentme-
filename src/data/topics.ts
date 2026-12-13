// The second shelf: words that belong to a topic rather than to a chapter of
// the book. A word here keeps a permanent id like any other; T13-1 is the first
// word of the shopping and money set and never changes meaning.
//
// These five are the words whose meaning a drawing would misstate (how, why,
// lot, poor, shopping as an activity), so they carry the word, the Arabic and
// the audio and no picture, the same rule the units already use.
export const TOPIC_WORDS: any[] = [
    {
        "id": "T13-1",
        "unit": null,
        "topic": "T13",
        "en": "shopping",
        "ar": "التسوق",
        "pos": "اسم",
        "ex_en": "I do the shopping on Friday.",
        "ex_ar": "أتسوق يوم الجمعة.",
        "src": "added"
    },
    {
        "id": "T13-2",
        "unit": null,
        "topic": "T13",
        "en": "poor",
        "ar": "فقير",
        "pos": "صفة",
        "ex_en": "The food here is good, and it is not expensive, so it suits a poor student.",
        "ex_ar": "الطعام هنا جيد وغير غالٍ، فيناسب طالبًا فقيرًا.",
        "src": "added"
    },
    {
        "id": "T08-1",
        "unit": null,
        "topic": "T08",
        "en": "how",
        "ar": "كيف",
        "pos": "أداة سؤال",
        "ex_en": "How do you go to work?",
        "ex_ar": "كيف تذهب إلى العمل؟",
        "src": "added"
    },
    {
        "id": "T08-2",
        "unit": null,
        "topic": "T08",
        "en": "why",
        "ar": "لماذا",
        "pos": "أداة سؤال",
        "ex_en": "Why are you late today?",
        "ex_ar": "لماذا أنت متأخر اليوم؟",
        "src": "added"
    },
    {
        "id": "T08-3",
        "unit": null,
        "topic": "T08",
        "en": "lot",
        "ar": "الكثير",
        "pos": "اسم",
        "ex_en": "I have a lot of work this week.",
        "ex_ar": "لديّ عمل كثير هذا الأسبوع.",
        "src": "added"
    },
    {"id": "T10-1", "unit": null, "topic": "T10", "en": "flower", "ar": "زهرة", "pos": "اسم", "ex_en": "I buy flowers for my mother every Friday.", "ex_ar": "أشتري الزهور لأمي كل جمعة.", "src": "added"},
    {"id": "T10-2", "unit": null, "topic": "T10", "en": "plant", "ar": "نبتة", "pos": "اسم", "ex_en": "This plant needs water.", "ex_ar": "هذه النبتة تحتاج ماءً.", "src": "added"},
    {"id": "T10-3", "unit": null, "topic": "T10", "en": "rain", "ar": "مطر", "pos": "اسم", "ex_en": "It rains a lot here in winter.", "ex_ar": "تمطر كثيرًا هنا في الشتاء.", "src": "added"},
    {"id": "T10-4", "unit": null, "topic": "T10", "en": "snow", "ar": "ثلج", "pos": "اسم", "ex_en": "I have never seen snow.", "ex_ar": "لم أرَ الثلج من قبل.", "src": "added"},
    {"id": "T10-5", "unit": null, "topic": "T10", "en": "sun", "ar": "شمس", "pos": "اسم", "ex_en": "The sun is strong today.", "ex_ar": "الشمس قوية اليوم.", "src": "added"},
    {"id": "T10-6", "unit": null, "topic": "T10", "en": "tree", "ar": "شجرة", "pos": "اسم", "ex_en": "There is a big tree in front of the house.", "ex_ar": "هناك شجرة كبيرة أمام المنزل.", "src": "added"},
    {"id": "T10-7", "unit": null, "topic": "T10", "en": "weather", "ar": "طقس", "pos": "اسم", "ex_en": "The weather is nice today.", "ex_ar": "الطقس جميل اليوم.", "src": "added"},
    {"id": "T05-1", "unit": null, "topic": "T05", "en": "adult", "ar": "بالغ", "pos": "اسم", "ex_en": "My brother is an adult now.", "ex_ar": "أخي بالغ الآن.", "src": "added"},
    {"id": "T05-2", "unit": null, "topic": "T05", "en": "driver", "ar": "سائق", "pos": "اسم", "ex_en": "The driver stopped in front of the hotel.", "ex_ar": "توقف السائق أمام الفندق.", "src": "added"},
    {"id": "T05-3", "unit": null, "topic": "T05", "en": "man", "ar": "رجل", "pos": "اسم", "ex_en": "A man asked me about the street.", "ex_ar": "سألني رجل عن الشارع.", "src": "added"},
    {"id": "T05-4", "unit": null, "topic": "T05", "en": "waiter", "ar": "نادل", "pos": "اسم", "ex_en": "The waiter brought the bill.", "ex_ar": "أحضر النادل الفاتورة.", "src": "added"},
    {
        "id": "T07-1",
        "unit": null,
        "topic": "T07",
        "en": "animal",
        "ar": "حيوان",
        "pos": "اسم",
        "ex_en": "I like animals, but I do not have one at home.",
        "ex_ar": "أحب الحيوانات، لكن ليس عندي حيوان في البيت.",
        "src": "added"
    },
    {
        "id": "T07-2",
        "unit": null,
        "topic": "T07",
        "en": "bird",
        "ar": "طائر",
        "pos": "اسم",
        "ex_en": "A small bird comes to my window every morning.",
        "ex_ar": "يأتي طائر صغير إلى نافذتي كل صباح.",
        "src": "added"
    },
    {
        "id": "T07-3",
        "unit": null,
        "topic": "T07",
        "en": "cat",
        "ar": "قطة",
        "pos": "اسم",
        "ex_en": "My neighbour has a black cat.",
        "ex_ar": "عند جاري قطة سوداء.",
        "src": "added"
    },
    {
        "id": "T07-4",
        "unit": null,
        "topic": "T07",
        "en": "cow",
        "ar": "بقرة",
        "pos": "اسم",
        "ex_en": "The farmer keeps cows in the field.",
        "ex_ar": "المزارع يربي بقرات في الحقل.",
        "src": "added"
    },
    {
        "id": "T07-5",
        "unit": null,
        "topic": "T07",
        "en": "dog",
        "ar": "كلب",
        "pos": "اسم",
        "ex_en": "The dog next door is very quiet.",
        "ex_ar": "الكلب المجاور هادئ جدًا.",
        "src": "added"
    },
    {
        "id": "T07-6",
        "unit": null,
        "topic": "T07",
        "en": "horse",
        "ar": "حصان",
        "pos": "اسم",
        "ex_en": "I would like to ride a horse one day.",
        "ex_ar": "أريد أن أركب حصانًا يومًا ما.",
        "src": "added"
    },
    {
        "id": "T07-7",
        "unit": null,
        "topic": "T07",
        "en": "pig",
        "ar": "خنزير",
        "pos": "اسم",
        "ex_en": "The farmer keeps cows and pigs.",
        "ex_ar": "المزارع يربي أبقارًا وخنازير.",
        "src": "added"
    },
    {
        "id": "T14-1",
        "unit": null,
        "topic": "T14",
        "en": "baby",
        "ar": "طفل رضيع",
        "pos": "اسم",
        "ex_en": "The baby sleeps for most of the day.",
        "ex_ar": "ينام الرضيع معظم النهار.",
        "src": "added"
    },
    {
        "id": "T14-2",
        "unit": null,
        "topic": "T14",
        "en": "boy",
        "ar": "ولد",
        "pos": "اسم",
        "ex_en": "The boy next door plays football every evening.",
        "ex_ar": "يلعب الولد المجاور كرة القدم كل مساء.",
        "src": "added"
    },
    {
        "id": "T14-3",
        "unit": null,
        "topic": "T14",
        "en": "girl",
        "ar": "بنت",
        "pos": "اسم",
        "ex_en": "A girl in my class speaks three languages.",
        "ex_ar": "تتحدث بنت في صفي ثلاث لغات.",
        "src": "added"
    },
    {
        "id": "T14-4",
        "unit": null,
        "topic": "T14",
        "en": "mum",
        "ar": "أمي",
        "pos": "اسم",
        "ex_en": "I call my mum every Sunday.",
        "ex_ar": "أتصل بأمي كل يوم أحد.",
        "src": "added"
    },
    {
        "id": "T14-5",
        "unit": null,
        "topic": "T14",
        "en": "parent",
        "ar": "أحد الوالدين",
        "pos": "اسم",
        "ex_en": "Every parent needs some time to rest.",
        "ex_ar": "كل أب أو أم يحتاج إلى وقت للراحة.",
        "src": "added"
    },
    {
        "id": "T15-1",
        "unit": null,
        "topic": "T15",
        "en": "boat",
        "ar": "قارب",
        "pos": "اسم",
        "ex_en": "We took a small boat across the river.",
        "ex_ar": "أخذنا قاربًا صغيرًا عبر النهر.",
        "src": "added"
    },
    {
        "id": "T15-2",
        "unit": null,
        "topic": "T15",
        "en": "fly",
        "ar": "يسافر بالطائرة",
        "pos": "فعل",
        "ex_en": "We fly to Alexandria every summer.",
        "ex_ar": "نسافر بالطائرة إلى الإسكندرية كل صيف.",
        "src": "added"
    },
    {
        "id": "T15-3",
        "unit": null,
        "topic": "T15",
        "en": "holiday",
        "ar": "عطلة",
        "pos": "اسم",
        "ex_en": "I have a holiday next week.",
        "ex_ar": "لديّ عطلة الأسبوع القادم.",
        "src": "added"
    },
    {
        "id": "T15-4",
        "unit": null,
        "topic": "T15",
        "en": "hotel",
        "ar": "فندق",
        "pos": "اسم",
        "ex_en": "We stayed in a small hotel near the sea.",
        "ex_ar": "أقمنا في فندق صغير قريب من البحر.",
        "src": "added"
    },
    {
        "id": "T15-5",
        "unit": null,
        "topic": "T15",
        "en": "plane",
        "ar": "طائرة",
        "pos": "اسم",
        "ex_en": "The plane leaves at eight in the morning.",
        "ex_ar": "تقلع الطائرة في الثامنة صباحًا.",
        "src": "added"
    },
    {
        "id": "T15-6",
        "unit": null,
        "topic": "T15",
        "en": "ride",
        "ar": "يركب",
        "pos": "فعل",
        "ex_en": "I ride the bus to work every day.",
        "ex_ar": "أركب الحافلة إلى العمل كل يوم.",
        "src": "added"
    },
    {
        "id": "T15-7",
        "unit": null,
        "topic": "T15",
        "en": "station",
        "ar": "محطة",
        "pos": "اسم",
        "ex_en": "The train station is ten minutes from my house.",
        "ex_ar": "محطة القطار تبعد عشر دقائق عن بيتي.",
        "src": "added"
    }
];
