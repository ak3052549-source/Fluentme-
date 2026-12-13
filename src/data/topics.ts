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
    }
];
