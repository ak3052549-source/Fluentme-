// A probe, not shipped: what each unit PRESENTS, and what its exam ASKS. One JSON object on
// stdout, per unit, so a scan can join them without guessing from an item's tag.
import { D, VOCAB } from '../src/data/indexAll';
import { buildItems } from '../src/UnitExam';
import { UNIT_DIALOGUE, UNIT_TEXTS } from '../src/pathmap';

const dlgLines = (id: string): string[] => {
    const d: any = ((D.dialogues || []) as any[]).find((x: any) => x.id === id);
    return d ? (d.lines || []).map((l: any) => String(l.en || '')) : [];
};

const units = ((D.units || []) as any[]).map((u: any) => {
    const texts = UNIT_TEXTS[u.id] || (UNIT_DIALOGUE[u.id] ? [UNIT_DIALOGUE[u.id]] : []);
    const grammar = ((D.grammar || []) as any[]).filter((g: any) => g.unit === u.id).map((g: any) => ({
        id: g.id, title_en: g.title_en || '', title_ar: g.title_ar || '',
        rule_ar: g.rule_ar || '', examples: (g.examples || []).map((e: any) => String(e.en || e)),
    }));
    const phrases = ((D.phrases || []) as any[]).filter((p: any) => p.unit === u.id).map((p: any) => ({
        id: p.id, en: p.en, when_ar: p.when_ar, frame: p.frame || '',
    }));
    const words = ((VOCAB as any[]) || []).filter((w: any) => w.unit === u.id).map((w: any) => ({
        id: w.id, en: w.en, ex_en: w.ex_en || '',
    }));
    const lines: string[] = [];
    texts.forEach((t: string) => dlgLines(t).forEach((l) => lines.push(l)));
    const items = buildItems(u.id).map((it: any) => ({
        kind: it.kind, prompt: it.prompt, options: it.options || [],
        key: (it.options || [])[it.answer] || '', pointId: it.pointId || '', audioId: it.audioId || '',
    }));
    return { id: u.id, level: u.level || 'A1', texts, grammar, phrases, words, lines, items };
});

console.log(JSON.stringify({ units }));
