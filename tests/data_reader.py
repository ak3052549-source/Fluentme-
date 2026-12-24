# -*- coding: utf-8 -*-
"""One way to read a data file's array, so no check can be blind to a declaration shape.

On 24 December pron_note_test read only files declared "export const X: any[] = [" and every B2
unit is declared "export const B2U1 = [", so the whole B2 bank was invisible and the check reported
a tree it had never opened. The fault was not that one pattern: 124 card banks are split 26 declared
with a type annotation and 98 without, so any check that assumes one shape is blind to about a fifth
of the tree and says nothing about it.

So this reads the array by position rather than by declaration: find the first "export const", take
the first "[" after it, and decode from there. The declaration's shape - annotated, plain, one line,
many - stops mattering, and a file it cannot read raises instead of returning an empty list.
"""
import io, json, os, re


class Unreadable(Exception):
    pass


def read_array(path, name=None):
    """The first exported array in a TypeScript data file, whatever its declaration looks like."""
    s = io.open(path, encoding='utf-8').read()
    m = re.search(r'export const ([A-Za-z0-9_]+)\s*(?::\s*[^=]+)?\s*=', s)
    if not m:
        raise Unreadable('%s: no exported array found' % os.path.basename(path))
    if name and m.group(1) != name:
        raise Unreadable('%s: first export is %s, not %s' % (os.path.basename(path), m.group(1), name))
    i = s.find('[', m.end())
    if i < 0:
        raise Unreadable('%s: %s is not an array' % (os.path.basename(path), m.group(1)))
    try:
        return json.JSONDecoder().raw_decode(s[i:])[0]
    except ValueError as e:
        raise Unreadable('%s: the array will not parse: %s' % (os.path.basename(path), e))
