// One grammar point for C1U20: past obligation and regret.
export const C1U20_GRAMMAR = [
    {
        "id": "C1G20",
        "unit": "C1U20",
        "level": "C1",
        "order": 20,
        "guide_before_practice": true,
        "title_ar": "الالتزام والتحسّر في الماضي",
        "title_en": "Past obligation and regret",
        "rule_ar": "نستعمل should have + التصريف الثالث حين نقول إن شيئًا كان ينبغي أن يحدث ولم يحدث: We should have tested the second district in March. ونستعمل were to have + التصريف الثالث حين كان مقرّرًا أن يحدث شيء ثم لم يحدث: The second clinic was to have opened in May. والفرق أن should have يحمل حكمًا أخلاقيًا، وwere to have يحمل خطة لم تتم في وقتها. وللنفي: should not have + التصريف الثالث حين وقع ما لم يكن ينبغي.",
        "pattern": "should have + past participle (regret) against were to have + past participle (a plan that did not happen)",
        "pattern_ar": "should have + التصريف الثالث للتحسّر، وwere to have + التصريف الثالث لخطة لم تتم",
        "forms": [
            {
                "label": "ما كان ينبغي فعله",
                "example": "We should have tested the second district in March."
            },
            {
                "label": "خطة لم تتم في وقتها",
                "example": "The second clinic was to have opened in May."
            },
            {
                "label": "ما وقع ولم يكن ينبغي",
                "example": "The board should not have promised a date it did not have."
            }
        ],
        "examples": [
            "We should have tested the second district in March.",
            "The second clinic was to have opened in May.",
            "The board should not have promised a date it did not have."
        ],
        "example": "We should have tested the second district in March. / The second clinic was to have opened in May. / The board should not have promised a date it did not have.",
        "common_mistake_ar": "should of بدل should have|\\nWe should of tested the second district in March.\\nصياغة صحيحة|\\nWe should have tested the second district in March.\\n",
        "words_used": [
            "C1U20-33"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the ward should have been closed a week earlier.",
                    "the ward should have being closed a week earlier.",
                    "the ward should of been closed a week earlier.",
                    "the ward should been closed a week earlier."
                ],
                "answer": 0,
                "why": "Regret about the past takes should have + past participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "the ward was to have open in April.",
                    "the ward was to opened in April.",
                    "the ward was to have opened in April.",
                    "the ward was to have been opening in April."
                ],
                "answer": 2,
                "why": "A plan that did not happen takes was to have + past participle."
            },
            {
                "kind": "choice",
                "q": "Which sentence is correct?",
                "options": [
                    "nobody should promised a date before the trial ended.",
                    "nobody should have promised a date before the trial ended.",
                    "nobody should have promise a date before the trial ended.",
                    "nobody should of promise a date before the trial ended."
                ],
                "answer": 1,
                "why": "A negative subject keeps should have + past participle."
            }
        ]
    }
,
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
                "why": "needn't have + past participle: she bought it, and it was not needed."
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
                "why": "didn't need to + infinitive: no action, and no necessity."
            }
        ],
        "quiz_ids": [],
        "family": "B2G29"
    }];
