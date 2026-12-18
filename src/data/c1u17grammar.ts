// One grammar point for C1U17: the impersonal passive in formal writing.
export const C1U17_GRAMMAR = [
    {
        "id": "C1G17",
        "unit": "C1U17",
        "level": "C1",
        "order": 17,
        "guide_before_practice": true,
        "title_ar": "المبني للمجهول غير الشخصي في الكتابة الرسمية",
        "title_en": "The impersonal passive in formal writing",
        "rule_ar": "في الرسالة الرسمية نُخفي الفاعل حين لا يهمّ أو حين لا نعرفه: The matter was referred to the second office. ونستعمل it + المبني للمجهول + that حين ننقل ما هو معلوم دون أن ننسبه إلى شخص: It is understood that the reply was sent on 6 May. وإذا ذكرنا من تلقّى الفعل لا من فعله جاء المبني للمجهول، وthat بعده جائزة لا لازمة: The customer was told that the date had changed. والفاعل يُذكر بـ by فقط حين يكون ذكره فائدة.",
        "pattern": "impersonal passive: it + be + past participle + that / passive with no agent",
        "pattern_ar": "it + be + التصريف الثالث + that، أو مبني للمجهول بلا فاعل",
        "forms": [
            {
                "label": "it + مجهول + that",
                "example": "It is understood that the reply was sent on 6 May."
            },
            {
                "label": "مجهول بلا فاعل",
                "example": "The matter was referred to the second office."
            },
            {
                "label": "مجهول ومن تلقّى الفعل",
                "example": "The customer was told that the date had changed."
            }
        ],
        "examples": [
            "It is understood that the reply was sent on 6 May.",
            "The matter was referred to the second office.",
            "The customer was told that the date had changed."
        ],
        "example": "It is understood that the reply was sent on 6 May. / The matter was referred to the second office. / The customer was told that the date had changed.",
        "common_mistake_ar": "فاعل عام في رسالة رسمية|\\nSomeone told the customer that the date had changed.\\nصياغة صحيحة|\\nThe customer was told that the date had changed.\\n",
        "words_used": [
            "C1U17-1"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "it is agreed that the fee will be refunded this week.",
                    "it is agree that the fee will be refunded this week.",
                    "it is agreed the fee will be refunded this week that.",
                    "it agreed that the fee will be refunded this week."
                ],
                "answer": 0,
                "why": "it + be + past participle + that carries a statement nobody is named for."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the second letter was sent before the file was closed.",
                    "the second letter sent before the file was closed.",
                    "the second letter was send before the file was closed.",
                    "the second letter has sent before the file was closed."
                ],
                "answer": 0,
                "why": "The passive needs be and the past participle: was sent."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the customer was told that the second line had been removed.",
                    "the customer was told that the second line had removed.",
                    "the customer told that the second line had been removed.",
                    "the customer was told the second line had been removed that."
                ],
                "answer": 0,
                "why": "The person who receives the telling is the subject, and the clause stays after that."
            }
        ]
    }
];
