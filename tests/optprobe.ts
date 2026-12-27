// A probe, not shipped: dump the content the learner sees, as data, so an audit
// reads every option set, example and order exercise rather than a sample of
// screens. One JSON object on stdout.
import { D, VOCAB } from '../src/data/indexAll';
import { wordOptions } from '../src/Learn';
import { buildLessons, buildExercises } from '../src/Lesson';
import { buildItems } from '../src/UnitExam';
import { LISTEN_QUESTIONS, LISTEN_ROLES } from '../src/listening';
import { UNIT_DIALOGUE, UNIT_TEXTS } from '../src/pathmap';

type Set_ = { source: string; id: string; prompt: string; options: string[]; key: string; lang: string; level: string };

const out: Set_[] = [];
const langOf = (opts: string[]) => {
    const arabic = opts.filter((o) => /[\u0600-\u06FF]/.test(o)).length;
    return arabic === opts.length ? 'ar' : arabic === 0 ? 'en' : 'mixed';
};
const levelOfUnit = (u: string) => (/^A2U/.test(String(u)) ? 'A2' : /^B1U/.test(String(u)) ? 'B1' : 'A1');
const push = (source: string, id: string, prompt: string, options: any, answer: number, level: string) => {
    if (!Array.isArray(options) || options.length < 2) return;
    const key = typeof answer === 'number' ? options[answer] : '';
    out.push({ source, id, prompt, options: options.map(String), key: String(key || ''), lang: langOf(options.map(String)), level });
};

const vocab: any[] = (VOCAB as any[]).map((w) => ({ id: w.id, en: w.en, ar: w.ar, pos: w.pos, unit: w.unit, ex_en: w.ex_en, ex_ar: w.ex_ar, note_ar: w.note_ar, level: levelOfUnit(w.unit) }));
const levelOfWord = new Map<string, string>();
for (const w of vocab) levelOfWord.set(w.id, w.level);

for (const q of (D.quiz || [])) push('quiz', q.id, q.prompt, q.options, q.answer, /^A2/.test(String(q.ref)) ? 'A2' : 'A1');

for (const g of (D.grammar || [])) {
    (g.exercises || []).forEach((ex: any, i: number) => {
        if (ex.kind === 'choice' || ex.kind === 'answer' || ex.kind === 'say') {
            push('grammar', g.id + '#' + i, ex.kind === 'say' ? ex.prompt_ar : ex.q, ex.options, ex.answer, g.level || 'A1');
        }
    });
}

for (const id of Object.keys(LISTEN_QUESTIONS)) {
    (LISTEN_QUESTIONS as any)[id].forEach((q: any, i: number) => push('listen', id + '#' + i, q.q, q.options, q.answer, 'A1'));
}

for (const w of (VOCAB as any[])) {
    const o = wordOptions(w);
    push('review', w.id, w.en, o.list, o.answer, levelOfWord.get(w.id) || 'A1');
}

let lessonFails: string[] = [];
const orderSets: any[] = [];
for (const lesson of (buildLessons() as any[])) {
    let exs: any[] = [];
    try {
        exs = buildExercises(lesson);
    } catch (e) {
        lessonFails.push(lesson.unitId + '/' + lesson.n);
        continue;
    }
    exs.forEach((ex: any, i: number) => {
        if (ex.kind === 'mcq' || ex.kind === 'listen') {
            push('lesson', lesson.unitId + '/' + lesson.n + '#' + i, ex.askEn ? ex.word.en : ex.word.ar, ex.options, ex.answer, levelOfUnit(lesson.unitId));
        }
        if (ex.kind === 'arrange') {
            orderSets.push({ source: 'lesson', id: lesson.unitId + '/' + lesson.n + '#' + i, tokens: ex.tokens, answer: ex.answer, level: levelOfUnit(lesson.unitId) });
        }
    });
}

for (const u of (D.units || [])) {
    buildItems(u.id).forEach((it: any, i: number) => push('exam', u.id + '#' + i, it.prompt, it.options, it.answer, levelOfUnit(u.id)));
}

// every order exercise in the grammar bank, and the pattern bank's frames
const grammarOrder: any[] = [];
for (const g of (D.grammar || [])) {
    (g.exercises || []).forEach((ex: any, i: number) => {
        if (ex.kind === 'order') grammarOrder.push({ source: 'grammar', id: g.id + '#' + i, tokens: ex.tokens, answer: ex.answer, level: g.level || 'A1' });
    });
}

const patterns = (D.phrases || []).map((p: any) => ({ id: p.id, unit: p.unit, when_ar: p.when_ar, en: p.en, ar: p.ar, frame: p.frame }));
const dialogues = (D.dialogues || []).map((d: any) => ({ id: d.id, title_ar: d.title_ar, lines: (d.lines || []).map((l: any) => ({ who: l.who, en: l.en, ar: l.ar })) }));
const grammarPoints = (D.grammar || []).map((g: any) => ({ id: g.id, level: g.level, unit: g.unit, title_ar: g.title_ar, title_en: g.title_en, rule_ar: g.rule_ar, common_mistake_ar: g.common_mistake_ar, examples: g.examples || [], example: g.example }));

console.log(JSON.stringify({
    lessonFails,
    sets: out,
    orderSets: orderSets.concat(grammarOrder),
    vocab,
    patterns,
    dialogues,
    grammarPoints,
    quiz: (D.quiz || []),
    listenQuestions: LISTEN_QUESTIONS,
    listenRoles: LISTEN_ROLES,
    firstText: UNIT_DIALOGUE,
    unitTexts: UNIT_TEXTS,
}));
