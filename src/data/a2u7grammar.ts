// A2 U7's two points. Written to the A1 standard: the rule opens with the
// meaning and its second sentence carries the insight, the forms table is what
// the learner copies, the mistake is written wrong form first, and the six
// exercises cover choice, fix, order and say.
export const A2U7_GRAMMAR: any[] = [
    {
        "id": "A2G13",
        "order": 74,
        "level": "A2",
        "unit": "A2U7",
        "block": "F",
        "family": "G45",
        "title_ar": "الماضي المستمر: ما كنت أفعله",
        "title_en": "the past continuous",
        "book_ref": "",
        "rule_ar": "الماضي المستمر يصف شيئًا كان جاريًا في وقت مضى:\nI was cooking.\nيُبنى من was أو were ثم الفعل مع ing، ويُستخدم حين يقطع حدث قصير ما كنت تفعله:\nI was cooking when the phone rang.\nوالنفي:\nI was not cooking.\nوالسؤال:\nWere you cooking?",
        "forms": [
            { "label": "مثبت", "example": "I was cooking. / They were waiting outside." },
            { "label": "نفي", "example": "I was not cooking. / We were not asleep." },
            { "label": "سؤال", "example": "Were you cooking? / Was she awake?" },
            { "label": "مع when", "example": "I was cooking when the phone rang." }
        ],
        "common_mistake_ar": "الخطأ|\nI was cook when the phone rang.\nالصواب|\nI was cooking when the phone rang.\n",
        "example": "I was cooking when the phone rang. / They were waiting outside. / Was she awake at midnight?",
        "examples": [
            "I was cooking when the phone rang.",
            "They were waiting outside.",
            "Was she awake at midnight?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "I ___ cooking when the phone rang.",
                "options": ["was", "were", "am", "did"],
                "answer": 0,
                "why": "مع I نستخدم was ثم الفعل مع ing."
            },
            {
                "kind": "choice",
                "q": "They ___ waiting outside the door.",
                "options": ["were", "was", "are", "did"],
                "answer": 0,
                "why": "مع they نستخدم were."
            },
            {
                "kind": "fix",
                "wrong": "She was cook when I arrived.",
                "accept": ["She was cooking when I arrived."],
                "why": "بعد was يأتي الفعل مع ing."
            },
            {
                "kind": "order",
                "tokens": ["cooking", "the", "rang", "phone", "when", ".", "was", "I"],
                "answer": "I was cooking when the phone rang.",
                "why": "الفاعل ثم was ثم الفعل مع ing ثم when والحدث القصير."
            },
            {
                "kind": "choice",
                "q": "___ you sleeping at midnight?",
                "options": ["Were", "Was", "Did", "Are"],
                "answer": 0,
                "why": "السؤال يبدأ بـ Were مع you."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إنك كنت تطبخ حين رنّ الهاتف.",
                "accept": ["I was cooking when the phone rang.", "I was cooking when the phone rang at midnight."],
                "why": "I was cooking when the phone rang."
            }
        ],
        "quiz_ids": []
    },
    {
        "id": "A2G14",
        "order": 75,
        "level": "A2",
        "unit": "A2U7",
        "block": "F",
        "family": "G52",
        "title_ar": "الماضي البسيط أم المستمر: while و when",
        "title_en": "past simple against past continuous",
        "book_ref": "",
        "rule_ar": "الحدث الطويل الذي كان جاريًا يأخذ الماضي المستمر، والحدث القصير الذي قطعه يأخذ الماضي البسيط:\nI was cooking when the phone rang.\nومع while نستخدم عادةً الماضي المستمر:\nWhile I was cooking\n,\nthe phone rang.\nومع when نستخدم الماضي البسيط للحدث القصير:\nWhen the phone rang\n,\nI was cooking.",
        "forms": [
            { "label": "الحدث الطويل", "example": "I was cooking. / They were sleeping." },
            { "label": "الحدث القصير", "example": "The phone rang. / She knocked at the door." },
            { "label": "while", "example": "While I was cooking, the phone rang." },
            { "label": "when", "example": "When the phone rang, I was cooking." }
        ],
        "common_mistake_ar": "الخطأ|\nWhile I cooked, the phone rang.\nالصواب|\nWhile I was cooking, the phone rang.\n",
        "example": "While I was cooking, the phone rang. / When she arrived, we were eating. / I was asleep when he knocked.",
        "examples": [
            "While I was cooking, the phone rang.",
            "When she arrived, we were eating.",
            "I was asleep when he knocked."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "While I ___ dinner, the phone rang.",
                "options": ["was cooking", "cooked", "cook", "am cooking"],
                "answer": 0,
                "why": "بعد while يأتي الحدث الطويل في الماضي المستمر."
            },
            {
                "kind": "choice",
                "q": "When she arrived, we ___ dinner.",
                "options": ["were eating", "ate", "eat", "are eating"],
                "answer": 0,
                "why": "الحدث الجاري وقت وصولها:\nwere eating."
            },
            {
                "kind": "fix",
                "wrong": "While I cooked, the phone rang.",
                "accept": ["While I was cooking, the phone rang."],
                "why": "بعد while نستخدم الماضي المستمر."
            },
            {
                "kind": "order",
                "tokens": ["I", "knocked", "he", ".", "asleep", "was", "when"],
                "answer": "I was asleep when he knocked.",
                "why": "الحالة الطويلة ثم when ثم الحدث القصير."
            },
            {
                "kind": "choice",
                "q": "I was walking home when it ___ to rain.",
                "options": [
                "started",
                "will start",
                "starts",
                "start"
            ],
                "answer": 0,
                "why": "الحدث القصير الذي قطع المشي: started."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إنك كنت نائمًا حين قرع الباب.",
                "accept": ["I was asleep when he knocked.", "I was sleeping when he knocked at the door."],
                "why": "I was asleep when he knocked."
            }
        ],
        "quiz_ids": []
    }
];

export const A2U7_DIALOGUES = [
    {
        "id": "D63",
        "title_ar": "في المطبخ: الهاتف يرن",
        "title_en": "In the kitchen: the phone rings",
        "scene_ar": "في المساء. تطبخ وحدك في البيت حين يرن الهاتف، فيحكي لك جارك عن تسريب.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "You look tired. What happened?", "ar": "تبدو متعبًا. ماذا حدث؟" },
            { "who": "A", "en": "I was alone at home and cooking when the phone rang.", "ar": "كنت وحدي في البيت وأطبخ حين رن الهاتف." },
            { "who": "B", "en": "Who was it?", "ar": "من كان؟" },
            { "who": "A", "en": "My neighbour. She was shouting, and the noise was terrible.", "ar": "جاري. كانت تصيح، والضوضاء كانت فظيعة." },
            { "who": "B", "en": "What was the problem?", "ar": "ما كانت المشكلة؟" },
            { "who": "A", "en": "There was a leak under her tap, and suddenly water was coming into my kitchen. Was it an accident?", "ar": "كان هناك تسريب تحت الصنبور، وفجأة صار الماء يدخل مطبخي. هل كان حادثًا؟" },
            { "who": "B", "en": "What did you do?", "ar": "ماذا فعلت؟" },
            { "who": "A", "en": "I switched off the electricity and put a bowl under the leak, because I spilled some water on the floor.", "ar": "أطفأت الكهرباء ووضعت وعاءً تحت التسريب، لأني سكبت بعض الماء على الأرض." },
            { "who": "B", "en": "And then?", "ar": "ثم ماذا؟" },
            { "who": "A", "en": "I lit a candle, and I was careful not to burn my hand.", "ar": "أشعلت شمعة، وكنت حريصًا ألا أحرق يدي." },
            { "who": "A", "en": "I called a repair man, and he came at midnight. I was almost asleep when he knocked.", "ar": "اتصلت برجل إصلاح، وجاء في منتصف الليل. كنت على وشك النوم حين قرع الباب." },
            { "who": "B", "en": "You were lucky he came.", "ar": "كنت محظوظًا لأنه جاء." },
            { "who": "A", "en": "Yes. Now the floor is dry, and I am tired.", "ar": "نعم. الآن الأرض جافة، وأنا متعب." }
        ]
    },
    {
        "id": "D64",
        "title_ar": "نفس الليلة، بسرعة طبيعية",
        "title_en": "The same night, at natural speed",
        "scene_ar": "نفس المساء ونفس المكالمة، بسرعة الكلام العادية، وفيه انقطاع الكهرباء والعاصفة ووصول رجل الإصلاح.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "You look tired this morning. What happened last night?", "ar": "تبدو متعبًا هذا الصباح. ماذا حدث ليلة أمس؟" },
            { "who": "A", "en": "I was cooking dinner while the radio was on. Then the phone rang, and after that everything happened at once.", "ar": "كنت أطبخ العشاء بينما المذياع يعمل. ثم رن الهاتف، وبعد ذلك حدث كل شيء في وقت واحد." },
            { "who": "B", "en": "Who called you?", "ar": "من اتصل بك؟" },
            { "who": "A", "en": "My neighbour from the flat above. She was shouting over the noise of the water.", "ar": "جاري من الشقة العليا. كانت تصيح فوق ضوضاء الماء." },
            { "who": "B", "en": "What was she saying?", "ar": "ماذا كانت تقول؟" },
            { "who": "A", "en": "There was a leak under her kitchen tap, and suddenly water was coming through the ceiling into my kitchen.", "ar": "كان هناك تسريب تحت صنبور مطبخها، وفجأة صار الماء ينزل من السقف إلى مطبخي." },
            { "who": "B", "en": "So you had a flood too. Was it an accident?", "ar": "إذن حدث عندك فيضان أيضًا. هل كان حادثًا؟" },
            { "who": "A", "en": "A small one. I put a bowl under the leak and a towel where the water spilled, and I nearly fell on the wet floor.", "ar": "فيضان صغير. وضعت وعاءً تحت التسريب ومنشفة حيث انسكب الماء، وكدت أسقط على الأرض المبللة." },
            { "who": "B", "en": "What did you do next?", "ar": "ماذا فعلت بعد ذلك؟" },
            { "who": "A", "en": "I switched off the electricity during the storm, because water and power together are dangerous, and I lit a candle.", "ar": "أطفأت الكهرباء خلال العاصفة، لأن الماء والكهرباء خطران معًا، وأشعلت شمعة." },
            { "who": "B", "en": "Was the light still working?", "ar": "هل كان النور ما زال يعمل؟" },
            { "who": "A", "en": "No, the electricity was cut at eight, and my torch was in the car. I was looking for the candle when the doorbell rang, and then someone knocked at the door.", "ar": "لا، قُطع التيار في الثامنة، وكان مصباحي اليدوي في السيارة. كنت أبحث عن الشمعة حين رن جرس الباب، ثم قرع أحدهم الباب." },
            { "who": "B", "en": "Who was it?", "ar": "من كان؟" },
            { "who": "A", "en": "The repair man. He was almost an hour late, and he came at midnight.", "ar": "رجل الإصلاح. كان متأخرًا نحو ساعة، وجاء في منتصف الليل." },
            { "who": "B", "en": "Did he repair the leak?", "ar": "هل أصلح التسريب؟" },
            { "who": "A", "en": "Yes, he did. He worked for a whole hour, and now the tap is dry. My daughter was crying about the water, and I was afraid she would burn her hand on the candle.", "ar": "نعم. عمل ساعة كاملة، والآن الصنبور جاف. كانت ابنتي تبكي بسبب الماء، وكنت خائفًا أن تحرق يدها بالشمعة." },
            { "who": "B", "en": "You were lucky he came.", "ar": "كنت محظوظًا لأنه جاء." },
            { "who": "A", "en": "I was nearly asleep on the chair when he finished, and then I was awake until two. I dreamt about water all night.", "ar": "كنت على وشك النوم على الكرسي حين انتهى، ثم بقيت مستيقظًا حتى الثانية. حلمت بالماء طوال الليل." },
            { "who": "B", "en": "And the storm? The wind was very strong, and the children were laughing outside.", "ar": "والعاصفة؟ كانت الريح قوية جدًا، وكان الأطفال يضحكون في الخارج." },
            { "who": "A", "en": "I know. I locked the door, my umbrella is broken, and I walked alone to work this morning instead of taking the bus, because I did not catch it. The storm finished an hour ago.", "ar": "أعرف. أقفلت الباب، ومظلتي مكسورة، ومشيت وحدي إلى العمل هذا الصباح بدلًا من أن آخذ الأتوبيس، لأني لم ألحق به. انتهت العاصفة قبل ساعة." }
        ]
    },
    {
        "id": "D65",
        "title_ar": "في الصباح التالي: عند جارك",
        "title_en": "The next morning: at your neighbour's door",
        "scene_ar": "في الصباح التالي. تحكي لجارك ما حدث في الليل، وتسأله عن انقطاع الكهرباء.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Good morning. Did you sleep well?", "ar": "صباح الخير. هل نمت جيدًا؟" },
            { "who": "B", "en": "Not really. I was awake until two.", "ar": "ليس حقًا. بقيت مستيقظًا حتى الثانية." },
            { "who": "A", "en": "What happened?", "ar": "ماذا حدث؟" },
            { "who": "B", "en": "The storm last night. The wind was very strong during the night, and the electricity was cut at eight.", "ar": "عاصفة أمس. كانت الريح قوية جدًا خلال الليل، وقُطع التيار في الثامنة." },
            { "who": "A", "en": "Was it a power cut in the whole street?", "ar": "هل كان انقطاعًا للكهرباء في الشارع كله؟" },
            { "who": "B", "en": "Yes. I was looking for a torch when the doorbell rang.", "ar": "نعم. كنت أبحث عن مصباح يدوي حين رن جرس الباب." },
            { "who": "A", "en": "Who was it?", "ar": "من كان؟" },
            { "who": "B", "en": "My neighbour. She had a leak under the tap, and water was coming into my kitchen. It was an accident, not a fault in the building.", "ar": "جاري. كان عندها تسريب تحت الصنبور، وكان الماء يدخل مطبخي. كان حادثًا، لا عيبًا في المبنى." },
            { "who": "A", "en": "What did you do?", "ar": "ماذا فعلت؟" },
            { "who": "B", "en": "I switched off the electricity and put a bowl under the leak. It was a small flood, not a big one. Then I called a repair man.", "ar": "أطفأت الكهرباء ووضعت وعاءً تحت التسريب. كان فيضانًا صغيرًا لا كبيرًا. ثم اتصلت برجل إصلاح." },
            { "who": "A", "en": "Did he come?", "ar": "هل جاء؟" },
            { "who": "B", "en": "He came at midnight. He worked for a whole hour, and now the tap is dry. I nearly fell on the wet floor while he was working, and my daughter was crying about the water. I locked the door after him.", "ar": "جاء في منتصف الليل. عمل ساعة كاملة، والآن الصنبور جاف. كدت أسقط على الأرض المبللة وهو يعمل، وكانت ابنتي تبكي بسبب الماء. أقفلت الباب بعده." },
            { "who": "A", "en": "You were lucky. We were laughing about it this morning.", "ar": "كنت محظوظًا. كنا نضحك على الأمر هذا الصباح." },
            { "who": "B", "en": "I was almost asleep when he finished, and I dreamt about water all night. I did not catch the bus this morning, so I walked instead. My umbrella is broken too, and the storm finished an hour ago.", "ar": "كنت على وشك النوم حين انتهى، وحلمت بالماء طوال الليل. لم ألحق بالأتوبيس هذا الصباح، فمشيت بدلًا من ذلك. مظلتي مكسورة أيضًا، وانتهت العاصفة قبل ساعة." }
        ]
    }
];
