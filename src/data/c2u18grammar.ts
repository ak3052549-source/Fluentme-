// One grammar point for C2U18: reduced relatives and appositives in writing.
export const C2U18_GRAMMAR = [
    {
        "id": "C2G18",
        "unit": "C2U18",
        "level": "C2",
        "order": 318,
        "guide_before_practice": true,
        "title_ar": "الوصلة المختصرة والبدل التوضيحي في الكتابة",
        "title_en": "Reduced relatives and appositives in writing",
        "rule_ar": "الوصلة المختصرة تحذف who أو which و was إذا كان فاعل الوصلة هو الاسم الذي قبلها: the families who farmed that land تصير the families farming that land، و the house that was built in 1870 تصير the house built in 1870. فإن كان فاعل الوصلة غير الاسم لم تُختصر بهذه الطريقة: the house that the family built لا تصير the house building، ويُقال the house built by the family. والبدل التوضيحي عبارة اسمية تُوضع بين فاصلتين وتعيد تسمية الاسم قبلها: The manor, a stone house of forty rooms, is empty، ويصحّ حذفها فلا تنكسر الجملة، ولا تصحّ بفاصلة واحدة في وسط الجملة. والكتابة الرسمية تكثر منها لأنها تُدخل التفصيل في الجملة بلا جملة ثانية.",
        "pattern": "noun + -ing / -ed phrase | noun, + renaming phrase, + rest",
        "pattern_ar": "اسم + عبارة -ing أو -ed | اسم، ثم عبارة تعيد تسميته بين فاصلتين، ثم بقية الجملة",
        "forms": [
            {
                "label": "اسم + -ing: وصلة مبنية للمعلوم",
                "example": "The aristocracy holding that land left no papers."
            },
            {
                "label": "اسم + -ed: وصلة مبنية للمجهول",
                "example": "The manor built in 1704 has no roof."
            },
            {
                "label": "بدل توضيحي بين فاصلتين",
                "example": "The archivist, a man of eighty, keeps the ledger."
            },
            {
                "label": "بدل يشرح الحق لا الشخص",
                "example": "A vestige of the old right, a line in the charter, is all that remains."
            }
        ],
        "examples": [
            "The aristocracy holding that land left no papers.",
            "The manor built in 1704 has no roof.",
            "The archivist, a man of eighty, keeps the ledger.",
            "A vestige of the old right, a line in the charter, is all that remains."
        ],
        "example": "The aristocracy holding that land left no papers. / The manor built in 1704 has no roof. / The archivist, a man of eighty, keeps the ledger. / A vestige of the old right, a line in the charter, is all that remains.",
        "common_mistake_ar": "بقاء who بعد الاختصار|the men who farming that land left|the men farming that land left\nwas باقية مع الفعل|the house was built in 1870 has no roof|the house built in 1870 has no roof\nالاختصار مع فاعل غير الاسم|the house building the family has no roof|the house built by the family has no roof\nفاصلة واحدة في البدل|the manor, a stone house of forty rooms is empty|the manor, a stone house of forty rooms, is empty\n",
        "words_used": [
            "C2U18-1",
            "C2U18-8",
            "C2U18-26",
            "C2U18-22"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence reduces the relative clause correctly?",
                "options": [
                    "the families farming that land left in the 1960s.",
                    "the families who farming that land left in the 1960s.",
                    "the families farmed that land left in the 1960s.",
                    "the families which farming that land left in the 1960s."
                ],
                "answer": 0,
                "why": "The clause loses who and was and keeps the -ing form, because its subject is the noun in front of it."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the house was built in 1870 has no roof.",
                    "the house building in 1870 has no roof.",
                    "the house built in 1870 has no roof.",
                    "the house which built in 1870 has no roof."
                ],
                "answer": 2,
                "why": "A passive clause reduces to the past participle alone, with no was and no which."
            },
            {
                "kind": "choice",
                "q": "Which sentence sets off the appositive correctly?",
                "options": [
                    "the manor, which a stone house of forty rooms, is empty.",
                    "the manor, a stone house of forty rooms, is empty.",
                    "the manor, a stone house of forty rooms, are empty.",
                    "the manor, a stone house of forty rooms, were empty by 1900."
                ],
                "answer": 1,
                "why": "An appositive takes a comma on both sides and no relative pronoun."
            }
        ],
        "quiz_ids": []
    }
];
