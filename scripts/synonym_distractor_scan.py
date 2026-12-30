"""Vocabulary items whose distractor is another word for the same idea.

«اختر المعنى likewise» offered «أيضًا / كذلك / أكثر / حرفيًا» and keyed «كذلك». Likewise means "also,
in addition" as well as "in the same way", and «أيضًا» is the ordinary Arabic for "also" - two correct
options and nothing in the prompt to choose between them.

This prints a READING LIST, not a verdict. For every vocabulary item it names the distractors whose
own word carries a `sense` sharing two or more content words with the key's sense - the closest the
tree can come to a synonym test, since both fields are English.

What it cannot do, and this is the whole of it:
  - It cannot see the likewise case. «كذلك» and «أيضًا» are DIFFERENT glosses for the same meaning, and
    no comparison over the tree's own data finds two different strings that mean one thing. Catching
    that class needs an Arabic synonym resource the tree does not hold.
  - The sense overlap is a hint, not a synonym test: «stop a machine working» and «stop a machine with
    its switch» share their words and are near-synonyms, while «the quality of being right» and «the
    quality of being believed» share words and are not. Every line has to be read.
  - It reads the option the app would build today, not a stored item, so a change to the distractor
    pool changes the list.
  - A word with no `sense` is invisible to it: 3380 of 4612 word records carry one.

Run: python3 scripts/synonym_distractor_scan.py [--dump PATH]
"""
import collections
import json
import os
import re
import sys

DUMP = os.environ.get('SYNONYM_DUMP', '/tmp/syn.json')
STOP = set('''a an the to of in on for with and or but is are be as that this it its by from at into
over under about than then'''.split())


def content(s):
    return {w for w in re.findall(r'[a-z]+', (s or '').lower()) if w not in STOP and len(w) > 2}


def main():
    d = json.load(open(DUMP, encoding='utf-8'))
    items = d['items']
    by_ar = collections.defaultdict(list)
    for it in items:
        by_ar[it['ar'].strip()].append((it['en'], it['sense']))
    hits = []
    for it in items:
        kc = content(it['sense'])
        if not kc:
            continue
        for o in it['opts']:
            if o['en'] == it['key']:
                continue
            for en, sense in by_ar.get(str(o['en']).strip(), []):
                if en == it['en']:
                    continue
                shared = kc & content(sense)
                if len(shared) >= 2:
                    hits.append((it.get('unit') or '-', it['en'], it['sense'], en, sense, sorted(shared)))
                    break
    print('vocabulary items: %d (with a sense: %d)' % (len(items), sum(1 for i in items if i['sense'].strip())))
    print('distractors that are another word for the same idea, by sense overlap: %d' % len(hits))
    print('')
    for unit, en, sense, den, dsense, shared in hits:
        print('%-7s %-14s %s' % (unit, en, sense[:60]))
        print('        distractor %-14s %s' % (den, dsense[:60]))
        print('        shared: %s' % ', '.join(shared))
    return 0


if __name__ == '__main__':
    sys.exit(main())
