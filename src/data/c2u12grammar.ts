// One grammar point for C2U12: cleft variants.
export const C2U12_GRAMMAR = [
{
        "id": "C2G12",
        "unit": "C2U12",
        "level": "C2",
        "order": 312,
        "guide_before_practice": true,
        "title_ar": "تقسيم الجملة لتعيين الفاعل: All I did was و What it was, was",
        "title_en": "Cleft variants: All I did was … / What it was, was …",
        "rule_ar": "حين يكون المقصود تعيين من فعل أو ما كان الشيء، تُقسَّم الجملة إلى جزأين ويُبرز الجزء المهم. فـAll I did was + فعل مجرّد تعني: كل ما فعلته هو كذا، وتُستعمل لتصغير الفعل بعد الاعتراف به: All I did was sign the order. وWhat it was, was + اسم تعني: أما ما كان فهو كذا، وتُستعمل لتعيين الشيء بعد التردّد: What it was, was a date. وit was X who/that + جملة تُبرز الفاعل نفسه: It was the commissioner who signed. ولا يُستعمل do في الجزء الثاني من All I did was، لأن do موجودة في الأول، والفعل بعد was يأتي مجرّدًا بلا to.",
        "pattern": "All I did was + bare verb / What it was, was + noun / It was X who + clause",
        "pattern_ar": "All I did was + فعل مجرّد، وWhat it was, was + اسم، وIt was X who + جملة",
        "forms":     [
        {
            "label": "All I did was + فعل مجرّد: تصغير الفعل",
            "example": "All I did was sign the order, and the office carried it out."
        },
        {
            "label": "What it was, was + اسم: تعيين الشيء",
            "example": "What it was, was a date nobody had written down."
        },
        {
            "label": "It was X who + جملة: إبراز الفاعل",
            "example": "It was the commissioner who signed, not the council."
        },
        {
            "label": "What I did was + فعل مجرّد: صيغة أعمّ",
            "example": "What I did was ask for it in writing."
        }
    ],
        "examples":     [
        "All I did was sign the order, and the office carried it out.",
        "What it was, was a date nobody had written down.",
        "It was the commissioner who signed, not the council.",
        "What I did was ask for it in writing."
    ],
        "example": "All I did was sign the order, and the office carried it out. / What it was, was a date nobody had written down. / It was the commissioner who signed, not the council. / What I did was ask for it in writing.",
        "common_mistake_ar": "to بعد All I did was|all i did was to sign the order|all i did was sign the order\nتكرار do في الجزء الثاني|all i did was signed the order|all i did was sign the order\nwhat it was, was + جملة كاملة|what it was, was the date was never written|what it was, was a date nobody had written down\n",
        "words_used":     [
        "C2U12-1",
        "C2U12-16",
        "C2U12-34"
    ],
        "exercises":     [
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "All I did was sign the order, and the office carried it out.",
                "All I did was to signing the order, and the office carried it out.",
                "All I did was signed the order, and the office carried it out.",
                "All I did was signing the order, and the office carried it out."
            ],
            "answer": 0,
            "why": "The verb after All I did was is bare: no to, no tense, no -ing."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "What it was, was the date was never written down.",
                "What it was, was a date nobody had wrote down.",
                "What it was, was a date nobody had written down.",
                "What was it, was a date nobody had written down."
            ],
            "answer": 2,
            "why": "What it was, was takes a noun phrase, not a second clause."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "It was the commissioner who he signed, not the council.",
                "It was the commissioner who signed, not the council.",
                "It was the commissioner signed who, not the council.",
                "It was the commissioner who did signed, not the council."
            ],
            "answer": 1,
            "why": "Who is the subject of signed and takes no second subject and no did."
        }
    ],
        "quiz_ids":     []
    }
];
