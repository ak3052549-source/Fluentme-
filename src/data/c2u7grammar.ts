// One grammar point for C2U7: past modal perfect continuous.
export const C2U7_GRAMMAR = [
    {
        "id": "C2G7",
        "unit": "C2U7",
        "level": "C2",
        "order": 307,
        "guide_before_practice": true,
        "title_ar": "ما كان يمكن أن يحدث: the file cannot have been written before the meeting",
        "title_en": "Past modal perfect continuous and speculative past",
        "rule_ar": "حين تحكم على ما وقع في الماضي من غير أن تراه، تبني الحكم على modal ثم have ثم الصيغة المناسبة. وmust have been تفيد استنتاجًا قويًا من دليل حاضر، وcould not have تفيد استحالة، وmight have been تفيد احتمالًا مستمرًا في وقت مضى، وcannot have تنفي الاستنتاج نفسه. وإذا كان الحدث ممتدًا في الماضي جاءت been مع اسم الفاعل (must have been standing)، وإذا كان تامًّا جاء اسم المفعول (could not have seen). ولا تُستعمل هذه الصيغ للحكم على الحاضر بل على الماضي، ودرجتها في الجزم هي الفرق بينها: must أثبتها، وmight أضعفها، وcould not وcannot تنفيانها.",
        "pattern": "modal + have been + -ing / modal + have + past participle",
        "pattern_ar": "modal + have been + اسم فاعل للحدث الممتد، وmodal + have + اسم مفعول للحدث التام",
        "forms": [
            {
                "label": "must have been + اسم فاعل: استنتاج قوي",
                "example": "He must have been drafting the minute that the file now obfuscates."
            },
            {
                "label": "could not have + اسم مفعول: استحالة",
                "example": "The clerk could not have known the figures before the vote, and the summary conflates the two."
            },
            {
                "label": "might have been + اسم فاعل: احتمال مستمر",
                "example": "The record might have been sitting in the index for a year."
            },
            {
                "label": "cannot have + اسم مفعول: نفي الاستنتاج",
                "example": "The letter cannot have arrived after the meeting it announces, and that is incontrovertible."
            }
        ],
        "examples": [
            "He must have been drafting the minute that the file now obfuscates.",
            "The clerk could not have known the figures before the vote, and the summary conflates the two.",
            "The record might have been sitting in the index for a year.",
            "The letter cannot have arrived after the meeting it announces, and that is incontrovertible."
        ],
        "example": "He must have been drafting the minute that the file now obfuscates. / The clerk could not have known the figures before the vote, and the summary conflates the two. / The record might have been sitting in the index for a year. / The letter cannot have arrived after the meeting it announces, and that is incontrovertible.",
        "common_mistake_ar": "استعمال الماضي البسيط بعد modal|the clerk could not have knew the figures|the clerk could not have known the figures\nحذف have بعد modal في الحكم على الماضي|the letter cannot arrived after the meeting|the letter cannot have arrived after the meeting\n",
        "words_used": [
            "C2U7-28",
            "C2U7-23",
            "C2U7-31"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "she must have been reading the file when the meeting began.",
                    "she must have read the file when the meeting began.",
                    "she must been reading the file when the meeting began.",
                    "she must have reading the file when the meeting began."
                ],
                "answer": 0,
                "why": "A continuing act in the past takes must have been and the -ing form."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the clerk could not have saw the schedule before it was signed.",
                    "the clerk could not seen the schedule before it was signed.",
                    "the clerk could not have seen the schedule before it was signed.",
                    "the clerk could not have been seen the schedule before it was signed."
                ],
                "answer": 2,
                "why": "could not have takes the past participle: could not have seen."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the minute might have lain in the drawer for a month were it.",
                    "the minute might have been lying in the drawer for a month.",
                    "the minute might been lying in the drawer for a month.",
                    "the minute might have lie in the drawer for a month."
                ],
                "answer": 1,
                "why": "might have been with the -ing form is the continuing possibility in the past."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the appendix cannot written before the index it revises.",
                    "the appendix cannot have wrote before the index it revises.",
                    "the appendix cannot have being written before the index it revises."
                ,
                    "the appendix cannot have been written before the index it revises."],
                "answer": 3,
                "why": "cannot have denies the inference, and the passive adds been before the participle."
            }
        ],
        "quiz_ids": []
    }
];
