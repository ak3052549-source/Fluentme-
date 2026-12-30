"""An entry with a free-position adverb says which it is: other orders, or one order.

The class this guards: a word-order row is built from a word entry's ex_en, its accepted set is
ex_en plus ex_en_alt, and for 4600 of the 4612 entries that set is a single authored sentence. So a
sentence carrying an adverb whose position is free can mark a correct order wrong - five items did,
in units 4, 11, 12, 13 and 18, before it was found.

The first rule proposed was "every entry carrying a free-position adverb must declare ex_en_alt".
Reading all 169 of them showed why that is wrong: 158 have no other order at all, because the word is
an adjective in the noun phrase or part of a fixed phrase. A rule that demanded a second order from
those would produce invented orders, and an invented order teaches the learner something wrong.

So the rule asks instead of demanding. An entry with a free-position adverb must either carry
ex_en_alt with the orders a person read and approved, or be listed in docs/order-single-order.tsv as
read and having one order. Failing on neither means nobody looked, which is the only thing this can
honestly detect. The value is not the answer; it is that a person had to give one.

It also pins the nine entries whose alternates were approved on 30 December 2026, so a later edit
cannot quietly drop one and put the item back in the class.

What it cannot see: whether a declared alternate is good English, and whether a sentence with a
free-position adverb was missed because its word is not on the scan's hand-written list.

Run: python3 tests/order_declared_test.py
"""
import io
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import order_alt_scan as O  # noqa: E402

APPROVED = {
    'A2U5-38': ['I want only a small snack.'],
    'B1U1-34': ['I have worn this only on one occasion.'],
    'B2U8-34': ['The outdoor part only goes ahead if the rain stops.'],
    'B2U11-27': ['The second meeting was worthwhile, even though it only moved one term.'],
    'B2U13-11': ['Revenue is not profit, and the bank statement only shows the first.'],
    'B2U13-18': ['The second outlet is smaller and only sells the two best lines.'],
    'B2U16-8': ['The crash only happens on the older phones, and only in the morning.',
                'The crash happens on only the older phones, and only in the morning.'],
    'B2U17-21': ['They only cultivate the low half now, where the moisture stays.'],
    'C1U29-28': ['The herb only grows on that slope and nowhere else.',
                 'The herb grows on only that slope and nowhere else.'],
    # The time adverbs, read on 30 December after C1U23 lesson 2 item 7 marked «...is now mainstream
    # in the school» wrong. Twelve of the 192 placements the wider list produced were genuine, in
    # these eleven entries; the other 180 were nonsense or a different sentence, and those entries are
    # on the single-order list. «then» before the verb is fine; «then» before «is» or «was» reads like
    # a different construction, and splitting «and then» so the connector lands before the conjunction
    # is broken English, which is most of what the scan produced.
    'C1U18-29': ['Succession is now planned so June is boring.'],
    'B2U21-26': ['The room was tense for a minute and the questions then got easier.'],
    'B2U27-25': ['Her hands tremble until the first sentence, they then stop.'],
    'B2U28-2': ['The exhibition runs until March and the objects then go back into the dark.'],
    'B2U29-24': ['The knee is stiff for twenty minutes every morning, and it is then fine.'],
    'B2U32-11': ['Guilt is useful for a day and it then becomes an excuse.'],
    'B2U33-8': ['A refuge is a building until you need one, and it is then a word you use carefully.'],
    'B2U4-9': ['They teased me about my glasses, and it then stopped.'],
    'B2U6-7': ['Load the numbers first, the charts then update themselves.'],
    'C1U27-1': ['We empower the team to decide, and we then ask what they decided.'],
    'C1U31-14': ['They isolated the gene and could not then repeat it.',
                 'They isolated the gene and could then not repeat it.'],
}


def read_single_order():
    path = os.path.join(ROOT, 'docs', 'order-single-order.tsv')
    ids = set()
    for line in io.open(path, encoding='utf-8'):
        if line.startswith('#') or not line.strip():
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2:
            ids.add(parts[1])
    return ids


def main():
    declared_one = read_single_order()
    fails = []
    with_adverb = 0
    with_alts = 0
    covered = 0
    seen = set()
    for where, e in O.entries():
        toks = e['ex_en'].split()
        if not any(w.lower().strip(',.?!;:') in O.MOVABLE for w in toks):
            continue
        with_adverb += 1
        alts = e.get('ex_en_alt') or []
        if alts:
            with_alts += 1
        elif e['id'] in declared_one:
            covered += 1
        else:
            fails.append('%s «%s» carries a free-position adverb and neither declares ex_en_alt nor '
                         'appears in docs/order-single-order.tsv' % (e['id'], e['ex_en'][:60]))
        seen.add(e['id'])
        for want in APPROVED.get(e['id'], []):
            if want not in alts:
                fails.append('%s no longer accepts the approved order «%s»' % (e['id'], want))
    for eid in sorted(APPROVED):
        if eid not in seen:
            fails.append('%s was approved for an alternate but no longer carries a free-position adverb' % eid)
    for eid in sorted(declared_one - seen):
        fails.append('%s is listed as one-order in docs/order-single-order.tsv but no longer carries '
                     'a free-position adverb - drop the row' % eid)
    if fails:
        print('order_declared_test: %d problem(s)' % len(fails))
        for f in fails:
            print('  ' + f)
        return 1
    print('order_declared_test: %d entries carry a free-position adverb - %d declare their other '
          'orders, %d are listed as having one order' % (with_adverb, with_alts, covered))
    return 0


if __name__ == '__main__':
    sys.exit(main())
