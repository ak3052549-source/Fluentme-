// B1 U6's two grammar points: the two adjective endings, and so and such.
// Both are about saying how strong a feeling is, which is the unit's subject.
export const B1U6_GRAMMAR: any[] = [
        {
            "id": "B1G11",
            "order": 88,
            "level": "B1",
            "unit": "B1U6",
            "block": "H",
            "family": "",
            "title_ar": "الصفة بـ -ed والصفة بـ -ing",
            "title_en": "adjectives ending in -ed and -ing",
            "book_ref": "course word list",
            "rule_ar": "الصفة التي تنتهي بـ -ed تصف من يشعر:\nI was annoyed.\nوالصفة التي تنتهي بـ -ing تصف الشيء الذي جعل الشخص يشعر بذلك:\nThe noise was annoying.\nالشخص يشعر، والشيء يُشعِر. ولا نقول\nI was annoying\nإن أردنا أنفسنا منزعجين، لأنها تعني أننا نُزعج الآخرين.",
            "forms": [
                {
                    "label": "من يشعر (‑ed)",
                    "example": "I was frightened when the alarm went off."
                },
                {
                    "label": "ما يُشعِر (‑ing)",
                    "example": "The alarm was frightening."
                },
                {
                    "label": "زوجان آخران",
                    "example": "She was disappointed. The result was disappointing."
                }
            ],
            "common_mistake_ar": "الخطأ|\nI was frightening when the alarm went off.\nالصواب|\nI was frightened when the alarm went off.\n",
            "example": "I was frightened when the alarm went off. / The alarm was frightening. / She was disappointed. The result was disappointing.",
            "examples": [
                "I was frightened when the alarm went off.",
                "The alarm was frightening.",
                "She was disappointed. The result was disappointing."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "The film was ___ , so we left early.",
                    "options": [
                        "frightening",
                        "frightened",
                        "frighten",
                        "fright"
                    ],
                    "answer": 0,
                    "why": "الفيلم هو ما جعلنا نخاف، فنستخدم -ing."
                },
                {
                    "kind": "choice",
                    "q": "I was ___ when the alarm went off.",
                    "options": [
                        "frightening",
                        "fright",
                        "frightened",
                        "frighten"
                    ],
                    "answer": 2,
                    "why": "أنا من شعرت بالخوف، فنستخدم -ed."
                },
                {
                    "kind": "fix",
                    "wrong": "I was frightening when the alarm went off.",
                    "accept": [
                        "I was frightened when the alarm went off."
                    ],
                    "why": "الشخص الذي يشعر يأخذ -ed، و -ing للشيء الذي يُشعِر."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "was",
                        "The",
                        "frightening",
                        "film"
                    ],
                    "answer": "The film was frightening.",
                    "sentenceAr": "كان الفيلم مخيفًا.",
                    "why": "‑ing تصف الفيلم."
                },
                {
                    "kind": "choice",
                    "q": "The result was ___ , and she did not speak.",
                    "options": [
                        "disappointed",
                        "disappointing",
                        "disappoint",
                        "disappointment"
                    ],
                    "answer": 1,
                    "why": "النتيجة هي ما سببت الخيبة، فنستخدم -ing."
                },
                {
                    "kind": "say",
                    "prompt_ar": "قل إنك كنت منزعجًا من الضوضاء، وإن الضوضاء كانت مزعجة.",
                    "accept": [
                        "I was annoyed by the noise. The noise was annoying.",
                        "I was annoyed. The noise was annoying."
                    ],
                    "why": "‑ed لمن يشعر، و ‑ing لما يُشعِر."
                }
            ],
            "words_used": [
                "alarm",
                "disappointed",
                "disappointing",
                "frightened",
                "frightening",
                "result"
            ]
        },
        {
            "id": "B1G12",
            "order": 89,
            "level": "B1",
            "unit": "B1U6",
            "block": "H",
            "family": "",
            "title_ar": "so و such: شدة الصفة",
            "title_en": "so and such",
            "book_ref": "course word list",
            "rule_ar": "نستخدم so مع الصفة وحدها:\nThe timetable is so confusing.\nونستخدم such مع الاسم:\nIt was such a confusing timetable.\nفإذا جاء بعد الفراغ اسم مفرد نضع\nsuch a\n، وإذا جاءت صفة وحدها نضع so. ويمكن أن نكمل بـ that:\nHe was so annoyed that he left.",
            "forms": [
                {
                    "label": "so + صفة",
                    "example": "The timetable is so confusing."
                },
                {
                    "label": "such a + اسم",
                    "example": "It was such a confusing timetable."
                },
                {
                    "label": "so + صفة + that",
                    "example": "He was so annoyed that he left."
                }
            ],
            "common_mistake_ar": "الخطأ|\nIt was so confusing timetable.\nالصواب|\nIt was such a confusing timetable.\n",
            "example": "The timetable is so confusing. / It was such a confusing timetable. / He was so annoyed that he left.",
            "examples": [
                "The timetable is so confusing.",
                "It was such a confusing timetable.",
                "He was so annoyed that he left."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "The timetable is ___ confusing.",
                    "options": [
                        "such",
                        "such a",
                        "too much",
                        "so"
                    ],
                    "answer": 3,
                    "why": "بعد الفراغ صفة وحدها، فنستخدم so."
                },
                {
                    "kind": "choice",
                    "q": "It was ___ confusing timetable.",
                    "options": [
                        "so",
                        "such",
                        "such a",
                        "so a"
                    ],
                    "answer": 2,
                    "why": "بعد الفراغ اسم مفرد، فنستخدم such a."
                },
                {
                    "kind": "fix",
                    "wrong": "It was so confusing timetable.",
                    "accept": [
                        "It was such a confusing timetable."
                    ],
                    "why": "so لا تأتي قبل اسم، ومع الاسم المفرد نقول such a."
                },
                {
                    "kind": "order",
                    "tokens": [
                        "such",
                        "It",
                        "a",
                        "was",
                        "confusing",
                        "timetable"
                    ],
                    "answer": "It was such a confusing timetable.",
                    "sentenceAr": "كان جدولًا مربكًا إلى هذا الحد.",
                    "why": "such a قبل الاسم."
                },
                {
                    "kind": "choice",
                    "q": "He was ___ annoyed that he left the room.",
                    "options": [
                        "so",
                        "such",
                        "such a",
                        "so much"
                    ],
                    "answer": 0,
                    "why": "صفة وحدها بعد الفراغ، ثم that: so annoyed that."
                },
                {
                    "kind": "say",
                    "prompt_ar": "قل إن الجدول مزعج جدًا، وإنه جدول مزعج.",
                    "accept": [
                        "The timetable is so annoying. It is such an annoying timetable.",
                        "The timetable is so annoying."
                    ],
                    "why": "so مع الصفة، و such a مع الاسم."
                }
            ],
            "words_used": [
                "annoyed",
                "confusing",
                "left",
                "such",
                "timetable"
            ]
        },
        {
            "id": "B1G22",
            "order": 335,
            "level": "B1",
            "unit": "B1U6",
            "family": "B2G14",
            "title_ar": "as much as و as many as: المقدار",
            "title_en": "as much as / as many as",
            "rule_ar": "نستخدم as much as مع غير المعدود و as many as مع المعدود للمقارنة في المقدار، بمعنى «بقدر ما» أو «مثل ما»، وهذا هو المعنى الأساسي: I have as many books as you. ويمكن أن تحمل معنى المفاجأة أيضًا، بمعنى «حتى»: As many as three pallets arrived.",
            "forms": [
                {
                    "label": "مع غير المعدود",
                    "example": "The price went up as much as forty pounds in one week."
                },
                {
                    "label": "مع المعدود",
                    "example": "As many as three pallets arrived on the same day."
                },
                {
                    "label": "as many as + اسم معدود (المقارنة)",
                    "example": "I have as many books as you."
                }
            ],
            "common_mistake_ar": "الخطأ|\nThe price went up as many as forty pounds.\nالصواب|\nThe price went up as much as forty pounds.\n",
            "example": "The price went up as much as forty pounds in one week. / As many as three pallets arrived on the same day. / I have as many books as you.",
            "examples": [
                "The price went up as much as forty pounds in one week.",
                "As many as three pallets arrived on the same day.",
                "I have as many books as you."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "we ordered as many chairs as the room holds.",
                        "we ordered as much chairs as the room holds.",
                        "we ordered as many chair as the room holds.",
                        "we ordered as many chairs than the room holds."
                    ],
                    "answer": 0,
                    "why": "As many as is for countable nouns, and the second as stays."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the fee rose as many as fifteen pounds in a week.",
                        "the fee rose as much than fifteen pounds in a week.",
                        "the queue stretched as much as two hundred metres at the gate.",
                        "the fee rose as much as fifteen pound in a week."
                    ],
                    "answer": 2,
                    "why": "As much as is for amounts and uncountable quantities."
                }
            ],
            "words_used": [
                "annoyed",
                "mood",
                "timetable",
                "doubt"
            ],
            "pattern": "as much as / as many as + noun",
            "pattern_ar": "as much as / as many as + اسم"
        },
        {
            "id": "B1G31",
            "order": 351,
            "level": "B1",
            "unit": "B1U6",
            "family": "C1G16",
            "title_ar": "صفة + that + جملة، و it + صفة + to + مصدر",
            "title_en": "Adjective + that-clause, and it + adjective + to",
            "rule_ar": "نستعمل صفة + that + جملة حين نصف حكمًا ثم نقول ما هو: We are confident that the second case will close this week. ونستعمل it + صفة + to + مصدر حين يكون الحكم على الفعل لا على شخص: It is fair to ask for one example before the review. ونستعمل it + صفة + that + جملة حين يكون الحكم على حدث: It is striking that nobody flagged the delay up. وإذا كان المنفّذ شخصًا آخر جاء for قبل to لا that: it is fair for him to ask. وفي التقييم المكتوب هذه الصيغ هي التي تفصل الحكم عن الشخص.",
            "forms": [
                {
                    "label": "صفة + that + جملة",
                    "example": "We are confident that the second case will close this week."
                },
                {
                    "label": "it + صفة + to + مصدر",
                    "example": "It is fair to ask for one example before the review."
                },
                {
                    "label": "it + صفة + that + جملة",
                    "example": "It is striking that nobody flagged the delay up."
                }
            ],
            "common_mistake_ar": "صفة + to + مصدر بدل that + جملة|\\nI am confident to close the case by Monday.\\nصياغة صحيحة|\\nI am confident that I will close the case by Monday.\\n",
            "example": "We are confident that the second case will close this week. / It is fair to ask for one example before the review. / It is striking that nobody flagged the delay up.",
            "examples": [
                "We are confident that the second case will close this week.",
                "It is fair to ask for one example before the review.",
                "It is striking that nobody flagged the delay up."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "we are sure that the review will be ready on Monday.",
                        "we are sure to the review will be ready on Monday.",
                        "we are sure that the review be ready on Monday.",
                        "we are sure the review will be ready on Monday it."
                    ],
                    "answer": 0,
                    "why": "An adjective of judgement takes that and then a full clause."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "it is useful that write the example beside the expectation.",
                        "it is useful for write the example beside the expectation.",
                        "it is useful to write the example beside the expectation.",
                        "it is useful to writing the example beside the expectation."
                    ],
                    "answer": 2,
                    "why": "it + adjective + to takes the bare infinitive."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "it is odd the same hour was recorded twice that.",
                        "it is odd that the same hour was recorded twice.",
                        "it is odd to the same hour was recorded twice.",
                        "it is odd that the same hour be recording twice."
                    ],
                    "answer": 1,
                    "why": "it + adjective + that carries a clause about an event."
                }
            ],
            "words_used": [
                "annoyed",
                "mood",
                "doubt",
                "admit"
            ],
            "guide_before_practice": true,
            "pattern": "adjective + that + clause / it + adjective + to + infinitive",
            "pattern_ar": "صفة + that + جملة، أو it + صفة + to + مصدر"
        },
        {
            "id": "B1G34",
            "order": 356,
            "level": "B1",
            "unit": "B1U6",
            "title_ar": "جمل it التقييمية",
            "title_en": "Evaluative it-clauses",
            "rule_ar": "نستعمل it + صفة أو اسم + جملة لنقيّم دون أن ننسب التقييم إلى أنفسنا:\nIt is sensible to ask whether the second quote was ever checked.\nوالضمير it هنا لا يعود على شيء، بل هو موضع فارغ يحمل التقييم، والجملة بعده هي الشيء المقيَّم. ويمكن أن يأتي بعدها مصدر بـ to أو جملة بـ that أو whether:\nIt is clear that the reliable version was written last.",
            "forms": [
                {
                    "label": "تقييم بسؤال",
                    "example": "It is sensible to ask whether the second quote was ever checked."
                },
                {
                    "label": "تقييم بإنصاف",
                    "example": "It is honest to say the report does what it promised."
                },
                {
                    "label": "تقييم حذر",
                    "example": "It is tempting to call the answer brave, and it is not."
                },
                {
                    "label": "تقييم بجملة كاملة",
                    "example": "It is clear that the reliable version was written last."
                },
                {
                    "label": "تقييم بـ worth",
                    "example": "It is worth reading the responsible officer's note twice."
                },
                {
                    "label": "تقييم باسم",
                    "example": "It is a pity that the mood in the room was never recorded."
                }
            ],
            "common_mistake_ar": "مصدر بعد worth|\nIt is worth to read the note twice.\nصياغة صحيحة|\nIt is worth reading the note twice.\n",
            "example": "It is sensible to ask whether the second quote was ever checked. / It is honest to say the report does what it promised. / It is tempting to call the answer brave, and it is not. / It is clear that the reliable version was written last. / It is worth reading the responsible officer's note twice. / It is a pity that the mood in the room was never recorded.",
            "examples": [
                "It is sensible to ask whether the second quote was ever checked.",
                "It is honest to say the report does what it promised.",
                "It is tempting to call the answer brave, and it is not.",
                "It is clear that the reliable version was written last.",
                "It is worth reading the responsible officer's note twice.",
                "It is a pity that the mood in the room was never recorded."
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "it is worth checking the figures twice.",
                        "it is worth to check the figures twice.",
                        "it is worth check the figures twice.",
                        "it is worth for checking the figures twice."
                    ],
                    "answer": 0,
                    "why": "Worth takes -ing, not to and not the bare infinitive."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "it is sensible blaming the delay on the printer.",
                        "it is sensible that to blame the delay on the printer.",
                        "it is sensible to blame the delay on the printer.",
                        "it is sensible for blame the delay on the printer."
                    ],
                    "answer": 2,
                    "why": "An evaluative it takes a to-infinitive after the adjective."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "it is not clear that whether the officer ever saw the note.",
                        "it is not clear whether the officer ever saw the note.",
                        "it is not clear if that the officer ever saw the note.",
                        "it is not clear whether did the officer ever see the note."
                    ],
                    "answer": 1,
                    "why": "Whether introduces the clause with normal word order, and no second conjunction."
                }
            ],
            "words_used": [
                "honest",
                "sensible",
                "reliable",
                "responsible"
            ],
            "guide_before_practice": true,
            "pattern": "It is + adjective + to + infinitive / It is + adjective + whether or that clause",
            "pattern_ar": "It is + صفة + to + مصدر، أو It is + صفة + جملة بـ whether أو that"
        }
    ];
