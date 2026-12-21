// One grammar point for C2U24: nominal and verbal style shifting in the same text.
export const C2U24_GRAMMAR = [
    {
        "id": "C2G24",
        "unit": "C2U24",
        "level": "C2",
        "order": 324,
        "guide_before_practice": true,
        "title_ar": "التحوّل بين الأسلوب الاسمي والفعلي في النص نفسه",
        "title_en": "Nominal and verbal style shifting in the same text",
        "rule_ar": "النص نفسه يستعمل الفعل حين يريد الفاعل، ويستعمل الاسم حين يريد إخفاءه. فـ on + -ing يجيء بالفعل وفاعله في جملة واحدة، و the + noun + of يحمل الفعل اسمًا ويُخرج فاعله. وإذا ذُكر الفاعل مع الاسم جاء بـ by لا بـ of. والتحوّل بين الأسلوبين في نص واحد مقصود: الاسم يُقصّر ويُبهم، والفعل يُطيل ويُسمّي.",
        "pattern": "on + -ing / the + noun + of (+ by + actor)",
        "pattern_ar": "on + -ing للفعل وفاعله، أو the + noun + of لإخراج الفاعل",
        "forms": [
            {
                "label": "on + -ing في الأول",
                "example": "On reading the draft again, she cut the second paragraph."
            },
            {
                "label": "the + noun + of",
                "example": "The rejection of the proposal came after the second reading."
            },
            {
                "label": "الفاعل مع by",
                "example": "The removal of the second clause by the editor shortened the minute."
            },
            {
                "label": "الفعل في مكان الاسم",
                "example": "She cut the second paragraph because the first had said it."
            }
        ],
        "examples": [
            "On reading the draft again, she cut the second paragraph.",
            "The rejection of the proposal came after the second reading.",
            "The removal of the second clause by the editor shortened the minute.",
            "She cut the second paragraph because the first had said it."
        ],
        "example": "On reading the draft again, she cut the second paragraph. / The rejection of the proposal came after the second reading. / The removal of the second clause by the editor shortened the minute. / She cut the second paragraph because the first had said it.",
        "common_mistake_ar": "with + -ing بدل on + -ing|with reading the draft again she cut the paragraph|on reading the draft again she cut the paragraph\nفاعل الاسم بـ of|the rejection of the committee of the proposal|the rejection of the proposal by the committee\nاسم بعد on|on the reading of the draft she cut the paragraph|on reading the draft she cut the paragraph\nحذف of|the rejection the proposal came late|the rejection of the proposal came late\n",
        "words_used": [
            "C2U24-8",
            "C2U24-22",
            "C2U24-27",
            "C2U24-28"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence carries the action and its actor in one clause?",
                "options": [
                    "on reading the draft again, she cut the second paragraph.",
                    "on the reading of the draft again, she cut the second paragraph.",
                    "with reading the draft again, she cut the second paragraph.",
                    "on read the draft again, she cut the second paragraph."
                ],
                "answer": 0,
                "why": "on + -ing carries the action and its actor together, which is the verbal half of the shift."
            },
            {
                "kind": "choice",
                "q": "Which sentence puts the action in a noun and the actor after by?",
                "options": [
                    "the removal of the second clause of the editor shortened the minute.",
                    "the removing of the second clause by the editor shortened the minute.",
                    "the removal of the second clause by the editor shortened the minute.",
                    "the removal the second clause by the editor shortened the minute."
                ],
                "answer": 2,
                "why": "the + noun + of carries the action as a noun, and the actor comes after by, not after of."
            },
            {
                "kind": "choice",
                "q": "Which sentence keeps the actor out of the nominal half?",
                "options": [
                    "the rejecting of the proposal came after the second reading.",
                    "the rejection of the proposal came after the second reading.",
                    "the rejection of the proposal by came after the second reading.",
                    "the rejection from the proposal came after the second reading."
                ],
                "answer": 1,
                "why": "the nominal half names the action and leaves the actor out; nothing stands where the actor would."
            }
        ],
        "quiz_ids": []
    }
];
