// Arabic UI text: Arabic-Indic digits, weekday initials, and the plural forms
// the interface needs. Latin digits stay only inside English learning content.

const DIGITS = '٠١٢٣٤٥٦٧٨٩';

export function fmt(n: number | string): string {
    return String(n).replace(/[0-9]/g, (d) => DIGITS[Number(d)]);
}

// getDay(): 0 is Sunday.
const WEEKDAY_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

const INITIAL: Record<string, string> = {
    الأحد: 'ح',
    الاثنين: 'ن',
    الثلاثاء: 'ث',
    الأربعاء: 'ر',
    الخميس: 'خ',
    الجمعة: 'ج',
    السبت: 'س',
};

export function weekLetter(day: number): string {
    const name = WEEKDAY_AR[day];
    return (name && INITIAL[name]) || '';
}

// A wrong initials table must never ship: every letter has to belong to the
// weekday it stands for, and the week has to start on Sunday.
export function checkWeekLetters(): string | null {
    const want = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
    const got = [0, 1, 2, 3, 4, 5, 6].map(weekLetter);
    if (got.join('') !== want.join('')) {
        return 'weekday initials read ' + got.join(' ') + ' but must read ' + want.join(' ');
    }
    const sunday = new Date(2026, 11, 13);
    if (sunday.getDay() !== 0 || weekLetter(sunday.getDay()) !== 'ح') {
        return 'Sunday does not map to ح';
    }
    return null;
}

const problem = checkWeekLetters();
if (problem) throw new Error('FluentMe weekday initials: ' + problem);

export function streakText(n: number): string {
    if (n <= 0) return 'لم تبدأ بعد';
    if (n === 1) return 'يوم واحد متتابع';
    if (n === 2) return 'يومان متتابعان';
    if (n <= 10) return fmt(n) + ' أيام متتابعة';
    return fmt(n) + ' يومًا متتابعًا';
}

export function lessonsLeftText(n: number): string {
    if (n <= 0) return 'أتممت مهمة اليوم';
    if (n === 1) return 'يتبقّى درس واحد لإتمام مهمة اليوم';
    if (n === 2) return 'يتبقّى درسان لإتمام مهمة اليوم';
    if (n <= 10) return 'يتبقّى ' + fmt(n) + ' دروس لإتمام مهمة اليوم';
    return 'يتبقّى ' + fmt(n) + ' درسًا لإتمام مهمة اليوم';
}

// Review card wording. Words and grammar points are counted apart, because
// calling a word "عنصر" reads like a spreadsheet.
export function wordNoun(n: number): string {
    if (n === 1) return 'كلمة واحدة';
    if (n === 2) return 'كلمتان';
    if (n <= 10) return fmt(n) + ' كلمات';
    return fmt(n) + ' كلمة';
}

function grammarNoun(n: number): string {
    if (n === 1) return 'قاعدة واحدة';
    if (n === 2) return 'قاعدتان';
    if (n <= 10) return fmt(n) + ' قواعد';
    return fmt(n) + ' قاعدة';
}

export function dueText(words: number, grammar: number): string {
    if (words <= 0 && grammar <= 0) return 'لا مراجعة اليوم';
    // Only the dual takes the plural verb; the 3-10 and 11+ forms take the
    // feminine singular, and the verb follows whatever came last.
    const verb = 'بانتظارك';
    if (words > 0 && grammar > 0) return wordNoun(words) + ' و' + grammarNoun(grammar) + ' ' + verb;
    if (words > 0) return wordNoun(words) + ' ' + verb;
    return grammarNoun(grammar) + ' ' + verb;
}

// Missed listening questions. The number, the noun and the pronoun have to
// agree for every count, not just the one that happens to be on screen.
export function missCardText(n: number): string {
    if (n === 1) return 'سؤال واحد أخطأت فيه، قبل أي حوار جديد.';
    if (n === 2) return 'سؤالان أخطأت فيهما، قبل أي حوار جديد.';
    if (n <= 10) return fmt(n) + ' أسئلة أخطأت فيها، قبل أي حوار جديد.';
    return fmt(n) + ' سؤالًا أخطأت فيه، قبل أي حوار جديد.';
}

export function missLeftText(n: number): string {
    if (n <= 0) return 'أتممت';
    if (n === 1) return 'يتبقّى سؤال واحد';
    if (n === 2) return 'يتبقّى سؤالان';
    if (n <= 10) return 'يتبقّى ' + fmt(n) + ' أسئلة';
    return 'يتبقّى ' + fmt(n) + ' سؤالًا';
}

// "6 of 8 correct answers": the noun after "من" follows the total, so it has
// to agree with the total, not with the score.
// A finished lesson whose score counts first attempts says so in words, and names the
// items that came back. Ahmed's rule, 28 December 2026: the lesson completes only when
// everything is right, so a number below the total is a first-try measure, not a fail -
// and it reads as a fail if it is printed alone beside a completion.
export function firstTryText(right: number, total: number): string {
    return fmt(right) + ' من ' + fmt(total) + ' صح من أول محاولة';
}

export function returnedText(items: string[]): string {
    if (!items.length) return '';
    const one = items.length === 1;
    return 'عاد إليك ' + (one ? 'سؤال واحد' : fmt(items.length) + ' أسئلة') + ' فأجبته صحيحًا: ' + items.join('، ');
}

export function answersText(right: number, asked: number): string {
    if (asked === 1) return 'إجابة صحيحة واحدة';
    if (asked === 2) return fmt(right) + ' من إجابتين صحيحتين';
    const noun = asked <= 10 ? fmt(asked) + ' إجابات' : fmt(asked) + ' إجابة';
    return fmt(right) + ' من ' + noun + ' صحيحة';
}

// A count and its noun have to agree for every count, not just the one that
// happens to be on screen: 1 and 2 have their own words, 3 to 10 take the
// plural, and 11 and above take the singular accusative.
//
// There used to be a third branch for 100 and above that returned the bare
// singular, so the dashboard read «أتممت ١٠٠ درس من ١٧٠» - the ending dropped
// exactly where the count got big enough to be worth reading. Classical Arabic
// does give 100 the genitive singular and 104 the plural again (the noun follows
// «أربعة»), but that needs the number parsed into its parts, a grammar engine
// behind every count in the interface and a new edge case at every boundary.
// One rule is correct for 11-99 and accepted modern usage above it, and it is
// what the app printed at 95 before the 100 branch existed. Decision of 30
// December 2026: one rule, no third form.
function counted(n: number, one: string, two: string, few: string, acc: string, accOne?: string, accTwo?: string): string {
    if (n === 1) return accOne || one;
    if (n === 2) return accTwo || two;
    if (n <= 10) return fmt(n) + ' ' + few;
    return fmt(n) + ' ' + acc;
}

export function lessonNoun(n: number): string {
    return counted(n, 'درس واحد', 'درسان', 'دروس', 'درسًا');
}

// In object position ("I finished one lesson") 1 and 2 take the accusative:
// درسًا واحدًا, درسين.
export function lessonNounAcc(n: number): string {
    return counted(n, 'درس واحد', 'درسان', 'دروس', 'درسًا', 'درسًا واحدًا', 'درسين');
}

export function questionNoun(n: number): string {
    return counted(n, 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالًا');
}

// When the number is already on screen beside the noun, only the noun is
// needed, and it still has to be the right form for the count.
export function pointUnit(n: number): string {
    if (n === 1) return 'نقطة';
    if (n === 2) return 'نقطتان';
    if (n <= 10) return 'نقاط';
    return 'نقطة';
}

// The tile is 12.5px wide text; a bracket or a second sense there is a few
// pixels of noise, so the tile carries one meaning and the word card, which
// has room, keeps the whole gloss.
export function glossPlain(s: string): string {
    return String(s || '')
        .replace(/\s*\([^)]*\)\s*/g, ' ')
        .split('/')[0]
        .replace(/\s{2,}/g, ' ')
        .trim();
}

// What is left in a unit whose lessons are all done. The header of a finished unit shows this
// line: without it the header read as a summary of a closed unit, and a learner who had just
// finished its five lessons had no way to know its review, its listens and its exam were still
// waiting. Arabic counts in four forms, and a wrong one reads as a machine talking.
export function stepsLeftText(n: number): string {
    if (n <= 0) return 'كل الخطوات تمّت';
    if (n === 1) return 'خطوة واحدة فاضلة';
    if (n === 2) return 'خطوتان فاضلتان';
    if (n <= 10) return fmt(n) + ' خطوات فاضلة';
    return fmt(n) + ' خطوة فاضلة';
}
