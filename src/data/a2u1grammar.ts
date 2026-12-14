// A2 U1's three points. Written to the A1 standard: the rule opens with the
// meaning and its second sentence carries the insight, the forms table is what
// the learner copies, the mistake is written wrong form first, and the six
// exercises cover choice, fix, order and say.
export const A2U1_GRAMMAR: any[] = [
    {
        "id": "A2G1",
        "order": 62,
        "level": "A2",
        "unit": "A2U1",
        "block": "E",
        "family": "G8",
        "title_ar": "Could: الطلب المؤدب",
        "title_en": "could for polite requests",
        "book_ref": "",
        "rule_ar": "للطلب بلطف نستخدم Could بدل Can:\nCould you help me?\nولطلب شيء لنفسك:\nCould I borrow your pen?\nو Could أهدأ من Can، فنستخدمها مع من لا نعرفه أو مع المدير، و can تبقى مع الأصدقاء. وبعد Could يأتي الفعل في المصدر بلا to.",
        "forms": [
            { "label": "طلب من شخص", "example": "Could you help me? / Could you say that again?" },
            { "label": "طلب شيء لنفسك", "example": "Could I borrow your pen? / Could I have a glass of water?" },
            { "label": "موافقة", "example": "Sure. / Of course. / Yes, here you are." },
            { "label": "رفض مؤدب", "example": "Sorry, I can't. / Sorry, not now." }
        ],
        "common_mistake_ar": "الخطأ|\nCould you to help me?\nالصواب|\nCould you help me?\n",
        "example": "Could you help me with this form? / Could I borrow your pen? / Sorry, I can't right now.",
        "examples": [
            "Could you help me with this form?",
            "Could I borrow your pen?",
            "Sorry, I can't right now."
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "___ you open the window, please?",
                "options": ["Could", "Do", "Are", "Is"],
                "answer": 0,
                "why": "الطلب المؤدب يبدأ بـ Could you."
            },
            {
                "kind": "choice",
                "q": "___ I use your phone for a minute?",
                "options": ["Could", "Am", "Do", "Have"],
                "answer": 0,
                "why": "لطلب شيء لنفسك: Could I."
            },
            {
                "kind": "fix",
                "wrong": "Could you to repeat that?",
                "accept": ["Could you repeat that?", "Could you repeat that, please?"],
                "why": "بعد Could يأتي الفعل بلا to."
            },
            {
                "kind": "order",
                "tokens": ["lend", "me", "?", "your", "you", "pen", "Could"],
                "answer": "Could you lend me your pen?",
                "why": "Could ثم you ثم الفعل ثم me ثم الشيء."
            },
            {
                "kind": "choice",
                "q": "Could you say that again? — ___.",
                "options": ["Of course", "Not at all", "You're welcome", "Yes, I am"],
                "answer": 0,
                "why": "الموافقة على الطلب: Of course."
            },
            {
                "kind": "say",
                "prompt_ar": "تطلب من زميلك أن يعيد ما قاله بلطف.",
                "accept": ["Could you repeat that?", "Could you repeat that, please?", "Could you say that again?", "Could you say that again, please?"],
                "why": "Could you repeat that, please?"
            }
        ],
        "quiz_ids": []
    },
    {
        "id": "A2G2",
        "order": 63,
        "level": "A2",
        "unit": "A2U1",
        "block": "B",
        "family": "G1",
        "title_ar": "الضمائر الانعكاسية: myself و yourself و herself",
        "title_en": "reflexive pronouns",
        "book_ref": "",
        "rule_ar": "نستخدم الضمير الانعكاسي حين يكون الفاعل والمفعول شخصًا واحدًا:\nI introduced myself.\nوبعد by تعني أنك فعلت الشيء وحدك بلا مساعدة:\nI did it by myself.\nولا نضيفها بعد فعل لا يحتاج مفعولًا، فنقول\nI woke up\nوليس\nI woke up myself.",
        "forms": [
            { "label": "أنا", "example": "I introduced myself. / I did it by myself." },
            { "label": "أنت", "example": "Help yourself to coffee. / Did you paint it by yourself?" },
            { "label": "هو وهي", "example": "He hurt himself. / She introduced herself." },
            { "label": "نحن وهم", "example": "We enjoyed ourselves. / They introduced themselves." }
        ],
        "common_mistake_ar": "الخطأ|\nI introduced me to the team.\nالصواب|\nI introduced myself to the team.\n",
        "example": "I introduced myself to the team. / She introduced herself to the manager. / Did you do it by yourself?",
        "examples": [
            "I introduced myself to the team.",
            "She introduced herself to the manager.",
            "Did you do it by yourself?"
        ],
        "exercises": [
            {
                "kind": "choice",
                "q": "She introduced ___ to the new manager.",
                "options": ["herself", "her", "hers", "she"],
                "answer": 0,
                "why": "الفاعل والمفعول شخص واحد، فنستخدم herself."
            },
            {
                "kind": "choice",
                "q": "We enjoyed ___ at the party.",
                "options": ["ourselves", "our", "us", "we"],
                "answer": 0,
                "why": "مع we نستخدم ourselves."
            },
            {
                "kind": "fix",
                "wrong": "He hurt him when he fell.",
                "accept": ["He hurt himself when he fell."],
                "why": "هو نفسه من وقع، فنستخدم himself."
            },
            {
                "kind": "order",
                "tokens": ["the", ".", "introduced", "myself", "to", "I", "team"],
                "answer": "I introduced myself to the team.",
                "why": "الفعل ثم الضمير الانعكاسي ثم to."
            },
            {
                "kind": "choice",
                "q": "Did you paint the room by ___?",
                "options": ["yourself", "you", "your", "myself"],
                "answer": 0,
                "why": "by + الضمير الانعكاسي تعني وحدك."
            },
            {
                "kind": "say",
                "prompt_ar": "تقول إنك فعلت شيئًا وحدك بلا مساعدة.",
                "accept": ["I did it by myself.", "I did it myself."],
                "why": "I did it by myself."
            }
        ],
        "quiz_ids": []
    },
];

export const A2U1_DIALOGUES = [
    {
        "id": "D45",
        "title_ar": "الوصول والتعريف بالنفس",
        "title_en": "Arriving and meeting a colleague",
        "scene_ar": "أول يوم لك في عمل جديد. زميل يستقبلك عند المدخل ويعرّفك على المكان.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Good morning. Are you our new colleague?", "ar": "صباح الخير. هل أنت زميلنا الجديد؟" },
            { "who": "A", "en": "Yes. It is my first day. Here is my badge.", "ar": "نعم. إنه يومي الأول. هذه بطاقتي." },
            { "who": "B", "en": "Welcome. I am Omar, from your team. Nice to meet you.", "ar": "أهلًا بك. أنا عمر، من فريقك. سعيد بلقائك." },
            { "who": "A", "en": "I am glad to meet you. Is the manager here?", "ar": "أنا مسرور بلقائك. هل المدير موجود؟" },
            { "who": "B", "en": "He is in a meeting until eleven.", "ar": "هو في اجتماع حتى الحادية عشرة." },
            { "who": "A", "en": "Sorry, I cannot hear you well. Could you repeat that?", "ar": "عذرًا، لا أسمعك جيدًا. هل يمكنك إعادة ذلك؟" },
            { "who": "B", "en": "Of course. He is in a meeting until eleven.", "ar": "طبعًا. هو في اجتماع حتى الحادية عشرة." },
            { "who": "A", "en": "I understand. Could you introduce me to the team later?", "ar": "فهمت. هل يمكنك أن تعرّفني على الفريق لاحقًا؟" },
            { "who": "B", "en": "Of course. The entrance is behind you, and reception is on the first floor.", "ar": "طبعًا. المدخل خلفك، والاستقبال في الطابق الأول." },
            { "who": "A", "en": "Thank you. Could you speak slowly, please? I want to understand everything.", "ar": "شكرًا. هل يمكنك أن تتحدث ببطء من فضلك؟ أريد أن أفهم كل شيء." },
            { "who": "B", "en": "Sure. Come with me and I will show you the office.", "ar": "بالتأكيد. تعال معي وسأريك المكتب." }
        ]
    },
    {
        "id": "D46",
        "title_ar": "نفس اللقاء، بسرعة طبيعية",
        "title_en": "The same exchange, at natural speed",
        "scene_ar": "نفس الصباح ونفس اللقاء، لكن بسرعة الكلام العادية، وفيه النموذج والتوقيع والطابعة.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Good morning. Are you our new colleague? I am Omar, from your team.", "ar": "صباح الخير. هل أنت زميلنا الجديد؟ أنا عمر، من فريقك." },
            { "who": "A", "en": "Yes, it is my first day. Here is my badge. I am glad to meet you.", "ar": "نعم، إنه يومي الأول. هذه بطاقتي. أنا مسرور بلقائك." },
            { "who": "B", "en": "Welcome. The manager is in a meeting with the boss until eleven, and the whole team is with him.", "ar": "أهلًا بك. المدير في اجتماع مع الرئيس حتى الحادية عشرة، والفريق كله معه." },
            { "who": "A", "en": "I understand. Could you introduce me to the team later?", "ar": "فهمت. هل يمكنك أن تعرّفني على الفريق لاحقًا؟" },
            { "who": "B", "en": "Of course. First, this is the form for your first day. Please sign here and write your signature there.", "ar": "طبعًا. أولًا، هذا نموذج يومك الأول. من فضلك وقّع هنا واكتب توقيعك هناك." },
            { "who": "A", "en": "Could I borrow a pen? I have nothing to write with.", "ar": "هل يمكنني استعارة قلم؟ لا يوجد شيء أكتب به." },
            { "who": "B", "en": "Sure. Here you are. And I can lend you a folder for the document.", "ar": "بالتأكيد. تفضل. وأستطيع أن أعيرك ملفًا للمستند." },
            { "who": "A", "en": "Thank you. Could you explain this word? I do not understand what it means.", "ar": "شكرًا. هل يمكنك شرح هذه الكلمة؟ لا أفهم ماذا تعني." },
            { "who": "B", "en": "It means the day you start. How do you spell your name?", "ar": "تعني اليوم الذي تبدأ فيه. كيف تتهجّى اسمك؟" },
            { "who": "A", "en": "Sorry, could you repeat that slowly? I cannot hear you well over the printer.", "ar": "عذرًا، هل يمكنك إعادة ذلك ببطء؟ لا أسمعك جيدًا بسبب الطابعة." },
            { "who": "B", "en": "Of course. The printer is loud, but reception can make a photocopy for you.", "ar": "طبعًا. الطابعة عالية الصوت، لكن الاستقبال يستطيع أن يصنع لك نسخة." },
            { "who": "A", "en": "Good. Is there anything else I should do this morning?", "ar": "جيد. هل هناك شيء آخر عليّ فعله هذا الصباح؟" },
            { "who": "B", "en": "Could you send an email to the customer? The visitor from yesterday is waiting for an answer too.", "ar": "هل يمكنك إرسال بريد إلكتروني إلى العميل؟ الزائر من الأمس ينتظر جوابًا أيضًا." },
            { "who": "A", "en": "Sure. I introduced myself to the staff at reception, and I did not notice the sign at the entrance.", "ar": "بالتأكيد. عرّفت نفسي على الطاقم عند الاستقبال، ولم ألاحظ اللافتة عند المدخل." },
            { "who": "B", "en": "Do not worry about that. It was a small mistake, and the office is quiet in the morning.", "ar": "لا تقلق بشأن ذلك. كان خطأ صغيرًا، والمكتب هادئ في الصباح." },
            { "who": "A", "en": "Are you busy this afternoon? I would like to ask you a favour.", "ar": "هل أنت مشغول بعد الظهر؟ أريد أن أطلب منك معروفًا." },
            { "who": "B", "en": "No, I am free after lunch. We have a break at eleven, so help yourself to coffee.", "ar": "لا، أنا متفرّغ بعد الغداء. لدينا استراحة في الحادية عشرة، فتفضّل وخذ قهوة بنفسك." },
            { "who": "A", "en": "Thank you. Is that clear for tomorrow? Should I come early?", "ar": "شكرًا. هل هذا واضح للغد؟ هل أجيء مبكرًا؟" },
            { "who": "B", "en": "Yes, come early at eight, and everything will be clear.", "ar": "نعم، تعال مبكرًا في الثامنة، وسيكون كل شيء واضحًا." },
            { "who": "A", "en": "Good. I am glad I asked. Thank you for your help.", "ar": "جيد. أنا مسرور لأني سألت. شكرًا على مساعدتك." }
        ]
    },
    {
        "id": "D47",
        "title_ar": "في الصباح التالي: البريد والنسخة",
        "title_en": "The next morning: the email and the photocopy",
        "scene_ar": "في الصباح التالي. تسأل زميلك عن البريد والنسخة والنموذج قبل اجتماع الفريق.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Good morning. I am early today.", "ar": "صباح الخير. أنا مبكر اليوم." },
            { "who": "B", "en": "Good. Are you busy this morning?", "ar": "جيد. هل أنت مشغول هذا الصباح؟" },
            { "who": "A", "en": "No, I am free until the meeting at ten.", "ar": "لا، أنا متفرّغ حتى الاجتماع في العاشرة." },
            { "who": "B", "en": "Could you send the email to the customer before the meeting?", "ar": "هل يمكنك إرسال البريد إلى العميل قبل الاجتماع؟" },
            { "who": "A", "en": "I sent it yesterday. Did you notice the sign on the door? Do you want a photocopy of the document for the visitor?", "ar": "أرسلته أمس. هل لاحظت اللافتة على الباب؟ هل تريد نسخة من المستند للزائر؟" },
            { "who": "B", "en": "Yes, please. The printer is quiet today, so it is a good time.", "ar": "نعم، من فضلك. الطابعة هادئة اليوم، فالوقت مناسب." },
            { "who": "A", "en": "I also have the form with my signature. Where should I sign?", "ar": "لدي أيضًا النموذج مع توقيعي. أين يجب أن أوقّع؟" },
            { "who": "B", "en": "Sign here, and give it to reception. The boss wants it today.", "ar": "وقّع هنا، وأعطه للاستقبال. الرئيس يريده اليوم." },
            { "who": "A", "en": "Could I borrow your pen? I can lend you mine tomorrow.", "ar": "هل يمكنني استعارة قلمك؟ أستطيع أن أعيرك قلمي غدًا." },
            { "who": "B", "en": "Sure. Is everything clear in the form, or is there anything else?", "ar": "بالتأكيد. هل كل شيء واضح في النموذج، أم هناك شيء آخر؟" },
            { "who": "A", "en": "I do not understand this word. Could you explain what it means?", "ar": "لا أفهم هذه الكلمة. هل يمكنك شرح ماذا تعني؟" },
            { "who": "B", "en": "It means the day you finish. How do you spell it?", "ar": "تعني اليوم الذي تنتهي فيه. كيف تتهجّاها؟" },
            { "who": "A", "en": "I introduced myself to the staff yesterday, but I did not hear the question.", "ar": "عرّفت نفسي على الطاقم أمس، لكني لم أسمع السؤال." },
            { "who": "B", "en": "Do not worry about the mistake. Help yourself to coffee at the break, and ask reception for a favour if the printer is loud.", "ar": "لا تقلق بشأن الخطأ. تفضّل بقهوة في الاستراحة، واطلب من الاستقبال معروفًا إذا كانت الطابعة عالية الصوت." }
        ]
    }
];
