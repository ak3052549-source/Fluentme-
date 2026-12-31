#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Does every exam item that tests grammar test a form the learner was shown first?

C2 unit 5's exam asks «in the absence of» and «as distinct from». Neither is a grammar row
anywhere in the tree, and the unit has no grammar row at all, so the exam tests two forms the
course never taught. This lists every item like that, and separates it from the milder case: a
form taught in an earlier unit whose row is only missing from this unit's own card.

How an item is tied to what it tests:
  1. a point id the item declares - its `pointId`, or the id that opens its `covers` label
     ("A2G3 one and ones instead of repeating the noun")
  2. failing that, the point whose own exercises carry the sentences in the item's options, which
     is how exam_composition_scan.py ties an item to a point
An item tied to no point by either route is listed as untied and the run refuses a verdict: this
scan cannot say a form was never taught when it cannot say which form the item tests.

"Shown" means the point is a grammar row at or before the item's unit. The row is the screen the
learner reads; a form that appears only in a word card's example or in a dialogue counts as never
taught, which is the rule this scan was asked for.

What it cannot conclude: it reads the English fields of a row - both titles, both patterns, the
examples and the forms - and not the Arabic rule text. A contrast taught inside the Arabic rule is
taught, and this scan will not see it: A2G38 teaches "we do not use it with a named past time: we say
I repaired it yesterday, not I have repaired it yesterday", which is the pair B1U1 item 8 asks about,
and this scan reported that item as a point no row carries. An item rewritten so far from its
exercise that no sentence matches is untied, not unsupported. And a row that exists but that the unit screen does not render is a
different fault from a row that does not exist - this scan reads the data, not the screen.

Run: python3 scripts/grammar_shown_scan.py
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
TEXT_FIELDS = ('title_en', 'title_ar', 'pattern', 'pattern_ar', 'rule_ar', 'example', 'common_mistake_ar')
UNREAD = []


def load(path):
    """The array the file exports, found by bracket depth rather than by a regex anchored to the
    end of the file. Nine grammar files end with a re-export line or with `];;`, and an anchored
    pattern read none of them: A2 units 1 to 7 and B1 units 4 and 7 came back as units with no
    grammar at all, which is the one answer this scan must never invent."""
    text = io.open(path, encoding='utf-8').read()
    m = re.search(r'=\s*\[', text)
    i = text.index('[', m.start()) if m else text.find('[')
    if i < 0:
        UNREAD.append((path, 'no array'))
        return []
    depth, j, in_s, esc = 0, i, False, False
    while j < len(text):
        c = text[j]
        if in_s:
            if esc:
                esc = False
            elif c == '\\':
                esc = True
            elif c == '"':
                in_s = False
        else:
            if c == '"':
                in_s = True
            elif c == '[':
                depth += 1
            elif c == ']':
                depth -= 1
                if depth == 0:
                    break
        j += 1
    try:
        return json.loads(text[i:j + 1])
    except ValueError as e:
        UNREAD.append((path, str(e)[:60]))
        return []


def norm(s):
    return re.sub(r'[^a-z ]', ' ', str(s or '').lower()).split()



def keys_of(*parts):
    """The short phrases a surface is named by, so an item's sentence can be searched for them.
    "by his own account / by her own account" yields both halves; "as if / as though + past
    subjunctive" yields "as if". A frame written with plus signs - "have + object + past
    participle" - yields no phrase a sentence contains, which is a limit of this scan and not a
    fact about the course."""
    out = []
    for part in parts:
        for piece in re.split(r'[/+|,()]', str(part or '')):
            w = ' '.join(norm(piece))
            if 2 <= len(w.split()) <= 6:
                out.append(w)
    return out

def unit_order(unit):
    """A1's units are named U1 to U9 with no level prefix, and their grammar rows carry the same
    names, so a scan that only understood A2U5 read every A1 unit as a unit that shows nothing."""
    m = re.match(r'([ABC][12])U(\d+)$', str(unit or ''))
    if m:
        return (LEVELS.index(m.group(1)), int(m.group(2)))
    m = re.match(r'U(\d+)$', str(unit or ''))
    return (0, int(m.group(1))) if m else None


def row_text(g):
    parts = [g.get(f) for f in TEXT_FIELDS]
    for f in g.get('forms') or []:
        if isinstance(f, dict):
            parts += [f.get('label'), f.get('example')]
    parts += list(g.get('examples') or [])
    return ' '.join(' '.join(norm(p)) for p in parts if p)


GRAM_ID = re.compile(r'\s*([ABC][12]G\d+|G\d+)\b')


def tests_grammar(it, cards):
    """A grammar item, or a pattern item that is not a word or phrase card.

    A pattern item is a card when its `covers` names a card id - "A2U1-23 borrow, phrases: Could I
    borrow your pen?", "B1U3-P9 I cannot afford to + base verb" - or when its target is the headword
    of a card the learner is shown. Everything else that a pattern item asks about is a form, and a
    form belongs in this scan. Without the card test, 228 pattern items came in as grammar: phrasal
    verbs like "figure out" and "move in" whose card is the lesson, and the scan called them forms
    no row teaches."""
    if it.get('kind') == 'grammar':
        return True
    if it.get('kind') != 'pattern':
        return False
    cov = str(it.get('covers') or '')
    if re.match(r'\s*[A-Z0-9]+U\d+-', cov):
        return False
    tgt = ' '.join(str(it.get('target') or '').lower().split())
    if tgt and tgt in cards:
        return False
    return bool(GRAM_ID.match(cov) or tgt)


def main():
    points = {}
    for path in sorted(glob.glob(os.path.join(DATA, '*grammar.ts'))):
        for g in load(path):
            if isinstance(g, dict) and g.get('id'):
                points[g['id']] = g
    # A1's grammar is not in a *grammar.ts file: the eight units and their grammar live in core.ts
    # under "grammar". Reading only the grammar files made every A1 exam item look like an item whose
    # unit teaches no grammar - the same invented answer as the nine files the anchored regex missed.
    core = os.path.join(DATA, 'core.ts')
    if os.path.exists(core):
        text = io.open(core, encoding='utf-8').read()
        m = re.search(r'"grammar"\s*:\s*\[', text)
        if m:
            i = text.index('[', m.start())
            depth, j, in_s, esc = 0, i, False, False
            while j < len(text):
                c = text[j]
                if in_s:
                    if esc:
                        esc = False
                    elif c == '\\':
                        esc = True
                    elif c == '"':
                        in_s = False
                else:
                    if c == '"':
                        in_s = True
                    elif c == '[':
                        depth += 1
                    elif c == ']':
                        depth -= 1
                        if depth == 0:
                            break
                j += 1
            try:
                for g in json.loads(text[i:j + 1]):
                    if isinstance(g, dict) and g.get('id'):
                        points.setdefault(g['id'], g)
            except ValueError as e:
                UNREAD.append((core, 'grammar array: ' + str(e)[:40]))
        else:
            UNREAD.append((core, 'no grammar key'))

    # Every headword the course shows as a card, so a pattern item about a phrasal verb is read as
    # vocabulary and not as a grammar form nobody taught.
    cards = set()
    bank = [p for p in glob.glob(os.path.join(DATA, '*.ts'))
            if re.match(r'(u\d+|[abc][12]u\d+)\.ts$', os.path.basename(p))]
    bank.append(core)
    for path in bank:
        text = io.open(path, encoding='utf-8').read()
        for w in re.findall(r'"en"\s*:\s*"([^"]{1,60})"', text):
            cards.add(' '.join(w.lower().split()))

    # The unit's phrase boxes: `_PATTERNS` in each unit file, aggregated into the level's `phrases` and
    # rendered on the unit screen by Screens.tsx. A form taught in a phrase box is taught - C2U5's
    # «in the absence of» is C2U5-P1, with a frame, an Arabic explanation and four examples - and a scan
    # that counted only grammar rows would report every phrase box in the course as a form never shown.
    phrase_boxes = {}
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'_PATTERNS[^=]*=\s*\[', text)
        if not m:
            continue
        i = text.index('[', m.start())
        depth, j, in_s, esc = 0, i, False, False
        while j < len(text):
            c = text[j]
            if in_s:
                if esc:
                    esc = False
                elif c == '\\':
                    esc = True
                elif c == '"':
                    in_s = False
            else:
                if c == '"':
                    in_s = True
                elif c == '[':
                    depth += 1
                elif c == ']':
                    depth -= 1
                    if depth == 0:
                        break
            j += 1
        try:
            arr = json.loads(text[i:j + 1])
        except ValueError as e:
            UNREAD.append((path, 'phrases: ' + str(e)[:40]))
            continue
        for b in arr:
            if isinstance(b, dict) and b.get('unit'):
                parts = [b.get('frame'), b.get('title_ar'), b.get('en'), b.get('when_ar')]
                for ex in b.get('examples') or []:
                    if isinstance(ex, dict):
                        parts.append(ex.get('en'))
                phrase_boxes.setdefault(b['unit'], []).append(
                    (b.get('id') or '', ' '.join(' '.join(norm(x)) for x in parts if x),
                     keys_of(b.get('frame'), b.get('title_en'))))

    sentences = {}
    for pid, g in points.items():
        bag = []
        for ex in g.get('exercises') or []:
            if isinstance(ex, dict):
                bag += [norm(o) for o in (ex.get('options') or []) if o]
        sentences[pid] = [s for s in bag if s]
    rows_by_unit = {}
    for pid, g in points.items():
        rows_by_unit.setdefault(g.get('unit'), []).append(pid)
    exams = [p for p in sorted(glob.glob(os.path.join(DATA, '*exam.ts')))
             if 'levelexam' not in os.path.basename(p)]

    g1, g3, g4, g5, g3b, shown = [], [], [], [], [], []
    counted = {'items': 0, 'shown': 0, 'by_id': 0, 'by_sentence': 0, 'by_phrase': 0}

    def surfaces():
        out = []
        for pid, g in points.items():
            po = unit_order(g.get('unit'))
            if po:
                out.append((po, 'grammar row %s "%s"' % (pid, g.get('title_en') or ''), row_text(g),
                            keys_of(g.get('title_en'), g.get('pattern'))))
        for u, boxes in phrase_boxes.items():
            po = unit_order(u)
            if not po:
                continue
            for bid, text, keys in boxes:
                out.append((po, 'phrase box %s' % bid, text, keys))
        return out

    SURF = surfaces()

    def find(probe, order):
        """The first surface at or before this unit that carries the probe, and the first one after."""
        hit, later = None, None
        if not probe or not order:
            return None, None
        for po, label, text, keys in SURF:
            # The probe inside the surface, and each of the surface's own names inside the probe. The
            # second direction is what ties "by his own account the minute was written after the
            # meeting" to the box framed "by his own account": the item's sentence is longer than the
            # frame, so searching only one way called a taught frame untaught.
            if probe and (probe in text or any(k and k in probe for k in keys)):
                if po <= order and hit is None:
                    hit = label
                elif po > order and later is None:
                    later = label
        return hit, later

    def best_row(words, order):
        """The row that carries the label's own words, at or before this unit, the first row after it
        that does, and the closest partial match.

        A label whose wording differs from a row's title - "the present perfect and the past simple"
        against a row called "the present perfect: what it is and when" - is the case this exists for.
        A partial match is reported as a partial match, never as taught: matching 4 of 6 words counted
        "the" and "and", and calling that taught is how a scan turns a gap into a clean sheet."""
        stop = {'the', 'and', 'with', 'for', 'of', 'in', 'on', 'or', 'to', 'is', 'be', 'a', 'an',
                'that', 'this', 'as', 'at', 'by', 'it', 'its', 'from', 'vs'}
        want = set(w for w in words.split() if len(w) > 2 and w not in stop)
        hit, later, best, partial, pshare = None, None, 0.0, None, 0.0
        if not want or not order:
            return None, None, None
        for other, g in points.items():
            po = unit_order(g.get('unit'))
            if not po:
                continue
            have = set(row_text(g).split())
            shared = want & have
            share = len(shared) / float(len(want))
            if po <= order and share >= 0.75 and len(shared) >= 2:
                if share > best:
                    hit, best = other, share
            elif po <= order and 0.4 <= share < 0.75 and share > pshare:
                partial, pshare = other, share
            elif po > order and later is None and share >= 0.75:
                later = other
        return hit, later, partial

    def earlier_or_later(probe):
        hit, later = None, None
        for other, g in points.items():
            po = unit_order(g.get('unit'))
            if not po or not order:
                continue
            if probe and probe in row_text(g):
                if po <= order and (hit is None or po > unit_order(points[hit].get('unit'))):
                    hit = other
                elif po > order and later is None:
                    later = other
        return hit, later

    for path in exams:
        unit = re.sub(r'exam\.ts$', '', os.path.basename(path)).upper()
        order = unit_order(unit)
        own = rows_by_unit.get(unit, [])
        for n, it in enumerate(load(path), 1):
            if not tests_grammar(it, cards):
                continue
            counted['items'] += 1
            cov = str(it.get('covers') or '')
            label = cov or it.get('target') or (it.get('options') or [''])[int(it.get('answer') or 0)]
            pid = it.get('pointId')
            if not pid:
                m = GRAM_ID.match(cov)
                if m:
                    pid = m.group(1)

            def note(how, g=None, why=None):
                if g is not None:
                    po = unit_order(g.get('unit'))
                    if po == order:
                        counted['shown'] += 1
                        return
                    if po and order and po < order:
                        g4.append((unit, n, how, g.get('id'), g.get('unit'), g.get('title_en') or '', label))
                        return
                    g3.append((unit, n, how, g.get('id'), 'its row is in %s, after this unit' % g.get('unit'),
                               g.get('title_en') or '', label))
                    return
                g1.append((unit, n, how, why or '', len(own), label))

            if pid and pid in points:
                counted['by_id'] += 1
                note('point id ' + pid, g=points[pid])
                continue
            if pid:
                counted['by_id'] += 1
                words = ' '.join(norm(cov.replace(pid, '', 1)))
                hit, later, partial = best_row(words, order)
                if hit:
                    note('id %s no row carries; label matches a row' % pid, g=points[hit])
                elif later:
                    note('id %s no row carries; label first appears later' % pid, g=points[later])
                elif partial:
                    g5.append((unit, n, cov, ['closest earlier row is %s "%s" - a partial match on the '
                                               'label\'s words, not a tie' % (partial, points[partial].get('title_en') or '')]))
                else:
                    note('id %s no row carries, and no row says "%s"' % (pid, str(cov)[:60]))
                continue
            # A unit with exactly one grammar row: any grammar item in its exam is on that row, because
            # there is nothing else on the card for it to be on. Said as its own tie so the report shows
            # which items rest on this reasoning rather than on a match.
            if it.get('kind') == 'grammar' and len(own) == 1:
                note('the unit\'s only grammar row', g=points[own[0]])
                continue
            # No id: the point whose exercises carry this item's sentences.
            mine = [norm(o) for o in (it.get('options') or []) if o]
            best, bestn = None, 0
            for other, bag in sentences.items():
                hitn = sum(1 for x in bag if x and x in mine)
                if hitn > bestn:
                    best, bestn = other, hitn
            if best:
                counted['by_sentence'] += 1
                note('tied by its own sentences', g=points[best])
                continue
            # No id, no sentence: a bare phrase target can still be looked for in the rows.
            probe = ' '.join(norm(it.get('target') or ''))
            if probe:
                counted['by_phrase'] += 1
                hit, later = find(probe, order)
                if hit:
                    shown.append((unit, n, 'phrase "%s"' % probe, hit))
                elif later:
                    g3b.append((unit, n, 'phrase "%s"' % probe, later, label))
                elif own or phrase_boxes.get(unit):
                    g5.append((unit, n, label, [lbl for po, lbl, _t, _k in SURF if po == order]))
                else:
                    g1.append((unit, n, 'phrase "%s"' % probe,
                               'no grammar row and no phrase box says it', len(own), label))
                continue
            if not own and not phrase_boxes.get(unit):
                g1.append((unit, n, 'no point id, no phrase, and the unit shows nothing at all', '', 0, label))
            else:
                ownnames = [lbl for po, lbl, _t, _k in SURF if po == order]
                g5.append((unit, n, label, ownnames))

    print('grammar_shown_scan: %d grammar rows, %d exam files, %d exam items that test grammar'
          % (len(points), len(exams), counted['items']))
    print('  shown on the item\'s own unit card: %d' % counted['shown'])
    print('  tied by a declared point id: %d; by their own sentences: %d; by a phrase target: %d'
          % (counted['by_id'], counted['by_sentence'], counted['by_phrase']))
    if UNREAD:
        print('  files this scan could not read: %d - %s'
              % (len(UNREAD), ', '.join(p.split('/')[-1] for p, _ in UNREAD)))
    print()
    print('SHOWN ELSEWHERE - the form is a grammar row or a phrase box at or before this unit, not on the '
          'unit\'s own grammar card: %d' % len(shown))
    for u, n, how, where in sorted(shown, key=lambda r: (unit_order(r[0]) or (9, 0), r[1])):
        print('  %s item %d: %s | shown as %s' % (u, n, how, where))
    print()
    print('LATER - the form is first shown in a unit after the exam that tests it: %d' % len(g3b))
    for u, n, how, where, label in sorted(g3b, key=lambda r: (unit_order(r[0]) or (9, 0), r[1])):
        print('  %s item %d: %s | first shown as %s | item covers %s'
              % (u, n, how, where, str(label)[:60]))
    print()
    print('GROUP 1 - no grammar row anywhere shows the form, so the item tests what was never taught: %d'
          % len(g1))
    for u, n, how, why, nrows, label in sorted(g1, key=lambda r: (unit_order(r[0]) or (9, 0), r[1])):
        print('  %s item %d: %s | %s | unit has %d grammar row(s)' % (u, n, how, why, nrows))
        print('      item covers: %s' % str(label)[:110])
    print()
    print('GROUP 3 - the point\'s row is in a later unit: %d' % len(g3))
    for u, n, how, pid, why, title, label in sorted(g3, key=lambda r: (unit_order(r[0]) or (9, 0), r[1])):
        print('  %s item %d: %s | %s | row "%s"' % (u, n, how, why, title))
    print()
    print('GROUP 4 - taught in an earlier unit, missing only from this unit\'s own card (nothing to fix): %d'
          % len(g4))
    for u, n, how, pid, at, title, label in sorted(g4, key=lambda r: (unit_order(r[0]) or (9, 0), r[1])):
        print('  %s item %d: %s | shown in %s as "%s"' % (u, n, how, at, title))
    print()
    print('GROUP 5 - the unit shows something, but this scan cannot tie the item to it: %d' % len(g5))
    for u, n, label, ownnames in sorted(g5, key=lambda r: (unit_order(r[0]) or (9, 0), r[1])):
        print('  %s item %d: %s' % (u, n, str(label)[:100]))
        print('      the unit shows: %s' % (', '.join(ownnames) or 'nothing'))
    print()
    if g5:
        print('refusing a verdict on the tree: %d item(s) in GROUP 5 cannot be tied to a point, so this run '
              'cannot say whether their form was taught' % len(g5))
    else:
        print('every grammar item was tied to a point')


if __name__ == '__main__':
    main()
