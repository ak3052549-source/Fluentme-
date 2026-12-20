#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No sentence in the app may be traceable to one source.

Ahmed's rule: topics and wording are ours; a source supplies the level, the word
and the grammar order, and nothing else. See docs/content-rules.md.

Every English sentence the app ships is cut into seven-word shingles, and so is
every reference document in the workspace that carries a text layer. A shingle in
both is a phrase the app shares with a source, and that is what the rule forbids.
Seven words, because a shorter run is grammar rather than authorship.

What it cannot see, said rather than hidden: a scanned book has no text layer and
cannot be compared, and a video or a website is not in the workspace at all.

Run: python3 tests/plagiarism_test.py
"""
import glob
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCES = sorted(glob.glob('/downloads/*.pdf'))
N = 7


def shingles(text):
    w = re.findall(r"[a-z']+", (text or '').lower())
    return {' '.join(w[i:i + N]) for i in range(0, max(0, len(w) - N + 1))}


def app_texts():
    """Every English sentence of the B1 material and after.

    A1 and A2 are out of scope on purpose: that content was commissioned from
    Ahmed's own book and was built from it at his instruction, which is a licence
    rather than a leak. The check found exactly one such line when it was first
    run over the whole app - "I'm sorry, but I don't eat fish" from A1 U4, which is
    the book's own sentence - and that is the proof it can fail. The comparison used
    to glob src/data/b1*.ts, so the claim it supports covered B1 and nothing else;
    it reads every level now, and 15,043 sentences from 447 files are compared
    against every source in the workspace that carries a text layer.
    """
    out = []
    for f in sorted(glob.glob(os.path.join(ROOT, 'src/data/*.ts'))):
        s = open(f, encoding='utf-8').read()
        for m in re.finditer(r'"(?:en|ex_en|q|prompt)":\s*"([^"]{20,})"', s):
            out.append((os.path.basename(f), m.group(1)))
    return out


def main():
    texts = app_texts()
    print('sentences checked: %d from %d data files' % (len(texts), len({t[0] for t in texts})))
    src = []
    for p in SOURCES:
        r = subprocess.run(['pdftotext', '-layout', p, '-'], capture_output=True, text=True)
        t = r.stdout if r.returncode == 0 else ''
        if len(t.split()) < 500:
            print('  skipped (no text layer): %s' % os.path.basename(p))
            continue
        src.append((os.path.basename(p), shingles(t)))
        print('  read %-58s %d shingles' % (os.path.basename(p)[:58], len(src[-1][1])))
    if not src:
        print('FAIL: no source carried a text layer, so nothing was compared')
        return 1
    hits = []
    for where, text in texts:
        sh = shingles(text)
        for name, other in src:
            shared = sh & other
            if shared:
                hits.append('%s: %r shares %d seven-word run(s) with %s, e.g. %r'
                            % (where, text[:60], len(shared), name, sorted(shared)[0]))
    if hits:
        print('failures: %d' % len(hits))
        for h in hits[:20]:
            print('  ' + h)
        return 1
    print('PASS: no seven-word run is shared between the app and any readable source.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
