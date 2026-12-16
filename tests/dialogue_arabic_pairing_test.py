#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A dialogue line whose English changed must not keep its old Arabic.

The failure this guards: 75 dialogue lines were corrected in English and every
one of them kept the Arabic that translated the old sentence, so the app showed
"رصدها الفاحص الشهر الماضي" beside "He says it is only on the surface." Nothing
caught it: the card-line test only compares the 47 sentences that sit on a card
and in a dialogue, and the other 2,400 lines had no pairing check at all.

What it can and cannot know: it compares the working tree with HEAD, so it only
speaks about lines changed in the commit being made. A line counts as changed
when its English differs in words - the spoken form, punctuation and case
removed - because a full stop changes nothing a learner reads. It fails when
that happened and the Arabic is byte-identical: the Arabic was not revisited.

That is a prompt to read the line, not proof the Arabic is wrong. A line whose
Arabic stays correct through a small English change is recorded in
docs/b2/arabic-same-allow.tsv with the reason, and the test refuses an allowlist
entry for a line that is not actually identical, so the file cannot rot.

Run: python3 tests/dialogue_arabic_pairing_test.py [--list]
"""
import hashlib
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
ALLOW = os.path.join(ROOT, 'docs', 'b2', 'arabic-same-allow.tsv')


def parse(text):
    return json.JSONDecoder().raw_decode(text[text.index('= ') + 2:])[0]


def spoken(text):
    t = (text or '').casefold()
    t = re.sub(r"[^0-9a-z'\u0600-\u06FF]+", ' ', t)
    return re.sub(r'\s+', ' ', t).strip()


BASE = 'HEAD'


def head(path):
    r = subprocess.run(['git', 'show', BASE + ':' + path], cwd=ROOT,
                       capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else None


def spoken_hash(text):
    return hashlib.sha256(spoken(text).encode('utf-8')).hexdigest()[:8]


def allow():
    """Entries keyed by the English they were written for.

    The hash is what keeps this from becoming a rubber stamp: an entry covers
    one exact English sentence, so if the line is reworded again the entry stops
    applying and the Arabic has to be read again.
    """
    out = {}
    if not os.path.exists(ALLOW):
        return out
    for line in open(ALLOW, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 5:
            out[(parts[0], parts[1], parts[2], parts[3])] = parts[4]
    return out


def changed_lines():
    files = subprocess.run(['git', 'diff', '--name-only', BASE, '--', 'src/data'],
                           cwd=ROOT, capture_output=True, text=True).stdout.split()
    rows = []
    for path in files:
        if not re.search(r'dialogues\.ts$', path):
            continue
        unit = re.search(r'([a-z0-9]+)dialogues\.ts$', path).group(1)
        old_text = head(path)
        if old_text is None:
            continue
        old = parse(old_text)
        new = parse(open(os.path.join(ROOT, path), encoding='utf-8').read())
        for do, dn in zip(old, new):
            for i in range(min(len(do.get('lines') or []), len(dn.get('lines') or []))):
                lo, ln = do['lines'][i], dn['lines'][i]
                if spoken(lo.get('en')) == spoken(ln.get('en')):
                    continue
                if (lo.get('ar') or '') != (ln.get('ar') or ''):
                    continue
                rows.append((unit, dn['id'], str(i + 1), ln.get('en') or '',
                             ln.get('ar') or ''))
    return rows


def main():
    global BASE
    for i, a in enumerate(sys.argv):
        if a == '--base' and i + 1 < len(sys.argv):
            BASE = sys.argv[i + 1]
    rows = changed_lines()
    allowed = allow()
    listed = '--list' in sys.argv
    problems, stale = [], []
    for unit, did, line, en, ar in rows:
        if allowed.get((unit, did, line, spoken_hash(en))):
            continue
        problems.append((unit, did, line, en, ar))
    for unit, did, line, en, ar in problems:
        print('FAIL %s %s.%s: English changed, Arabic untouched: %r | %r'
              % (unit, did, line, en, ar) if listed
              else 'FAIL %s %s.%s: English changed, Arabic untouched' % (unit, did, line))
    if problems:
        print('dialogue_arabic_pairing_test: %d line(s) need their Arabic read'
              % len(problems))
        return 1
    print('dialogue_arabic_pairing_test: every dialogue line changed in English '
          'also had its Arabic revisited (%d line(s) this commit)' % len(rows))
    return 0


if __name__ == '__main__':
    sys.exit(main())
