// Where a sitting starts, and what a saved position may claim.
//
// A unit exam is thirteen items or ten or forty. A saved position says where the learner stopped and what
// he had scored out of that paper. On 31 December a passed unit's exam resumed at «١٣ / ١٣» and the re-sit
// ended «١٤ من ١٣»: the last item's position was written on the click that also scored the paper, and the
// save's union put the record back after the scoring deleted it, so the next sitting carried a score from
// the one before.
//
// The rule here: a position may only be resumed when it could belong to this paper - a score no larger
// than the paper's own total, and a position inside it. Anything else is not a position, it is a stale
// record, and the sitting starts at item one with nothing scored. tests/exam_resit_test.py drives it.
export type Sitting = { i: number; score: number };

export function sittingStart(resume: Sitting | undefined | null, total: number): Sitting {
    if (!resume || !(total > 0)) return { i: 0, score: 0 };
    const i = Number(resume.i);
    const score = Number(resume.score);
    if (!Number.isFinite(i) || !Number.isFinite(score)) return { i: 0, score: 0 };
    if (i < 0 || i >= total) return { i: 0, score: 0 };
    // The position is the next item to ask, so no more items have been answered than that: a score larger
    // than the position was never scored in this paper. This is the bound that catches the walker's
    // record - twelve answered, thirteen scored - and it is tighter than "no larger than the total",
    // which would let that one through.
    if (score < 0 || score > i || score > total) return { i: 0, score: 0 };
    return { i: Math.floor(i), score: Math.floor(score) };
}
