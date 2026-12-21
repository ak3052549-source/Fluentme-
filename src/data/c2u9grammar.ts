// One grammar point for C2U9: concessive and counterfactual combined.
export const C2U9_GRAMMAR = [
{
        "id": "C2G9",
        "unit": "C2U9",
        "level": "C2",
        "order": 309,
        "guide_before_practice": true,
        "title_ar": "الحجّة على شرط لم يقع: even had he known",
        "title_en": "Concessive and counterfactual combined: even had he known",
        "rule_ar": "حين تدافع عن قرار، تمنح الطرف الآخر شرطًا لم يقع أصلًا ثم تقول إن القرار كان سيصدر على أي حال. ولهذا تُبنى الصيغة على القلب: Had + الفاعل + التصريف الثالث، بلا if، لأن had نفسها تقوم مقامها. وتُزاد even قبل had لتفيد أن الحجّة تبلغ أقصاها ثم لا تغيّر شيئًا، وهي أقوى من even if لأنها لا تفتح باب الاحتمال. وجملة الجواب تأخذ would have + التصريف الثالث، ولا يأتي would في جملة الشرط. وللسبب الذي لم يقع تُستعمل had it not been for + اسم. وموضع الشرط حرّ: قبله أو بعده، ولا يتغيّر المعنى.",
        "pattern": "Had + subject + past participle, subject + would have + past participle",
        "pattern_ar": "قلب الشرط بلا if، ثم would have في الجواب، وeven قبل had لأقصى الحجّة",
        "forms":     [
        {
            "label": "Had + فاعل + التصريف الثالث: شرط لم يقع",
            "example": "Had I been told in March, I would not have rowed back in June."
        },
        {
            "label": "even had: أقصى الحجّة ثم لا تتغيّر النتيجة",
            "example": "Even had he known the figure, he would have signed."
        },
        {
            "label": "had it not been for + اسم: لولا",
            "example": "Had it not been for the delay, the clause would have stood."
        },
        {
            "label": "even if + ماضٍ تام: الشرط الصريح",
            "example": "Even if she had read the fourth paragraph, the objection would have come later."
        }
    ],
        "examples":     [
        "Had I been told in March, I would not have rowed back in June.",
        "Even had he known the figure, he would have signed.",
        "Had it not been for the delay, the clause would have stood.",
        "Ironically, had she read the fourth paragraph, she would have come round."
    ],
        "example": "Had I been told in March, I would not have rowed back in June. / Even had he known the figure, he would have signed. / Had it not been for the delay, the clause would have stood. / Ironically, had she read the fourth paragraph, she would have come round.",
        "common_mistake_ar": "إدخال if مع القلب|if had he known the figure, he would have signed|had he known the figure, he would have signed\nwould have في جملة الشرط|had he would have known the figure, he would have signed|had he known the figure, he would have signed\nمضارع بعد even had|even had he knows the figure|even had he known the figure\n",
        "words_used":     [
        "C2U9-10",
        "C2U9-9",
        "C2U9-33"
    ],
        "exercises":     [
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "had i been told in march, i would not have rowed back in june.",
                "if had i been told in march, i would not have rowed back in june.",
                "had i been told in march, i would not rowed back in june.",
                "had i would have been told in march, i would not have rowed back in june."
            ],
            "answer": 0,
            "why": "Had carries the condition by itself, and the answer takes would have."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "even had he knows the figure, he would have signed.",
                "even had he known the figure, he would signed.",
                "even had he known the figure, he would have signed.",
                "even he had known the figure, would have signed."
            ],
            "answer": 2,
            "why": "Even had takes the past participle and the answer keeps would have."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "had it not been for the delay, the clause would stand have.",
                "had it not been for the delay, the clause would have stood.",
                "if it had not been for the delay, had the clause stood.",
                "had not it been for the delay, the clause would have stood."
            ],
            "answer": 1,
            "why": "Had it not been for names the cause that did not happen, and not moves after it."
        }
    ],
        "quiz_ids":     []
    }
];
