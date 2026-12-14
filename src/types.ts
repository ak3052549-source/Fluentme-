// Typed view of the generated content bank. D is untyped JSON, so these give
// the screens a real shape to read.
import { D, ALIAS } from './data';

export type Word = {
    id: string;
    unit: string;
    en: string;
    ar: string;
    pos?: string;
    ex_en?: string;
    ex_ar?: string;
    // A second name for the word in the scene where the learner meets it, shown
    // as a note on the card rather than as another meaning on the tile. The
    // dictionary reads en and ar only, so a note never becomes a headword.
    note_ar?: string;
    src?: string;
    // Optional picture for the word: a path inside the project or an absolute
    // URL. Nothing fills these in yet; they exist so a word can carry a
    // picture later without reshaping the data or the screens that read it.
    img?: string;
    img_alt?: string;
    // A question the word brings with it, used instead of the automatic
    // "choose the meaning" item. For differences a bare prompt cannot ask
    // fairly, such as the subject against the topic: the frame does the work.
    ask?: { prompt: string; options: string[]; answer: number; why?: string };
};

export const WORDS: Word[] = (D.vocab || []) as Word[];

export function wordById(id: string): Word | null {
    const direct = WORDS.find((w) => w.id === id);
    if (direct) return direct;
    // A headword appears once in the bank. When a unit lists a word an earlier
    // unit already carries, the repeat is dropped at assembly and its id is
    // pointed at the entry that survived. A lookup that does not follow that
    // pointer loses the row: the unit says forty-four words and the learner
    // counts fewer, with no error anywhere.
    const target = ALIAS[id];
    if (!target) return null;
    return WORDS.find((w) => w.id === target) || null;
}

// A learner who knows nothing should not be able to pick the answer by its
// shape. Distractors come from the same part of speech as the answer first, and
// only fall back to other words when the pool is too small.
// A gloss of "مقاس كبير" is a noun plus an adjective, and a bare "جوارب" is one
// word. Two of one and two of the other makes the odd one out a shape rather
// than a meaning, so a learner can eliminate the answer without knowing it.
// Distractors of the same part of speech are ranked by how close their gloss is
// in word count, so a bare noun takes bare nouns first.
function glossShape(ar: string): number {
    return (ar || '').trim().split(/\s+/).filter(Boolean).length;
}

export function sameShape(pool: Word[], w: Word, n: number, met?: Word[]): Word[] {
    const same = pool.filter((x) => x.id !== w.id && x.pos === w.pos);
    // A unit of 44 words may hold only one word of a part of speech, and then
    // the unit pool cannot supply a same-shape distractor. Words the learner has
    // already met can, but never a word from a later unit: a wrong option he has
    // never seen is a first impression we would be spoiling.
    const outside = (met || []).filter((x) => x.id !== w.id && x.pos === w.pos && !same.some((y) => y.id === x.id));
    const rest = pool.filter((x) => x.id !== w.id && x.pos !== w.pos);
    const target = glossShape(w.ar);
    const byShape = (xs: Word[]) =>
        xs.slice().sort((a, b) => Math.abs(glossShape(a.ar) - target) - Math.abs(glossShape(b.ar) - target));
    // The third distractor may leave the part of speech only when there is no
    // earlier unit to take it from, which is U1 and only U1. Anywhere else an
    // off-shape option hands the answer to a learner who knows no words, and a
    // rule that bends once becomes the norm.
    const hasEarlierUnit = (met || []).some((x) => x.unit !== w.unit);
    const tail = hasEarlierUnit ? [] : byShape(rest);
    return byShape(same).concat(byShape(outside), tail).slice(0, n);
}

// The words a learner has met by the time he reaches this unit: this unit and
// every unit before it in the path.
export function metBefore(unitId: string): Word[] {
    const units: any[] = (D.units || []) as any[];
    const at = units.findIndex((u) => u.id === unitId);
    const allowed = new Set<string>(units.slice(0, at + 1).map((u) => u.id));
    return WORDS.filter((w: any) => allowed.has(w.unit));
}
