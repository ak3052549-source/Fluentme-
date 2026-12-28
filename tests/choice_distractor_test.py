#!/usr/bin/env python3
"""A "which sentence is correct?" item must have one correct option, not three.

The fault this exists for: unit 8's row on future forms offered
"We present the plan on Thursday, and the room is booked." against a key in the
present continuous. Present simple for a scheduled event is correct English, so
the learner had three defensible sentences and had to guess which one the writer
meant. Being right was not enough to score. Ahmed found the same shape on 14
December in nineteen questions; it was closed for listening items and stayed
open here.

Two tiers:
- hard: two options that are the same string once case, punctuation and spacing
  are ignored. That is provable from the data and fails the run.
- form-difference list: items whose options are all sentences and whose
  distractors differ from the key only in verb form. Whether a form is wrong
  depends on what the row teaches, which a script cannot read, so these are
  printed with their row id for a read and do not fail. This is the tier the
  unit 8 item sat in, and the read is short.

Run: python3 tests/choice_distractor_test.py
"""
import glob
import re
import sys
from collections import Counter

# Auxiliaries and particles only. A content word here would make any two
# sentences that swap a noun look like a form difference, which is how the first
# version of this file reported 655 items and nearly all of them were noise.
FORM_WORDS = {
    'will', 'would', 'shall', 'should', 'is', 'are', 'am', 'was', 'were', 'be',
    'been', 'being', 'going', 'to', 'about', 'do', 'does', 'did', 'have', 'has',
    'had', 'not', "don't", "doesn't", "didn't", "won't", "isn't", "aren't",
}


def norm(t):
    """Case, punctuation and spacing only. Arabic options keep their letters: an
    a-z filter turned two different Arabic words into the same empty string and
    the first version of this file called twenty-five vocabulary items duplicate
    options."""
    t = t.lower().replace('’', "'")
    t = re.sub(r"[^\w' ]+", ' ', t, flags=re.UNICODE)
    return re.sub(r'\s+', ' ', t).strip()


def stem(w):
    for suf in ('ing', 'ed', 'es', 's'):
        if len(w) > 3 and w.endswith(suf):
            return w[:-len(suf)]
    return w


def read_items():
    """Every object with an options array and an answer index, with the grammar
    row or exam file it sits in."""
    items = []
    for path in sorted(glob.glob('src/data/*.ts')):
        src = open(path).read()
        for m in re.finditer(r'"options":\s*\[(.*?)\]', src, re.S):
            block = m.group(1)
            opts = re.findall(r'"((?:[^"\\]|\\.)*)"', block)
            if len(opts) < 2:
                continue
            after = src[m.end():m.end() + 400]
            a = re.search(r'"answer":\s*(\d+)', after)
            if not a:
                continue
            ans = int(a.group(1))
            if ans >= len(opts):
                continue
            before = src[:m.start()]
            ids = re.findall(r'"id":\s*"([A-Za-z0-9]+)"', before)
            items.append((path.split('/')[-1], ids[-1] if ids else '?', opts, ans))
    return items


def main():
    items = read_items()
    if len(items) < 2100:
        print('FAIL: read only %d option sets - the reader is not seeing the tree' % len(items))
        return 1
    dup, forms = [], []
    for f, row, opts, ans in items:
        n = [norm(o) for o in opts]
        if len(set(n)) < len(n):
            dup.append((f, row, opts))
            continue
        key = n[ans].split()
        for i, o in enumerate(opts):
            if i == ans:
                continue
            d = n[i].split()
            if len(d) < 3 or len(key) < 3:
                continue
            if abs(len(d) - len(key)) > 2:
                continue
            diff = [w for w in set(d) ^ set(key)]
            if not diff:
                continue
            if all(w in FORM_WORDS or stem(w) in {stem(x) for x in key} for w in diff):
                forms.append((f, row, opts[ans], o))
                break

    print('option sets read: %d' % len(items))
    print('items with two options that are the same string: %d' % len(dup))
    for f, row, opts in dup[:8]:
        print('   ', f, row, '|', opts[0][:40], '|', opts[1][:40])
    print('items whose options differ only by verb form, for a read: %d' % len(forms))
    for f, n in Counter(f for f, _, _, _ in forms).most_common(6):
        print('   %-22s %d' % (f, n))
    for f, row, key, dist in forms[:14]:
        print('   ', f, row, '| key:', key[:46], '| vs:', dist[:46])

    if dup:
        print('FAIL: an item offers the same option twice.')
        return 1
    print('PASS: no item offers the same option twice; %d items differ only by verb '
          'form and are listed for a read.' % len(forms))
    return 0


if __name__ == '__main__':
    sys.exit(main())
