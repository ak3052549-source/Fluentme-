// A probe: exam grammar items that are a point's exercise copied whole by balanceGrammar.
import { D } from '../src/data/indexAll';
import { buildItems } from '../src/UnitExam';
const norm = (s: any) => String(s || '').toLowerCase().replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ').trim();
let copies = 0, total = 0;
const rows: string[] = [];
for (const u of ((D.units || []) as any[])) {
    const pts = ((D.grammar || []) as any[]).filter((g: any) => g.unit === u.id);
    const exs: any[] = [];
    for (const g of pts) for (const ex of (g.exercises || [])) exs.push({ gid: g.id, ex });
    for (const it of buildItems(u.id) as any[]) {
        if (it.kind !== 'grammar') continue;
        // Only items the builder chose a point for: an item with no pointId comes from a stored
        // exam file, and exam_reuse_test already compares those.
        if (!it.pointId) continue;
        total += 1;
        const opts = (it.options || []).map(norm).sort().join('|');
        const hit = exs.find(({ ex }) => Array.isArray(ex.options) && ex.options.map(norm).sort().join('|') === opts);
        if (hit) {
            copies += 1;
            const point = pts.find((g: any) => g.id === it.pointId) || { exercises: [] };
            const usable = (point.exercises || []).filter((e: any) => e.kind === 'choice' || e.kind === 'answer' || e.kind === 'say').length;
            rows.push(u.id + '#' + it.pointId + ' copies ' + hit.gid + ' exercise usable=' + usable);
        }
    }
}
console.log('grammar items in built exams: ' + total + ', verbatim copies of a practice exercise: ' + copies);
console.log(rows.join('\n'));
