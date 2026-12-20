// One grammar point for C2U20: is to be / are to be against must in rules and contracts.
export const C2U20_GRAMMAR = [
    {
        "id": "C2G20",
        "unit": "C2U20",
        "level": "C2",
        "order": 320,
        "guide_before_practice": true,
        "title_ar": "ما يشترطه النص: is to be و are to be مقابل must",
        "title_en": "is to be / are to be against must in rules and contracts",
        "rule_ar": "في اللوائح والعقود يقول is to be أو are to be مع التصريف الثالث ما يشترطه النص بلا فاعل مسمّى: The register is to be kept at the town hall. وتقول must إن على شخص بعينه واجبًا: The landlord must repair the roof. وتقول is to مع الفعل المجرد ما يتوقعه النص ممن لم يُسمَّ: The tenant is to report the leak. فالأولى تصف النص، والثانية تضع الواجب، والثالثة تتوقع الفعل. ولا تأتي must مع to، ولا تبقى is to be بلا تصريف ثالث، ولا تُستعمل is to للواجب الأخلاقي.",
        "pattern": "is to be + past participle | must + verb | is to + verb",
        "pattern_ar": "is to be + التصريف الثالث | must + الفعل | is to + الفعل",
        "forms": [
            {
                "label": "is to be: ما يشترطه النص",
                "example": "The register is to be kept at the town hall."
            },
            {
                "label": "are to be: الجمع",
                "example": "The yards are to be inspected once a year."
            },
            {
                "label": "must: الواجب على شخص بعينه",
                "example": "The landlord must repair the roof."
            },
            {
                "label": "is to: ما يتوقعه النص ممن لم يُسمَّ",
                "example": "The tenant is to report the leak."
            }
        ],
        "examples": [
            "The register is to be kept at the town hall.",
            "The yards are to be inspected once a year.",
            "The landlord must repair the roof.",
            "The tenant is to report the leak."
        ],
        "example": "The register is to be kept at the town hall. / The yards are to be inspected once a year. / The landlord must repair the roof. / The tenant is to report the leak.",
        "common_mistake_ar": "must مع to|the tenant must to report the leak|the tenant must report the leak\nis to be بلا تصريف ثالث|the register is to keep at the town hall|the register is to be kept at the town hall\nis to للواجب الأخلاقي|you are to be kind to your neighbour|you must be kind to your neighbour\nare to be مع المفرد|the register are to be kept|the register is to be kept\n",
        "words_used": [
            "C2U20-1",
            "C2U20-8",
            "C2U20-6"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence states a requirement of the text without naming who does it?",
                "options": [
                    "the register is to be kept at the town hall.",
                    "the register is to keep at the town hall.",
                    "the register is to be keep at the town hall.",
                    "the register must to be kept at the town hall."
                ],
                "answer": 0,
                "why": "is to be takes the past participle and leaves the doer unnamed, which is the form contracts use."
            },
            {
                "kind": "choice",
                "q": "Which sentence puts the duty on a named person?",
                "options": [
                    "the landlord must repair the roof before the winter.",
                    "the landlord must to repair the roof before the winter.",
                    "the landlord is to repair the roof by someone before the winter.",
                    "the landlord must repairing the roof before the winter."
                ],
                "answer": 0,
                "why": "must takes the bare verb and names the person who carries the duty."
            },
            {
                "kind": "choice",
                "q": "Which sentence says what the text expects to happen?",
                "options": [
                    "the tenant is to report the leak within two days.",
                    "the tenant is to reporting the leak within two days.",
                    "the tenant is to be report the leak within two days.",
                    "the tenant must to report the leak within two days."
                ],
                "answer": 0,
                "why": "is to with the bare verb states the expectation; must would put the duty on the tenant directly."
            }
        ],
        "quiz_ids": []
    }
];
