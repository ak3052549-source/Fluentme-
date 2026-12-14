#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The six checks a level has to pass before anyone may call it complete.

One line per check, and every line prints how many rows it read next to its result,
because a zero that cannot say what it looked at is not evidence (docs/known-issues.md).

Run: python3 tests/level_audit.py B1
"""
import glob
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

WORDS = {'A1': ['src/data/u%d.ts' % i for i in range(1, 10)],
         'A2': sorted(glob.glob('src/data/a2u[0-9].ts')),
         'B1': sorted(glob.glob('src/data/b1u[0-9].ts'))}
GRAMMAR = {'A1': ['src/data/core.ts'],
           'A2': sorted(glob.glob('src/data/a2u*grammar.ts')),
           'B1': sorted(glob.glob('src/data/b1u*grammar.ts'))}
DIALOGUES = {'A1': ['src/data/core.ts'],
             'A2': sorted(glob.glob('src/data/a2u[0-9].ts')) + sorted(glob.glob('src/data/a2u*grammar.ts'))
                   + sorted(glob.glob('src/data/a2u*dialogues.ts')),
             'B1': sorted(glob.glob('src/data/b1u[0-9].ts')) + sorted(glob.glob('src/data/b1u*dialogues.ts'))}


def read(paths):
    out = []
    for p in paths:
        if os.path.exists(p):
            out.append((p, open(p, encoding='utf-8').read()))
    return out


def word_rows(level):
    rows = []
    for p, s in read(WORDS[level]):
        for chunk in s.split('"id": "')[1:]:
            if not re.match(r'[A-Z0-9]+-\d+"', chunk[:20]):
                continue
            g = lambda k: (re.search(r'"%s": "((?:[^"\\]|\\.)*)"' % k, chunk[:900]) or [None, None])[1]
            if g('pos') or g('ex_en'):
                rows.append({'id': chunk.split('"', 1)[0], 'en': g('en') or '', 'ar': g('ar') or '',
                             'ex': g('ex_en') or '', 'exa': g('ex_ar') or ''})
    return rows


IRREGULAR_PAST = {'ring': 'rang', 'fall': 'fell', 'go': 'went', 'have': 'had', 'see': 'saw',
                   'know': 'knew', 'write': 'wrote', 'speak': 'spoke', 'tell': 'told', 'sit': 'sat',
                   'take': 'took', 'give': 'gave', 'make': 'made', 'come': 'came', 'get': 'got',
                   'buy': 'bought', 'think': 'thought', 'find': 'found', 'eat': 'ate', 'drink': 'drank',
                   'run': 'ran', 'say': 'said', 'pay': 'paid', 'meet': 'met', 'leave': 'left',
                   'feel': 'felt', 'keep': 'kept', 'sleep': 'slept', 'teach': 'taught', 'bring': 'brought',
                   'send': 'sent', 'spend': 'spent', 'lose': 'lost', 'win': 'won', 'begin': 'began',
                   'break': 'broke', 'choose': 'chose', 'drive': 'drove', 'ride': 'rode', 'sing': 'sang',
                   'swim': 'swam', 'wear': 'wore', 'fly': 'flew', 'grow': 'grew', 'hold': 'held',
                   'hear': 'heard', 'stand': 'stood', 'wake': 'woke', 'sell': 'sold', 'forget': 'forgot',
                   'throw': 'threw', 'cut': 'cut', 'put': 'put', 'hit': 'hit', 'let': 'let', 'set': 'set'}


def stem(w):
    w = w.lower()
    for suf in ('ing', 'ed', 'es', 's', 'd'):
        if len(w) > 4 and w.endswith(suf):
            return w[:-len(suf)]
    return w


def check_words(level):
    rows = word_rows(level)
    bad, soft = [], []
    for r in rows:
        if not (r['en'] and r['ar'] and r['ex'] and r['exa']):
            bad.append('%s: a field is empty' % r['id'])
        if r['en'] and r['ex']:
            head = r['en'].split()[0].lower()
            ex = r['ex'].lower()
            past = IRREGULAR_PAST.get(head)
            if stem(head) not in ex and head[:2] not in ex and not (past and re.search(r'\b%s\b' % past, ex)):
                bad.append('%s: %r is not used in %r' % (r['id'], r['en'], r['ex']))
            elif stem(head) not in ex:
                soft.append('%s: %r may be there as an irregular form in %r' % (r['id'], r['en'], r['ex']))
        if re.search(r'[\u0621-\u064A]', r['ex']):
            bad.append('%s: Arabic inside the English example' % r['id'])
    for m in soft[:5]:
        print('               note %s' % m)
    return len(rows), bad


def grammar_points(level):
    pts = []
    for p, s in read(GRAMMAR[level]):
        for chunk in s.split('"id": "')[1:]:
            if not re.match(r'(A2|B1)?G\d+"', chunk[:20]):
                continue
            g = lambda k: (re.search(r'"%s": "((?:[^"\\]|\\.)*)"' % k, chunk[:1200]) or [None, None])[1]
            body = chunk[:4000]
            exs = re.findall(r'"example": "((?:[^"\\]|\\.)*)"', body)
            for e in re.findall(r'"examples": \[((?:.|\n)*?)\]', body):
                exs += re.findall(r'"((?:[^"\\]|\\.)*)"', e)
            pts.append({'id': chunk.split('"', 1)[0], 'unit': g('unit') or '', 'title': g('title_ar') or '',
                        'examples': exs, 'rule': g('rule_ar') or ''})
    return pts


def check_grammar(level, rows_by_unit):
    pts = grammar_points(level)
    bad = []
    seen = {}
    for p in pts:
        key = (p['unit'], p['title'])
        if key in seen:
            bad.append('%s and %s carry the same title in %s' % (seen[key], p['id'], p['unit']))
        seen[key] = p['id']
        vocab = set()
        for w in rows_by_unit.get(p['unit'], []):
            vocab.update(re.findall(r"[a-z']+", w['en'].lower()))
        if not vocab:
            continue
        stems = {stem(w) for w in vocab}
        hits = 0
        for e in p['examples']:
            if stems & {stem(w) for w in re.findall(r"[a-z']+", e.lower())}:
                hits += 1
        if p['examples'] and hits == 0:
            bad.append('%s (%s) uses none of its unit\'s words in any example' % (p['id'], p['title']))
    return len(pts), bad


def dialogue_objects(text):
    out = []
    for m in re.finditer(r'"id": "(D\d+)"', text):
        start = text.rindex('{', 0, m.start())
        depth = 0
        for j in range(start, len(text)):
            if text[j] == '{':
                depth += 1
            elif text[j] == '}':
                depth -= 1
                if depth == 0:
                    break
        try:
            out.append(json.loads(text[start:j + 1]))
        except ValueError:
            continue
    return out


def check_dialogues(level):
    rows = []
    for p, s in read(DIALOGUES[level]):
        for d in dialogue_objects(s):
            lines = [(ln.get('who'), ln.get('en')) for ln in (d.get('lines') or [])]
            if lines:
                rows.append((d.get('id'), lines))
    bad = []
    for did, lines in rows:
        seen = set()
        for who, en in lines:
            if (who, en) in seen:
                bad.append('%s: %s says %r twice' % (did, who, en))
            seen.add((who, en))
    return len(rows), bad


def check_clips(level):
    prefixes = {'A1': ('u', range(1, 10)), 'A2': ('a2u', range(1, 9)), 'B1': ('b1u', range(1, 10))}
    pre, rng = prefixes[level]
    entries = 0
    bad = []
    for i in rng:
        mp = 'audio/%s%d/manifest.json' % (pre, i)
        if not os.path.exists(mp):
            bad.append('%s: no manifest' % mp)
            continue
        m = json.load(open(mp, encoding='utf-8'))
        for c in m['gloss_clips'] + m['sentence_clips']:
            entries += 1
            if not os.path.exists(c['file']):
                bad.append('%s: file missing' % c['file'])
    return entries, bad


def check_exams(level):
    out = subprocess.run([sys.executable, 'tests/exam_count_test.py'], capture_output=True, text=True)
    ok = out.returncode == 0
    m = re.search(r'stable thirteen on (\d+) builds: (\d+) of (\d+)', out.stdout)
    if not m:
        return 0, ['exam_count_test printed no denominator: %s' % out.stdout.strip()[-120:]]
    builds, good, units = (int(x) for x in m.groups())
    bad = []
    if not ok or good != units:
        bad.append('exam_count_test failed: %s' % out.stdout.strip().splitlines()[-1])
    own = len({r['id'].rsplit('-', 1)[0] for r in word_rows(level)})
    print('               note exams: this level %d units, thirteen items each, %d items; '
          'the test built all %d units, %d builds' % (own, own * 13, units, builds))
    return own * 13, bad


def check_patterns(level):
    out = subprocess.run([sys.executable, 'tests/pattern_pool_test.py'], capture_output=True, text=True)
    ok = out.returncode == 0
    rows = 0
    for p, s in read(WORDS[level]):
        rows += len(re.findall(r'"id": "[A-Z0-9]+-P\d+"', s))
    m = re.search(r'(\d+) units, (\w+) builds each', out.stdout)
    bad = []
    if not ok:
        bad.append('pattern_pool_test failed: %s' % out.stdout.strip().splitlines()[-1])
    if rows == 0:
        bad.append('no pattern rows found in %s' % ', '.join(p for p, _ in read(WORDS[level])))
    print('               note patterns: %d rows in this level, %s'
          % (rows, m.group(0) if m else 'pool test printed no denominator'))
    return rows, bad


def main():
    level = (sys.argv[1] if len(sys.argv) > 1 else 'B1').upper()
    rows = word_rows(level)
    by_unit = {}
    for r in rows:
        by_unit.setdefault(r['id'].rsplit('-', 1)[0], []).append(r)
    checks = [
        ('1 words', lambda: check_words(level)),
        ('2 grammar', lambda: check_grammar(level, by_unit)),
        ('3 dialogues', lambda: check_dialogues(level)),
        ('4 clips', lambda: check_clips(level)),
        ('5 exams', lambda: check_exams(level)),
        ('6 patterns', lambda: check_patterns(level)),
    ]
    worst = 0
    for name, fn in checks:
        n, bad = fn()
        if bad:
            worst = 1
            print('%-12s RED   %d read, %d faults' % (name, n, len(bad)))
            for b in bad[:8]:
                print('               %s' % b)
            if len(bad) > 8:
                print('               ... and %d more' % (len(bad) - 8))
        else:
            print('%-12s green %d read' % (name, n))
    return worst


if __name__ == '__main__':
    sys.exit(main())
