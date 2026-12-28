// One grammar point for C1U20: past obligation and regret.
export const C1U20_GRAMMAR = [
        {
            "id": "C1G36",
            "unit": "C1U20",
            "level": "C1",
            "order": 346,
            "guide_before_practice": true,
            "title_ar": "needn't have + التصريف الثالث",
            "title_en": "needn't have + past participle",
            "rule_ar": "نستخدم needn't have + التصريف الثالث حين فعلتَ شيئًا لم يكن ضروريًا: You needn't have booked the scan; the clinic had a slot. أي أنك حجزت، ولم يكن عليك. ونستخدم didn't need to + المصدر حين لم يكن ضروريًا ولم تفعله. الفرق في الحدث لا في الضرورة.",
            "pattern": "needn't have + past participle",
            "pattern_ar": "needn't have + التصريف الثالث",
            "forms": [
                {
                    "label": "فعلته بلا ضرورة",
                    "example": "You needn't have booked the scan; the clinic had a slot."
                },
                {
                    "label": "لم تفعله ولم يكن لازمًا",
                    "example": "I didn't need to book; they took me the same day."
                },
                {
                    "label": "needn't have + التصريف الثالث + مدة",
                    "example": "We needn't have waited three weeks for a letter that was never sent."
                }
            ],
            "examples": [
                "You needn't have booked the scan; the clinic had a slot.",
                "I didn't need to book; they took me the same day.",
                "We needn't have waited three weeks for a letter that was never sent."
            ],
            "example": "You needn't have booked the scan; the clinic had a slot. / I didn't need to book; they took me the same day. / We needn't have waited three weeks for a letter that was never sent.",
            "common_mistake_ar": "الخطأ|\nYou needn't have came yesterday; the appointment was moved.\nالصواب|\nYou needn't have come yesterday; the appointment was moved.",
            "words_used": [
                "medication",
                "ward",
                "healthcare",
                "protective"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence says the action happened and was not necessary?",
                    "options": [
                        "She needn't have bought the bandage; the clinic gave her one.",
                        "She didn't need to buy the bandage; the clinic gave her one.",
                        "She doesn't need to buy the bandage.",
                        "She needn't buy the bandage."
                    ],
                    "answer": 0,
                    "why": "Needn't have + past participle: she bought it, and it was not needed."
                },
                {
                    "kind": "choice",
                    "q": "\"I didn't need to take the tablets after the first week.\" What does this mean?",
                    "options": [
                        "I took them after the first week, and it was unnecessary.",
                        "I did not take them after the first week, and it was not necessary.",
                        "I took them because the doctor insisted.",
                        "I did not take them, and the recovery went badly."
                    ],
                    "answer": 1,
                    "why": "Didn't need to + infinitive: no action, and no necessity."
                }
            ],
            "quiz_ids": [],
            "family": "B2G29"
        },
        {
            "id": "C1G40",
            "unit": "C1U20",
            "level": "C1",
            "order": 370,
            "guide_before_practice": true,
            "title_ar": "ما كان يمكن أن يحدث: the file cannot have been written before the meeting",
            "title_en": "Past modal perfect continuous and speculative past",
            "rule_ar": "حين تحكم على ما وقع في الماضي من غير أن تراه، تبني الحكم على modal ثم have ثم الصيغة المناسبة:\nThe ward must have been running short of staff that winter.\nوmust have been تفيد استنتاجًا قويًا من دليل حاضر، وcould not have تفيد استحالة، وmight have been احتمالًا مستمرًا:\nThe medication might have been sitting in the store for a year.\nوcannot have تنفي الاستنتاج، ومع المبني للمجهول تأتي been قبل اسم المفعول.",
            "pattern": "modal + have been + -ing / modal + have + past participle",
            "pattern_ar": "modal + have been + اسم فاعل للحدث الممتد، وmodal + have + اسم مفعول للحدث التام",
            "forms": [
                {
                    "label": "must have been + اسم فاعل: استنتاج قوي",
                    "example": "The ward must have been running short of staff that winter."
                },
                {
                    "label": "could not have + اسم مفعول: استحالة",
                    "example": "The clinic could not have known about the outbreak before the vote."
                },
                {
                    "label": "might have been + اسم فاعل: احتمال مستمر",
                    "example": "The medication might have been sitting in the store for a year."
                },
                {
                    "label": "cannot have + اسم مفعول: نفي الاستنتاج",
                    "example": "The letter cannot have arrived after the ward it describes, and that is certain."
                }
            ],
            "examples": [
                "The ward must have been running short of staff that winter.",
                "The clinic could not have known about the outbreak before the vote.",
                "The medication might have been sitting in the store for a year.",
                "The letter cannot have arrived after the ward it describes, and that is certain."
            ],
            "example": "The ward must have been running short of staff that winter. / The clinic could not have known about the outbreak before the vote. / The medication might have been sitting in the store for a year. / The letter cannot have arrived after the ward it describes, and that is certain.",
            "common_mistake_ar": "استعمال الماضي البسيط بعد modal|\nthe clinic could not have knew about the outbreak\nصياغة صحيحة|\nthe clinic could not have known about the outbreak\n",
            "words_used": [
                "ward",
                "epidemic",
                "medication",
                "healthcare"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "She must have been reading the file when the meeting began.",
                        "She must have been read the file when the meeting began.",
                        "She must been reading the file when the meeting began.",
                        "She must have reading the file when the meeting began."
                    ],
                    "answer": 0,
                    "why": "A continuing act in the past takes must have been and the -ing form."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "The nurse could not have saw the schedule before it was signed.",
                        "The nurse could not seen the schedule before it was signed.",
                        "The nurse could not have seen the schedule before it was signed.",
                        "The nurse could not have been seen the schedule before it was signed."
                    ],
                    "answer": 2,
                    "why": "Could not have takes the past participle: could not have seen."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "The pill might have lain in the drawer for a month were it.",
                        "The pill might have been lying in the drawer for a month.",
                        "The pill might been lying in the drawer for a month.",
                        "The pill might have lie in the drawer for a month."
                    ],
                    "answer": 1,
                    "why": "Might have been with the -ing form is the continuing possibility in the past."
                }
            ],
            "quiz_ids": []
        }
    ];
