// One grammar point for C2U14: impersonal constructions.
export const C2U14_GRAMMAR = [
    {
        "id": "C2G14",
        "unit": "C2U14",
        "level": "C2",
        "order": 314,
        "guide_before_practice": true,
        "title_ar": "البناء غير الشخصي: there is no denying و it falls to",
        "title_en": "Impersonal constructions",
        "rule_ar": "حين تريد أن تثبت واقعة أو تسمّي من تلزمه المسؤولية بلا أن تسمّي نفسك، تخرج الفاعل من الجملة وتترك البناء يحمل الحكم. فـthere is no denying that تضع الواقعة موضعًا لا يُنكر، وit falls to فلان to أن يفعل تسمّي صاحب الواجب بلا أن تقول «أنا» أو «أنت». وit is said that تنسب القول إلى جماعة بلا تسميتها، وthere is no point in + المصدر بـ-ing تنفي الفائدة من فعل بدل أن تنهى عنه. والقاعدة الجامعة: البناء غير الشخصي يحمل الحكم، والفاعل الحقيقي يأتي بعده في جملة تامة أو في to + فعل، ولا يأتي ضميرًا في أوله.",
        "pattern": "there is no denying that + clause / it falls to + person + to + verb",
        "pattern_ar": "بناء غير شخصي + جملة تامة أو to + فعل، والفاعل الحقيقي بعده لا قبله",
        "forms": [
            {
                "label": "there is no denying that + جملة: تثبيت واقعة",
                "example": "There is no denying that the money left the account on the Tuesday."
            },
            {
                "label": "it falls to + شخص + to + فعل: تسمية صاحب الواجب",
                "example": "It falls to the treasurer to answer for the cash."
            },
            {
                "label": "it is said that + جملة: نسبة القول إلى جماعة",
                "example": "It is said that the ledger was rewritten after the audit."
            },
            {
                "label": "there is no point in + فعل بـ-ing: نفي الفائدة",
                "example": "There is no point in cooking the books a week before the audit."
            }
        ],
        "examples": [
            "There is no denying that the money left the account on the Tuesday.",
            "It falls to the treasurer to answer for the cash.",
            "It is said that the ledger was rewritten after the audit.",
            "There is no point in cooking the books a week before the audit."
        ],
        "example": "There is no denying that the money left the account on the Tuesday. / It falls to the treasurer to answer for the cash. / It is said that the ledger was rewritten after the audit. / There is no point in cooking the books a week before the audit.",
        "common_mistake_ar": "مصدر بلا that بعد there is no denying|there is no denying the money left the account|there is no denying that the money left the account\nمصدر بلا to بعد it falls to|it falls to the treasurer answering for the cash|it falls to the treasurer to answer for the cash\nضمير في أول البناء غير الشخصي|it falls to him to answer for the cash, he says|it falls to him to answer for the cash\n",
        "words_used": [
            "C2U14-33",
            "C2U14-17",
            "C2U14-2"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "there is no denying that the receipts were never filed.",
                    "there is no denying the receipts were never filed.",
                    "there is no denying that the receipts never filed.",
                    "there is denying that the receipts were never filed."
                ],
                "answer": 0,
                "why": "There is no denying takes a full that-clause, and the negative is in no denying."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it falls the aide to keep the receipts.",
                    "it falls to the aide keeping the receipts.",
                    "it falls to the aide to keep the receipts.",
                    "it falls to the aide to keeping the receipts."
                ],
                "answer": 2,
                "why": "It falls to takes the person, then to and the bare verb."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "there is no point to cook the books before an audit.",
                    "there is no point in cooking the books before an audit.",
                    "there is no point in cook the books before an audit.",
                    "there is not point in cooking the books before an audit."
                ],
                "answer": 1,
                "why": "There is no point in takes the -ing form, and the negative is no point."
            }
        ],
        "quiz_ids": []
    }
];
