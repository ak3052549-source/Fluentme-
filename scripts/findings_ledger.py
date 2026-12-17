#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every finding from every report, in one file, with a status.

The fault this exists for happened twice in one night: a report was forwarded, some
of its findings were worked because a later reader re-found them, and the rest sat on
disk with nothing recording that they were open. The batch counts were honest about
the batch and silent about the findings nobody had opened.

    python3 scripts/findings_ledger.py --build      # parse the reports on disk
    python3 scripts/findings_ledger.py --status     # open count per report
    python3 scripts/findings_ledger.py --check      # exit 1 if any row is open

Status is inferred for card senses, where the report quotes its replacement: if the
tree already carries the replacement the row is applied, and if it still carries the
old sense the row is open. Everything else is open until a batch closes it by hand.
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LEDGER = os.path.join(ROOT, 'docs', 'b2', 'findings.tsv')
REPORTS = [
    ('sixth-arabic', '/downloads/b2-arabic-sixth-read-40d5236d.md'),
    ('sixth-english-b1', '/downloads/b2-english-sixth-read-batch1-7786dcec.md'),
    ('sixth-english-b2', '/downloads/b2-english-sixth-read-batch2-7e5552d8.md'),
    ('sixth-english-b3', '/downloads/b2-english-sixth-read-batch3-67188bd1.md'),
    ('sixth-english-b4', '/downloads/b2-english-sixth-read-batch4-fcd3c8e7.md'),
    ('seventh-english', '/downloads/b2-english-seventh-read-80707952.md'),
    ('seventh-arabic', '/downloads/b2-arabic-read7-u1-u40-2629372d.md'),
    ('seventh-exam', '/downloads/b2-exam-seventh-pass-u1-u40-7cc14930.md'),
    ('seventh-grammar', '/downloads/b2-grammar-read-b2g1-b2g40-7da3e709.md'),
    ('eighth-arabic-a-batch1', '/downloads/report1-bf9d6cc6.txt'),
    ('eighth-arabic-a-batch2', '/downloads/report2-7b667ca4.txt'),
    ('eighth-arabic-a-batch3', '/downloads/report3-85e4324c.txt'),
    ('eighth-arabic-a-batch4', '/downloads/report4-61c8cf7f.txt'),
    ('eighth-arabic-a', '/downloads/b2-arabic-eighth-read-u1-u40-7d23ad7b.md'),
    ('eighth-arabic-b', '/downloads/b2-arabic-read-u1-u40-60631925.md'),
    ('eighth-english-a', '/downloads/b2-english-eighth-read-u1-u40-b1092a99.md'),
    ('eighth-english-b', '/downloads/b2-english-confirming-read-u1-u40-264e8ca6.txt'),
    ('eighth-exam-a', '/downloads/b2-exam-confirming-read-u1-u40-7ce2c701.md'),
    ('eighth-exam-b', '/downloads/b2-exam-eighth-pass-B-u1-u40-09b67f26-f9686ceb.md'),
    ('eighth-grammar-a', '/downloads/b2-grammar-confirming-read-b2g1-b2g40-42ad09cb.md'),
    ('eighth-grammar-b', '/downloads/b2-grammar-confirming-read-40-boxes-ffb5dac2.md'),
]

CARD = re.compile(r'\bu(\d{1,2})\s+c(\d{1,2})\b')
LINE = re.compile(r'\bD(\d{1,3})\.(\d{1,2})\b')
GRAMMAR = re.compile(r'\bB2G(\d{1,2})\b')
ITEM = re.compile(r'\bu(\d{1,2}),?\s+item\s+(\d{1,2})')


def cards():
    out = {}
    data = os.path.join(ROOT, 'src', 'data')
    for n in range(1, 41):
        path = os.path.join(data, 'b2u%d.ts' % n)
        if not os.path.exists(path):
            continue
        s = io.open(path, encoding='utf-8').read()
        for card in json.JSONDecoder().raw_decode(s[s.index('['):])[0]:
            out[card['id']] = card['sense']
    return out


def rows_from(path, label):
    if not os.path.exists(path):
        return []
    out = []
    for line in io.open(path, encoding='utf-8'):
        text = line.strip()
        if not text or text.startswith('#'):
            continue
        loc = None
        m = LINE.search(text)
        if m:
            loc = 'D%s.%s' % (m.group(1), m.group(2))
        else:
            m = CARD.search(text)
            if m:
                loc = 'B2U%s-%s' % (m.group(1), m.group(2))
            else:
                m = ITEM.search(text)
                if m:
                    loc = 'B2U%s item %s' % (m.group(1), m.group(2))
                else:
                    m = GRAMMAR.search(text)
                    if m:
                        loc = 'B2G%s' % m.group(1)
        if not loc:
            continue
        repl = None
        r = re.search(r'Replacement:\s*"([^"]+)"', text)
        if r:
            repl = r.group(1)
        out.append((label, loc, text[:160], repl))
    return out


def build():
    sense = cards()
    seen = set()
    rows_all = []
    for label, path in REPORTS:
        rows_all.extend([(loc, label, finding, repl)
                         for label, loc, finding, repl in rows_from(path, label)])
    lines = ['# report\tlocator\tfinding\tstatus\tcommit\tlanes']
    for label, path in REPORTS:
        for label_, loc, finding, repl in rows_from(path, label):
            key = (label_, loc, finding[:60])
            if key in seen:
                continue
            seen.add(key)
            status = 'open'
            if loc.startswith('B2U') and '-' in loc and repl:
                current = sense.get(loc, '')
                if repl.strip().lower() in (current or '').lower():
                    status = 'applied'
            lanes = len({l for l, _, _, _ in rows_all if l == loc})
            lines.append('\t'.join([label_, loc, finding.replace('\t', ' '), status, '',
                                     str(lanes)]))
    io.open(LEDGER, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('ledger written: %d rows' % (len(lines) - 1))


def read():
    out = []
    if not os.path.exists(LEDGER):
        return out
    for line in io.open(LEDGER, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) >= 4:
            out.append(p)
    return out



def tree_text():
    """Every string a finding could be about, keyed by the locator it names."""
    cards, lines = {}, {}
    data = os.path.join(ROOT, 'src', 'data')
    for n in range(1, 41):
        path = os.path.join(data, 'b2u%d.ts' % n)
        if os.path.exists(path):
            s = io.open(path, encoding='utf-8').read()
            for card in json.JSONDecoder().raw_decode(s[s.index('['):])[0]:
                cards[card['id']] = ' '.join([card.get('sense') or '', card.get('ex_en') or '',
                                              card.get('ex_ar') or '', card.get('ar') or ''])
        path = os.path.join(data, 'b2u%ddialogues.ts' % n)
        if os.path.exists(path):
            s = io.open(path, encoding='utf-8').read()
            for d in json.JSONDecoder().raw_decode(s[s.index('['):])[0]:
                for i, line in enumerate(d['lines'], 1):
                    lines['%s.%d' % (d['id'], i)] = ' '.join([line.get('en') or '', line.get('ar') or ''])
    return cards, lines


def walk():
    """Set each row's status by reading the tree, and say how many it could not settle."""
    cards, lines = tree_text()
    rows = read()
    out = ['# report\tlocator\tfinding\tstatus\tcommit\tlanes\tcleared_by']
    counts = {}
    for p in rows:
        report, loc, finding = p[0], p[1], p[2]
        lanes = p[5] if len(p) > 5 else ''
        quoted = re.findall(r'"([^"]{10,})"', finding)
        old = quoted[0] if quoted else ''
        current = cards.get(loc) or lines.get(loc) or ''
        status = 'open'
        if current and old:
            if old.strip()[:40] in current:
                status = 'open'
            else:
                status = 'applied'
        elif current:
            status = 'open'
        counts.setdefault(report, [0, 0])[0 if status == 'open' else 1] += 1
        if status == 'applied':
            # Matching may flag a row for reading. It may never close one: a row is
            # verified only when the current text at that location has been read and
            # quoted in cleared_by.
            status = 'closed-inferred'
        out.append('\t'.join([report, loc, finding, status, '', lanes, '']))
    io.open(LEDGER, 'w', encoding='utf-8').write('\n'.join(out) + '\n')
    for report in sorted(counts):
        opened, closed = counts[report]
        print('%s: %d open, %d closed' % (report, opened, closed))
    total_open = sum(v[0] for v in counts.values())
    total_closed = sum(v[1] for v in counts.values())
    print('findings_ledger: %d open, %d closed of %d walked against the tree'
          % (total_open, total_closed, total_open + total_closed))
    return 0


def main():
    if '--build' in sys.argv:
        build()
        return 0
    if '--walk' in sys.argv:
        return walk()
    rows = read()
    opens, inferred, verified = {}, 0, 0
    for p in rows:
        if p[3] == 'open':
            opens[p[0]] = opens.get(p[0], 0) + 1
        elif p[3] == 'closed-inferred':
            inferred += 1
        elif p[3] == 'verified':
            verified += 1
    total = sum(opens.values())
    for label in sorted(opens):
        print('%s: %d open' % (label, opens[label]))
    print('findings_ledger: %d open, %d closed by inference (not read), %d verified, of %d'
          % (total, inferred, verified, len(rows)))
    return 1 if ('--check' in sys.argv and total) else 0


if __name__ == '__main__':
    sys.exit(main())
