// One grammar point for C1U24: rhetorical conditionals.
export const C1U24_GRAMMAR = [
    {
        "id": "C1G24",
        "unit": "C1U24",
        "level": "C1",
        "order": 24,
        "guide_before_practice": true,
        "title_ar": "الشرط البلاغي",
        "title_en": "Rhetorical conditionals",
        "rule_ar": "نستعمل الشرط البلاغي حين نضع فرضًا يقبله المخاطب لنبني عليه الحجة: If you consider the sample, the figure means much less. وليس الغرض أن نشك في الشرط، بل أن نجرّ المخاطب إلى نتيجة لا يستطيع ردّها. ويأتي If + المضارع + المضارع حين تكون النتيجة عامة، وIf + الماضي + would حين نريد الأدب أو حين يكون الفرض بعيدًا: If I were in your place, I would ask for the source. ويمكن أن يكون الشرط نفسه اعتراضًا مؤدبًا: If we accept that, then what explains the crash? ويأتي الفعلان في الماضي حين يكون الفرض والنتيجة في الماضي: If the ministry counted that month, the figures exist somewhere.",
        "pattern": "If + present, present (a premise the listener already accepts) / If + past, would (a polite or distant premise)",
        "pattern_ar": "If + مضارع + مضارع لفرض مقبول، وIf + ماضٍ + would للأدب أو للفرض البعيد",
        "forms": [
            {
                "label": "فرض يقبله المخاطب",
                "example": "If you consider the sample, the figure means much less."
            },
            {
                "label": "فرض يجرّ إلى نتيجة",
                "example": "If we accept that the market corrects itself, the crash needs another explanation."
            },
            {
                "label": "فرض مؤدب",
                "example": "If I were in your place, I would ask for the source."
            },
            {
                "label": "فرض اعتراضي",
                "example": "If that is true, why did the ministry publish the second table?"
            },
            {
                "label": "فرض في الماضي ونتيجته",
                "example": "If the ministry counted that month, the figures exist somewhere."
            }
        ],
        "examples": [
            "If you consider the sample, the figure means much less.",
            "If we accept that the market corrects itself, the crash needs another explanation.",
            "If I were in your place, I would ask for the source.",
            "If that is true, why did the ministry publish the second table?",
            "If the ministry counted that month, the figures exist somewhere."
        ],
        "example": "If you consider the sample, the figure means much less. / If we accept that the market corrects itself, the crash needs another explanation. / If I were in your place, I would ask for the source. / If that is true, why did the ministry publish the second table? / If the ministry counted that month, the figures exist somewhere.",
        "common_mistake_ar": "would في جملة الشرط للدلالة على المستقبل أو على شرط|\\nIf you would consider the sample, the figure would mean much less.\\nصياغة صحيحة|\\nIf you consider the sample, the figure means much less.\\nملاحظة|\\nwould مسموحة في جملة الشرط حين تعني الاستعداد: If you would consider the sample, we would send the file. أي إن كنت مستعدًا للنظر في العينة.\\n",
        "words_used": [
            "C1U24-2"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "if the sample is that small, the number tells us almost nothing.",
                    "if the sample will be that small, the number tells us almost nothing.",
                    "if the sample would be that small, the number tells us almost nothing.",
                    "if the sample is being that small, the number tells us almost nothing."
                ],
                "answer": 0,
                "why": "A premise the listener accepts takes if + present; would in the if-clause is wrong here because it marks a future or a condition, not willingness."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "if I would be the minister, I would publish the second table.",
                    "if I were the minister, I will publish the second table.",
                    "if I were the minister, I would publish the second table.",
                    "if I am the minister, I would publish the second table."
                ],
                "answer": 2,
                "why": "A polite or distant premise takes if + past and would in the main clause."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "if we will accept the first table, the second one contradicts it.",
                    "if we accept the first table, the second one contradicts it.",
                    "if we accepted the first table, the second one contradicts it yesterday.",
                    "if we accept the first table, the second one would contradicted it."
                ],
                "answer": 1,
                "why": "Two present forms carry a general result, and the main verb keeps its tense."
            }
        ]
    }
];
