// One grammar point for B2U19: was/were going to for a past plan that changed.
export const B2U19_GRAMMAR = [
        {
            "id": "B2G19",
            "unit": "B2U19",
            "level": "B2",
            "order": 116,
            "guide_before_practice": true,
            "title_ar": "تقديم حرف الجرّ في جملة الوصل",
            "title_en": "preposition fronting in relative clauses",
            "rule_ar": "في الأسلوب الرسمي نقدّم حرف الجرّ على أداة الوصل: on which و to whom و in which، بدل which … on أو who … to. وهذا هو الشكل الرسمي، ويكثر في الكتابة الأكاديمية والتقارير والمراسلات، ويقلّ في الكلام العادي.",
            "pattern": "preposition + which + clause",
            "pattern_ar": "حرف جر + which + جملة",
            "forms": [
                {
                    "label": "on which",
                    "example": "The journal on which the study appeared is not indexed."
                },
                {
                    "label": "to whom",
                    "example": "The colleague to whom I sent the draft has not replied."
                },
                {
                    "label": "in which",
                    "example": "The archive in which the letters are kept opens twice a week."
                }
            ],
            "examples": [
                "The journal on which the study appeared is not indexed.",
                "The colleague to whom I sent the draft has not replied.",
                "The archive in which the letters are kept opens twice a week."
            ],
            "example": "The journal on which the study appeared is not indexed. / The colleague to whom I sent the draft has not replied. / The archive in which the letters are kept opens twice a week.",
            "common_mistake_ar": "الخطأ|\nThe journal which the study appeared on it is not indexed.\nالصواب|\nThe journal on which the study appeared is not indexed.\n",
            "words_used": [
                "B2U19-11",
                "B2U19-21"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence fronts the preposition correctly?",
                    "options": [
                        "the colleague with whom I shared the office has left.",
                        "the colleague with who I shared the office has left.",
                        "the colleague whom I shared the office with him has left.",
                        "the colleague with whom I shared the office with has left."
                    ],
                    "answer": 0,
                    "why": "With whom puts the preposition first and does not repeat it at the end."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence fronts the preposition correctly?",
                    "options": [
                        "the drawer which the keys are kept is locked.",
                        "the drawer in which the keys are kept in is locked.",
                        "the drawer in which the keys are kept is locked.",
                        "the drawer in that the keys are kept is locked."
                    ],
                    "answer": 2,
                    "why": "In which is the formal fronted form, and that cannot follow a preposition."
                }
            ],
            "quiz_ids": []
        },
        {
            "id": "B2G52",
            "unit": "B2U19",
            "level": "B2",
            "order": 372,
            "guide_before_practice": true,
            "title_ar": "ما يُقال عنه إنه: be seen as",
            "title_en": "Prepositional verbs with as",
            "rule_ar": "حين تصف شيئًا بلا اسم، تُسنِده إلى فئة بحرف as:\nThe transcript is seen as a source by the people who cite it.\nوas هنا تأخذ اسمًا أو صفة لا جملة، والفعل إما مبني للمجهول وإما متعدٍّ يأخذ مفعوله قبل as:\nNobody regards the rumour as evidence of anything.",
            "pattern": "be seen as / regard something as / describe something as / speak of something as + noun or adjective",
            "pattern_ar": "فعل + as + اسم أو صفة، والفعل إما مبني للمجهول وإما متعدٍّ يأخذ مفعوله قبل as",
            "forms": [
                {
                    "label": "be seen as + اسم",
                    "example": "The transcript is seen as a source by the people who cite it."
                },
                {
                    "label": "regard something as + اسم",
                    "example": "Nobody regards the rumour as evidence of anything."
                },
                {
                    "label": "describe something as + اسم",
                    "example": "They describe the edition as a catalogue that never moves."
                },
                {
                    "label": "be spoken of as + اسم",
                    "example": "It is spoken of as an index, and it is not one."
                }
            ],
            "examples": [
                "The transcript is seen as a source by the people who cite it.",
                "Nobody regards the rumour as evidence of anything.",
                "They describe the edition as a catalogue that never moves.",
                "It is spoken of as an index, and it is not one."
            ],
            "example": "The transcript is seen as a source by the people who cite it. / Nobody regards the rumour as evidence of anything. / They describe the edition as a catalogue that never moves. / It is spoken of as an index, and it is not one.",
            "common_mistake_ar": "وضع جملة كاملة بعد as|\nthey describe the edition as it is a catalogue\nصياغة صحيحة|\nthey describe the edition as a catalogue\n",
            "words_used": [
                "transcript",
                "rumour",
                "edition",
                "catalogue"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the recording is seen as a source by the people who use it.",
                        "the recording is seen as it is a source by the people who use it.",
                        "the recording is seen a source by the people who use it.",
                        "the recording seen as a source by the people who use it."
                    ],
                    "answer": 0,
                    "why": "Be seen as takes a noun, and the passive keeps as."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "nobody regards the rumour a description of anything.",
                        "nobody regards as the rumour a description of anything.",
                        "nobody regards the rumour as a description of anything.",
                        "nobody regards the rumour as it describes anything."
                    ],
                    "answer": 2,
                    "why": "Regard takes its object before as, and as takes a noun rather than a clause."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "they describe the archive as a catalogue that never opens it.",
                        "they describe the archive as a catalogue that never opens.",
                        "they describe as it the archive a catalogue that never opens.",
                        "they describe the archive a catalogue that never opens."
                    ],
                    "answer": 1,
                    "why": "Describe takes its object directly, then as and the noun that names the category."
                }
            ],
            "quiz_ids": []
        },
        {
            "id": "B2G53",
            "unit": "B2U19",
            "level": "B2",
            "order": 373,
            "guide_before_practice": true,
            "title_ar": "الاسم الذي يحمل تفاصيله: the intention behind the letter that he sent",
            "title_en": "Complex noun phrases with chained pre- and post-modification",
            "rule_ar": "الاسم الإنجليزي يستوعب تفاصيله بعده لا قبله. تُبنى العبارة الاسمية من أداة ثم الاسم ثم ما يكمّله:\nThe claim behind the figure that he used was never checked.\nوالترتيب ثابت: عبارة الجر أولًا ثم الجملة الوصفية بعدها، والجملة الوصفية لا تترك ضميرًا:\nTheir refusal to name the source that they had used ended the meeting.",
            "pattern": "determiner + head noun + post-modifier + further post-modifier (prepositional phrase, relative clause, participle or postposed adjective), in that order",
            "pattern_ar": "أداة + اسم + مكمّل + مكمّل آخر، بهذا الترتيب: عبارة جر ثم جملة وصفية، أو اسم فاعل مؤخّر ثم عبارة جر",
            "forms": [
                {
                    "label": "اسم + عبارة جر + جملة وصفية",
                    "example": "The claim behind the figure that he used was never checked."
                },
                {
                    "label": "اسم + اسم فاعل مؤخّر + عبارة جر",
                    "example": "The damage done by the rumour that nobody checked will outlast it."
                },
                {
                    "label": "اسم + مصدر + جملة وصفية",
                    "example": "Their refusal to name the source that they had used ended the meeting."
                },
                {
                    "label": "اسم + صفة مؤخرة + عبارة جر",
                    "example": "The person responsible for the extract we sent has not been told."
                }
            ],
            "examples": [
                "The claim behind the figure that he used was never checked.",
                "The damage done by the rumour that nobody checked will outlast it.",
                "Their refusal to name the source that they had used ended the meeting.",
                "The person responsible for the extract we sent has not been told."
            ],
            "example": "The claim behind the figure that he used was never checked. / The damage done by the rumour that nobody checked will outlast it. / Their refusal to name the source that they had used ended the meeting. / The person responsible for the extract we sent has not been told.",
            "common_mistake_ar": "إعادة الاسم بضمير بعد الجملة الوصفية|\nthe claim that he used it was never checked\nصياغة صحيحة|\nthe claim that he used was never checked\n",
            "words_used": [
                "claim",
                "rumour",
                "source",
                "extract"
            ],
            "exercises": [
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the intention behind the note that he sent was to warn them.",
                        "the intention that behind the note he sent was to warn them.",
                        "the intention behind the note that he sent it was to warn them.",
                        "the intention behind the note that he sent was for warn them."
                    ],
                    "answer": 0,
                    "why": "The head noun takes its post-modifiers in order, the prepositional phrase first and the relative clause after it, and the relative clause leaves no pronoun behind."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "the editor that responsible for the index we published has not been told.",
                        "the editor responsible for the index we published it has not been told.",
                        "the editor responsible for the index we published has not been told.",
                        "the responsible editor for the index we published has not been told."
                    ],
                    "answer": 2,
                    "why": "A postposed adjective follows the head noun, and the prepositional phrase after it takes no that and no pronoun."
                },
                {
                    "kind": "choice",
                    "q": "Which sentence is correct?",
                    "options": [
                        "she came to apologise behalf of the team, not for herself.",
                        "she came to apologise on behalf of the team, not for herself.",
                        "she came to apologise on behalf of the team it, not for herself.",
                        "she came to apologise on behalf the team, not for herself."
                    ],
                    "answer": 1,
                    "why": "On behalf of takes the person or group it stands for, with of and no article missing."
                }
            ],
            "quiz_ids": []
        }
    ];
