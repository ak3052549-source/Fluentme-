// One grammar point for C2U1: fronting with inversion beyond the negative adverbials.
export const C2U1_GRAMMAR = [
    {
        "id": "C2G1",
        "unit": "C2U1",
        "level": "C2",
        "order": 301,
        "guide_before_practice": true,
        "title_ar": "القلب بعد ظرف المكان والوصف: Down came the verdict",
        "title_en": "Fronting with inversion beyond the negative adverbials",
        "rule_ar": "العربية تبدأ بالفعل إذا شاءت، والإنجليزية لا تفعل ذلك إلا لسبب. حين تُقدَّم للبداية عبارة مكان أو اتجاه (Down came the verdict، At the top of the page sits the figure)، أو خبرٌ مقدم (Unconvincing it was)، أو such و so (Such was the weight of the objection that…، So thin was the evidence that…)، يتقدّم الفعل على الفاعل. والفاعل بعد القلب يجب أن يكون اسمًا كاملًا لا ضميرًا؛ فلا يُقلب الفعل مع ضمير، ويبقى الضمير قبل الفعل كما في التصحيح أدناه. وأما such و so فتحتاجان that لإتمام المعنى، وتبقى الجملة صحيحة إن أُعيدت إلى ترتيبها العادي؛ فالقلب أداة تشديد لا أداة معنى جديد.",
        "pattern": "fronted adverbial or complement + verb + full noun subject (+ that … for such / so)",
        "pattern_ar": "ظرف أو خبر مقدّم + الفعل + فاعل اسمي كامل، ومع such و so تأتي that",
        "forms": [
            {
                "label": "ظرف مكان أو اتجاه في البداية",
                "example": "Down came the verdict, and nobody in the room moved."
            },
            {
                "label": "such + be + الفاعل + that",
                "example": "Such was the weight of the objection that the whole second half had to be rewritten."
            },
            {
                "label": "so + صفة + be + الفاعل + that",
                "example": "So thin was the evidence that the claim could not stand."
            },
            {
                "label": "خبر مقدّم",
                "example": "Unconvincing it was, but it was not dishonest."
            }
        ],
        "examples": [
            "Down came the verdict, and nobody in the room moved.",
            "Such was the weight of the objection that the whole second half had to be rewritten.",
            "So thin was the evidence that the claim could not stand.",
            "Unconvincing it was, but it was not dishonest."
        ],
        "example": "Down came the verdict, and nobody in the room moved. / Such was the weight of the objection that the whole second half had to be rewritten. / So thin was the evidence that the claim could not stand. / Unconvincing it was, but it was not dishonest.",
        "common_mistake_ar": "قلب الجملة بضمير بعد الفعل|Down came it.|Down it came.\nحذف that بعد such|Such was the weight of the objection the second half had to be rewritten.|Such was the weight of the objection that the second half had to be rewritten.\n",
        "words_used": [
            "C2U1-20",
            "C2U1-21"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "down came the verdict, and nobody in the room moved.",
                    "down came it, and nobody in the room moved.",
                    "down the verdict came, and nobody in the room moved.",
                    "down came the verdict, and nobody in the room did move."
                ],
                "answer": 0,
                "why": "A fronted direction takes the verb before a full noun subject: down came the verdict. A pronoun would stay before the verb: down it came."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "such the weight of the objection was that the second half had to be rewritten.",
                    "such was the weight of the objection the second half had to be rewritten.",
                    "such was the weight of the objection that the second half had to be rewritten.",
                    "such was the weight of the objection that the second half had to rewritten."
                ],
                "answer": 2,
                "why": "Such comes first, then be, then the noun phrase, and that introduces the result."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "so thin the evidence was that the claim could not stand.",
                    "so thin was the evidence that the claim could not stand.",
                    "so was thin the evidence that the claim could not stand.",
                    "so thin was the evidence that the claim could not stood."
                ],
                "answer": 1,
                "why": "So + adjective, then be, then the subject, then that and the result."
            }
        ],
        "quiz_ids": []
    }
];
