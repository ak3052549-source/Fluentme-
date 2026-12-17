// One grammar point for C1U11: reporting verb patterns.
export const C1U11_GRAMMAR = [
    {
        "id": "C1G11",
        "unit": "C1U11",
        "level": "C1",
        "order": 11,
        "guide_before_practice": true,
        "title_ar": "أفعال النقل وأنماطها: accuse of و deny",
        "title_en": "Reporting verb patterns",
        "rule_ar": "نستخدم accuse somebody of + -ing: The paper accused the ministry of hiding the second report. ونستخدم deny + -ing بلا of: The editor denied knowing who paid for the section. ونستخدم admit + -ing: They admitted printing the figure without a source. وما يأتي بعد accuse هو المفعول به: شخص أو جهة، لا فعل ولا that.",
        "pattern": "accuse of + -ing, deny + -ing, admit + -ing",
        "pattern_ar": "accuse of + -ing، و deny + -ing، و admit + -ing",
        "forms": [
            {
                "label": "accuse of",
                "example": "The paper accused the ministry of hiding the second report."
            },
            {
                "label": "deny",
                "example": "The editor denied knowing who paid for the section."
            },
            {
                "label": "admit",
                "example": "They admitted printing the figure without a source."
            }
        ],
        "examples": [
            "The paper accused the ministry of hiding the second report.",
            "The editor denied knowing who paid for the section.",
            "They admitted printing the figure without a source."
        ],
        "example": "The paper accused the ministry of hiding the second report. / The editor denied knowing who paid for the section. / They admitted printing the figure without a source.",
        "common_mistake_ar": "صياغة تضع of بعد deny|\\nThe editor denied of knowing who paid.\\nصياغة صحيحة|\\nThe editor denied knowing who paid.\\n",
        "words_used": [
            "C1U11-1",
            "C1U11-21"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the paper accused the ministry of hiding the second report.",
                    "the paper accused the ministry to hide the second report.",
                    "the paper accused that the ministry hid the second report.",
                    "the paper accused of the ministry hiding the second report."
                ],
                "answer": 0,
                "why": "Accuse takes the person or body, then of + -ing: accused the ministry of hiding."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the editor denied knowing who paid for the section.",
                    "the editor denied of knowing who paid for the section.",
                    "the editor denied to know who paid for the section.",
                    "the editor denied that knowing who paid for the section."
                ],
                "answer": 0,
                "why": "Deny takes -ing with no preposition: denied knowing."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "they admitted printing the figure without a source.",
                    "they admitted to print the figure without a source.",
                    "they admitted of printing the figure without a source.",
                    "they admitted print the figure without a source."
                ],
                "answer": 0,
                "why": "Admit takes -ing, and also to + -ing: admitted printing and admitted to printing are both right. What is wrong here is to with the bare verb, of, and the bare verb itself."
            }
        ]
    }
];
