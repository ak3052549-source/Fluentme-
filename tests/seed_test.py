"""Fail if a seeded build could be published.

The seed exists so review passes can open a real state (one unit done, a review
queue with an item) without driving the app. It must never ship: a visitor who
landed in a seeded state would see progress they never made. This test is run
before every publish; it fails if the seed is switched on in the source.
"""
import re
import sys

src = open('src/devseed.ts', encoding='utf-8').read()
failures = []

on = re.search(r'const SEED_ON = (true|false);', src)
if not on:
    failures.append('SEED_ON is missing')
elif on.group(1) != 'false':
    failures.append('SEED_ON is true: a seeded build must not be published')

state = re.search(r'const SEED_STATE: SeedState \| null = (null|\'[a-z]+\');', src)
if not state:
    failures.append('SEED_STATE is missing')
elif state.group(1) != 'null':
    failures.append('SEED_STATE is set: a seeded build must not be published')

print('seed failures', len(failures))
for f in failures:
    print(' -', f)
sys.exit(1 if failures else 0)
