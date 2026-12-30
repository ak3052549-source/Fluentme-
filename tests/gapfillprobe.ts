// A probe, not shipped: every gap-fill item in the tree, with its options and its key, so a scan
// can ask whether the keyed word can stand in the blank at all. One JSON object on stdout.
import { D, VOCAB } from '../src/data/indexAll';
import { buildItems } from '../src/UnitExam';

type Item = { source: string; id: string; unit: string; prompt: string; options: string[]; key: string; target?: string };
const out: Item[] = [];

const add = (source: string, id: string, unit: string, prompt: any, options: any, answer: any, target?: string) => {
    if (typeof prompt !== 'string' || prompt.indexOf('___') < 0) return;
    if (!Array.isArray(options) || options.length < 2) return;
    const key = typeof answer === 'number' ? options[answer] : options.indexOf(String(answer)) >= 0 ? String(answer) : '';
    out.push({ source, id, unit, prompt, options: options.map(String), key: String(key || ''), target });
};

for (const u of (D.units || [])) {
    buildItems(u.id).forEach((it: any, i: number) => add('exam', u.id + '#' + i, u.id, it.prompt, it.options, it.answer, it.target || it.word || it.pointId));
}

for (const g of (D.grammar || [])) {
    (g.exercises || []).forEach((ex: any, i: number) => {
        add('grammar', g.id + '#' + i, g.unit || '', ex.q || ex.prompt_ar || '', ex.options, ex.answer);
    });
}

for (const q of (D.quiz || [])) add('quiz', q.id, q.ref || '', q.prompt, q.options, q.answer);

console.log(JSON.stringify({
    items: out,
    vocab: (VOCAB as any[]).map((w) => ({ id: w.id, en: w.en, pos: w.pos, unit: w.unit })),
}));
