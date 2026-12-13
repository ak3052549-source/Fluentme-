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
