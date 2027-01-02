#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every listening question's reason must be something its dialogue says.

A listening question is answered from the audio, and its reason quotes the line
that answers it. When a dialogue is rewritten and the questions are not, the
reason starts quoting a sentence nobody says, and the question can even lose its
true answer: B1U1 asked which test the second speaker passed while the second
speaker fails in that dialogue, and it sat in the app with every test green.

So the check is mechanical: take each question's quoted reason, normalise case
and punctuation, and require it inside its own dialogue. A quote carrying ...
is split there, and every fragment must appear in order.

Grouped by unit on failure, because a scattering of two is a typo and a block of
twenty is a pass of its own.

Run: python3 tests/listen_quote_test.py [--selftest]
"""
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LISTEN = os.path.join(ROOT, 'src/listening.ts')


def dialogues():
    out = os.path.join('/tmp', 'listen_quote_build')
    subprocess.run(['rm', '-rf', out], check=False)
    tsc = subprocess.run(
        ['npx', 'tsc', 'src/data/indexAll.ts', '--ignoreConfig', '--outDir', out,
         '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck', '--esModuleInterop'],
        cwd=ROOT, capture_output=True, text=True)
    if tsc.returncode != 0:
        print(tsc.stdout + tsc.stderr)
        raise SystemExit('FAIL: the data module does not compile')
    base = out + '/data' if os.path.exists(out + '/data/indexAll.js') else out
    node = ("const {D}=require(process.argv[1]+'/indexAll.js');"
            "const o={};for(const d of (D.dialogues||[])){o[d.id]=d.lines.map(l=>l.en);}"
            "console.log(JSON.stringify(o));")
    r = subprocess.run(['node', '-e', node, base], capture_output=True, text=True,
                       env={**os.environ, 'NODE_PATH': os.path.join(ROOT, 'node_modules')})
    if r.returncode != 0:
        print(r.stderr)
        raise SystemExit('FAIL: could not read the dialogues')
    return json.loads(r.stdout)


def units():
    """Dialogue id to unit, read from the map the app itself uses."""
    pm = open(os.path.join(ROOT, 'src/pathmap.ts'), encoding='utf-8').read()
    out = {}
    for m in re.finditer(r"(\w+): '(D\d+)'", pm):
        out[m.group(2)] = m.group(1)
    for m in re.finditer(r"(\w+): \[([^\]]*)\]", pm):
        for d in re.findall(r"'(D\d+)'", m.group(2)):
            out[d] = m.group(1)
    return out


def unesc(x):
    return x.replace('\\\\"', '"').replace('\\"', '"').replace('\\\\', '\\')


def objects(text):
    """Every brace-balanced object in a block, strings respected.

    The first parser matched a row with one regex that required options, then answer, then why,
    in that order and with no bracket inside the options. It read 602 of the file's 738 rows and
    the check reported the tree clean - the 136 it could not parse were not counted as unread,
    they were simply not there. Same fault as the one tests/listen_pronoun_test.py had, found the
    same week; this parser is structural so a row is a row whatever order its keys come in.
    """
    out, i, n = [], 0, len(text)
    while i < n:
        if text[i] == '{':
            depth, j, instr = 0, i, False
            while j < n:
                c = text[j]
                if instr:
                    if c == '\\':
                        j += 2
                        continue
                    if c == '"':
                        instr = False
                else:
                    if c == '"':
                        instr = True
                    elif c == '{':
                        depth += 1
                    elif c == '}':
                        depth -= 1
                        if depth == 0:
                            break
                j += 1
            out.append(text[i:j + 1])
            i = j + 1
        else:
            i += 1
    return out


def questions(path=LISTEN):
    src = open(path, encoding='utf-8').read()
    rows = []
    for did, body in re.findall(r'\n    (D\d+): \[\n(.*?)\n    \],', src, re.S):
        for o in objects(body):
            if not o.strip().startswith('{ q:'):
                continue
            q = re.search(r'\{ q: "((?:[^"\\]|\\.)*)"', o)
            w = re.search(r'why: "((?:[^"\\]|\\.)*)"', o)
            if q:
                rows.append((did, unesc(q.group(1)), unesc(w.group(1)) if w else ''))
    return rows


def norm(x):
    x = x.lower()
    x = re.sub(r'[^a-z0-9 ]+', ' ', x)
    return re.sub(r'\s+', ' ', x).strip()


def said(quote, text):
    """Is the quote in the dialogue? A quote with ... must appear in order."""
    if '...' in quote:
        pos = 0
        for part in re.split(r'\.\.\.+', quote):
            frag = norm(part)
            if not frag:
                continue
            k = text.find(frag, pos)
            if k < 0:
                return False
            pos = k + len(frag)
        return True
    return norm(quote) in text


def check(rows, dlg):
    """Return (faults, unread).

    A reason with no quoted string is not a fault this check can judge - it has nothing to
    compare - so it is returned as unread and counted out loud. Until 2 January 2027 it was
    reported as a fault, which made 136 rows look like wrong quotes when they were rows the
    check could not read at all; a fault count that mixes the two hides which is which.
    """
    bad = []
    unread = []
    for did, q, why in rows:
        if did not in dlg:
            bad.append((did, q, why, 'the dialogue is missing'))
            continue
        quotes = re.findall(r'"([^"]+)"', why)
        if not quotes:
            unread.append((did, q, why, 'the reason quotes nothing'))
            continue
        text = norm(' '.join(dlg[did]))
        if not any(said(x, text) for x in quotes):
            bad.append((did, q, why, 'not in the audio'))
    return bad, unread


SELFTEST = [
    # the three Ahmed read out on 14 Dec, all real faults at the time
    ('D69', 'What has the first speaker decided to do?', '"I have made a decision. I will take it again."'),
    ('D70', 'How many shops has the shopkeeper opened?', '"I have opened two small shops."'),
    ('D71', 'What has the second speaker won?', '"I have never won a prize, so this is the first time."'),
]


def main():
    dlg = dialogues()
    rows = questions()
    if '--selftest' in sys.argv:
        bad, _ = check([(d, q, w) for d, q, w in SELFTEST], dlg)
        if len(bad) != len(SELFTEST):
            print('SELFTEST FAILED: %d of %d planted faults were caught' % (len(bad), len(SELFTEST)))
            for b in bad:
                print('  caught', b)
            return 1
        print('selftest: all %d planted faults are caught by name' % len(SELFTEST))
        for b in bad:
            print('  %s: %s' % (b[0], b[1]))
    bad, unread = check(rows, dlg)
    u = units()
    print('listening questions %d over %d dialogues, reasons not in their own dialogue %d, unread %d'
          % (len(rows), len(set(d for d, _, _ in rows)), len(bad), len(unread)))
    if bad:
        by = {}
        for did, q, why, kind in bad:
            by.setdefault(u.get(did, 'no unit'), []).append((did, q, why, kind))
        for unit in sorted(by):
            print('%s: %d' % (unit, len(by[unit])))
            for did, q, why, kind in by[unit]:
                print('  %s %s (%s): %s' % (did, q, why, kind))
        print('FAIL: %d listening question(s) quote a sentence their dialogue does not say' % len(bad))
        return 1
    if unread:
        print('  unread by construction: %d reason(s) quote nothing, so there is no sentence to compare'
              % len(unread))
    print('PASS: every listening question quotes its own dialogue.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
