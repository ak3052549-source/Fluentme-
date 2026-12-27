// Builds each level's exam once and reports its shape, so a check can assert the
// paper a learner would actually sit: 40 items, 15/10/5/10 across the sections,
// and enough listening items with a clip to be heard.
import { D } from '../src/data/indexAll';
import { buildLevelItems } from '../src/LevelExam';
import { DLG_AUDIO } from '../src/listenAudio';

const out: any = {};
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
    const items = buildLevelItems(lv);
    const units = ((D.units || []) as any[]).filter((u) => (u.level || 'A1') === lv).map((u) => u.id);
    const seen = new Set(items.map((it: any) => it.unit));
    const missing = units.filter((u) => !seen.has(u));
    const by: any = { word: 0, grammar: 0, pattern: 0, listen: 0 };
    items.forEach((it) => { by[it.kind] = (by[it.kind] || 0) + 1; });
    out[lv] = { total: items.length, by, units: units.length, missing,
                pointIds: items.filter((it: any) => it.kind === 'grammar').map((it: any) => it.pointId).filter(Boolean),
                withAudio: items.filter((it) => !!it.audioId).length,
           withoutClip: items.filter((it) => it.kind === 'listen' && (!it.audioId || !DLG_AUDIO[it.audioId])).length };
}
console.log(JSON.stringify(out));
