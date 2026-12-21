// One grammar point for C2U19: passive and get-passive with a causative chain.
export const C2U19_GRAMMAR = [
    {
        "id": "C2G19",
        "unit": "C2U19",
        "level": "C2",
        "order": 319,
        "guide_before_practice": true,
        "title_ar": "المبني للمجهول وget والمسبَّب في سلسلة واحدة",
        "title_en": "Passive and get-passive with a causative chain",
        "rule_ar": "المبني للمجهول بـ be ينقل الفعل إلى المفعول ويُبقي الفاعل خارجًا أو في آخر الجملة بـ by: The report was rewritten. وget + التصريف الثالث تفعل ذلك وتزيد أن أحدًا ترك الأمر يقع: The finding got buried. والتسبيب have + المفعول + التصريف الثالث يقول إن أحدًا رتّب الفعل ولم يفعله: The funder had the report rewritten. وتُسلسل الثلاث في جملة واحدة إذا كان كل حلقة تُنفَّذ على التي قبلها: The draft got leaked, and the file was rewritten before anyone could check it. والقاعدة العملية: كل حلقة تحتاج فاعلًا يُذكر أو يُترك، والضمير يعود على ما قبله لا على الأصل.",
        "pattern": "be + past participle | get + past participle | have + object + past participle",
        "pattern_ar": "was/were + التصريف الثالث | got + التصريف الثالث | had + المفعول + التصريف الثالث",
        "forms": [
            {
                "label": "مجهول بـ be: الفاعل غائب",
                "example": "The report was rewritten before publication."
            },
            {
                "label": "مجهول بـ get: أحد ترك الأمر يقع",
                "example": "The finding got buried in an appendix."
            },
            {
                "label": "تسبيب بـ have: رتّبتُ ولم أفعل",
                "example": "The funder had the report rewritten."
            },
            {
                "label": "سلسلة: كل حلقة على التي قبلها",
                "example": "The draft got leaked, and the file was rewritten before anyone could check it."
            }
        ],
        "examples": [
            "The report was rewritten before publication.",
            "The finding got buried in an appendix.",
            "The funder had the report rewritten.",
            "The draft got leaked, and the file was rewritten before anyone could check it."
        ],
        "example": "The report was rewritten before publication. / The finding got buried in an appendix. / The funder had the report rewritten. / The draft got leaked, and the file was rewritten before anyone could check it.",
        "common_mistake_ar": "التصريف الأول بعد المفعول في التسبيب|the funder had the report rewrite|the funder had the report rewritten\nwas مع get|the finding was got buried|the finding got buried\nحذف المفعول في التسبيب|the funder had rewritten the report by an editor|the funder had the report rewritten by an editor\nby مع get في الكلام العادي|the finding got buried by the editor|the finding got buried\n",
        "words_used": [
            "C2U19-1",
            "C2U19-20",
            "C2U19-31"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence uses the causative correctly?",
                "options": [
                    "the funder had the numbers checked before publication.",
                    "the funder had the numbers check before publication.",
                    "the funder had checked the numbers before publication.",
                    "the funder was had the numbers checked before publication."
                ],
                "answer": 0,
                "why": "have takes the object and then the past participle; the person who did it may stay unstated."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the finding was got buried in an appendix and nobody asked.",
                    "the finding got bury in an appendix and nobody asked.",
                    "the finding got buried in an appendix and nobody asked.",
                    "the finding got buried by nobody in an appendix asked."
                ],
                "answer": 2,
                "why": "get takes the past participle and no was; it carries that somebody let it happen."
            },
            {
                "kind": "choice",
                "q": "Which sentence chains the two steps in the right order?",
                "options": [
                    "the draft got leaked, and the funder had checked the file.",
                    "the draft got leaked, and the funder had the file checked.",
                    "the draft was got leaked, and the funder had the file check.",
                    "the draft got leak, and the funder had the file checked."
                ],
                "answer": 1,
                "why": "The first step is what happened to the draft; the second is what was arranged for the file."
            }
        ],
        "quiz_ids": []
    }
];
