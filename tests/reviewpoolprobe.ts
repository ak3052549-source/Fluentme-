// A probe, not shipped: where each unit's review actually draws from, averaged over many draws,
// because pickPoints shuffles and one run says nothing about the distribution.
import { D } from '../src/data/indexAll';
import { buildItems } from '../src/GrammarReturn';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const levelOf = (uid: string) => String((((D.units || []) as any[]).find((u: any) => u.id === uid) || {}).level || 'A1');
const RUNS = 300;
const rows: string[] = [];
for (const u of ((D.units || []) as any[])) {
    const mine = LEVELS.indexOf(levelOf(u.id));
    let far = 0, items = 0, empty = 0;
    for (let r = 0; r < RUNS; r += 1) {
        const its = buildItems(u.id);
        if (!its.length) { empty += 1; continue; }
        for (const it of its as any[]) {
            items += 1;
            if (mine - LEVELS.indexOf(levelOf(it.pointUnit)) >= 2) far += 1;
        }
    }
    rows.push([u.id, levelOf(u.id), (items / RUNS).toFixed(2), (items ? far / items : 0).toFixed(3), (empty / RUNS).toFixed(2)].join('\t'));
}
console.log('unit\tlevel\titems_per_review\tfar_share\tempty_share');
console.log(rows.join('\n'));
