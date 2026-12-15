// One grammar point for B2U16: was/were going to for a past plan that changed.
export const B2U16_GRAMMAR = [
    {
        "id": "B2G16",
        "unit": "B2U16",
        "level": "B2",
        "order": 113,
        "guide_before_practice": true,
        "title_ar": "the future continuous",
        "title_en": "the future continuous",
        "rule_ar": "نستخدم will be + الفعل + ing للحديث عن عمل سيكون جاريًا في وقت معيّن في المستقبل، بمعنى «سيكون يفعل». ولا نستخدمها لحدث ينتهي في لحظة، بل لعمل مستمر حول ذلك الوقت.",
        "forms": [
            {
                "label": "وقت محدّد",
                "example": "At nine on Thursday we will be rolling out the patch to the first group."
            },
            {
                "label": "مع while",
                "example": "While you are at lunch, the server will be running the migration."
            },
            {
                "label": "مع this time tomorrow",
                "example": "This time tomorrow the team will be monitoring the crash reports."
            }
        ],
        "examples": [
            "At nine on Thursday we will be rolling out the patch to the first group.",
            "While you are at lunch, the server will be running the migration.",
            "This time tomorrow the team will be monitoring the crash reports."
        ],
        "example": "At nine on Thursday we will be rolling out the patch to the first group. / While you are at lunch, the server will be running the migration. / This time tomorrow the team will be monitoring the crash reports.",
        "common_mistake_ar": "الخطأ|\nAt nine we will rolling out the patch.\nالصواب|\nAt nine we will be rolling out the patch.\n",
        "words_used": [
            "B2U16-5",
            "B2U16-6",
            "B2U16-8",
            "B2U16-14"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence says what will be in progress at nine on Thursday?",
                "options": [
                    "At nine on Thursday we will be rolling out the patch.",
                    "At nine on Thursday we will rolled out the patch.",
                    "At nine on Thursday we will be rolled out the patch.",
                    "At nine on Thursday we will rolling out the patch."
                ],
                "answer": 0,
                "why": "Will be + -ing marks work in progress at a future time."
            },
            {
                "kind": "choice",
                "q": "While you are at lunch, the server will be running the migration. What does this mean?",
                "options": [
                    "The migration is finished before lunch.",
                    "The migration will be in progress during lunch.",
                    "The migration will never run.",
                    "The server will be off at lunch."
                ],
                "answer": 1,
                "why": "The activity is in progress around that time, not completed."
            }
        ],
        "quiz_ids": []
    }
];
