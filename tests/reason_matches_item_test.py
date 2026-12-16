#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""An exam reason has to be about its own item, and has to say something.

Two failures the read found that no other check could see:

  A reason can be a perfect quotation and explain a different item. In u34 all
  six vocabulary reasons explained other items: umbrellas was answered with the
  ninety-day rule, inscribed with the pound's seven days, vanished with the
  scratch inside the lid.

  A reason can be grammatical, original, and say nothing at all, because it is
  the prompt with the blank filled in. Thirty-five items across the level did
  exactly that.

So two modes, both narrow on purpose:

  restated   the reason is the prompt with the blank filled (or a near copy of
             it), so it explains nothing the prompt did not already say.
  elsewhere  the reason neither names the item's own key word nor shares two
             content words with the item's prompt, so it is about something
             else.

Run: python3 tests/reason_matches_item_test.py
     python3 tests/reason_matches_item_test.py --commit 1b00c3fe^   (prove it red)
"""
import io
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

STOP = set('''a an the and or but if so to of in on at by for with from into over after before
about as than that this these those it its is are was were be been being has have had do does
did not no nobody never all any both each few more most other some such only own same too very
can could will would shall should may might must one two three four five six seven eight nine
ten you your yours he she they them their we us our i me my who whom which what when where why
how there here up down out off again once more less much many then now just also still yet
because while during without within between across through against about above below under
says say said told tell gets get got goes go going come came comes take takes took make makes
made put puts gives give gave keep keeps kept left leave leaves'''.split())


def stem(w):
    for suf in ('ing', 'ed', 'es', 's'):
        if len(w) > 4 and w.endswith(suf):
            return w[:-len(suf)]
    return w


def words(text):
    text = text.lower().replace('’', "'")
    text = re.sub(r'[^a-z0-9\' ]', ' ', text)
    return [stem(w) for w in text.split() if w]


def content(text):
    return [w for w in words(text) if w not in STOP and len(w) > 2]


def norm_tokens(text):
    return words(text)


def jaccard(a, b):
    sa, sb = set(a), set(b)
    if not sa or not sb:
        return 0.0
    return len(sa & sb) / float(len(sa | sb))


def load_exam(unit, commit=None):
    name = 'src/data/%s_exam.ts' % unit if False else 'src/data/%sexam.ts' % unit
    if commit:
        r = subprocess.run(['git', 'show', '%s:%s' % (commit, name)], cwd=ROOT,
                           capture_output=True, text=True)
        if r.returncode != 0:
            return None
        text = r.stdout
    else:
        path = os.path.join(ROOT, name)
        if not os.path.exists(path):
            return None
        text = io.open(path, encoding='utf-8').read()
    text = '\n'.join(l for l in text.split('\n') if not l.strip().startswith('//'))
    return json.loads(text[text.index('['):text.index('\n];') + 2])


def load_senses(unit):
    path = os.path.join(DATA, unit + '.ts')
    if not os.path.exists(path):
        return {}
    text = io.open(path, encoding='utf-8').read()
    text = '\n'.join(l for l in text.split('\n') if not l.strip().startswith('//'))
    cards = json.loads(text[text.index('['):text.index('\n];') + 2])
    return dict((c.get('en', '').strip().lower(), c.get('sense', '')) for c in cards)


def check(items, senses=None):
    fails = []
    for i, it in enumerate(items, 1):
        kind = it.get('kind', '')
        prompt = it.get('prompt', '')
        why = it.get('why', '')
        key = it.get('answer')
        options = it.get('options') or []
        if not why:
            fails.append((i, kind, 'no reason', prompt))
            continue
        keyword = options[key] if isinstance(key, int) and 0 <= key < len(options) else ''
        filled = prompt.replace('___', keyword) if '___' in prompt else prompt
        # mode 1: restated
        j = jaccard(norm_tokens(filled), norm_tokens(why))
        if j >= 0.8:
            fails.append((i, kind, 'restated (%.2f)' % j, prompt))
            continue
        # mode 2: about something else
        if kind == 'word':
            keys = [stem(t) for t in words(keyword)]
            why_words = set(words(why))
            names_key = any(w.startswith(k[:max(4, len(k) - 2)]) for k in keys for w in why_words if k)
            shared = set(content(prompt)) & set(content(why))
            sense = (senses or {}).get(keyword.strip().lower(), '')
            shared_sense = set(content(sense)) & set(content(why))
            if not names_key and len(shared) < 2 and len(shared_sense) < 2:
                fails.append((i, kind, 'elsewhere (shares %d)' % len(shared), prompt))
    return fails


def units():
    out = []
    for n in range(1, 41):
        out.append('b2u%d' % n)
    return out


def main():
    commit = None
    if '--commit' in sys.argv:
        commit = sys.argv[sys.argv.index('--commit') + 1]
    total, bad = 0, 0
    for u in units():
        items = load_exam(u, commit)
        if not items:
            continue
        total += len(items)
        for i, kind, why, prompt in check(items, load_senses(u)):
            bad += 1
            print('FAIL %s item %d (%s): %s -- %s' % (u, i, kind, why, prompt[:70]))
    where = commit or 'HEAD'
    print('reason_matches_item_test: %d item(s) at %s, %d flagged' % (total, where, bad))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
