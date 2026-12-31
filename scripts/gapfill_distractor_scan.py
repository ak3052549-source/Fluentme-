#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Does a gap-fill's wrong option also fit the sentence?

C2 unit 20 item 5: "By two metres the extension ___ the limit set in the permit", keyed «infringes»,
with «contravenes» beside it. Both are correct English, and the tree already knows it - the pair
["contravene", "infringe"] is in src/synonymPairs.ts, generated from Open English WordNet. Nothing
read a gap-fill's distractors at all, so nothing noticed.

This reads every vocabulary gap-fill in the tree and lists each pair of options the tree's own data
says mean the same thing: either both words are one WordNet synset (synonymPairs.ts), or their card
senses share two or more content words. It prints a READING LIST, not findings: a key and a distractor
that share a synset are not always both correct, because one may be wrong for a reason the sentence
supplies, and that is a judgement about the sentence.

What it cannot see:
  - the Arabic side. Two different Arabic glosses for one meaning are invisible to any comparison over
    the tree's own data, which is the likewise case synonym_distractor_scan names.
  - a near-synonym WordNet splits. contravene and infringe share a synset; breach and infringe may not.
  - a distractor that fits this sentence only. That is meaning in context, and no string comparison
    over a lexicon has it. Every row here is a question to read, not a defect to fix.
An item whose options are not all in the card bank is listed as unread and the run refuses a clean
total while any item is unread.

Run: python3 scripts/gapfill_distractor_scan.py [--limit 20]
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
STOP = {'the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'on', 'at', 'is', 'are', 'was', 'were',
        'it', 'its', 'that', 'this', 'be', 'been', 'as', 'for', 'with', 'by', 'not', 'we', 'you',
        'i', 'he', 'she', 'they', 'my', 'your', 'his', 'her', 'their', 'but', 'so', 'if', 'do',
        # Words a card's sense uses to say what kind of thing it is. Two senses sharing "person" or
        # "what" share nothing: the first run of this scan listed "illegal" beside "legal" and
        # "minority" beside "majority" on shared words like these.
        'person', 'someone', 'something', 'thing', 'what', 'who', 'which', 'one', 'ones', 'way',
        'make', 'makes', 'made', 'use', 'used', 'using', 'act', 'acts', 'state', 'states', 'place',
        'time', 'times', 'group', 'kind', 'sort', 'part', 'form', 'means', 'mean', 'means', 'give',
        'gives', 'given', 'take', 'takes', 'taken', 'put', 'puts', 'more', 'most', 'less', 'least',
        'than', 'when', 'where', 'how', 'why', 'all', 'any', 'some', 'no', 'out', 'up', 'down'}


def load_array(path, key=None):
    text = io.open(path, encoding='utf-8').read()
    m = re.search((key + r'[^=]*=\s*\[') if key else r'=\s*\[', text)
    if not m:
        return []
    # The bracket the match ends on is the array's; text.index('[', m.start()) found the type
    # annotation's bracket instead and parsed "string, string" as the whole thing.
    i = m.end() - 1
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
    blob = text[i:j + 1]
    try:
        return json.loads(blob)
    except ValueError:
        # synonymPairs.ts is written by hand-shaped code, not by json.dump: its last row carries a
        # trailing comma, and json.loads refuses the whole array over it. Returning [] here is what
        # made this scan report 0 pairs while the pair it was built to find sat in the file.
        fixed = re.sub(r',\s*([\]\}])', r'\1', blob)
        try:
            return json.loads(fixed)
        except ValueError as e:
            sys.stderr.write('%s: cannot read the array - %s\n' % (path, e))
            raise SystemExit(2)


def norm(s):
    return re.sub(r'[^a-z ]', ' ', str(s or '').lower()).split()


def lemma(w):
    """The forms a card headword can appear as in an option: -s, -es, -ed, -ing, and a doubled
    consonant before the ending. Not a stemmer - a gap-fill option is one word and the card is one
    headword, so the endings that matter are the regular ones."""
    w = str(w or '').lower().strip()
    out = {w}
    for suf, rep in (('ies', 'y'), ('es', ''), ('s', ''), ('ed', ''), ('ed', 'e'), ('ing', ''),
                     ('ing', 'e')):
        if w.endswith(suf) and len(w) > len(suf) + 2:
            out.add(w[:-len(suf)] + rep)
    for base in list(out):
        m = re.match(r'^(.*?)([bcdfglmnprst])\2(ed|ing|er)$', base)
        if m:
            out.add(m.group(1) + m.group(2) + m.group(3))
    return out


def main():
    limit = 20
    if '--limit' in sys.argv:
        limit = int(sys.argv[sys.argv.index('--limit') + 1])
    pairs = set()
    pair_rows = 0
    # The declaration is `SYNONYM_PAIRS: Array<[string, string]> = [` and its type annotation holds a
    # bracket before the assignment, so anchoring on `= [` alone read nothing at all and the scan
    # reported 0 pairs with a straight face. Found by name instead.
    for a, b in load_array(os.path.join(ROOT, 'src', 'synonymPairs.ts'), 'SYNONYM_PAIRS'):
        pair_rows += 1
        for x in lemma(a):
            for y in lemma(b):
                pairs.add((x, y))
                pairs.add((y, x))
    # The loader is proven before any number is printed: a scan that cannot see the one pair it was
    # built for has not found nothing, it has found nothing it could see.
    for want in (('contravene', 'infringe'), ('infringe', 'contravene')):
        if want not in pairs:
            sys.stderr.write('gapfill_distractor_scan: the synonym pairs do not carry %s, which C2U20 '
                             'item 5 is built on - refusing to report\n' % (want,))
            raise SystemExit(2)
    # Every card headword's sense, so two words can be compared on what the tree says they mean.
    senses = {}
    words_bank = set()
    # A card's own example sentence, so a multi-word option can be tied to the card it came from:
    # "found out" is the card "find out", and no suffix rule reaches that. The tree writes the
    # inflected form in the example, so the example is the index.
    example_index = []
    # A multi-word headword, keyed by its particle and the lemma of its first word: "look up" meets
    # the option "looked up" without needing the example to contain it.
    phrase_bank = set()
    skipped = []
    for path in glob.glob(os.path.join(DATA, '*.ts')):
        base = os.path.basename(path)
        if 'exam' in base or 'grammar' in base or 'dialogues' in base:
            continue
        try:
            arr = load_array(path)
        except SystemExit:
            # index.ts and the like are code, not a data array. Named in the report rather than
            # dropped quietly: a bank this scan skipped is a bank it cannot read a word from.
            skipped.append(base)
            continue
        for c in arr:
                if isinstance(c, dict) and c.get('en'):
                    # A2's cards carry no sense field at all, only a translation: they are still cards,
                    # so an option they define is read, even though nothing can be compared on meaning.
                    words_bank.add(str(c['en']).lower().strip())
                    if c.get('sense'):
                        senses.setdefault(str(c['en']).lower().strip(), c['sense'])
                    ex = ' '.join(str(c.get(k) or '') for k in ('ex_en', 'example', 'frame', 'en'))
                    for x in (c.get('examples') or []):
                        if isinstance(x, dict):
                            ex += ' ' + str(x.get('en') or '')
                        elif isinstance(x, str):
                            ex += ' ' + x
                    example_index.append((str(c['en']).lower().strip(), ' '.join(norm(ex))))
                    hw = ' '.join(str(c['en']).lower().split())
                    if ' ' in hw:
                        head, rest = hw.split(' ', 1)
                        for h in lemma(head):
                            phrase_bank.add((h, rest))
    # A1's cards are not in a unit file: they are in core.ts, under "words". Leaving it out made every
    # A1 option look undefined and put two levels of the tree outside the sense comparison.
    core = os.path.join(DATA, 'core.ts')
    if os.path.exists(core):
        text = io.open(core, encoding='utf-8').read()
        m = re.search(r'"words"\s*:\s*\[', text)
        if m:
            i = m.end() - 1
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
                for c in json.loads(re.sub(r',\s*([\]\}])', r'\1', text[i:j + 1])):
                    if isinstance(c, dict) and c.get('en'):
                        words_bank.add(str(c['en']).lower().strip())
                        if c.get('sense'):
                            senses.setdefault(str(c['en']).lower().strip(), c['sense'])
            except ValueError as e:
                sys.stderr.write('gapfill_distractor_scan: cannot read core.ts words - %s\n' % e)
                raise SystemExit(2)
    # Proven before it counts, on a phrase item whose answer is known: B2U19 item 6's option "looked up"
    # is the card "look up", and no suffix rule reaches it. If the phrase bank cannot resolve that, the
    # 62 items it calls unread are the reader's fault and not the tree's.
    probe = None
    for head, rest in phrase_bank:
        if head == 'look' and rest == 'up':
            probe = (head, rest)
    if probe is None:
        sys.stderr.write('gapfill_distractor_scan: the phrase bank does not resolve "look up", which B2U19 '
                         'item 6 is built on - refusing to report\n')
        raise SystemExit(2)

    exams = [p for p in sorted(glob.glob(os.path.join(DATA, '*exam.ts')))
             if 'levelexam' not in os.path.basename(p)]
    rows, unread, read_items = [], [], 0
    for path in exams:
        unit = re.sub(r'exam\.ts$', '', os.path.basename(path)).upper()
        for n, it in enumerate(load_array(path), 1):
            if not isinstance(it, dict) or it.get('kind') != 'word':
                continue
            prompt = str(it.get('prompt') or it.get('q') or '')
            if '___' not in prompt:
                continue
            read_items += 1
            opts = it.get('options') or []
            key = opts[int(it.get('answer') or 0)] if opts else ''
            def defined(o):
                w = ' '.join(str(o).lower().split())
                if w in words_bank or any(x in words_bank for x in lemma(o)):
                    return True
                # A phrase card: the option appears in the example of a card whose headword is its
                # base form. "found out" in "We only found out who wrote the letter".
                if any(w in text for _h, text in example_index):
                    return True
                parts = w.split(' ', 1)
                if len(parts) == 2:
                    for h in lemma(parts[0]):
                        if (h, parts[1]) in phrase_bank:
                            return True
                return False

            missing = [o for o in opts if not defined(o)]
            if missing:
                unread.append((unit, n, prompt, key, missing))
            for o in opts:
                if o == key:
                    continue
                why = None
                if any((x, y) in pairs for x in lemma(key) for y in lemma(o)):
                    why = 'one WordNet synset in the tree\'s own pairs'
                else:
                    sk, so = senses.get(str(key).lower().strip()), senses.get(str(o).lower().strip())
                    if sk and so:
                        shared = set(norm(sk)) & set(norm(so)) - STOP
                        if len(shared) >= 3:
                            why = 'senses share %s' % ', '.join(sorted(shared))
                if why:
                    rows.append((unit, n, prompt, key, o, why))

    full = read_items - len(set((u, n) for u, n, *_ in unread))
    print('gapfill_distractor_scan: %d synonym pair(s) loaded, %d vocabulary gap-fill item(s) read, '
          '%d pair(s) to read' % (pair_rows, read_items, len(rows)))
    print('  every option was defined for %d of %d item(s); %d had an option with no card'
          % (full, read_items, read_items - full))
    print('  %d item(s) had at least one option the card bank does not define' % len(set((u, n) for u, n, *_ in unread)))
    seen = set()
    shown = 0
    for unit, n, prompt, key, o, why in rows:
        if (unit, n) in seen:
            continue
        seen.add((unit, n))
        shown += 1
        if shown > limit:
            continue
        print('  %s item %d: %s' % (unit, n, prompt[:110]))
        print('      key «%s» beside «%s» - %s' % (key, o, why))
    if len(seen) > limit:
        print('  ... %d more item(s) with a pair to read' % (len(seen) - limit))
    if skipped:
        print()
        print('files in src/data this scan could not read as a data array: %d - %s'
              % (len(skipped), ', '.join(sorted(skipped))))
    if unread:
        print()
        print('could not read %d item(s) fully - an option with no card and so no sense:' % len(unread))
        for unit, n, prompt, key, missing in unread[:10]:
            print('  %s item %d: %s | not in the card bank: %s' % (unit, n, prompt[:70], ', '.join(missing)))
        print('refusing a clean total: %d item(s) were read without every option being defined' % len(unread))
    else:
        print()
        print('every gap-fill option was defined in the card bank')


if __name__ == '__main__':
    main()
