// A2 U2's two points: one and ones (the shop's way of naming an item without
// repeating it) and too / enough (the shop's way of saying a size is wrong).
export const A2U2_GRAMMAR: any[] = [
    {
        "id": "A2G3",
        "order": 65,
        "level": "A2",
        "unit": "A2U2",
        "block": "A",
        "family": "G4",
        "title_ar": "one و ones بدل تكرار الاسم",
        "title_en": "one and ones instead of repeating the noun",
        "book_ref": "",
        "rule_ar": "نستخدم one بدل الاسم المفرد الذي ذكرناه من قبل، و ones بدل الجمع: I'd like the blue one. وبعد الصفة أو بعد this و that و the نضع one ولا نكرر الاسم: the small one، these ones. وفي السؤال عن الاختيار نقول which one؟",
        "forms": [
            { "label": "مفرد", "example": "the blue one / a small one / this one" },
            { "label": "جمع", "example": "the blue ones / larger ones / these ones" },
            { "label": "سؤال", "example": "Which one? / Which ones do you want?" },
            { "label": "بعد صفة", "example": "I'd like a larger one. / Do you have cheaper ones?" }
        ],
        "common_mistake_ar": "الخطأ|I'd like the blue.\nالصواب|I'd like the blue one.",
        "example": "I'd like the blue one. / These are too small; do you have larger ones? / Which one do you prefer?",
        "examples": [
            "I'd like the blue one.",
            "Do you have larger ones?",
            "Which one do you prefer?"
        ],
        "exercises": [
            { "kind": "choice", "q": "I'd like the blue ___.", "options": ["one", "ones", "it", "them"], "answer": 0, "why": "المفرد المذكور سابقًا يعود بـ one." },
            { "kind": "choice", "q": "These shoes are small. Do you have larger ___?", "options": ["ones", "one", "them", "some"], "answer": 0, "why": "الجمع يعود بـ ones." },
            { "kind": "fix", "wrong": "I'd like the black.", "accept": ["I'd like the black one.", "I'd like the black one"], "why": "بعد الصفة نضع one بدل تكرار الاسم." },
            { "kind": "order", "tokens": ["one", "Which", "do you", "prefer"], "answer": "Which one do you prefer?", "why": "السؤال عن الاختيار: Which one." },
            { "kind": "choice", "q": "This shirt is too big. Could I see a smaller ___?", "options": ["one", "ones", "it", "this"], "answer": 0, "why": "المفرد يعود بـ one." },
            { "kind": "say", "prompt_ar": "تطلب من البائع مقاسًا أكبر من دون تكرار كلمة القميص.", "accept": ["Do you have a larger one?", "Could I have a larger one?", "Do you have larger ones?"], "why": "Do you have a larger one?" }
        ],
        "quiz_ids": []
    },
    {
        "id": "A2G4",
        "order": 66,
        "level": "A2",
        "unit": "A2U2",
        "block": "E",
        "family": "G48",
        "title_ar": "too و enough",
        "title_en": "too and enough",
        "book_ref": "",
        "rule_ar": "too تعني أكثر من اللازم، فتقول إن الشيء لا يناسبك: It's too tight. و enough تعني بالقدر الكافي، وتأتي بعد الصفة: It's not big enough. ولا نستخدم very مكان too، لأن very تصف ولا تشكو.",
        "forms": [
            { "label": "أكثر من اللازم", "example": "It's too tight. / These are too small." },
            { "label": "ليس بالقدر الكافي", "example": "It's not big enough. / The queue is not short enough." },
            { "label": "كمية", "example": "too much money / too many people" },
            { "label": "بعدها", "example": "too + صفة / صفة + enough" }
        ],
        "common_mistake_ar": "الخطأ|It's very tight for me.\nالصواب|It's too tight for me.",
        "example": "It's too tight. / It's not big enough. / These shoes are too small for me.",
        "examples": [
            "It's too tight.",
            "It's not big enough.",
            "These shoes are too small for me."
        ],
        "exercises": [
            { "kind": "choice", "q": "This jacket is ___ small. I need a larger size.", "options": ["too", "very", "enough", "much"], "answer": 0, "why": "الشكوى من المقاس تكون بـ too." },
            { "kind": "choice", "q": "The shirt is not big ___.", "options": ["enough", "too", "very", "much"], "answer": 0, "why": "enough تأتي بعد الصفة." },
            { "kind": "fix", "wrong": "It's very expensive for me.", "accept": ["It's too expensive for me."], "why": "الشكوى من السعر تكون بـ too لا very." },
            { "kind": "order", "tokens": ["enough", "not", "It's", "big"], "answer": "It's not big enough.", "why": "not ثم الصفة ثم enough." },
            { "kind": "choice", "q": "There are ___ people in the queue today.", "options": ["too many", "too much", "enough many", "very much"], "answer": 0, "why": "مع الجمع المعدود نستخدم too many." },
            { "kind": "say", "prompt_ar": "تقول للبائع إن المقاس ضيّق جدًا.", "accept": ["It's too tight.", "This one is too tight.", "It is too tight."], "why": "It's too tight." }
        ],
        "quiz_ids": []
    }
];

export const A2U2_DIALOGUES = [
    {
        "id": "D48",
        "title_ar": "في المتجر: المقاس",
        "title_en": "In the shop: the size",
        "scene_ar": "في متجر ملابس. تريد قميصًا بمقاسك، والموظف يساعدك.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Hello. The assistant is with another customer, but I can help you.", "ar": "مرحبًا. الموظف مع عميل آخر، لكنني أستطيع مساعدتك." },
            { "who": "A", "en": "Thank you. Do you have this shirt in a medium?", "ar": "شكرًا. هل لديكم هذا القميص بمقاس وسط؟" },
            { "who": "B", "en": "Let me check the label and the tag. This one is a large. The boots and belts are behind you.", "ar": "دعني أتحقق من البطاقة والبطاقة المعلّقة. هذا مقاس كبير. الأحذية الطويلة والأحزمة خلفك." },
            { "who": "A", "en": "It's too tight around the shoulders. Do you have this in a larger size?", "ar": "إنه ضيّق جدًا عند الكتفين. هل لديكم هذا بمقاس أكبر؟" },
            { "who": "B", "en": "Here is a large. The fitting room is next to the mirror.", "ar": "هذا مقاس كبير. غرفة القياس بجانب المرآة." },
            { "who": "A", "en": "Thank you. Could I try it on?", "ar": "شكرًا. هل يمكنني تجربته؟" },
            { "who": "B", "en": "Of course. How does it fit?", "ar": "طبعًا. كيف يناسبك المقاس؟" },
            { "who": "A", "en": "It's a little loose, but I'll take it. And the socks are on the top shelf?", "ar": "إنه واسع قليلًا، لكنني سآخذه. والجوارب على الرف العلوي؟" }
        ]
    },
    {
        "id": "D49",
        "title_ar": "عند الصندوق: الدفع",
        "title_en": "At the till: paying",
        "scene_ar": "عند الصندوق. تدفع ثمن ما اخترته وتسأل عن الإيصال.",
        "book_ref": "",
        "lines": [
            { "who": "B", "en": "Take a basket near the door, please. Is that everything?", "ar": "خذ سلّة قرب الباب من فضلك. هل هذا كل شيء؟" },
            { "who": "A", "en": "Yes. How much is it altogether?", "ar": "نعم. كم المجموع كله؟" },
            { "who": "B", "en": "The total is forty pounds. There is a discount on the second one.", "ar": "المجموع أربعون جنيهًا. هناك خصم على الثاني." },
            { "who": "A", "en": "Is this on sale too? I don't want to spend too much today.", "ar": "هل هذا في التخفيضات أيضًا؟ لا أريد أن أصرف كثيرًا اليوم." },
            { "who": "B", "en": "Yes, twenty per cent. The trolley is outside if you need it.", "ar": "نعم، عشرون في المئة. عربة التسوّق في الخارج إن احتجتها." },
            { "who": "A", "en": "No, thank you. Can I pay by card?", "ar": "لا، شكرًا. هل يمكنني الدفع بالبطاقة؟" },
            { "who": "B", "en": "Of course. The cashier at the counter will help you, and you can pay in cash there. The queue is long because the mall is busy and this store is full.", "ar": "طبعًا. أمين الصندوق عند الطاولة سيساعدك، ويمكنك الدفع نقدًا هناك. الطابور طويل لأن المركز التجاري مزدحم وهذا المتجر ممتلئ." },
            { "who": "A", "en": "Thank you. Could I have a receipt, please? I left my wallet at home.", "ar": "شكرًا. هل يمكنني الحصول على إيصال من فضلك؟ تركت محفظتي في البيت." }
        ]
    },
    {
        "id": "D50",
        "title_ar": "الإرجاع والاستبدال",
        "title_en": "Returning and exchanging",
        "scene_ar": "بعد يومين. تعود إلى المتجر لإرجاع سترة لم تناسبك.",
        "book_ref": "",
        "lines": [
            { "who": "A", "en": "Hello. I'd like to return this jacket. It's the wrong size.", "ar": "مرحبًا. أريد إرجاع هذه السترة. المقاس غير مناسب." },
            { "who": "B", "en": "Do you have the receipt?", "ar": "هل معك الإيصال؟" },
            { "who": "A", "en": "Yes, here it is. Can I exchange it for a larger one?", "ar": "نعم، تفضل. هل يمكنني استبدالها بواحدة أكبر؟" },
            { "who": "B", "en": "Of course. Or a refund in cash, if you prefer.", "ar": "طبعًا. أو استرداد المال نقدًا إن فضّلت." },
            { "who": "A", "en": "No, I'd like the same one in wool. Is this one wool?", "ar": "لا، أريد نفسها من الصوف. هل هذه صوف؟" },
            { "who": "B", "en": "That one is cotton. The leather jackets are near the door. We only sell the wool ones in the store, and they are better quality.", "ar": "تلك قطن. السترات الجلدية قرب الباب. نحن نبيع الصوف في المتجر فقط، وجودته أفضل." },
            { "who": "A", "en": "Could you pick a medium for me? I can't choose between the two brands.", "ar": "هل يمكنك أن تنتقي لي مقاس وسط؟ لا أستطيع الاختيار بين الماركتين." },
            { "who": "B", "en": "Take your time. There is an offer this week, and every coat has a warranty. The service here is slow but kind.", "ar": "خذ وقتك. هناك عرض هذا الأسبوع، ولكل معطف ضمان. الخدمة هنا بطيئة لكنها لطيفة." }
        ]
    }
];
