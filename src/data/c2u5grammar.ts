// One grammar point for C2U5: prepositional verbs with as.
export const C2U5_GRAMMAR = [
{
        "id": "C2G5",
        "unit": "C2U5",
        "level": "C2",
        "order": 305,
        "guide_before_practice": true,
        "title_ar": "ما يُقال عنه إنه: be seen as",
        "title_en": "Prepositional verbs with as",
        "rule_ar": "حين تصف شيئًا بلا اسم، تُسنِده إلى فئة بحرف as: be seen as، regard something as، describe something as، speak of something as. وas هنا تأخذ اسمًا أو صفة لا جملة: نقول they describe it as a queue، لا they describe it as it is a queue. والفعل يأخذ مفعوله قبل as إن كان متعدّيًا (regard the form as، describe it as)، ويُبنى للمجهول في أكثر الاستعمال (is seen as، is spoken of as). والمعنى أن الوصف حكم لا حقيقة: من يقول is seen as ينسب الوصف إلى الناس، ومن يقول is ينسبه إلى الشيء.",
        "pattern": "be seen as / regard something as / describe something as / speak of something as + noun or adjective",
        "pattern_ar": "فعل + as + اسم أو صفة، والفعل إما مبني للمجهول وإما متعدٍّ يأخذ مفعوله قبل as",
        "forms":     [
        {
            "label": "be seen as + اسم",
            "example": "The thing is seen as a tool by the people who use it."
        },
        {
            "label": "regard something as + اسم",
            "example": "Nobody regards the form as a description of anything."
        },
        {
            "label": "describe something as + اسم",
            "example": "They describe it as a queue that never moves."
        },
        {
            "label": "be spoken of as + اسم",
            "example": "It is spoken of as a service, and it is not one."
        }
    ],
        "examples":     [
        "The thing is seen as a tool by the people who use it.",
        "Nobody regards the form as a description of anything.",
        "They describe it as a queue that never moves.",
        "It is spoken of as a service, and it is not one."
    ],
        "example": "The thing is seen as a tool by the people who use it. / Nobody regards the form as a description of anything. / They describe it as a queue that never moves. / It is spoken of as a service, and it is not one.",
        "common_mistake_ar": "وضع جملة كاملة بعد as|they describe it as it is a queue|they describe it as a queue\nحذف as مع الأفعال التي تلزمها|they regard the form a description|they regard the form as a description\n",
        "words_used":     [
        "C2U5-1",
        "C2U5-12",
        "C2U5-31"
    ],
        "exercises":     [
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "the thing is seen as a tool by the people who use it.",
                "the thing is seen as it is a tool by the people who use it.",
                "the thing is seen a tool by the people who use it.",
                "the thing seen as a tool by the people who use it."
            ],
            "answer": 0,
            "why": "Be seen as takes a noun, and the passive keeps as."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "nobody regards the form as a description of anything.",
                "nobody regards the form a description of anything.",
                "nobody regards as the form a description of anything.",
                "nobody regards the form as it describes anything."
            ],
            "answer": 0,
            "why": "Regard takes its object before as, and as takes a noun rather than a clause."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "they describe it as a queue that never moves.",
                "they describe it as a queue that never moves it.",
                "they describe as it a queue that never moves.",
                "they describe it a queue that never moves."
            ],
            "answer": 0,
            "why": "Describe takes its object directly, then as and the noun that names the category."
        }
    ],
        "quiz_ids":     []
    }
];
