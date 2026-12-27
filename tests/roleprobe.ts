// The speaker label, asked of the function the three screens use.
import { roleLabel } from '../src/listening';

const cases: [string, string, string][] = [
    // Three speakers with all three letters named.
    ['D161', 'A', 'رئيس الجلسة'],
    ['D161', 'B', 'المحامي'],
    ['D161', 'C', 'الممثّل'],
    ['D99', 'A', 'الوسيط'],
    ['D99', 'B', 'كريم'],
    ['D99', 'C', 'هدى'],
    // A gap at b, c named: C must read its own name, not b's and not A's.
    ['D125', 'A', 'سلمى'],
    ['D125', 'C', 'المنظّم'],
    ['D128', 'C', 'المدير'],
    ['D122', 'C', 'المدير'],
    // b and c named, no A.
    ['D130', 'B', 'طارق'],
    ['D130', 'C', 'موظف البنك'],
    // Two speakers.
    ['D66', 'A', 'أنت'],
    ['D66', 'B', 'موظف الاستقبال في العيادة'],
    // Nobody named: the unnamed fallbacks, never a letter.
    ['D9999', 'A', 'أنت'],
    ['D9999', 'B', 'الشخص الآخر'],
    ['D9999', 'C', 'الشخص الآخر'],
];

const out = cases.map(([d, w, exp]) => ({ d, w, exp, got: roleLabel(d, w) }));
console.log(JSON.stringify(out));
