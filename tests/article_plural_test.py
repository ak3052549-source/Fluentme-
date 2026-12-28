#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No indefinite article before a plural, anywhere a learner reads.

The clip for U2-17 says "a siblings" while every stored string says "siblings": the text was
right and the recording was stale. This check keeps the text right, so the next stale cut
cannot be blamed on the data. Ahmed's rule, 28 December 2026: a language error is the one
thing that can never happen.

It scans every word entry, example, drill line, prompt, option and why field. A singular noun
that happens to end in s is not a plural, so the check carries an explicit list of those the
way option_shape_test carries its exceptions - one line each, argued for, rather than a rule
loosened until it is quiet. Today it finds nothing; that is the point of it.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

# Singular nouns ending in s. A word here is never read as a plural.
SINGULAR_IN_S = {
    'success', 'mess', 'press', 'loss', 'bias', 'bonus', 'guess', 'dress', 'synopsis',
    'apparatus', 'news', 'series', 'means', 'physics', 'mathematics', 'maths', 'boss',
    'class', 'glass', 'business', 'address', 'process', 'access', 'witness', 'illness',
    'kindness', 'happiness', 'darkness', 'goodness', 'progress', 'species', 'lens',
    'chaos', 'campus', 'focus', 'status', 'virus', 'octopus', 'analysis', 'basis',
    'crisis', 'thesis', 'emphasis', 'gas', 'bus', 'canvas', 'atlas', 'plus',
}
FIELDS = ('en', 'ex_en', 'q', 'prompt', 'why', 'options', 'example', 'examples', 'wrong',
          'accept', 'hint', 'rule_ar', 'common_mistake_ar')
ART = re.compile(r'\b(?:a|an)\s+([A-Za-z][A-Za-z\'-]*)', re.I)


def arrays(path):
    s = io.open(path, encoding='utf-8').read()
    for m in re.finditer(r'export const \w+[^=]*= \[', s):
        i = m.end() - 1
        try:
            arr, _ = json.JSONDecoder().raw_decode(s[i:])
        except ValueError:
            continue
        if isinstance(arr, list):
            yield arr


def main():
    hits = []
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        for arr in arrays(path):
            for row in arr:
                if not isinstance(row, dict):
                    continue
                for field in FIELDS:
                    v = row.get(field)
                    for text in ([v] if isinstance(v, str) else (v if isinstance(v, list) else [])):
                        if not isinstance(text, str):
                            continue
                        for m in ART.finditer(text):
                            # a parent's sister is a possessive, not a plural
                            word = re.sub(r"['\u2019]s$", '', m.group(1).lower())
                            if not word.endswith('s') or len(word) < 4:
                                continue
                            if word in SINGULAR_IN_S:
                                continue
                            # -ss, -us, -is are almost always singular; only -s after a
                            # consonant or -es after s/x/ch/sh are read as plurals.
                            if word.endswith(('ss', 'us', 'is')):
                                continue
                            hits.append((os.path.basename(path), row.get('id'), field,
                                         m.group(0), text[:100]))
    if hits:
        print('article_plural_test: %d indefinite article(s) before a plural' % len(hits))
        seen = set()
        for where, rid, field, found, text in hits:
            if (where, found, text) in seen:
                continue
            seen.add((where, found, text))
            print('  %s %s [%s] "%s": %s' % (where, rid or '?', field, found, text))
        return 1
    print('article_plural_test: no indefinite article before a plural in learner-facing text')
    return 0


if __name__ == '__main__':
    sys.exit(main())
