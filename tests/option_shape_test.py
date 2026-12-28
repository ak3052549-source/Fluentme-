#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""An option must not be eliminable by its shape.

Ahmed's rule, 28 December: a wrong option has to be impossible for a reason the
learner has to know, not because it looks different from the others. "the city"
sat among Italy, Spain and Milan on a question that asked where a man is from, and
"the clinic" sat among three people on a question that asked who - both could be
dropped on sight.

This is the one shape rule that survived being used: an option that starts with a
capital while the others do not, or the reverse. It found "the city" and "the
clinic" on their first character. The article, word-count and length rules were
tried in the same sweep and dropped: they flagged 263 legitimate sets for one real
find, and a check that cries that often trains people to ignore it.

An exception is written here by the question's own text, one line at a time, so a
new exception has to be argued for one question rather than by loosening the rule.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Questions whose options legitimately differ in case. Each is here for a reason,
# not because the rule is inconvenient.
ALLOWED = {
    # A grammar point about pronouns: the four options are pronouns by design.
    'me | I | my | mine',
    # A level name among course names: A2 is a label, not a different kind of thing.
    'the English course | the French course | a short test | A2',
    # Sentence-case answers, one of which begins with a weekday.
    'Tuesday is a weekday and he is at work | he is away on holiday | the dentist is closed | he has an interview',
    # People, one of them named.
    'his aunt | his sister | Omar | his cousin',
    # People, one of them a role ("the dentist" is a person, not a place).
    'Omar | his aunt | his sister | the dentist',
    # Reasons, one of which names a weekday.
    'Friday off | a new job | a longer lunch | Monday off',
    # Reasons, one of which names a weekday.
    'the manager is busy | the email was late | Friday is a holiday | the request is too long',
}


def options_arrays(src):
    """Every `options: [ ... ]` array, with the question text that owns it."""
    out = []
    for m in re.finditer(r'options\s*:\s*\[', src):
        i = m.end()
        depth = 1
        cur = ''
        items = []
        in_str = False
        quote = ''
        while i < len(src):
            c = src[i]
            if in_str:
                if c == '\\':
                    cur += c + src[i + 1]
                    i += 2
                    continue
                if c == quote:
                    in_str = False
                cur += c
                i += 1
                continue
            if c in '"\'':
                in_str = True
                quote = c
                cur += c
                i += 1
                continue
            if c == '[':
                depth += 1
            elif c == ']':
                depth -= 1
                if depth == 0:
                    if cur.strip():
                        items.append(cur.strip())
                    break
            elif c == ',' and depth == 1:
                items.append(cur.strip())
                cur = ''
                i += 1
                continue
            cur += c
            i += 1
        vals = []
        for it in items:
            it = it.strip()
            if len(it) >= 2 and it[0] in '"\'' and it[-1] == it[0]:
                vals.append(it[1:-1].replace("\\'", "'").replace('\\"', '"'))
        if len(vals) >= 3:
            # The question that owns this array: the nearest q/prompt before it.
            head = src[max(0, m.start() - 600):m.start()]
            qs = list(re.finditer(r'(?:"q"|"prompt"|q|prompt)\s*:\s*"((?:[^"\\]|\\.)*)"', head))
            q = qs[-1].group(1) if qs else '(no question text)'
            out.append((q, vals))
    return out


def flagged(vals):
    upper = [bool(re.match(r'^[A-Z]', v.strip())) for v in vals]
    return any(upper) and not all(upper)


def main():
    files = []
    for base in ('src', os.path.join('src', 'data')):
        d = os.path.join(ROOT, base)
        if not os.path.isdir(d):
            continue
        for f in sorted(os.listdir(d)):
            if f.endswith('.ts'):
                files.append(os.path.join(d, f))
    total = 0
    bad = []
    for path in files:
        src = open(path, encoding='utf-8').read()
        for q, vals in options_arrays(src):
            total += 1
            if not flagged(vals):
                continue
            key = ' | '.join(vals)
            if key in ALLOWED:
                continue
            bad.append('%s :: %s :: %s' % (os.path.relpath(path, ROOT), q[:70], key))
    print('option_shape_test: %d option set(s) read, %d flagged and not allowed' % (total, len(bad)))
    for b in bad[:20]:
        print('  ' + b)
    if bad:
        print('FAIL: an option can be dropped by its shape - see the lines above')
        return 1
    print('PASS: no option set can be eliminated by case alone')
    return 0


if __name__ == '__main__':
    sys.exit(main())
