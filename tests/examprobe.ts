// A probe, not shipped: build each unit's exam exactly as the screen does and
// print its composition, so a level-wide check measures the real builder.
import { buildItems } from '../src/UnitExam';
import { D } from '../src/data';

const out: any[] = [];
const units = (D.units || []).filter((u: any) => String(u.id).indexOf('A2U') === 0);
for (const u of units) {
    const items = buildItems(u.id);
    const kinds: Record<string, number> = {};
    for (const it of items) kinds[it.kind] = (kinds[it.kind] || 0) + 1;
    out.push({ unit: u.id, total: items.length, kinds, items: items.map((i: any) => ({ kind: i.kind, options: i.options, answer: i.answer, prompt: i.prompt })) });
}
console.log(JSON.stringify(out));
