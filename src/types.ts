// Typed view of the generated content bank. D is untyped JSON, so these give
// the screens a real shape to read.
import { D } from './data';

export type Word = {
    id: string;
    unit: string;
    en: string;
    ar: string;
    pos?: string;
    ex_en?: string;
    ex_ar?: string;
    src?: string;
    // Optional picture for the word: a path inside the project or an absolute
    // URL. Nothing fills these in yet; they exist so a word can carry a
    // picture later without reshaping the data or the screens that read it.
    img?: string;
    img_alt?: string;
};

export const WORDS: Word[] = (D.vocab || []) as Word[];

export function wordById(id: string): Word | null {
    return WORDS.find((w) => w.id === id) || null;
}

// A learner who knows nothing should not be able to pick the answer by its
// shape. Distractors come from the same part of speech as the answer first, and
// only fall back to other words when the pool is too small.
export function sameShape(pool: Word[], w: Word, n: number, fallback?: Word[]): Word[] {
    const same = pool.filter((x) => x.id !== w.id && x.pos === w.pos);
    // A unit of 44 words may hold only one word of a part of speech, and then
    // the unit pool cannot supply a same-shape distractor. The whole bank can.
    const outside = (fallback || []).filter((x) => x.id !== w.id && x.pos === w.pos && !same.some((y) => y.id === x.id));
    const rest = pool.filter((x) => x.id !== w.id && x.pos !== w.pos);
    return same.concat(outside, rest).slice(0, n);
}
