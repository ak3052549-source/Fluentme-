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
                    "to work",
                    "work",
                    "worked",
                    "working"
                ],
                "answer": 3,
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
                    "locked",
                    "locking",
                    "to lock",
                    "lock"
                ],
                "answer": 1,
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
