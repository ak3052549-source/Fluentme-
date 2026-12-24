#!/usr/bin/env python3
"""Render the move plan as one readable page from the three plan tables."""
import io, os, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'docs')


def rows(name):
    out = []
    for line in io.open(os.path.join(D, name), encoding='utf-8').read().splitlines():
        if not line.strip() or line.startswith('#'):
            continue
        out.append(line.split('\t'))
    return out


def main():
    pts = rows('grammar-move-plan-points.tsv')
    units = rows('grammar-move-plan-units.tsv')
    levels = rows('grammar-move-plan-levels.tsv')
    L = []
    L.append('# Grammar moves: the plan\n')
    L.append('Every grammar point whose level Cambridge and Oxford place somewhere else, what happens '
             'to it, which unit it leaves, and what each level looks like afterwards. Only the level '
             'judgement is recorded here; no wording from either source is copied into this file or '
             'into the app.\n')
    L.append('## Totals per level\n')
    L.append('| level | before | leaving | arriving | after | of the leaving, removals |')
    L.append('|---|---|---|---|---|---|')
    for r in levels:
        L.append('| %s | %s | %s | %s | %s | %s |' % (r[0], r[1], r[2], r[3], r[4], r[5]))
    L.append('')
    L.append('"After" is a lower bound: five points are placed at two levels by the sources '
             '("A1/A2", "A2/B1", "B1/B2"), and those leave their level without arriving anywhere '
             'until that choice is made.\n')
    reloc = [r for r in pts if r[5] == 'RELOCATION']
    remov = [r for r in pts if r[5] == 'REMOVAL']
    L.append('Of the %d moves, **%d are relocations** - the destination level does not teach that form '
             'yet and has to make room - and **%d are removals**, because the destination already '
             'teaches it.\n' % (len(pts), len(reloc), len(remov)))
    for title, sel in (('The relocations', reloc), ('The removals', remov)):
        L.append('## %s\n' % title)
        L.append('| id | point | from | to | cards in the point |')
        L.append('|---|---|---|---|---|')
        for r in sorted(sel, key=lambda x: (x[2], x[3], x[0])):
            L.append('| %s | %s | %s %s | %s | %s |' % (r[0], r[1], r[2], r[3], r[4], r[7]))
        L.append('')
    L.append('## Per unit\n')
    L.append('| unit | points leaving | cards touched | work |')
    L.append('|---|---|---|---|')
    for r in units:
        L.append('| %s | %s | %s | %s |' % (r[0], r[1], r[2], r[3]))
    L.append('')
    label = [r for r in units if r[3].startswith('no card text changes')]
    L.append('**%d of the %d source units keep their card text** - the point leaves but no card in '
             'the unit depends on it, so no clip is invalidated and the audio pass can run on them '
             'while the rest wait: %s.\n'
             % (len(label), len(units), ', '.join(r[0] for r in label) or 'none'))
    need = collections.Counter(r[4] for r in reloc)
    L.append('## What needs new content written\n')
    L.append('A relocation arrives at a level with no unit holding it, so each one needs a slot in a '
             'unit there and its examples written against that unit\'s own vocabulary. By destination:')
    for lv in sorted(need):
        L.append('- %s: %d point(s) - %s' % (lv, need[lv],
                 ', '.join('%s (%s)' % (r[0], r[1]) for r in reloc if r[4] == lv)))
    L.append('')
    L.append('## How the execution runs, once approved\n')
    L.append('One point at a time, in the tree, in this order for each:')
    L.append('')
    L.append('1. Move the point: its unit entry, its examples re-grounded on the vocabulary its new '
             'unit teaches, and the cards its `words_used` names edited where the vocabulary changed.')
    L.append('2. Read the affected cards after the edit, before the next point starts.')
    L.append('3. Run the gate for that unit, and commit only when every slice of that run is green on '
             'its own summary line. No batch of moves goes in on the strength of one gate run at the end.')
    L.append('4. Report per unit: the points moved, the cards changed, what was read to verify them, '
             'and the gate lines.')
    L.append('')
    L.append('The audio pass resumes per unit as its card text settles, not before; a unit whose cards '
             'changed has its clips re-recorded, a unit that only loses a point does not.')
    L.append('')
    L.append('The removals need no new content: the form is already taught at the level the sources '
             'place it, and what changes is that this level stops teaching it. Each one is a deletion '
             'from its unit plus a line in the level record saying where the learner meets it instead.')
    io.open(os.path.join(D, 'grammar-move-plan.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    print('wrote docs/grammar-move-plan.md, %d lines' % len(L))


if __name__ == '__main__':
    main()
