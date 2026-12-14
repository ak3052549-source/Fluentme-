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
                "why": "بدأ في الماضي وما زال مستمرًا: have been + -ing."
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
                "why": "مع she نستخدم has been + -ing."
            },
            {
                "kind": "fix",
                "wrong": "I am waiting for you since this morning.",
                "accept": [
                    "I have been waiting for you since this morning."
                ],
                "why": "مع since نستخدم have been + -ing، لا المضارع المستمر."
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
                "why": "الترتيب: الفاعل، ثم have been ، ثم الفعل + ing، ثم since."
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
                "why": "have been + -ing مع since."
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
    },
{
        "id": "B1G20",
        "order": 97,
        "level": "B1",
        "unit": "B1U4",
        "block": "H",
        "family": "A2-60",
        "title_ar": "الحاضر التام أم المضارع المستمر",
        "title_en": "the present perfect or the present continuous",
        "book_ref": "book B1 unit 1, p33",
        "rule_ar": "الحاضر التام يقول إن الأمر تمّ:\nI have sent the email.\nوالمضارع المستمر يقول إنه ما زال يجري:\nI am still writing the email.\nوكلمة still علامة على المضارع المستمر، لأن العمل لم ينتهِ.\nوalready و just علامتان على الحاضر التام، لأن العمل انتهى:\nI have just finished.",
        "forms": [
            {
                "label": "تمّ",
                "example": "I have sent the email."
            },
            {
                "label": "ما زال يجري",
                "example": "I am still writing the email."
            },
            {
                "label": "علامة التام",
                "example": "I have already eaten. / I have just arrived."
            },
            {
                "label": "علامة المستمر",
                "example": "He is still working."
            }
        ],
        "common_mistake_ar": "الخطأ|\nI am knowing him for ten years.\nالصواب|\nI have known him for ten years.\n",
        "example": "I have sent the email. / I am still writing the email. / I have just finished.",
        "examples": [
            "I have sent the email.",
            "I am still writing the email.",
            "I have just finished."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "The match is over. We ___ watched all of it.",
                "options": [
                    "have",
                    "are",
                    "is",
                    "were"
                ],
                "answer": 0,
                "why": "انتهى الفيلم، فنستخدم الحاضر التام."
            },
            {
                "kind": "choice",
                "q": "I am ___ reading the book you lent me.",
                "options": [
                    "still",
                    "yet",
                    "already",
                    "just"
                ],
                "answer": 0,
                "why": "still علامة على أن العمل ما زال يجري."
            },
            {
                "kind": "fix",
                "wrong": "I am knowing him for ten years.",
                "accept": [
                    "I have known him for ten years."
                ],
                "why": "know لا تأتي في المستمر مع مدة، بل في الحاضر التام."
            },
            {
                "kind": "order",
                "tokens": [
                    "still",
                    "She",
                    "is",
                    "waiting"
                ],
                "answer": "She is still waiting.",
                "why": "still بين is والفعل."
            },
            {
                "kind": "choice",
                "q": "I have ___ finished, so the report is ready.",
                "options": [
                    "just",
                    "still",
                    "yet",
                    "now"
                ],
                "answer": 0,
                "why": "just علامة على أن العمل انتهى الآن."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إنك ما زلت تكتب التقرير.",
                "accept": [
                    "I am still writing the report."
                ],
                "why": "I am still writing the report."
            }
        ],
        "quiz_ids": []
    }
];
