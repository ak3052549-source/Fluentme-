// The lesson counter, in one place, from one value.
//
// Ahmed's rule, 28 December 2026: a lesson completes only when every item has been
// answered correctly, and the ones he got wrong come back at the end. So a lesson
// walks a queue that grows, and the counter has to draw that queue - not the lesson's
// static size. The screen showed ٧ / ٦ while the queue was seven long and the lesson
// was six, because the position and the total were two expressions that happened to
// agree on the first pass and disagreed the moment an item came back. A display that
// measures one thing while the thing underneath measures another is the fault this
// module exists to make impossible.
//
// So both numbers come out of here, and a position past the end is a thrown error
// rather than a screen that prints it.

export interface LessonCounter {
    pos: number;
    len: number;
    pct: number;
}

export function lessonCounter(pos: number, len: number): LessonCounter {
    if (!Number.isFinite(pos) || !Number.isFinite(len)) {
        throw new Error('lessonCounter: non-numeric counter ' + pos + ' / ' + len);
    }
    if (len < 1) {
        throw new Error('lessonCounter: a lesson with no items has no counter');
    }
    if (pos < 1 || pos > len) {
        throw new Error('lessonCounter: position ' + pos + ' is outside the queue of ' + len);
    }
    return { pos, len, pct: Math.round((pos / len) * 100) };
}

// The summary's own arithmetic, checked rather than trusted.
//
// The completion card printed ٨ من ٨ صح من أول محاولة on a lesson where four items had come
// back to the learner: the score counted everything that was eventually right, while the
// label said first attempt. Ahmed's rule, 28 December 2026: the number must be what he knew
// on first sight, and the returned line names the rest. A first-attempt score higher than
// the lesson's size minus the items that came back is a contradiction, so it throws.
export interface LessonSummary {
    correct: number;
    total: number;
    returned: number;
}

export function lessonSummary(correct: number, total: number, returned: number): LessonSummary {
    if (![correct, total, returned].every((n) => Number.isFinite(n) && n >= 0)) {
        throw new Error('lessonSummary: non-numeric summary ' + [correct, total, returned].join('/'));
    }
    if (returned > total) {
        throw new Error('lessonSummary: ' + returned + ' returned items out of ' + total);
    }
    if (correct > total - returned) {
        throw new Error('lessonSummary: first-attempt score ' + correct + ' is more than ' + total
            + ' minus the ' + returned + ' item(s) that came back');
    }
    return { correct, total, returned };
}
