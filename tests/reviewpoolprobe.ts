// A probe, not shipped: how many items each unit's review actually holds, and where they come from,
// averaged over many draws because pickPoints shuffles. Also names what a short row is short of.
import { D } from '../src/data/indexAll';
import { buildItems } from '../src/GrammarReturn';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const levelOf = (uid: string) => String((((D.units || []) as any[]).find((u: any) => u.id === uid) || {}).level || 'A1');
const RUNS = 300;
const rows: string[] = [];
for (const u of ((D.units || []) as any[])) {
    const mine = LEVELS.indexOf(levelOf(u.id));
    let far = 0, items = 0, one = 0, two = 0, three = 0;
    for (let r = 0; r < RUNS; r += 1) {
        const its = buildItems(u.id) as any[];
        items += its.length;
        if (its.length <= 1) one += 1; else if (its.length === 2) two += 1; else three += 1;
        for (const it of its) if (mine - LEVELS.indexOf(levelOf(it.pointUnit)) >= 2) far += 1;
    }
    rows.push([u.id, levelOf(u.id), (items / RUNS).toFixed(2), (items ? far / items : 0).toFixed(3),
               (one / RUNS).toFixed(2), (two / RUNS).toFixed(2), (three / RUNS).toFixed(2)].join('\t'));
}
// What a one-item unit is short of: how many earlier points have a usable exercise at all.
const usable = (g: any) => ((g.exercises || []) as any[]).filter((e: any) => (e.kind === 'choice' || e.kind === 'answer') && e.options && e.options.length >= 3).length + (((g.quiz_ids || []) as string[]).length);
const short: string[] = [];
for (const u of ((D.units || []) as any[])) {
    const ids = ((D.units || []) as any[]).map((x: any) => x.id);
    const at = ids.indexOf(u.id);
    const before = ((D.grammar || []) as any[]).filter((g: any) => g.unit && ids.slice(0, at).indexOf(g.unit) >= 0);
    const withQ = before.filter((g: any) => usable(g) > 0);
    if (withQ.length < 3) short.push(u.id + ' points_before=' + before.length + ' usable=' + withQ.length);
}
console.log('unit\tlevel\titems\tfar\tp1\tp2\tp3');
console.log(rows.join('\n'));
console.log('SHORT');
console.log(short.join('\n'));
