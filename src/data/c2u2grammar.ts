// One grammar point for C2U2: complex noun phrases with chained modification.
export const C2U2_GRAMMAR = [
{
        "id": "C2G2",
        "unit": "C2U2",
        "level": "C2",
        "order": 302,
        "guide_before_practice": true,
        "title_ar": "الاسم الذي يحمل تفاصيله: the intention behind the letter that he sent",
        "title_en": "Complex noun phrases with chained pre- and post-modification",
        "rule_ar": "الاسم الإنجليزي يستوعب تفاصيله بعده لا قبله. تُبنى العبارة الاسمية من أداة ثم الاسم ثم ما يكمّله: عبارة جر (the intention behind the letter)، أو جملة وصفية (the letter that he sent)، أو اسم فاعل مؤخّر (the harm done by the rule)، أو صفة مؤخرة (the person responsible). وتُسلسل هذه المكمّلات بعد الاسم واحدًا بعد الآخر بلا حروف ربط: the intention behind the letter that he sent. ترتيبها ثابت: العبارة الأقرب إلى الاسم تصفه وتبقى ملتصقة به، وما بعدها يكملها، ولا تُقدَّم الجملة الوصفية على العبارة التي تكمّلها. والاسم الذي يقع بعد that في الجملة الوصفية لا يُعاد بضمير: نقول the letter that he sent، لا the letter that he sent it.",
        "pattern": "determiner + head noun + post-modifier + further post-modifier (prepositional phrase, relative clause, participle or postposed adjective), in that order",
        "pattern_ar": "أداة + اسم + مكمّل + مكمّل آخر، بهذا الترتيب: عبارة جر ثم جملة وصفية، أو اسم فاعل مؤخّر ثم عبارة جر",
        "forms":     [
        {
            "label": "اسم + عبارة جر + جملة وصفية",
            "example": "The intention behind the letter that he sent was to warn them."
        },
        {
            "label": "اسم + اسم فاعل مؤخّر + عبارة جر",
            "example": "The harm done by the rule that nobody reviewed will outlast it."
        },
        {
            "label": "اسم + مصدر + جملة وصفية",
            "example": "Their refusal to name the figure that they had used ended the meeting."
        },
        {
            "label": "اسم + صفة مؤخرة + عبارة جر",
            "example": "The person responsible for the file we sent has not been told."
        }
    ],
        "examples":     [
        "The intention behind the letter that he sent was to warn them.",
        "The harm done by the rule that nobody reviewed will outlast it.",
        "The person responsible for the file we sent has not been told.",
        "Their refusal to name the figure that they had used ended the meeting."
    ],
        "example": "The intention behind the letter that he sent was to warn them. / The harm done by the rule that nobody reviewed will outlast it. / The person responsible for the file we sent has not been told. / Their refusal to name the figure that they had used ended the meeting.",
        "common_mistake_ar": "إعادة الاسم بضمير بعد الجملة الوصفية|the letter that he sent it|the letter that he sent\nتقديم الجملة الوصفية على العبارة التي تكمّلها|the intention that he had behind the letter|the intention behind the letter that he had\n",
        "words_used":     [
        "C2U2-24",
        "C2U2-29",
        "C2U2-22"
    ],
        "exercises":     [
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "the intention behind the letter that he sent was to warn them.",
                "the intention that behind the letter he sent was to warn them.",
                "the intention behind the letter that he sent it was to warn them.",
                "the intention behind the letter that he sent was for warn them."
            ],
            "answer": 0,
            "why": "The head noun takes its post-modifiers in order, the prepositional phrase first and the relative clause after it, and the relative clause leaves no pronoun behind."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "the person responsible for the file we sent has not been told.",
                "the person that responsible for the file we sent has not been told.",
                "the person responsible for the file we sent it has not been told.",
                "the responsible person for the file we sent has not been told."
            ],
            "answer": 0,
            "why": "A postposed adjective follows the head noun, and the prepositional phrase after it takes no that and no pronoun."
        },
        {
            "kind": "choice",
            "q": "Which sentence is correct?",
            "options": [
                "she came to apologize on behalf of the team, not for herself.",
                "she came to apologize behalf of the team, not for herself.",
                "she came to apologize on behalf of the team it, not for herself.",
                "she came to apologize on behalf the team, not for herself."
            ],
            "answer": 0,
            "why": "On behalf of takes the person or group it stands for, with of and no article missing."
        }
    ],
        "quiz_ids":     []
    }
];
