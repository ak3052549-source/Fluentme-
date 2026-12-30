#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Is the keyed answer anywhere in the clip, or only in the item's own head?

key_reveal_scan asks whether the quoted line supports the key. That is too narrow in one
direction and too wide in the other: a listening item's answer often sits in the line before
the quoted one, and the quote alone can share no word with the key while the item is sound.
C1U10's «What should the first paragraph be?» keyed «The cost.» is the other shape - the
dialogue never mentions cost at all, and the quoted line is about tone.

So this check reads the whole dialogue the item belongs to and asks one question: does any
line carry the key's own words? A key whose words appear nowhere in the clip is either
attached to the wrong dialogue or answering a different question. A key that appears is not
proven right - paraphrase is normal and this check cannot judge meaning - so it reports the
unmatched keys as candidates and says so.

Run: python3 scripts/key_grounded_scan.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
STOP = set('''the and that with from this have will not for was were has had you your they them
his her its but one who what when where does did are our about into out off over then than
there their been being all any can could would should may might must more most some such
only also just after before when while'''.split())


def stems(x):
    return {w[:5] for w in re.findall(r"[a-z]{3,}", (x or '').lower()) if w not in STOP}


def dialogues():
    out = {}
    for path in glob.glob(os.path.join(DATA, '*dialogues.ts')):
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        for d in arr:
            if d.get('id') and d.get('lines'):
                out[d['id']] = d['lines']
    return out


def items():
    """Every listening item with a question, a key and a reveal quote."""
    path = os.path.join(ROOT, 'src', 'listening.ts')
    text = io.open(path, encoding='utf-8').read()
    for m in re.finditer(r"\{ q: \"([^\"]+)\", options: \[(.*?)\], answer: (\d+), why: (\"[^\"]*\"|'[^']*') \}", text, re.S):
        q, opts, ans, why = m.group(1), m.group(2), int(m.group(3)), m.group(4)
        options = re.findall(r'"([^"]*)"|\'([^\']*)\'', opts)
        options = [a or b for a, b in options]
        if not options or ans >= len(options):
            continue
        yield 'listening.ts', q, options, ans, why.strip('"\'')
    for path in sorted(glob.glob(os.path.join(DATA, '*exam.ts'))):
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        for it in arr:
            if it.get('kind') == 'listen' and it.get('prompt') and it.get('options'):
                key = it.get('options')[it.get('answer', 0)] if isinstance(it.get('answer'), int) else None
                if key:
                    yield os.path.basename(path), it['prompt'], it['options'], it['answer'], it.get('why') or ''


def main():
    listing = '--list' in sys.argv
    dlg = dialogues()
    by_norm = {}
    for did, lines in dlg.items():
        by_norm[did] = ' '.join((l.get('en') or '') for l in lines)
    flagged = 0
    read = 0
    for where, q, options, ans, why in items():
        read += 1
        key = options[ans]
        quotes = re.findall(r'"([^"]{8,})"', why)
        # Which dialogue does this item belong to? The quoted line decides.
        did = None
        for d, text in by_norm.items():
            low = text.lower()
            if quotes and all(x.lower().strip(' .,') in low for x in quotes):
                did = d
                break
        if not did:
            continue
        body = by_norm[did]
        if stems(key) & stems(body):
            continue
        flagged += 1
        if listing:
            print('  %s: %s' % (where, q))
            print('      key «%s» shares no word with %s, which never says it' % (key, did))
            print('      reveal: %s' % why[:110])
    print('key_grounded_scan: %d item(s) read, %d with a key the clip never says. Paraphrase '
          'is normal, so a row here is a candidate: read it against the whole dialogue before '
          'calling it a fault.' % (read, flagged))
    return 1 if flagged else 0


if __name__ == '__main__':
    sys.exit(main())
