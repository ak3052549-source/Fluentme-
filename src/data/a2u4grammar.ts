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
                "sentenceAr": "هل يمكنني الحصول على غرفة مزدوجة؟",
                "why": "Can ثم I ثم have ثم الشيء."
            },
            {
                "kind": "say",
                "prompt_ar": "تطلب غرفة مزدوجة لليلتين. (double room)",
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

// The unit's texts live in a2u4dialogues.ts, next to the unit they belong to.
export { A2U4_DIALOGUES } from './a2u4dialogues';
