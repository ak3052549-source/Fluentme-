#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A check whose glob matches nothing has not run.

imperative_match_test globbed src/data/c1u*patterns.ts. No file of that shape has ever
existed in this tree, so half of that check was dead code and its silence read as a pass.
Found on the second axis of the scope audit, 20 December 2026: a check can read every
level and still read the wrong file type, and a glob that matches nothing is the extreme
case of it.

This walks every test file, resolves each literal glob it hands to glob.glob, and fails
when one matches no file. Only globs anchored at the tree can be judged: a bare relative
pattern is resolved against whatever directory the check has changed into, and a pattern
built at run time (a %d or an f-string) is not a literal at all. Both are counted and
printed, so the difference between "checked" and "not checkable" stays visible.

    python3 tests/glob_scope_test.py [--list]
"""
import ast
import glob
import io
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

NAMES = {'ROOT': ROOT, 'HERE': HERE, 'DATA': os.path.join(ROOT, 'src', 'data'),
         'LANG': os.path.join(ROOT, 'src', 'data', 'lang', 'ar')}


def resolve(node):
    """The literal pattern a glob.glob argument names, or None when it is built at run time."""
    if isinstance(node, ast.Constant) and isinstance(node.value, str):
        return node.value
    if isinstance(node, ast.Name) and node.id in NAMES:
        return NAMES[node.id]
    if isinstance(node, ast.Attribute) and isinstance(node.value, ast.Name) \
            and node.value.id == 'os' and node.attr == 'path':
        return None
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute) \
            and node.func.attr == 'join':
        parts = [resolve(a) for a in node.args]
        if any(p is None for p in parts):
            return None
        return os.path.join(*parts)
    if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add):
        left, right = resolve(node.left), resolve(node.right)
        if left is None or right is None:
            return None
        return left + right
    return None


def globs():
    for path in sorted(glob.glob(os.path.join(HERE, '*.py'))):
        try:
            tree = ast.parse(io.open(path, encoding='utf-8').read())
        except SyntaxError:
            continue
        for node in ast.walk(tree):
            if not (isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute)
                    and node.func.attr == 'glob'):
                continue
            if not node.args:
                continue
            pattern = resolve(node.args[0])
            yield os.path.basename(path), node.lineno, pattern


def main():
    listing = '--list' in sys.argv
    dead, dynamic, live = [], [], 0
    for name, line, pattern in globs():
        # A pattern anchored at the tree is judgeable from here. A bare relative one is
        # resolved against whatever directory the check has changed into, so it is not.
        if pattern is None or not os.path.isabs(pattern):
            dynamic.append((name, line))
            continue
        full = pattern
        if glob.glob(full):
            live += 1
        else:
            dead.append((name, line, pattern))
    for name, line, pattern in dead:
        print('FAIL %s line %d: the glob matches no file: %s' % (name, line, pattern))
    if listing:
        for name, line in dynamic:
            print('not checkable %s line %d: the pattern is built at run time' % (name, line))
    if dead:
        print('glob_scope_test: %d glob(s) match no file, %d literal globs match at least '
              'one, %d are built at run time' % (len(dead), live, len(dynamic)))
        return 1
    print('glob_scope_test: %d literal globs, every one of them matches at least one file; '
          '%d are built at run time and cannot be checked here' % (live, len(dynamic)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
