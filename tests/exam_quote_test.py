#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every exam reason that quotes a sentence must quote its own unit's dialogue.

Every quotation in a reason must be in the dialogue, not merely one of them: a
reason that quotes the line and then adds a paraphrase in quotation marks still
puts words in the audio's mouth.

src/listening.ts has listen_quote_test; the exam files carry their own listening
items with their own reasons, and nothing checked them. 18 of B2's 120 quoting
reasons turned out to quote wording the dialogue does not contain: a paraphrase
in quotation marks, offered to the learner as the evidence for the answer.

The 18 found by the read are in docs/b2/exam-quote-backlog.tsv, one per line as
unit<TAB>prompt. The test fails on any reason that quotes what its unit does not
say and is not on that list, so the class cannot come back with the next unit,
and the list may only shrink: a listed item that is now correct is reported so it
can be removed.

Widened on 20 December 2026, from the second axis of the scope audit: the source of
a quoted reason is not always the dialogue. A grammar or pattern reason copies the
box it belongs to, and a word reason can copy the card's sense line, which is what
unit 6's average reason did before the sense was corrected and the copy lagged. So
a listening reason must still quote the dialogue and nothing else, and every other
kind may quote its own box, its own card example or its own sense line, with the
nearest source named when it matches none of them.

Run: python3 tests/exam_quote_test.py [--list]
"""
import difflib
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BACKLOG = os.path.join(ROOT, 'docs/b2/exam-quote-backlog.tsv')


def norm(x):
    x = x.lower()
    x = re.sub(r'[^a-z0-9 ]+', ' ', x)
    return re.sub(r'\s+', ' ', x).strip()


def said(quote, text):
    if '...' in quote:
        pos = 0
        for part in re.split(r'\.\.\.+', quote):
            frag = norm(part)
            if not frag:
                continue
            k = text.find(frag, pos)
            if k < 0:
                return False
            pos = k + len(frag)
        return True
    return norm(quote) in text


def box_sentences(unit):
    """Every sentence the unit teaches: grammar forms and examples, pattern boxes,
    card examples, each with the name of the thing that carries it.

    A reason is a typed copy of a line, and the line it copies is not always in the
    dialogue. The C2 read found exam reasons that had copied a card's sense line and
    then drifted when the sense was corrected (unit 6, average), and grammar and
    pattern reasons that copy their own box. Nothing compared those copies to their
    source, which is the same fault as the listening quotes with a different source.
    """
    out = []
    gp = os.path.join(ROOT, 'src/data/%sgrammar.ts' % unit)
    if os.path.exists(gp):
        for g in load(gp):
            for i, f in enumerate(g.get('forms') or [], 1):
                if f.get('example'):
                    out.append(('%s form %d' % (g['id'], i), f['example']))
            for i, e in enumerate(g.get('examples') or [], 1):
                if isinstance(e, str):
                    out.append(('%s example %d' % (g['id'], i), e))
    cp = os.path.join(ROOT, 'src/data/%s.ts' % unit)
    if os.path.exists(cp):
        text = io.open(cp, encoding='utf-8').read()
        for card in load(cp):
            if card.get('ex_en'):
                out.append(('%s example' % card.get('id'), card['ex_en']))
            if card.get('sense'):
                out.append(('%s sense' % card.get('id'), card['sense']))
        m = re.search(r'export const ([A-Z0-9_]*_PATTERNS)\s*(?::[^=]*)?=', text)
        if m:
            i = text.index('[', m.end())
            for j, pat in enumerate(json.JSONDecoder().raw_decode(text[i:])[0], 1):
                if pat.get('en'):
                    out.append(('%s pattern %d' % (pat.get('id') or unit, j), pat['en']))
    return out


def load(path):
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.find('['):])[0]


def scan():
    bad = []
    checked = 0
    for p in sorted(glob.glob(os.path.join(ROOT, 'src/data/*exam.ts'))):
        unit = os.path.basename(p)[:-len('exam.ts')]
        dp = os.path.join(ROOT, 'src/data/%sdialogues.ts' % unit)
        a1 = None
        if not os.path.exists(dp):
            try:
                import unit_files as _U
                a1 = _U.dialogues_for(unit)
            except Exception:
                a1 = None
        if a1:
            # A1 keeps its dialogues in core.ts; the same quotes are checked against
            # them, in the order the unit's step list numbers them.
            texts = [norm(' '.join(l['en'] for l in d['lines'])) for d in a1]
            for q in load(p):
                if not isinstance(q, dict):
                    continue
                quotes = re.findall(r'"([^"]+)"', q.get('why') or '')
                if not quotes:
                    continue
                checked += 1
                for quote in quotes:
                    n = norm(quote)
                    if not any(n in t or t in n for t in texts):
                        bad.append((unit, 'listen', 'reason quotes %r, which the unit does not say' % quote[:60]))
            continue
        if not os.path.exists(dp):
            # A unit with no dialogue file has nothing to quote. A unit that asks a
            # listening question and has no dialogue file is a hole this check used
            # to skip in silence, and the green line then covered the quotes it
            # never read.
            items = load(p)
            listening = [q for q in items if isinstance(q, dict) and q.get('kind') == 'listen']
            # A level paper's listening items are purpose-written passages with
            # their own clips (A1P1...), not quotes from a unit dialogue, so a
            # level file legitimately has listening items and no dialogues.
            passage = re.compile(r'^[A-C][12]P\d+$')
            if listening and all(passage.match(str(q.get('audioId') or '')) for q in listening):
                continue
            if listening:
                bad.append((unit, 'listen', 'listening items but no dialogues file'))
            continue
        texts = [norm(' '.join(l['en'] for l in d['lines'])) for d in load(dp)]
        boxes = box_sentences(unit)
        for q in load(p):
            if not isinstance(q, dict):
                continue
            quotes = re.findall(r'"([^"]+)"', q.get('why') or '')
            if not quotes:
                continue
            checked += 1
            # A listening reason is answered from the audio, so its quote must be in
            # the dialogue and nowhere else. Every other kind may quote the box it
            # belongs to, and the check then holds that copy to its source.
            pool = texts if q.get('kind') == 'listen' else texts + [norm(t) for _, t in boxes]
            if not all(any(said(x, t) for t in pool) for x in quotes):
                # Name both strings. A quote in a reason is a copy of a line, and
                # when the line is widened the copy lags behind it; saying only
                # that the quote is missing leaves the writer to find which line
                # it used to match. The nearest line is printed with its id.
                miss = next(x for x in quotes if not any(said(x, t) for t in pool))
                best, best_score = None, -1.0
                for d in load(dp):
                    for i, ln in enumerate(d.get('lines', []), 1):
                        score = difflib.SequenceMatcher(None, norm(miss), norm(ln.get('en') or '')).ratio()
                        if score > best_score:
                            best, best_score = '%s:%d %r' % (d.get('id'), i, ln.get('en')), score
                for name, sentence in boxes:
                    score = difflib.SequenceMatcher(None, norm(miss), norm(sentence)).ratio()
                    if score > best_score:
                        best, best_score = '%s %r' % (name, sentence), score
                bad.append((unit, q.get('prompt', '')[:70], '%s | nearest source: %s' % (miss[:70], best)))
    return checked, bad


def backlog():
    if not os.path.exists(BACKLOG):
        return set()
    rows = set()
    for line in io.open(BACKLOG, encoding='utf-8'):
        if line.strip() and not line.startswith('#'):
            parts = line.rstrip('\n').split('\t')
            if len(parts) >= 2:
                rows.add((parts[0], parts[1]))
    return rows


def main():
    checked, bad = scan()
    known = backlog()
    new = [b for b in bad if (b[0], b[1]) not in known]
    cleared = [k for k in known if not any(b[0] == k[0] and b[1] == k[1] for b in bad)]
    if '--list' in sys.argv:
        for u, p, w in bad:
            print('%s\t%s\t%s' % (u, p, w))
    for u, p, w in new:
        print('FAIL %s: reason quotes %r, which the unit does not say: %s' % (u, w, p))
    for u, p in cleared:
        print('NOTE %s: %r is on the backlog but now quotes correctly; remove it' % (u, p))
    print('exam_quote_test: %d quoting reason(s) checked, %d not in their dialogue, '
          '%d on the backlog, %d new' % (checked, len(bad), len(bad) - len(new), len(new)))
    return 1 if new else 0


if __name__ == '__main__':
    sys.exit(main())
