// Turning a grammar point's first exercise into a review drill, kept apart from
// the drills table so the rule can be tested on its own.
//
// The fault this exists for: a fix item (a sentence the learner corrects) was
// turned into multiple choice by swapping was/were blindly -
//   [accept[0], wrong, wrong.replace('were','was'), accept[0].replace(' was ',' were ')]
// - and on any sentence without those words the second option was a second copy
// of the wrong sentence and the fourth a second copy of the right one. Four
// options, two distinct, and the right answer on screen twice. It could not fire
// only because no grammar point currently starts with a fix item, which nothing
// holds in place.
//
// A drill is not built from a fix item at all: the card keeps the item's own
// type. An order item is turned into options only when that yields four distinct
// strings, so the card never shows a choice that is the same string twice.

export type Drill = { q: string; options: string[]; answer: number; why: string };

export function drillFromExercise(ex: any): Drill | undefined {
    if (!ex) return undefined;
    if (ex.kind === 'choice' || ex.kind === 'answer' || ex.kind === 'say') {
        const opts = Array.isArray(ex.options) ? ex.options : [];
        if (opts.length < 2) return undefined;
        // Two options that are the same string are one option, and the card would
        // be offering the right answer twice.
        if (opts.filter((o: string, i: number) => opts.indexOf(o) === i).length < opts.length) return undefined;
        return { q: ex.q || ex.prompt_ar || '', options: opts, answer: ex.answer, why: ex.why };
    }
    if (ex.kind === 'order') {
        const answer = String(ex.answer || '');
        const tokens = Array.isArray(ex.tokens) ? ex.tokens : [];
        if (!answer || tokens.length < 2) return undefined;
        const opts = [answer, tokens.join(' '), tokens.slice().reverse().join(' '), answer.replace('?', '.')];
        const distinct = opts.filter((o, i) => opts.indexOf(o) === i);
        if (distinct.length < 4) return undefined;
        return { q: 'رتّب الكلمات: ' + tokens.join(' / '), options: opts, answer: 0, why: ex.why };
    }
    // fix, listen, blank and anything new: the card shows the item as it is.
    return undefined;
}
