// One grammar point for C1U22: relative clauses with whose and of which.
export const C1U22_GRAMMAR = [
    {
        "id": "C1G22",
        "unit": "C1U22",
        "level": "C1",
        "order": 22,
        "guide_before_practice": true,
        "title_ar": "الجملة الوصلية بـ whose و of which",
        "title_en": "Relative clauses with whose and of which",
        "rule_ar": "نستعمل whose لنقول إن شيئًا يملكه شخص أو شيء سبق ذكره: the district whose clinic closed, أي الحي الذي أُغلق عيادته. وهي تحل محل صاحبه المضاف إليه، فلا نكتب the district whose its clinic. ونستعمل of which مع الأشياء لا الأشخاص حين نحدد جزءًا من كل: the figures, of which only two were audited. والفرق أن whose يربط المالك بما يملكه، وof which يربط الجزء بالكل، ولا يأتي of which بعد فاصلة إلا في الكلام الرسمي المكتوب.",
        "pattern": "noun + whose + noun ... / noun, of which + number ...",
        "pattern_ar": "اسم + whose + اسم، واسم + فاصلة + of which + عدد",
        "forms": [
            {
                "label": "whose للمالك",
                "example": "The province whose budget was cut is the one that gained clinics."
            },
            {
                "label": "of which للجزء من كل",
                "example": "The ministry published nine targets, of which three were measured."
            },
            {
                "label": "of which بعد الفاصلة",
                "example": "The reports, of which only one was public, told the same story."
            }
        ],
        "examples": [
            "The province whose budget was cut is the one that gained clinics.",
            "The ministry published nine targets, of which three were measured.",
            "The reports, of which only one was public, told the same story."
        ],
        "example": "The province whose budget was cut is the one that gained clinics. / The ministry published nine targets, of which three were measured. / The reports, of which only one was public, told the same story.",
        "common_mistake_ar": "تكرار المضاف إليه بعد whose|\nThe district whose its clinic closed lost the vote.\nصياغة صحيحة|\nThe district whose clinic closed lost the vote.\n",
        "words_used": [
            "C1U22-19"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the council whose grant was frozen met on Monday.",
                    "the council whose its grant was frozen met on Monday.",
                    "the council who's grant was frozen met on Monday.",
                    "the council which grant was frozen met on Monday."
                ],
                "answer": 0,
                "why": "Whose replaces the possessive and takes no second possessive after it."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the region has four hospitals, of which two have no surgeon.",
                    "the region has four hospitals, of which two of them have no surgeon.",
                    "the region has four hospitals, which of two have no surgeon.",
                    "the region has four hospitals, of that two have no surgeon."
                ],
                "answer": 0,
                "why": "Of which already means of them, so them cannot be added."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the ministry whose promise we are checking answered with a figure.",
                    "the ministry whose promise we are checking it answered with a figure.",
                    "the ministry whose we are checking promise answered with a figure.",
                    "the ministry of whose promise we are checking answered with a figure."
                ],
                "answer": 0,
                "why": "Whose comes before the noun it possesses and the clause carries no second subject."
            }
        ]
    }
];
