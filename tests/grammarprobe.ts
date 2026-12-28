// Counts grammar rows and their item mix from the app's own loaded data, so a
// number about the course is measured on what the app ships, not on a text pass
// over the source. Production means the learner writes or says the target with
// no options and no tiles in front of them; everything else is recognition.
import { D } from '../src/data/indexAll';

const rows: any[] = (D.grammar || []) as any[];
const out: any = { total: rows.length, byLevel: {}, kinds: {} as any, answerShape: {} as any };
for (const g of rows) {
    const lv = g.level || 'A1';
    const b = out.byLevel[lv] = out.byLevel[lv] || { rows: 0, withProduction: 0, withFiveRecognition: 0, items: 0 };
    b.rows += 1;
    const ex = (g.exercises || []) as any[];
    b.items += ex.length;
    let production = 0, recognition = 0;
    for (const e of ex) {
        const k = String(e.kind || '?');
        out.kinds[k] = (out.kinds[k] || 0) + 1;
        const hasOptions = Array.isArray(e.options) && e.options.length > 0;
        const hasTiles = Array.isArray(e.tokens) && e.tokens.length > 0;
        if (k === 'answer') {
            const shape = (hasOptions ? 'options' : '') + (hasTiles ? '+tokens' : '') || 'bare';
            out.answerShape[shape] = (out.answerShape[shape] || 0) + 1;
        }
        // fix hands over the whole sentence; order hands over the tiles.
        if (!hasOptions && !hasTiles && (k === 'write' || k === 'type' || k === 'free' || k === 'answer' || k === 'say')) production += 1;
        else recognition += 1;
    }
    if (production > 0) b.withProduction += 1;
    b.productionItems = (b.productionItems || 0) + production;
    if (recognition >= 5) b.withFiveRecognition += 1;
}
console.log(JSON.stringify(out));
