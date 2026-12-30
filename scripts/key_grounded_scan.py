#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Is the keyed answer anywhere in the clip the item asks about?

Every listen item names its clip, and this check resolves that name and asks one question:
does any line of that dialogue carry the key's own words? A key whose words appear nowhere
in the clip is either attached to the wrong dialogue or answering a different question.

Resolution is by name, not by the reveal quote. The first version found the dialogue by
matching the quoted line, which worked for 533 of the 1140 items and silently left the rest
unread - an instrument that reports on the half it can reach. Now a row item takes the
dialogue id it sits under in src/listening.ts, and an exam item takes its unit's dialogue by
its listenIndex, so every item resolves or is reported as unresolved.

It also asks a second question of the same items: is the item's own reveal quote - the line the
app shows after an answer - a line of the clip it plays? A quote that sits in no dialogue at
all was written for a clip that does not exist in the tree, and where it states a different
fact the key is suspect too. That test is the one that found the real faults; the key-word
test found mostly paraphrase.

What it cannot do: judge meaning. Paraphrase is normal - «He will be dismissed» against «his
dismissal will come» shares no stem and is right - so a row here is a candidate to read, not
a fault.

Run: python3 scripts/key_grounded_scan.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
STOP = set('''the and that with from this have will not for was were has had you your they them his her its but who what when where does did are our about into out off over then than there their been being all any can could would should may might must more most some such only also just after before when while'''.split())
# 'one' is not a stop word: it is the answer to several items and a stop list that eats
# it turns the key into nothing to match.



def stems(x):
    """Words a key and a line can share, and what it costs to miss one.

    Three characters after a suffix strip, not five-letter prefixes. Five missed
    uphold/upheld and vote/voting and reported good items as keys the clip never says; four
    missed them too. Stripping ing/ed/es/s/ly/d and taking three characters catches both
    pairs. Digits count as words - "since 2019" against "I started in 2019" was a candidate
    until they did - and "one" is not a stop word, because it is the answer to several items.

    What this costs: three characters is loose, so count/counter and claim/clam share a
    stem and a clip that says the neighbouring word clears a key it should not. That is the
    price of not teaching the next reader to ignore this check, and the quote test above is
    the one that finds real faults.
    """
    out = set()
    for w in re.findall(r"[a-z]{3,}|[0-9]{4}", (x or '').lower()):
        if w in STOP:
            continue
        if len(w) >= 4:
            for suf in ('ing', 'ed', 'es', 's', 'ly', 'd'):
                if w.endswith(suf) and len(w) - len(suf) >= 3:
                    w = w[:-len(suf)]
                    break
        out.add(w[:3])
    return out


def _arrays(text):
    """Every dialogue array in one file, whatever shape it is written in.

    Two shapes exist: a module that exports the array (`= [ ... ]`), which is every
    *dialogues.ts, and a module that holds it under a key (`"dialogues": [ ... ]`), which is
    src/data/core.ts with D1 to D44. Reading only the first shape left 44 dialogues - and every
    listen item that names one of them - outside the instrument, silently, which is the failure
    this file's header is about. Both shapes are read now.
    """
    out = []
    for m in re.finditer(r'=\s*\[|"dialogues"\s*:\s*\[', text):
        start = text.index('[', m.start())
        depth = 0
        j = start
        while j < len(text):
            c = text[j]
            if c == '[':
                depth += 1
            elif c == ']':
                depth -= 1
                if depth == 0:
                    break
            j += 1
        try:
            arr = json.loads(text[start:j + 1])
        except ValueError:
            continue
        if isinstance(arr, list):
            out.append(arr)
    return out


def dialogues():
    out = {}
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        text = io.open(path, encoding='utf-8').read()
        for arr in _arrays(text):
            for d in arr:
                if isinstance(d, dict) and d.get('id') and d.get('lines'):
                    out[d['id']] = ' '.join((l.get('en') or '') for l in d['lines'])
    return out


def unit_dialogues():
    """Each unit's dialogues in the order the unit plays them."""
    out = {}
    for path in glob.glob(os.path.join(DATA, '*dialogues.ts')):
        unit = os.path.basename(path)[:-len('dialogues.ts')].upper()
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        out[unit] = [d['id'] for d in arr if d.get('id')]
    return out


def whys():
    """Question text -> the reveal quote, straight out of src/listening.ts."""
    text = io.open(os.path.join(ROOT, 'src', 'listening.ts'), encoding='utf-8').read()
    out = {}
    for m in re.finditer(r'\{ q: "([^"]+)", options: \[.*?\], answer: (\d+), why: (\"[^\"]*\"|\'[^\']*\')', text, re.S):
        out[m.group(1)] = m.group(3).strip('"\'')
    return out


def norm(x):
    return re.sub(r'[^a-z0-9 ]', '', (x or '').lower()).strip()


def rows():
    text = io.open(os.path.join(ROOT, 'src', 'listening.ts'), encoding='utf-8').read()
    for m in re.finditer(r'(D\d+)\s*:\s*\[', text):
        did = m.group(1)
        j = m.end()
        depth = 1
        while j < len(text) and depth:
            if text[j] == '[':
                depth += 1
            elif text[j] == ']':
                depth -= 1
            j += 1
        block = text[m.end():j - 1]
        for it in re.finditer(
                r'\{\s*(?://[^\n]*\n\s*)*q:\s*"([^"]+)"\s*,\s*(?://[^\n]*\n\s*)*'
                r'options:\s*\[(.*?)\]\s*,\s*(?://[^\n]*\n\s*)*answer:\s*(\d+)\s*,\s*'
                r'(?://[^\n]*\n\s*)*why:\s*(\"[^\"]*\"|\'[^\']*\')', block, re.S):
            opts = [a or b for a, b in re.findall(r'"([^"]*)"|\'([^\']*)\'', it.group(2))]
            if opts and int(it.group(3)) < len(opts):
                yield ('listening.ts', it.group(1), opts, int(it.group(3)), did, None)


def exams():
    for path in sorted(glob.glob(os.path.join(DATA, '*exam.ts'))):
        unit = os.path.basename(path)[:-len('exam.ts')].upper()
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        for it in arr:
            if it.get('kind') == 'listen' and it.get('options') and isinstance(it.get('answer'), int):
                if it['answer'] < len(it['options']):
                    idx = it.get('listenIndex')
                    m2 = re.search(r'listening\s*(\d)', it.get('prompt') or '', re.I)
                    n = idx if isinstance(idx, int) else (int(m2.group(1)) if m2 else None)
                    yield (os.path.basename(path), it.get('prompt') or '', it['options'], it['answer'], None, (unit, n))


def main():
    listing = '--list' in sys.argv
    dlg = dialogues()
    by_unit = unit_dialogues()
    read = 0
    unresolved = 0
    short_key = 0
    flagged = []
    unquoted = []
    quote = whys()
    for where, q, options, ans, did, unit_ref in list(rows()) + list(exams()):
        read += 1
        if not did:
            unit, n = unit_ref
            ids = by_unit.get(unit) or []
            did = ids[n - 1] if n and 0 < n <= len(ids) else None
        if not did or did not in dlg:
            unresolved += 1
            continue
        w = quote.get(q)
        if w and len(norm(w)) > 18 and norm(w) not in norm(dlg[did]):
            unquoted.append((where, q, w, did))
        key = options[ans]
        # A key shorter than three letters has no stem to compare - «no», «an ID» - and used to be
        # reported as a key the clip never says, which it cannot know. Counted, not flagged.
        if not stems(key):
            short_key += 1
            continue
        if stems(key) & stems(dlg[did]):
            continue
        flagged.append((where, q, key, did))
    if listing:
        for where, q, key, did in flagged:
            print('  %s: %s' % (where, q[:80]))
            print('      key «%s» shares no word with %s, which never says it' % (key, did))
    if listing:
        for where, q, w, did in unquoted:
            print('  %s: %s' % (where, q[:80]))
            print('      reveal quote «%s» is not a line of %s' % (w[:70], did))
    print('key_grounded_scan: %d item(s) whose reveal quote is not a line of the clip they play. '
          'That one is a fault, not a paraphrase: the app shows the learner a sentence the audio '
          'never says.' % len(unquoted))
    print('key_grounded_scan: %d listen item(s) read, %d resolved to their clip, %d could not be '
          'resolved, %d whose key is too short to compare («no», «an ID»), %d with a key the clip '
          'never says. Paraphrase is normal, so a row here is a candidate: read it against the '
          'dialogue before calling it a fault.'
          % (read, read - unresolved, unresolved, short_key, len(flagged)))
    return 1 if (flagged or unquoted) else 0


if __name__ == '__main__':
    sys.exit(main())
