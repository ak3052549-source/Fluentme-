#!/usr/bin/env python3
"""Every data file's array must be readable by the one reader, in whatever shape it is declared.

The reader exists because a check that assumes a declaration shape is blind to the files that do not
use it, and says nothing while being blind. This proves the reader against both shapes explicitly
and then reads every bank in the tree, so a file it cannot read fails here by name rather than
disappearing from whichever check needed it.
"""
import glob, io, os, re, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from data_reader import read_array, Unreadable  # noqa: E402

DATA = os.path.join(ROOT, 'src', 'data')
# Files that are TypeScript code rather than JSON-shaped data: unquoted keys, spreads, function
# calls. They are named here rather than skipped quietly, so adding a sixth is a decision.
CODE = {'drill.ts', 'index.ts', 'placementItems.ts', 'placementReading.ts', 'returning.ts',
        # The five level modules are import tables, not data banks: they hold the same
        # arrays index.ts used to import directly (split 27 Dec), so they are code by
        # the same test this list already applies to index.ts.
        'levelA2.ts', 'levelB1.ts', 'levelB2.ts', 'levelC1.ts', 'levelC2.ts',
        # And since the banks load on demand, a level is three files: the import table
        # (levelA2), the unit list (unitsA2) and the all-levels assembly a check reads
        # (indexAll). Named one by one, so a new unit file cannot be skipped by pattern.
        'unitsA2.ts', 'unitsB1.ts', 'unitsB2.ts', 'unitsC1.ts', 'unitsC2.ts', 'indexAll.ts'}


def main():
    # The two shapes that broke pron_note_test, proved on real files rather than assumed.
    shapes = {
        'plain': 'export const X = [\n    {"a": 1},\n    {"a": 2}\n];\n',
        'annotated': 'export const X: any[] = [\n    {"a": 1},\n    {"a": 2}\n];\n',
        'annotated, spaces': 'export const X : any[] = [\n    {"a": 1}\n];\n',
        'one line': 'export const X = [{"a": 1}];\n',
    }
    for label, body in shapes.items():
        p = os.path.join(tempfile.mkdtemp(), 'x.ts')
        io.open(p, 'w', encoding='utf-8').write(body)
        got = read_array(p)
        if not got or got[0].get('a') != 1:
            print('data_reader_test: FAILED the reader missed the %s shape' % label)
            sys.exit(1)
    bad = os.path.join(tempfile.mkdtemp(), 'y.ts')
    io.open(bad, 'w', encoding='utf-8').write('export const X = "not an array";\n')
    try:
        read_array(bad)
        print('data_reader_test: FAILED a file with no array read as an empty one')
        sys.exit(1)
    except Unreadable:
        pass

    banks, annotated, empty, failed, emptied = 0, 0, [], [], []
    for p in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        if os.path.basename(p) in CODE:
            continue
        s = io.open(p, encoding='utf-8').read()
        m = re.search(r'export const [A-Za-z0-9_]+\s*(:\s*[^=]+)?\s*=', s)
        if not m:
            continue
        banks += 1
        if m.group(1):
            annotated += 1
        try:
            arr = read_array(p)
        except Unreadable as e:
            failed.append(str(e))
            continue
        if not arr:
            # A grammar file with no points is a legitimate shape since the moves began: a unit
            # whose points all went to another level keeps its file and its export, empty. Any
            # other empty array is still a fault, because it means a bank went missing.
            if os.path.basename(p).endswith('grammar.ts'):
                emptied.append(os.path.basename(p))
            else:
                empty.append(os.path.basename(p))
    if failed or empty:
        for f in failed[:10]:
            print('data_reader_test: %s' % f)
        for f in empty[:10]:
            print('data_reader_test: %s exports an empty array' % f)
        print('data_reader_test: FAILED %d unreadable, %d empty, of %d files' % (len(failed), len(empty), banks))
        sys.exit(1)
    print('data_reader_test: ok, %d data files read (%d declared with a type annotation, %d without), '
          '%d grammar file(s) hold no points' % (banks, annotated, banks - annotated, len(emptied)))


if __name__ == '__main__':
    main()
