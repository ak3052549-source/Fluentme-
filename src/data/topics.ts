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
    {"id": "T05-4", "unit": null, "topic": "T05", "en": "waiter", "ar": "نادل", "pos": "اسم", "ex_en": "The waiter brought the bill.", "ex_ar": "أحضر النادل الفاتورة.", "src": "added"}
];
