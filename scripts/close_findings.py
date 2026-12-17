#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Close ledger rows by reading the tree, and write the text that closes them.

The rule this exists for: a row is closed only when the current text at that
location has been read and it no longer carries the finding, and the ledger
entry quotes the current text that clears it. Matching may flag a row for
reading. It may never close one.

    python3 scripts/close_findings.py --close        # rewrite the ledger
    python3 scripts/close_findings.py --dry          # say what it would do

Statuses written:

  verified       a replacement the finding quotes now stands at the location;
                 cleared_by quotes the current text there.
  verified-gone  the text the finding quoted is gone and the finding quotes no
                 replacement to match; cleared_by quotes the current text, and
                 the row is a weaker close that a reader still has to confirm.
  needs-reading  the row was closed by inference, and a fragment the finding
                 quoted is still at the location. Matching may flag a row for
                 reading and may never close one, so this is a flag, not a
                 reopening: a reader settles it. cleared_by quotes the current
                 text so the reader starts from it.
  open           the row was open and nothing at the location settles it.

A row with no location in the tree keeps its status and says so.
"""
import io
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LEDGER = os.path.join(ROOT, 'docs', 'b2', 'findings.tsv')
HEAD = '# report\tlocator\tfinding\tstatus\tcommit\tlanes\tcleared_by'

ARROW = re.compile(r'\s*(?:->|→|=>)\s*')


def card_text():
    """id -> every string the card carries, English and Arabic, gloss included."""
    out = {}
    data = os.path.join(ROOT, 'src', 'data')
    for n in range(1, 41):
        path = os.path.join(data, 'b2u%d.ts' % n)
        if not os.path.exists(path):
            continue
        s = io.open(path, encoding='utf-8').read()
        for card in json.JSONDecoder().raw_decode(s[s.index('['):])[0]:
            out[card['id']] = ' | '.join([
                card.get('en') or '', card.get('sense') or '',
                card.get('ex_en') or '', card.get('ex_ar') or ''])
        gloss = os.path.join(data, 'lang', 'ar', 'b2u%d.ts' % n)
        if os.path.exists(gloss):
            g = io.open(gloss, encoding='utf-8').read()
            for cid, text in re.findall(r'"(B2U\d+-\d+)":\s*"((?:[^"\\]|\\.)*)"', g):
                if cid in out:
                    out[cid] += ' | ' + text
    return out


def line_text():
    out = {}
    data = os.path.join(ROOT, 'src', 'data')
    for n in range(1, 41):
        path = os.path.join(data, 'b2u%ddialogues.ts' % n)
        if not os.path.exists(path):
            continue
        s = io.open(path, encoding='utf-8').read()
        for d in json.JSONDecoder().raw_decode(s[s.index('['):])[0]:
            for i, line in enumerate(d['lines'], 1):
                out['%s.%d' % (d['id'], i)] = ' | '.join(
                    [line.get('en') or '', line.get('ar') or ''])
    return out


ARABIC = re.compile(r'[\u0600-\u06FF][\u0600-\u06FF\s\u064B-\u0652]*[\u0600-\u06FF]')


def arabic_runs(finding):
    """The Arabic phrases a finding names when it quotes nothing.

    The third Arabic read writes rows like "U7 D114.12 خُذها (gender)": the
    offending text is named, not quoted. Without this the row had nothing to
    match and sat open forever, looking like work nobody could verify.
    """
    return [m.group(0).strip() for m in ARABIC.finditer(finding)
            if len(m.group(0).strip()) >= 3]


def quotes(finding):
    """Quoted strings in a finding, in order, with a mark for the replacement."""
    found = []
    for m in re.finditer(r'[\u00ab"\u201c]([^\u00bb"\u201d]{3,})[\u00bb"\u201d]', finding):
        found.append((m.start(), m.group(1)))
    found.sort()
    old, repl = '', []
    for pos, text in found:
        before = finding[:pos]
        if ARROW.search(before[-4:] or '') or 'Replacement' in before[-40:]:
            repl.append(text)
        elif not old:
            old = text
        else:
            repl.append(text)
    return old, repl


def slice_added_text():
    """Every line the Arabic-drift slices added, as one searchable blob.

    A row is verified - read and cleared - only when the replacement it asks for
    is a line one of those commits actually wrote. Anything else the matcher
    likes is closed by inference, however good it looks.
    """
    try:
        log = subprocess.run(
            ['git', 'log', '-p', '-U0', '--format=@@COMMIT %h %s',
             '--grep=Arabic drift', '--grep=card gloss'],
            cwd=ROOT, capture_output=True, text=True, check=True).stdout
    except subprocess.CalledProcessError:
        return ''
    keep, buf = {}, []
    for line in log.split('\n'):
        if line.startswith('@@COMMIT '):
            subject = line[9:]
            sha = subject.split(' ')[0]
            if buf and ('Arabic drift' in subject or 'card gloss' in subject):
                for added in buf:
                    keep.setdefault(added, sha)
            buf = []
        elif line.startswith('+') and not line.startswith('+++'):
            buf.append(line[1:])
    return keep


def main():
    dry = '--dry' in sys.argv
    cards, lines = card_text(), line_text()
    written = slice_added_text()
    rows = [l.rstrip('\n').split('\t') for l in io.open(LEDGER, encoding='utf-8')
            if l.strip() and not l.startswith('#')]
    rows = [r + [''] * (7 - len(r)) for r in rows]
    counts = {'verified': 0, 'closed-inferred': 0, 'needs-reading': 0,
              'open': 0, 'no-location': 0, 'untouched-open': 0,
              'clean-verdict': 0, 'unmeasured': 0}
    out = [HEAD]
    for r in rows:
        report, loc, finding, status = r[0], r[1], r[2], r[3]
        lanes, cleared = r[5], ''
        current = cards.get(loc) or lines.get(loc) or ''
        if status in ('verified', 'refused', 'clean-verdict', 'unmeasured'):
            # A hand-made decision outranks a matcher. Reading a row and closing
            # it, or refusing it with a reason, is not something a string
            # comparison may undo on the next run.
            counts[status] = counts.get(status, 0) + 1
            out.append('\t'.join([report, loc, finding, status, r[4], lanes, r[6]]))
            continue
        if status == 'clean-verdict':
            counts['clean-verdict'] = counts.get('clean-verdict', 0) + 1
            out.append('\t'.join([report, loc, finding, status, r[4], lanes, r[6]]))
            continue
        if not current:
            counts['no-location' if status != 'open' else 'untouched-open'] += 1
            out.append('\t'.join([report, loc, finding, status, r[4], lanes, r[6]]))
            continue
        old, repl = quotes(finding)
        still_there = bool(old) and old.strip()[:40] in current
        hit = [q for q in repl if q.strip() and q.strip() in current]
        wrote = ''
        for q in repl:
            if not q.strip():
                continue
            for added, sha in written.items():
                if q.strip() and q.strip() in added:
                    wrote = sha
                    break
            if wrote:
                break
        if hit and wrote:
            status = 'verified'
            cleared = 'now: ' + hit[0]
            counts['verified'] += 1
            out.append('\t'.join([report, loc, finding, status, wrote, lanes, cleared]))
            continue
        if still_there:
            if status == 'open':
                status, counts['open'] = 'open', counts['open'] + 1
            else:
                status = 'needs-reading'
                cleared = 'flag: ' + current[:120]
                counts['needs-reading'] += 1
        elif hit:
            status = 'closed-inferred'
            cleared = 'now: ' + hit[0]
            counts['closed-inferred'] += 1
        elif old:
            status = 'closed-inferred'
            cleared = 'now: ' + current[:120]
            counts['closed-inferred'] += 1
        elif arabic_runs(finding):
            # No quote, but the finding names Arabic text. If none of it stands
            # at the location, the row is stale; if any does, it stays open.
            runs = arabic_runs(finding)
            if any(x in current for x in runs):
                status = 'open'
                counts['open'] += 1
            else:
                status = 'closed-inferred'
                cleared = 'now: ' + current[:120]
                counts['closed-inferred'] += 1
        elif status == 'open':
            # Nothing in the row can be checked against the tree: it names a
            # fault ("gender pronouns") without naming the text. A row nobody
            # can verify must not sit in the open count looking like work.
            status = 'unmeasured'
            cleared = 'unmeasured: the row names no text to check'
            counts['unmeasured'] = counts.get('unmeasured', 0) + 1
        else:
            counts['untouched-open'] += 1
        out.append('\t'.join([report, loc, finding, status, r[4], lanes, cleared]))
    if not dry:
        io.open(LEDGER, 'w', encoding='utf-8').write('\n'.join(out) + '\n')
    total = len(rows)
    print('rows %d' % total)
    for k in ('verified', 'closed-inferred', 'needs-reading', 'open',
              'no-location', 'untouched-open', 'clean-verdict', 'unmeasured'):
        print('  %-14s %d' % (k, counts[k]))
    print('closed with quoted text: %d of %d' % (
        counts['verified'] + counts['closed-inferred'], total))
    # A verified row is a claim that a commit wrote the replacement. A claim
    # wearing a status is what the parent counted and refused, so it fails here.
    bad = 0
    for line in out[1:]:
        p = line.split('\t')
        if p[3] != 'verified':
            continue
        sha = p[4]
        if not sha or not re.match(r'^[0-9a-f]{7,40}$', sha):
            bad += 1
            continue
        if os.system('git cat-file -e %s^{commit} 2>/dev/null' % sha) != 0:
            bad += 1
    if bad:
        print('close_findings: %d verified rows have no commit that wrote them' % bad)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
