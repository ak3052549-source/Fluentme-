import { D } from '../src/data/indexAll';
import { UNIT_TEXTS } from '../src/pathmap';
const out: any[] = [];
for (const u of (D.units || []) as any[]) {
    if ((u.level || 'A1') !== 'A1') continue;
    const texts = ((UNIT_TEXTS as any)[u.id] || []) as string[];
    const rows = texts.map((id) => {
        const d = ((D.dialogues || []) as any[]).find((x) => x.id === id);
        return [id, d ? d.title_ar : '(missing)'];
    });
    out.push({ unit: u.id, topic: u.title_ar, listens: rows });
}
console.log(JSON.stringify(out));
