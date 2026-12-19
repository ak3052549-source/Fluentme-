// One grammar point for C2U7: past modal perfect continuous.
export const C2U7_GRAMMAR = [
{
        "id": "C2G7",
        "unit": "C2U7",
        "level": "C2",
        "order": 307,
        "guide_before_practice": true,
        "title_ar": "ما كان يمكن أن يحدث: she must have been standing there",
        "title_en": "Past modal perfect continuous and speculative past",
        "rule_ar": "حين تحكم على ما وقع في الماضي من غير أن تراه، تبني الحكم على modal ثم have ثم الصيغة المناسبة. وmust have been تفيد استنتاجًا قويًا من دليل حاضر، وcould not have تفيد استحالة، وmight have been تفيد احتمالًا مستمرًا في وقت مضى، وcannot have تنفي الاستنتاج نفسه. وإذا كان الحدث ممتدًا في الماضي جاءت been مع اسم الفاعل (must have been standing)، وإذا كان تامًّا جاء اسم المفعول (could not have seen). ولا تُستعمل هذه الصيغ للحكم على الحاضر بل على الماضي، ودرجتها في الجزم هي الفرق بينها: must أثبتها، وmight أضعفها، وcould not وcannot تنفيانها.",
        "pattern": "modal + have been + -ing / modal + have + past participle",
        "pattern_ar": "modal + have been + اسم فاعل للحدث الممتد، وmodal + have + اسم مفعول للحدث التام",
        "forms":     [
        {
            "label": "must have been + اسم فاعل: استنتاج قوي",
            "example": "She must have been standing where the light was already out."
        },
        {
            "label": "could not have + اسم مفعول: استحالة",
            "example": "He could not have seen the coat from the rear of the building."
        },
        {
            "label": "might have been + اسم فاعل: احتمال مستمر",
            "example": "They might have been waiting for a minute or for an hour."
        },
        {
            "label": "cannot have + اسم مفعول: نفي الاستنتاج",
            "example": "The two of them cannot have left by the same door."
        }
    ],
        "examples":     [
        "She must have been standing where the light was already out.",
        "He could not have seen the coat from the rear of the building.",
        "They might have been waiting for a minute or for an hour.",
        "The two of them cannot have left by the same door."
    ],
        "example": "She must have been standing where the light was already out. / He could not have seen the coat from the rear of the building. / They might have been waiting for a minute or for an hour. / The two of them cannot have left by the same door.",
        "common_mistake_ar": "استعمال الماضي البسيط بعد modal|she must have stood there|she must have been standing there\nحذف have بعد modal في الحكم على الماضي|he could not seen the coat|he could not have seen the coat\n",
        "words_used":     [
        "C2U7-3",
        "C2U7-26",
        "C2U7-24"
    ],
        "exercises":     [
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "she must have been standing where the light was already out.",
                "she must have stood where the light was already out.",
                "she must been standing where the light was already out.",
                "she must have standing where the light was already out."
            ],
            "answer": 0,
            "why": "A continuing state in the past takes must have been and the -ing form."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "he could not have seen the coat from the rear of the building.",
                "he could not seen the coat from the rear of the building.",
                "he could not have saw the coat from the rear of the building.",
                "he could not have been seen the coat from the rear of the building."
            ],
            "answer": 0,
            "why": "A completed act in the past takes could not have and the past participle."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "they might have been waiting for a minute or for an hour.",
                "they might have waited for a minute or for an hour were they.",
                "they might been waiting for a minute or for an hour.",
                "they might have wait for a minute or for an hour."
            ],
            "answer": 0,
            "why": "An uncertain, continuing act takes might have been and the -ing form."
        }
    ],
        "quiz_ids":     []
    }
];
