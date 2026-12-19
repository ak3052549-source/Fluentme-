// One grammar point for C2U17: focus particles and their placement.
export const C2U17_GRAMMAR = [
    {
        "id": "C2G17",
        "unit": "C2U17",
        "level": "C2",
        "order": 317,
        "guide_before_practice": true,
        "title_ar": "أدوات التركيز وموضعها: only و even و merely",
        "title_en": "Focus particles and their placement",
        "rule_ar": "أداة التركيز تضع الحكم على الجزء الذي تليه، لا على الجملة كلها. فـOnly the company paid تعني: الشركة وحدها دفعت، وOnly the company paid تعني بحسب موضعها: الشركة لم تفعل شيئًا آخر. وeven تضيف أن ما بعدها مفاجأة مقابل ما قبله، وmerely تصغّر ما بعدها. والقاعدة العملية: ضع الأداة قبل الكلمة التي تريد أن يحكم عليها الحكم، لأن نقلها كلمة واحدة يغيّر المعنى، وإذا جاءت only في أول الجملة بمعنى «عندئذ فقط» انقلب ترتيب الفعل والفاعل.",
        "pattern": "focus particle + the part it judges",
        "pattern_ar": "أداة التركيز قبل الجزء الذي يحكم عليه الحكم",
        "forms": [
            {
                "label": "only + الفاعل: وحده",
                "example": "Only the company knew about the lining."
            },
            {
                "label": "only + الفعل المساعد: لم يفعل غيره",
                "example": "The company only told the district office."
            },
            {
                "label": "even + الفاعل: حتى هو",
                "example": "Even the surveyor had not read the second page."
            },
            {
                "label": "merely + الفعل: لا شيء أكثر",
                "example": "The letter merely repeats what the report says."
            }
        ],
        "examples": [
            "Only the company knew about the lining.",
            "The company only told the district office.",
            "Even the surveyor had not read the second page.",
            "The letter merely repeats what the report says."
        ],
        "example": "Only the company knew about the lining. / The company only told the district office. / Even the surveyor had not read the second page. / The letter merely repeats what the report says.",
        "common_mistake_ar": "أداة التركيز في غير موضعها|the company knew only about the lining, and nothing else was known|only the company knew about the lining\nonly في الأول بلا قلب الترتيب|only then the company answered|only then did the company answer\nmerely بمعنى only في العدّ|merely two families were paid|only two families were paid\n",
        "words_used": [
            "C2U17-16",
            "C2U17-25",
            "C2U17-21"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence puts the focus on the company and nothing else?",
                "options": [
                    "only the company knew about the lining.",
                    "the company knew only about the lining.",
                    "the company only knew about the lining.",
                    "the company knew about the lining only then."
                ],
                "answer": 0,
                "why": "The particle before the subject makes the subject the only one."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "only then did the company answer the letter.",
                    "only then the company answered the letter.",
                    "only then the company did answer the letter.",
                    "only then answered the letter the company."
                ],
                "answer": 0,
                "why": "Only then at the front takes the inverted verb and subject."
            },
            {
                "kind": "choice",
                "q": "Which sentence uses merely correctly?",
                "options": [
                    "the letter merely repeats what the report says.",
                    "merely two families were paid.",
                    "the letter repeats merely what the report says it.",
                    "merely the letter repeats what the report says."
                ],
                "answer": 0,
                "why": "Merely scales down the verb here; for a count the word is only."
            }
        ],
        "quiz_ids": []
    }
];
