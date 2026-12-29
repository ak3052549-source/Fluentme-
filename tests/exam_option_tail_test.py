#!/usr/bin/env python3
"""No exam option may end in a word that needs something after it.

B2U7's item 9 offered "Two neighbours help the food bank out with." as its key and
scored the one grammatical option wrong. The option was truncated when it was
written, and a truncated key makes an item unanswerable: the learner cannot pick a
sentence that stops mid-phrase, so he picks the one that is a sentence and is told
he is wrong.

The shape is a last word that cannot end a sentence: a preposition, an article, or
a conjunction. This reads every option of every exam in the tree - stored exams
included - and names the item and the option. It is a count, not a judgement: an
option that ends in one of these words is not always wrong in English, but in a
multiple-choice sentence it is truncated until someone shows it is not.

docs/exam-option-tails.tsv is the list as it stands, and it may only shrink: a
new one fails the build, and a row that no longer faults fails as stale. The list is
a reading job, not a verdict - a sentence ending in "the sale fell through" is a
phrasal verb doing its job - which is why it is recorded rather than enforced.

Run: python3 tests/exam_option_tail_test.py [--list]
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

TAIL = {
    'a', 'an', 'the',
    'to', 'of', 'in', 'on', 'at', 'by', 'for', 'with', 'from', 'about', 'into',
    'over', 'under', 'between', 'through', 'during', 'without', 'against', 'upon',
    'and', 'or', 'but', 'so', 'because', 'if', 'when', 'while', 'that', 'than',
}


def options_of(node):
    if isinstance(node, dict):
        for key in ('options', 'choices'):
            value = node.get(key)
            if isinstance(value, list) and value and all(isinstance(x, str) for x in value):
                yield node, value
        for value in node.values():
            yield from options_of(value)
    elif isinstance(node, list):
        for value in node:
            yield from options_of(value)


def tail_of(text):
    """(last word, word count) of an option.

    A gap-fill option is a word to put in the blank - "to", "a", "because" - and
    ending there is the point of it. The fault this looks for is a sentence that
    stops mid-phrase, so an option needs at least three words before its last word
    means anything.
    """
    words = re.findall(r"[A-Za-z']+", text or '')
    return (words[-1].lower() if words else '', len(words))


def main():
    listing = '--list' in sys.argv
    files = sorted(glob.glob(os.path.join(DATA, '*.ts')))
    exams = 0
    read = 0
    bad = []
    for path in files:
        try:
            s = open(path, encoding='utf-8').read()
        except OSError:
            continue
        if 'export const' not in s:
            continue
        try:
            body = json.JSONDecoder().raw_decode(s[s.index('= ') + 2:])[0]
        except ValueError:
            continue
        if not isinstance(body, (list, dict)):
            continue
        for node, opts in options_of(body):
            read += len(opts)
            exams += 1
            for i, o in enumerate(opts, 1):
                w, n = tail_of(o)
                sentence = bool(re.match(r"[A-Z\"']", (o or '').strip())) and n >= 4
                if sentence and w in TAIL and not re.search(r"\d", (o or '')[-6:]):
                    bad.append((os.path.basename(path), node.get('prompt', '')[:60], i, o))
    print('options read: %d across %d option lists in %d data files' % (read, exams, len(files)))
    print('options whose last word needs something after it: %d' % len(bad))
    known = set()
    path = os.path.join(ROOT, 'docs', 'exam-option-tails.tsv')
    if os.path.exists(path):
        for line in open(path, encoding='utf-8').read().splitlines():
            if not line.strip() or line.startswith('#'):
                continue
            p = line.split('\t')
            if p[0] != 'file':
                known.add((p[0], p[1], p[2]))
    today = {(f, str(i), prompt) for f, prompt, i, o in bad}
    new = [r for r in today if r not in known]
    stale = [r for r in known if r not in today]
    if listing:
        for f, prompt, i, o in bad:
            print('  %s option %d: %r  (item: %s)' % (f, i, o, prompt))
    for f, i, prompt in stale:
        print('FAIL stale row in docs/exam-option-tails.tsv: %s option %s is gone; remove it' % (f, i))
    for f, i, prompt in new:
        print('FAIL new truncated option: %s option %s (%s)' % (f, i, prompt))
    if new or stale:
        return 1
    print('ok: the %d recorded option(s) are the whole list, and none is new' % len(known))
    return 0


if __name__ == '__main__':
    sys.exit(main())
