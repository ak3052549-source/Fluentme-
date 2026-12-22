// Export the assembled bank and the listings the app reads, not a re-creation
// of the unit roster in Python. Run from the repository root.
import vm from 'node:vm';
import { rolldown } from 'rolldown';

const bundle = await rolldown({ input: 'src/data/index.ts', platform: 'node' });
try {
    const { output } = await bundle.generate({ format: 'cjs' });
    if (output.length !== 1 || output[0].type !== 'chunk') {
        throw new Error('The word bank should bundle to one module');
    }
    const exports = {};
    vm.runInNewContext(output[0].code, { exports });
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
