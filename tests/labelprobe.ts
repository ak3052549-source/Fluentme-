// The line above an exam item, asked of the function the screen uses.
import { examKicker } from '../src/UnitExam';
import * as fs from 'fs';
import * as path from 'path';

const dir = path.join(process.cwd(), 'src', 'data');
const files = fs.readdirSync(dir).filter((f) => /exam\.ts$/.test(f)).sort();
const out: any[] = [];
for (const f of files) {
    const src = fs.readFileSync(path.join(dir, f), 'utf-8');
    const i = src.indexOf('[');
    let items: any[] = [];
    try { items = JSON.parse(src.slice(i, src.lastIndexOf(']') + 1)); } catch (e) { continue; }
    if (!Array.isArray(items)) continue;
    items.forEach((it, n) => {
        if (!it || typeof it !== 'object') return;
        out.push({ file: f, n: n + 1, kind: it.kind, kicker: examKicker(it) });
    });
}
// And the cases the rule turns on, asked directly.
const cases = [
    { kind: 'word', prompt: 'I ___ in a bank.' },
    { kind: 'word', prompt: 'Which word means hello?', asked: true },
    { kind: 'grammar', prompt: 'Which question is correct?' },
    { kind: 'grammar', prompt: 'She ___ a teacher.' },
    { kind: 'pattern', prompt: 'Which sentence is right?', patternId: 'x' },
    { kind: 'pattern', prompt: 'What do you say?' },
    { kind: 'listen', prompt: 'Where is Marco from?' },
].map((c) => ({ case: c, kicker: examKicker(c) }));
console.log(JSON.stringify({ items: out, cases }));
