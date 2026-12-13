import { D } from './data';

// One check per grammar point, so a grammar card can actually be answered in
// review instead of only read.

export type Drill = { q: string; options: string[]; answer: number; why: string };

export const GRAMMAR_DRILLS: Record<string, Drill> = {
    G1: {
        q: 'This book is for ___. (للمتكلّم)',
        options: ['me', 'I', 'my', 'mine'],
        answer: 0,
        why: 'بعد حرف الجر نستخدم ضمير المفعول: for me.',
    },
    G2: {
        q: 'My sister ___ very tired today.',
        options: ['is', 'are', 'has', 'be'],
        answer: 0,
        why: 'المفرد الغائب يأخذ is، ولا نحذف الفعل قبل الصفة.',
    },
    G3: {
        q: 'I eat ___ apple every morning.',
        options: ['a', 'an', 'the', 'بدون أداة'],
        answer: 1,
        why: 'apple تبدأ بحرف متحرك، فنستخدم an.',
    },
    G4: {
        q: '___ are my books. (قريبة وجمع)',
        options: ['This', 'That', 'These', 'Those'],
        answer: 2,
        why: 'الجمع القريب يأخذ These.',
    },
    G5: {
        q: 'She ___ a new phone.',
        options: ['have', 'has', 'have got', 'is have'],
        answer: 1,
        why: 'مع she نستخدم has.',
    },
    G6: {
        q: 'He ___ to work by bus every day.',
        options: ['go', 'goes', 'going', 'is go'],
        answer: 1,
        why: 'مضارع بسيط مع he: نضيف es للفعل go.',
    },
    G7: {
        q: 'Look! The baby ___ .',
        options: ['sleep', 'sleeps', 'is sleeping', 'slept'],
        answer: 2,
        why: 'حدث الآن: am/is/are + الفعل + ing.',
    },
    G8: {
        q: 'She ___ swim very well.',
        options: ['can', 'cans', 'can to', 'is can'],
        answer: 0,
        why: 'can لا تتغير مع الضمائر، وبعدها المصدر بدون to.',
    },
    G9: {
        q: 'The meeting is ___ Monday.',
        options: ['in', 'on', 'at', 'by'],
        answer: 1,
        why: 'on مع الأيام والتواريخ.',
    },
};

export function drillFor(grammarId: string): Drill | undefined {
    const kept = GRAMMAR_DRILLS[grammarId];
    if (kept) return kept;
    // Points written after the nine carry their own exercises; the first one is
    // the review drill, so a new point never opens an empty card.
    const g = ((D as any).grammar || []).find((x: any) => x.id === grammarId);
    const ex = g && (g.exercises || [])[0];
    if (!ex) return undefined;
    if (ex.kind === 'choice' || ex.kind === 'answer' || ex.kind === 'say') {
        return { q: ex.q || ex.prompt_ar || '', options: ex.options, answer: ex.answer, why: ex.why };
    }
    if (ex.kind === 'order') {
        return { q: 'رتّب الكلمات: ' + ex.tokens.join(' / '), options: [ex.answer, ex.tokens.join(' '), ex.tokens.slice().reverse().join(' '), ex.answer.replace('?', '.')], answer: 0, why: ex.why };
    }
    return { q: 'صحّح: ' + ex.wrong, options: [ex.accept[0], ex.wrong, ex.wrong.replace('were', 'was'), ex.accept[0].replace(' was ', ' were ')], answer: 0, why: ex.why };
}
