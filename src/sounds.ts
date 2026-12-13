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
        tip: 'اللسان لازم يخرج شوية بين الأسنان. الصوت المهموس زي أول think، والمجهور زي أول this. العربي بيستبدلها بـ ت أو س أو د، والكلمة بتتغيّر.',
        pairs: [
            { a: 'think', b: 'sink', hint_ar: 'يفكر / حوض' },
            { a: 'three', b: 'tree', hint_ar: 'ثلاثة / شجرة' },
            { a: 'mouth', b: 'mouse', hint_ar: 'فم / فأر' },
            { a: 'then', b: 'den', hint_ar: 'بعد كده / وكر' },
        ],
    },
    {
        id: 'pb',
        tag: 'p / b',
        ar: 'پ و ب',
        tip: 'الشفتين الاتنين بيعملوا الصوتين. p مهموس، من غير صوت من الحلق، و b مجهور، الحبال الصوتية بتتحرك معاه. العربي بيسمع الاتنين «ب»، فـ pen تبقى Ben.',
        pairs: [
            { a: 'pen', b: 'Ben', hint_ar: 'قلم / اسم بن' },
            { a: 'cap', b: 'cab', hint_ar: 'قبعة / تاكسي' },
            { a: 'pull', b: 'bull', hint_ar: 'يسحب / ثور' },
            { a: 'pack', b: 'back', hint_ar: 'يحزم / ظهر' },
        ],
    },
    {
        id: 'vf',
        tag: 'v / f',
        ar: 'ڤ و ف',
        tip: 'صوت v الشفة السفلية على الأسنان العليا مع صوت، وصوت f نفس من غير صوت. العربي بينطق الاتنين «ف»، فـ very تبقى ferry.',
        pairs: [
            { a: 'very', b: 'ferry', hint_ar: 'جدًا / معدية' },
            { a: 'save', b: 'safe', hint_ar: 'يوفّر / آمن' },
            { a: 'van', b: 'fan', hint_ar: 'عربية نقل / مروحة' },
            { a: 'leaf', b: 'leave', hint_ar: 'ورقة / يسيب' },
        ],
    },
    {
        id: 'final',
        tag: 'آخر الكلمة',
        ar: 'نهاية الكلمة',
        tip: 'الإنجليزي بينطق آخر حرف بوضوح، والعربي بيخففه. لو شلت آخر حرف الكلمة تبقى كلمة تانية أو مش مفهومة.',
        pairs: [
            { a: 'bat', b: 'bad', hint_ar: 'مضرب / وحش' },
            { a: 'rice', b: 'rise', hint_ar: 'أرز / يرتفع' },
            { a: 'dock', b: 'dog', hint_ar: 'رصيف / كلب' },
            { a: 'cart', b: 'card', hint_ar: 'عربة / كارت' },
        ],
    },
    {
        id: 'cluster',
        tag: 's + ساكن',
        ar: 'حروف متلاصقة',
        tip: 'العربي مش بيبدأ بكلمة بحرفين ساكنين، فبيزود حركة: «إستوب» بدل stop. شيل الحركة الزيادة وابدأ بالـ s مباشرة.',
        pairs: [
            { a: 'stop', b: 'top', hint_ar: 'يقف / قمة' },
            { a: 'speak', b: 'peak', hint_ar: 'يتكلم / قمة' },
            { a: 'school', b: 'cool', hint_ar: 'مدرسة / رايق' },
            { a: 'desk', b: 'deck', hint_ar: 'مكتب / سطح سفينة' },
        ],
    },
    {
        id: 'vowels',
        tag: 'short / long',
        ar: 'حركة قصيرة وطويلة',
        tip: 'المدة بتفرق في المعنى. ship بحركة قصيرة، sheep بحركة طويلة. مدّ الصوت أو قصّره بيغيّر الكلمة خالص.',
        pairs: [
            { a: 'ship', b: 'sheep', hint_ar: 'سفينة / خروف' },
            { a: 'bit', b: 'beat', hint_ar: 'شوية / يضرب' },
            { a: 'full', b: 'fool', hint_ar: 'مليان / أهبل' },
            { a: 'live', b: 'leave', hint_ar: 'يعيش / يسيب' },
        ],
    },
];

export function groupById(id: string): SoundGroup | undefined {
    return SOUND_GROUPS.find((g) => g.id === id);
}
