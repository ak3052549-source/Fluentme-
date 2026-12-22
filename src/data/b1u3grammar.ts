// B1 U3's grammar: the two points the unit's texts carry.
//
// The words of the unit are the level's words; these two points are the shape
// the learner needs to say what he likes doing, what he hopes to do and what he
// cannot afford to do. B1G5 is the form: which verb takes -ing and which takes
// to. B1G6 is the pair where the choice changes the meaning, which is the
// mistake the unit exists to prevent: "I stopped to work at night" for a person
// who no longer works at night.
export const B1U3_GRAMMAR: any[] = [
        {
            "id": "B1G5",
            "order": 82,
            "level": "B1",
            "unit": "B1U3",
            "block": "H",
            "family": "",
            "title_ar": "بعد الفعل: -ing أم to؟",
            "title_en": "gerund or infinitive after a verb",
            "book_ref": "Cambridge B1 Preliminary list, August 2025",
            "rule_ar": "بعض الأفعال يأتي بعدها الفعل بـ -ing: enjoy, mind, suggest, dislike, finish, keep, stop. وبعضها يأتي بعدها to + المصدر: want, hope, expect, agree, manage, afford, decide. وبعد حرف الجر تأتي -ing دائمًا:\ngood at working\n,\ninterested in learning.",
            "forms": [
                {
                    "label": "فعل + -ing",
                    "example": "I enjoy working with people."
                },
                {
                    "label": "فعل + to + مصدر",
                    "example": "I hope to find a better job."
                },
                {
                    "label": "حرف جر + -ing",
                    "example": "I am good at selling."
                }
            ],
            "common_mistake_ar": "الخطأ|\nI enjoy to work with people.\nالصواب|\nI enjoy working with people.\n",
            "example": "I enjoy working with people. / I hope to find a better job. / I am good at selling.",
            "examples": [
                "I enjoy working with people.",
                "I hope to find a better job.",
                "I am good at selling."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I enjoy ___ with people.",
                    "options": [
                        "working",
                        "to work",
                        "work",
                        "worked"
                    ],
                    "answer": 0,
                    "why": "enjoy يأتي بعده الفعل بـ -ing."
                },
                {
                    "kind": "choice",
                    "q": "I hope ___ a better job.",
                    "options": [
                        "to find",
                        "finding",
                        "find",
                        "found"
                    ],
                    "answer": 0,
                    "why": "hope يأتي بعده to + المصدر."
                },
                {
                    "kind": "fix",
                    "wrong": "She suggested to ask the manager.",
                    "accept": [
                        "She suggested asking the manager."
                    ],
                    "why": "suggest يأتي بعده الفعل بـ -ing."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "good",
                        "I",
                        "am",
                        "at",
                        "selling"
                    ],
                    "answer": "I am good at selling.",
                    "why": "بعد حرف الجر at تأتي -ing."
                },
                {
                    "kind": "choice",
                    "q": "We cannot afford ___ a new car.",
                    "options": [
                        "to buy",
                        "buying",
                        "buy",
                        "bought"
                    ],
                    "answer": 0,
                    "why": "afford يأتي بعده to + المصدر."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك تحب العمل مع الناس وإنك تأمل في وظيفة أفضل.",
                    "accept": [
                        "I enjoy working with people and I hope to find a better job.",
                        "I enjoy working with people. I hope to find a better job."
                    ],
                    "why": "enjoy + -ing، و hope + to."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "better",
                "enjoy",
                "find",
                "good",
                "hope",
                "job",
                "people",
                "selling",
                "working"
            ]
        },
        {
            "id": "B1G6",
            "order": 83,
            "level": "B1",
            "unit": "B1U3",
            "block": "H",
            "family": "",
            "title_ar": "stop -ing أم stop to؟",
            "title_en": "stop doing or stop to do",
            "book_ref": "Cambridge B1 Preliminary list, August 2025",
            "rule_ar": "stop + -ing تعني التوقف عن شيء:\nI stopped working for that company.\nو stop + to تعني التوقف لكي تفعل شيئًا آخر:\nI stopped to apply for the job.\nوكذلك remember:\nremember doing\nشيء حدث، و\nremember to do\nشيء عليك أن تفعله.",
            "forms": [
                {
                    "label": "stop + -ing",
                    "example": "I stopped working for that company."
                },
                {
                    "label": "stop + to + مصدر",
                    "example": "I stopped to apply for the job."
                },
                {
                    "label": "remember + -ing / to",
                    "example": "I remember sending the report. / Remember to send the report."
                }
            ],
            "common_mistake_ar": "الخطأ|\nI stopped to work for that company.\nالصواب|\nI stopped working for that company.\n",
            "example": "I stopped working for that company. / I stopped to apply for the job.",
            "examples": [
                "I stopped working for that company.",
                "I stopped to apply for the job.",
                "Remember to send the report."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "I stopped ___ at night last year.",
                    "options": [
                        "working",
                        "to work",
                        "work",
                        "worked"
                    ],
                    "answer": 0,
                    "why": "التوقف عن عادة: stop + -ing."
                },
                {
                    "kind": "choice",
                    "q": "On the way home I stopped ___ some bread.",
                    "options": [
                        "to buy",
                        "buying",
                        "buy",
                        "bought"
                    ],
                    "answer": 0,
                    "why": "التوقف لكي تفعل شيئًا: stop + to + مصدر."
                },
                {
                    "kind": "fix",
                    "wrong": "I stopped to smoke three years ago.",
                    "accept": [
                        "I stopped smoking three years ago."
                    ],
                    "why": "التوقف عن عادة يحتاج -ing."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "remember",
                        "to",
                        "the",
                        "door",
                        "lock"
                    ],
                    "answer": "Remember to lock the door.",
                    "why": "remember to + مصدر: شيء عليك أن تفعله."
                },
                {
                    "kind": "choice",
                    "q": "I remember ___ the door, so do not worry.",
                    "options": [
                        "locking",
                        "to lock",
                        "lock",
                        "locked"
                    ],
                    "answer": 0,
                    "why": "remember + -ing: شيء حدث وتتذكره."
                },
                {
                    "kind": "say",
                    "prompt_ar": "تقول إنك توقفت عن العمل ليلًا وإنك تشعر بتحسّن.",
                    "accept": [
                        "I stopped working at night and I feel better.",
                        "I stopped working at night. I feel better."
                    ],
                    "why": "stop + -ing للتوقف عن عادة."
                }
            ],
            "quiz_ids": [],
            "words_used": [
                "apply",
                "company",
                "job",
                "remember",
                "report",
                "send",
                "sending",
                "stopped",
                "working"
            ]
        }
    ];
