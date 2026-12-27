// Export the assembled bank and the listings the app reads, not a re-creation
// of the unit roster in Python. Run from the repository root.
import vm from 'node:vm';
import { rolldown } from 'rolldown';

// indexAll, not index: since the banks load on demand (27 Dec) the app holds only the
// level it is reading, so a snapshot of ./index would be A1 alone. indexAll assembles
// every level through the app's own merge.
const bundle = await rolldown({ input: 'src/data/indexAll.ts', platform: 'node' });
try {
    const { output } = await bundle.generate({ format: 'cjs' });
    const chunk = output.find((o) => o.type === 'chunk');
    if (!chunk) throw new Error('The word bank produced no chunk');
    const exports = {};
    vm.runInNewContext(chunk.code, { exports });
    const { D, ALIAS } = exports;
    for (const key of ['units', 'vocab', 'topics']) {
        if (!Array.isArray(D[key]) || !D[key].length) {
            throw new Error(`The word bank has no ${key}`);
        }
    }
    process.stdout.write(JSON.stringify({ units: D.units, vocab: D.vocab, topics: D.topics, aliases: ALIAS }));
} finally {
    await bundle.close();
}
