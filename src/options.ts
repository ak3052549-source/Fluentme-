// The four options of a vocabulary item, in one place so a check can ask the same question the screen
// asks. It was a closure inside buildExercises, which meant the only way to test what an item offers was
// to render the screen.
import { WORDS, sameShape } from './types';
import { glossPlain } from './ar';
import { sameGloss, sameEnglish } from './meaning';
import { distractorAllowed } from './nearSynonyms';
import { shuffle } from './shuffle';

export function buildOptions(pool: any[], w: any, askEn: boolean, seed: number): string[] {
    const right = askEn ? glossPlain(w.ar) : w.en;
    // Same shape first: three verbs and one noun beside each other lets a learner answer by grammar
    // shape without knowing the word.
    const others = shuffle(sameShape(pool, w, 8, WORDS), seed + String(w.id).length)
        .filter((x: any) => (askEn ? glossPlain(x.ar) : x.en) !== right)
        // A distractor that means the same as the answer marks a right answer wrong, whichever side of
        // the language it sits on.
        .filter((x: any) => (askEn ? !sameGloss(glossPlain(x.ar), right) : !sameEnglish(x.en, right)))
        // Two different glosses can still mean one thing: «deadly» is قاتل and «lethal» is فتّاك. The
        // hand list and the WordNet pairs are both consulted here.
        .filter((x: any) => distractorAllowed(w.en, x.en));
    const list = [right];
    for (let k = 0; k < others.length && list.length < 4; k++) {
        const v = askEn ? glossPlain(others[k].ar) : others[k].en;
        if (list.indexOf(v) < 0) list.push(v);
    }
    return shuffle(list, seed + list.length);
}

