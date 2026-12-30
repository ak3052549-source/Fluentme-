// A probe, not shipped: every word-order exercise in the tree - the lesson builder's arrange
// items and the grammar bank's order items - with its chips and its accepted answer, so a scan can
// ask whether a chip could sit somewhere else and still be correct English.
import { D } from '../src/data/indexAll';
import { buildLessons, buildExercises } from '../src/Lesson';

type Item = { source: string; id: string; unit: string; tokens: string[]; answer: string[]; accept?: string[]; ar?: string };
const out: Item[] = [];

for (const lesson of (buildLessons() as any[])) {
    let exs: any[] = [];
    try { exs = buildExercises(lesson); } catch (e) { continue; }
    exs.forEach((ex: any, i: number) => {
        if (ex.kind !== 'arrange') return;
        out.push({ source: 'lesson', id: lesson.unitId + '/' + lesson.n + '#' + i, unit: lesson.unitId,
                   tokens: ex.tokens, answer: ex.answer, accept: ex.accept || [], ar: ex.prompt_ar || ex.askAr || '' });
    });
}

for (const g of (D.grammar || [])) {
    (g.exercises || []).forEach((ex: any, i: number) => {
        if (ex.kind !== 'order') return;
        out.push({ source: 'grammar', id: g.id + '#' + i, unit: g.unit || '', tokens: ex.tokens, answer: ex.answer, ar: ex.prompt_ar || '' });
    });
}

console.log(JSON.stringify({ items: out, vocab: ((D as any).vocab || []).map((w: any) => ({ en: w.en, pos: w.pos })) }));
