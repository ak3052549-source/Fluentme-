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
                    "the ministry denied leaking the second report.",
                    "the ministry denied to leak the second report.",
                    "the ministry denied of leaking the second report.",
                    "the ministry denied leak the second report."
                ],
                "answer": 0,
                "why": "Deny takes -ing with no preposition: denied leaking."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the board accused the editor to pay for the section.",
                    "the board accused that the editor paid for the section.",
                    "the board accused the editor of paying for the section.",
                    "the board accused of the editor paying for the section."
                ],
                "answer": 2,
                "why": "Accuse takes the person, then of + -ing: accused the editor of paying."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the anchor admitted to read the correction on air.",
                    "the anchor admitted reading the correction on air.",
                    "the anchor admitted of reading the correction on air.",
                    "the anchor admitted read the correction on air."
                ],
                "answer": 1,
                "why": "Admit takes -ing, and to + -ing is also right; to with the bare verb is not: admitted reading."
            }
        ]
    }
];
