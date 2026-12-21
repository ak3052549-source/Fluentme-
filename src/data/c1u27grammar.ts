// One grammar point for C1U27: verb + object + infinitive against verb + -ing.
export const C1U27_GRAMMAR = [
    {
        "id": "C1G27",
        "unit": "C1U27",
        "level": "C1",
        "order": 27,
        "guide_before_practice": true,
        "title_ar": "فعل + مفعول + مصدر مقابل فعل + -ing",
        "title_en": "Verb + object + infinitive against verb + -ing",
        "rule_ar": "بعض الأفعال تأخذ مفعولًا ثم مصدرًا بـ to: ask someone to send it, remind someone to reply, allow someone to leave. وبعضها يأخذ -ing وحده ولا يقبل to: suggest sending it, avoid calling, consider moving the meeting. والفرق أن الأول يسمّي من يفعل، والثاني لا يسمّي أحدًا. ولهذا نقول remind her to reply ولا نقول remind her replying، ونقول suggest moving ولا نقول suggest to move. وبعض الأفعال تقبل الاثنين بمعنى مختلف: stop to answer (توقف كي يجيب) وstop answering (توقف عن الإجابة).",
        "pattern": "verb + object + to + infinitive (ask, remind, allow) against verb + -ing (suggest, avoid, consider)",
        "pattern_ar": "فعل + مفعول + to + مصدر، مقابل فعل + -ing بلا مفعول",
        "forms": [
            {
                "label": "فعل + مفعول + مصدر",
                "example": "Ask the new joiner to send the file before Friday."
            },
            {
                "label": "فعل + -ing",
                "example": "I suggest moving the call to Tuesday."
            },
            {
                "label": "معنى مختلف",
                "example": "He stopped to answer the message and stopped answering the thread."
            },
            {
                "label": "فعل + مفعول + مصدر للتذكير",
                "example": "Remind her to reply to the client, not to the list."
            }
        ],
        "examples": [
            "Ask the new joiner to send the file before Friday.",
            "I suggest moving the call to Tuesday.",
            "He stopped to answer the message and stopped answering the thread.",
            "Remind her to reply to the client, not to the list."
        ],
        "example": "Ask the new joiner to send the file before Friday. / I suggest moving the call to Tuesday. / He stopped to answer the message and stopped answering the thread. / Remind her to reply to the client, not to the list.",
        "common_mistake_ar": "to بعد suggest|\\nI suggest to move the call to Tuesday.\\nصياغة صحيحة|\\nI suggest moving the call to Tuesday.\\n",
        "words_used": [
            "C1U27-2"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "we asked the team to write three lines before the call.",
                    "we asked the team writing three lines before the call.",
                    "we asked the team write three lines before the call.",
                    "we asked to the team to write three lines before the call."
                ],
                "answer": 0,
                "why": "Ask takes an object and then to and the infinitive."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "I suggest to keep the summary to one page.",
                    "I suggest keep the summary to one page.",
                    "I suggest keeping the summary to one page.",
                    "I suggest that keeping the summary to one page."
                ],
                "answer": 2,
                "why": "Suggest takes -ing; suggest that needs a full clause with a subject, so suggest that keeping is wrong."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "she avoided to answer the question in the group.",
                    "she avoided answering the question in the group.",
                    "she avoided answer the question in the group.",
                    "she avoided that answering the question in the group."
                ],
                "answer": 1,
                "why": "Avoid takes -ing and cannot take a to-infinitive."
            }
        ]
    }
];
