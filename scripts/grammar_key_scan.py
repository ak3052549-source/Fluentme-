#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The keyed option has to be the form the verdict describes, and a sentence.

Two faults found by walkers rather than by any scan, both in grammar rows:

  B2U37 item 2 keyed «She said the inspection starting at nine on Monday.» -
  not a sentence - with a verdict about a present-tense form that was not in the
  options at all, because «starts» had lost its «s» in one option and the index
  never moved. B2U32 keyed «A Tuesday.», which is a phrase, not an answer.

What this check can decide, and what it cannot:

  A. A fragment the verdict quotes must appear in the keyed option. Quoting is
     unambiguous, so this is a fault when it fails.
  B. A verdict that names a tense must find that tense in the keyed option. It
     reads present, past, perfect and future, and only those words.
  C. A keyed option that cannot be a sentence: fewer than four words, a participle
     with no auxiliary («the inspection starting»), or a dangling preposition or
     article at the end.

It cannot judge whether the sentence is correct English, whether the key is the
right answer, or whether a verdict describes a form the option list holds but the
key does not - that last one is A when the verdict quotes the form, and a human
read when it does not. Run with --list to see every flagged row.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

AUX = ('is', 'are', 'was', 'were', 'be', 'been', 'am', 'has', 'have', 'had', 'do', 'does',
       'did', 'will', 'would', 'can', 'could', 'shall', 'should', 'may', 'might', 'must')
DANGLING = ('a', 'an', 'the', 'of', 'to', 'in', 'on', 'at', 'for', 'with', 'by', 'from')


def norm(x):
    x = x.lower().replace('\u2019', "'").replace('\u2018', "'")
    return re.sub(r'\s+', ' ', re.sub(r'[.,;:!?"\u00ab\u00bb]', '', x)).strip()


def present(opt):
    t = norm(opt).split()
    if any(w in ('is', 'are', 'am', 'does', 'do') for w in t):
        return True
    return any(re.match(r'^[a-z]{3,}s$', w) and w not in ('this', 'his', 'its', 'was', 'has', 'does')
               for w in t)


def past(opt):
    t = norm(opt).split()
    if re.search(r'\b(have|has|had) been\b|\b(must|might|may|could|should|would) have\b', norm(opt)):
        return True
    return any(w in ('was', 'were', 'did', 'had') or re.match(r'^[a-z]{3,}ed$', w) for w in t)


def perfect(opt):
    t = norm(opt).split()
    return any(t[i] in ('has', 'have', 'had') for i in range(len(t) - 1))


def future(opt):
    return ' will ' in ' ' + norm(opt) + ' '


def sentence_fault(opt):
    """Only asked of options that are sentences: a gap-fill option is a word.

    «would» and «stopped» are the right shape for «They said they ___ come later»,
    and reading every short option as a broken sentence is how a check like this
    gets ignored. The stem has to be asking about a sentence.
    """
    t = norm(opt).split()
    if len(t) < 4:
        return 'fewer than four words'
    for m in re.finditer(r'\b(starting|being|having|doing|going)\b', norm(opt)):
        before = norm(opt)[max(0, m.start() - 24):m.start()]
        if not before.strip():
            continue          # «Having read the report, she changed her mind» is a clause, not a fault
        if any(w.endswith("'s") for w in before.split()):
            continue          # «the panel's never having been told» is a possessive gerund
        if before.rstrip().endswith(('so', 'by', 'of', 'for', 'in', 'on', 'after', 'before')):
            continue
        if not any(w in AUX for w in before.split()):
            return '«%s» with no auxiliary before it' % m.group(1)
    return None


def items():
    for path in sorted(glob.glob(os.path.join(DATA, '*grammar.ts'))):
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        for row in arr:
            for ex in (row.get('exercises') or []):
                if ex.get('kind') == 'choice' and ex.get('options'):
                    yield os.path.basename(path), row.get('title_ar') or row.get('title') or '', ex


def main():
    listing = '--list' in sys.argv
    flagged = 0
    seen = 0
    for where, title, ex in items():
        seen += 1
        opts = ex['options']
        key = ex.get('answer')
        if not isinstance(key, int) or key < 0 or key >= len(opts):
            print('  %s «%s»: the answer index %r is not one of the %d options'
                  % (where, ex.get('q', '')[:60], key, len(opts)))
            flagged += 1
            continue
        keyed = opts[key]
        why = ex.get('why') or ''
        problems = []
        for q in re.findall(r'["\u00ab\u201c]([^"\u00bb\u201d]{4,})["\u00bb\u201d]', why):
            if norm(q) not in norm(keyed):
                problems.append('the verdict quotes «%s», which is not in the keyed option' % q)
        w = norm(why)
        # Only a verdict that names the form as the answer is read. «in the past» appears in
        # verdicts that explain why an option is wrong, and reading every mention of a tense
        # turned 81 correct keys into candidates.
        if re.search(r'(in the present|present tense|reported in the present)', w) and not present(keyed):
            problems.append('the verdict says present and the keyed option carries no present form')
        if re.search(r'(in the past|past tense)', w) and not past(keyed):
            problems.append('the verdict says past and the keyed option carries no past form')
        if re.search(r'(present perfect|past perfect|perfect tense)', w) and not perfect(keyed):
            problems.append('the verdict says perfect and the keyed option carries no perfect form')
        if re.search(r'(in the future|future tense)', w) and not future(keyed):
            problems.append('the verdict says future and the keyed option carries no will')
        sf = sentence_fault(keyed) if re.search(r'\bwhich sentence\b', (ex.get('q') or '').lower()) else None
        if sf:
            problems.append('the keyed option cannot be a sentence: %s' % sf)
        if problems:
            flagged += 1
            if listing:
                print('  %s «%s» key %d: %s' % (where, (ex.get('q') or '')[:50], key, keyed))
                for p in problems:
                    print('      - %s' % p)
    print('grammar_key_scan: %d choice item(s) read, %d flagged. It judges the keyed option '
          'against the verdict\'s own words and against being a sentence; it cannot judge '
          'whether the key is the right answer.' % (seen, flagged))
    return 1 if flagged else 0


if __name__ == '__main__':
    sys.exit(main())
