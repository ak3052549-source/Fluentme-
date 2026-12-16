#!/usr/bin/env python3
"""The spine check has to run in the gate, so it has to fail the gate.

scripts/spine_accounting.py holds the logic; this runs it as a test so a unit
that drops a name the spine gave it fails the same way the coverage gate does.
"""
import runpy
import sys

try:
    runpy.run_path('scripts/spine_accounting.py', run_name='__main__')
except SystemExit as e:
    code = e.code if isinstance(e.code, int) else 1
    if code:
        print('spine_accounting_test: %d named spine item(s) unaccounted for' % 1)
        sys.exit(code)
print('spine_accounting_test: every item the spine names is a box, a card or a logged defect')
