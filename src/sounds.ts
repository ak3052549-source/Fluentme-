// The sound problems an Arabic speaker actually hits, as their own section.
// Each group: a short Arabic explanation and minimal pairs where the two words
// differ in one sound only, so the ear has to do the work.

export type Pair = { a: string; b: string; hint_ar?: string };

export type SoundGroup = {
    id: string;
    tag: string;
    ar: string;
    tip: string;
    pairs: Pair[];
};

export const SOUND_GROUPS: SoundGroup[] = [
    {
        id: 'th',
        tag: 'th /θ/ /ð/',
        ar: 'ث و ذ',
        tip: 'يجب أن يخرج طرف اللسان قليلًا بين الأسنان. الصوت المهموس مثل أول think، والمجهور مثل أول this. الناطق بالعربية يستبدلها بـ ت أو س أو د، فتتغير الكلمة.',
        pairs: [
            { a: 'think', b: 'sink', hint_ar: 'يفكر / حوض' },
            { a: 'three', b: 'tree', hint_ar: 'ثلاثة / شجرة' },
            { a: 'mouth', b: 'mouse', hint_ar: 'فم / فأر' },
            { a: 'then', b: 'den', hint_ar: 'بعد ذلك / وكر' },
        ],
    },
    {
        id: 'pb',
        tag: 'p / b',
        ar: 'پ و ب',
        tip: 'الشفتان تصنعان الصوتين. p مهموس، بلا صوت من الحلق، و b مجهور، تتحرك معه الحبال الصوتية. الناطق بالعربية يسمع الاثنين «ب»، فتصبح pen مثل Ben.',
        pairs: [
            { a: 'pen', b: 'Ben', hint_ar: 'قلم / اسم «بن»' },
            { a: 'cap', b: 'cab', hint_ar: 'قبعة / تاكسي' },
            { a: 'pull', b: 'bull', hint_ar: 'يسحب / ثور' },
            { a: 'pack', b: 'back', hint_ar: 'يحزم / ظهر' },
        ],
    },
    {
        id: 'vf',
        tag: 'v / f',
        ar: 'ڤ و ف',
        tip: 'صوت v: الشفة السفلية على الأسنان العليا مع صوت، وصوت f في الموضع نفسه بلا صوت. الناطق بالعربية ينطق الاثنين «ف»، فتصبح very مثل ferry.',
        pairs: [
            { a: 'very', b: 'ferry', hint_ar: 'جدًّا / معدية' },
            { a: 'save', b: 'safe', hint_ar: 'يوفّر / آمن' },
            { a: 'van', b: 'fan', hint_ar: 'شاحنة / مروحة' },
            { a: 'leaf', b: 'leave', hint_ar: 'ورقة / يترك' },
        ],
    },
    {
        id: 'final',
        tag: 'آخر الكلمة',
        ar: 'نهاية الكلمة',
        tip: 'الإنجليزية تنطق آخر حرف بوضوح، والعربية تخففه. إذا حذفت آخر حرف صارت الكلمة كلمة أخرى أو غير مفهومة.',
        pairs: [
            { a: 'bat', b: 'bad', hint_ar: 'مضرب / سيّئ' },
            { a: 'rice', b: 'rise', hint_ar: 'أرز / يرتفع' },
            { a: 'dock', b: 'dog', hint_ar: 'رصيف / كلب' },
            { a: 'cart', b: 'card', hint_ar: 'عربة / بطاقة' },
        ],
    },
    {
        id: 'cluster',
        tag: 's + ساكن',
        ar: 'حروف متلاصقة',
        tip: 'العربية لا تبدأ كلمة بحرفين ساكنين، فتضيف حركة: «إستوب» بدل stop. احذف الحركة الزائدة وابدأ بالـ s مباشرة.',
        pairs: [
            { a: 'stop', b: 'top', hint_ar: 'يقف / قمة' },
            { a: 'speak', b: 'peak', hint_ar: 'يتكلم / قمة' },
            { a: 'school', b: 'cool', hint_ar: 'مدرسة / هادئ' },
            { a: 'desk', b: 'deck', hint_ar: 'مكتب / سطح سفينة' },
        ],
    },
    {
        id: 'vowels',
        tag: 'short / long',
        ar: 'حركة قصيرة وطويلة',
        tip: 'المدة تفرق في المعنى. ship بحركة قصيرة، و sheep بحركة طويلة. مدّ الصوت أو قصّه يغيّر الكلمة تمامًا.',
        pairs: [
            { a: 'ship', b: 'sheep', hint_ar: 'سفينة / خروف' },
            { a: 'bit', b: 'beat', hint_ar: 'قليل / يضرب' },
            { a: 'full', b: 'fool', hint_ar: 'ممتلئ / أحمق' },
            { a: 'live', b: 'leave', hint_ar: 'يعيش / يترك' },
        ],
    },
];

export function groupById(id: string): SoundGroup | undefined {
    return SOUND_GROUPS.find((g) => g.id === id);
}
