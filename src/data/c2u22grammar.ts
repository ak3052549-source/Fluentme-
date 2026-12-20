// One grammar point for C2U22: inversion after little / nowhere / seldom.
export const C2U22_GRAMMAR = [
    {
        "id": "C2G22",
        "unit": "C2U22",
        "level": "C2",
        "order": 322,
        "guide_before_practice": true,
        "title_ar": "القلب بعد little و nowhere و seldom",
        "title_en": "Inversion after little / nowhere / seldom and their variants",
        "rule_ar": "إذا جاءت little أو nowhere أو seldom أو rarely أو hardly في أول الجملة انقلب ترتيب الفعل المساعد والفاعل: Little did he know، Nowhere is this clearer، Seldom have I read. والفعل المساعد لا يُحذف: little did لا little he. والترتيب العادي بعدها خطأ في الكتابة الرسمية، وإنما يصحّ إذا جاءت الأداة في وسط الجملة بلا قلب. والمعنى: little و seldom و rarely نفي، وnowhere نفي للمكان، وhardly يوشك أن ينفي.",
        "pattern": "little / nowhere / seldom / rarely + auxiliary + subject + verb",
        "pattern_ar": "little أو nowhere أو seldom + الفعل المساعد + الفاعل + الفعل",
        "forms": [
            {
                "label": "little في الأول",
                "example": "Little did he know what the question had already decided."
            },
            {
                "label": "nowhere في الأول",
                "example": "Nowhere is this clearer than in the second question."
            },
            {
                "label": "seldom في الأول",
                "example": "Seldom have I read a note so carefully written to say nothing."
            },
            {
                "label": "rarely في الأول",
                "example": "Rarely does a briefing answer the question it was written for."
            }
        ],
        "examples": [
            "Little did he know what the question had already decided.",
            "Nowhere is this clearer than in the second question.",
            "Seldom have I read a note so carefully written to say nothing.",
            "Rarely does a briefing answer the question it was written for."
        ],
        "example": "Little did he know what the question had already decided. / Nowhere is this clearer than in the second question. / Seldom have I read a note so carefully written to say nothing. / Rarely does a briefing answer the question it was written for.",
        "common_mistake_ar": "الترتيب العادي بعد little|little he knew what the question had decided|little did he know what the question had decided\nحذف الفعل المساعد|seldom I have read a note so written|seldom have I read a note so written\nnowhere بلا قلب|nowhere this is clearer|nowhere is this clearer\nseldom بمعنى sometimes|seldom I go there and sometimes I do not|seldom do I go there\n",
        "words_used": [
            "C2U22-1",
            "C2U22-3",
            "C2U22-9"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence puts little first and keeps the auxiliary?",
                "options": [
                    "little did he know what the question had already decided.",
                    "little he knew what the question had already decided.",
                    "little he did know what the question had already decided.",
                    "little did he knew what the question had already decided."
                ],
                "answer": 0,
                "why": "A fronted negative adverb takes the auxiliary before the subject, and the verb stays in its base form."
            },
            {
                "kind": "choice",
                "q": "Which sentence inverts after nowhere?",
                "options": [
                    "nowhere is this clearer than in the second question.",
                    "nowhere this is clearer than in the second question.",
                    "nowhere clearer this is than in the second question.",
                    "nowhere does this clearer than in the second question."
                ],
                "answer": 0,
                "why": "nowhere at the front takes the verb before the subject, and be is the verb here."
            },
            {
                "kind": "choice",
                "q": "Which sentence inverts after seldom?",
                "options": [
                    "seldom have I read a note so carefully written to say nothing.",
                    "seldom I have read a note so carefully written to say nothing.",
                    "seldom I read a note so carefully written to say nothing.",
                    "seldom have I readed a note so carefully written to say nothing."
                ],
                "answer": 0,
                "why": "seldom at the front takes have before I, and the participle stays a participle."
            }
        ],
        "quiz_ids": []
    }
];
