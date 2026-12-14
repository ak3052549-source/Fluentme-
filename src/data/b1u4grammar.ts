// B1 U4's two grammar points: the present perfect continuous, which the unit's
// three texts carry from their first line, and the question tag that asks for
// confirmation rather than for news.
export const B1U4_GRAMMAR: any[] = [
    {
        "id": "B1G7",
        "order": 84,
        "level": "B1",
        "unit": "B1U4",
        "block": "H",
        "family": "",
        "title_ar": "المضارع التام المستمر: ماذا تفعل حتى الآن",
        "title_en": "the present perfect continuous",
        "book_ref": "Cambridge B1 Preliminary list, August 2025",
        "rule_ar": "نتكلم عن شيء بدأ في الماضي وما زال مستمرًا الآن: have أو has + been + الفعل + ing. مع since نذكر نقطة البداية\nsince seven\n، ومع for نذكر المدة\nfor two hours\n. الشكل لا يتغير مع الضمائر:\nI have been waiting\n، و\nhe has been working.",
        "forms": [
            {
                "label": "since + نقطة بداية",
                "example": "I have been waiting since seven."
            },
            {
                "label": "for + مدة",
                "example": "I have been saving for a year."
            },
            {
                "label": "سؤال",
                "example": "How long have you been waiting?"
            }
        ],
        "common_mistake_ar": "الخطأ|\nI am waiting since seven.\nالصواب|\nI have been waiting since seven.\n",
        "example": "I have been waiting since seven. / She has been working since nine. / How long have you been waiting?",
        "examples": [
            "I have been waiting since seven.",
            "She has been working since nine.",
            "How long have you been waiting?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "I ___ for the bus since seven.",
                "options": [
                    "have been waiting",
                    "am waiting",
                    "wait",
                    "waited"
                ],
                "answer": 0,
                "why": "بدأ في الماضي وما زال مستمرًا:\nhave been\n+ -ing."
            },
            {
                "kind": "choice",
                "q": "She ___ on the car since nine.",
                "options": [
                    "has been working",
                    "is working",
                    "works",
                    "worked"
                ],
                "answer": 0,
                "why": "مع she نستخدم\nhas been\n+ -ing."
            },
            {
                "kind": "fix",
                "wrong": "I am waiting for you since this morning.",
                "accept": [
                    "I have been waiting for you since this morning."
                ],
                "why": "مع since نستخدم\nhave been\n+ -ing، لا المضارع المستمر."
            },
            {
                "kind": "order",
                "tokens": [
                    "have",
                    "waiting",
                    "I",
                    "been",
                    "since",
                    "seven"
                ],
                "answer": "I have been waiting since seven.",
                "why": "الترتيب: الفاعل، ثم\nhave been\n، ثم الفعل + ing، ثم since."
            },
            {
                "kind": "choice",
                "q": "How long ___ here? I'm sorry I'm late.",
                "options": [
                    "have you been waiting",
                    "are you waiting",
                    "do you wait",
                    "did you wait"
                ],
                "answer": 0,
                "why": "سؤال عن مدة مستمرة إلى الآن."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إنك تنتظر الأتوبيس منذ السابعة.",
                "accept": [
                    "I have been waiting for the bus since seven.",
                    "I have been waiting since seven."
                ],
                "why": "have been\n+ -ing مع since."
            }
        ],
        "quiz_ids": []
    },
    {
        "id": "B1G8",
        "order": 85,
        "level": "B1",
        "unit": "B1U4",
        "block": "H",
        "family": "",
        "title_ar": "السؤال القصير في آخر الجملة",
        "title_en": "question tags",
        "book_ref": "Cambridge B1 Preliminary list, August 2025",
        "rule_ar": "نضيف سؤالًا قصيرًا في آخر الجملة عندما نكون شبه متأكدين ونريد التأكيد. الجملة المثبتة تأخذ سؤالًا منفيًا:\nYou take off at four\n,\ndon't you?\nوالجملة المنفية تأخذ سؤالًا مثبتًا:\nYou haven't been waiting long\n,\nhave you?\nنعيد نفس الفعل المساعد: is, are, was, were, do, does, did, have, has, can, will.",
        "forms": [
            {
                "label": "مثبت ثم منفي",
                "example": "It arrived this morning, didn't it?"
            },
            {
                "label": "منفي ثم مثبت",
                "example": "You haven't been waiting long, have you?"
            },
            {
                "label": "طلب مؤدب",
                "example": "Text me when you land, will you?"
            }
        ],
        "common_mistake_ar": "الخطأ|\nYou take off at four, don't it?\nالصواب|\nYou take off at four, don't you?\n",
        "example": "It arrived this morning, didn't it? / You haven't been waiting long, have you? / Text me when you land, will you?",
        "examples": [
            "It arrived this morning, didn't it?",
            "You haven't been waiting long, have you?",
            "Text me when you land, will you?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "You can pay by card, ___?",
                "options": [
                    "can't you",
                    "can you",
                    "don't you",
                    "isn't it"
                ],
                "answer": 0,
                "why": "الجملة مثبتة وفيها can، فالسؤال منفي بـ can't."
            },
            {
                "kind": "choice",
                "q": "It arrived this morning, ___?",
                "options": [
                    "didn't it",
                    "did it",
                    "doesn't it",
                    "wasn't it"
                ],
                "answer": 0,
                "why": "الماضي البسيط يأخذ didn't."
            },
            {
                "kind": "fix",
                "wrong": "She has been calling all morning, isn't she?",
                "accept": [
                    "She has been calling all morning, hasn't she?"
                ],
                "why": "الفعل المساعد هو has، فيعود في السؤال القصير."
            },
            {
                "kind": "order",
                "tokens": [
                    "take",
                    "don't",
                    "You",
                    "off",
                    "at",
                    "four",
                    "you"
                ],
                "answer": "You take off at four, don't you?",
                "why": "الجملة أولًا، ثم السؤال القصير في آخرها."
            },
            {
                "kind": "choice",
                "q": "The bus has been delayed, ___?",
                "options": [
                    "hasn't it",
                    "has it",
                    "didn't it",
                    "isn't it"
                ],
                "answer": 0,
                "why": "المضارع التام يأخذ hasn't."
            },
            {
                "kind": "say",
                "prompt_ar": "تؤكد أن صديقك يقلع في الرابعة، وأنه حجز غرفة مزدوجة.",
                "accept": [
                    "You take off at four, don't you? You booked a double, didn't you?",
                    "You take off at four, don't you?"
                ],
                "why": "جملة مثبتة ثم سؤال قصير منفي."
            }
        ],
        "quiz_ids": []
    }
];
