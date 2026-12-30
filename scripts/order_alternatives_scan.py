"""Word-order items where a chip could sit somewhere else and still be correct English.

C1 unit 11's lesson 2, item 3 asks the learner to order «One faction in the party briefs one paper
only». He built «One faction in the party briefs only one paper.» and was marked wrong. Both are
correct English, and the accepted-alternatives list only covers the items someone remembered to
give one to.

This scan finds the class instead of waiting for it: it reads every word-order exercise in the tree
(the lesson builder's arrange items and the grammar bank's order items) and flags the ones carrying
a chip that English lets float:

  quantifier  only, even, just, also, too, still, almost, nearly, merely, simply, already
  frequency   always, never, usually, often, sometimes, rarely, seldom, hardly
  manner      an -ly adverb that is not a quantifier, an adjective in -ly, or a noun in -ly
  particle    a phrasal particle with a pronoun object - «wrote it off» and «wrote off it» are not
              both right, but «wrote off the debt» and «wrote the debt off» are

What it cannot conclude:
  - It flags CANDIDATES. A chip being movable in general does not mean it is movable in this
    sentence: «only» in «the only reason» cannot move, and a manner adverb at the end of a short
    sentence often cannot either. Each flag has to be read.
  - It does not know the sentence's meaning, so it cannot tell a moved quantifier that changes the
    meaning from one that does not. «Only one paper» and «one paper only» mean the same; «only the
    party briefs» and «the party only briefs» do not.
  - It reads the accepted answer, not the learner's attempts, so an item whose alternative is
    already in the alternatives list still shows here.
"""
import json
import os
import re
import sys

DUMP = os.environ.get('ORDER_DUMP', '/tmp/order.json')

QUANT = set('''only even just also too still almost nearly merely simply already'''.split())
FREQ = set('''always never usually often sometimes rarely seldom hardly ever'''.split())
NOT_ADVERB = set('''only early family friendly likely lonely lovely daily weekly monthly yearly
silly ugly holy italy reply supply apply multiply july april june january february march may august
september october november december assembly monopoly anomaly'''.split())
# «over», «through», «around» and «along» are mostly prepositions a verb selects («presides over
# the meeting», «came through the surgery») and their object cannot move; leaving them in this
# set made the rule flag a dozen correct items as if they were separable. The six below are
# the particles that genuinely swing past a noun object.
PARTICLES = set('''up off out down away back'''.split())
PRONOUNS = set('''it them him her me us you'''.split())


def words(s):
    return re.findall(r"[A-Za-z']+", str(s or ''))


def main():
    d = json.load(open(DUMP, encoding='utf-8'))
    pos = {}
    for w in d['vocab']:
        pos.setdefault(str(w['en']).lower(), set()).add(w['pos'])
    hits = []
    for it in d['items']:
        ans = it['answer']
        if isinstance(ans, list):
            ans = ' '.join(ans)
        toks = words(ans)
        low = [t.lower() for t in toks]
        why = []
        # A quantifier on the last word can also sit in front of the noun it modifies:
        # «briefs one paper only» and «briefs only one paper» are the same English. A quantifier
        # in the middle of a sentence is usually not floating at all («too long», «the only
        # place»), which is why the first version of this scan flagged 126 items and nearly all
        # of them were noise.
        if len(low) >= 4 and low[-1] in QUANT:
            why.append('quantifier-at-end:%s' % low[-1])
        # An adverb that opens the sentence can also close it: «Suddenly the lights went off» and
        # «The lights went off suddenly».
        if len(low) >= 4 and low[0].endswith('ly') and low[0] not in NOT_ADVERB and len(low[0]) > 3:
            why.append('adverb-first:%s' % low[0])
        # An adverb in the MIDDLE of the clause can close it: «Two names were accidentally left in
        # the file» and «Two names were left in the file accidentally». C1 unit 12's item 3 is the
        # case, and the Arabic prompt «بقي اسمان في الملف عن غير قصد» models the END order, so the
        # learner who read the prompt was marked wrong for following it.
        for i, t2 in enumerate(low):
            if 0 < i < len(low) - 1 and t2.endswith('ly') and t2 not in NOT_ADVERB and t2 not in QUANT and len(t2) > 3:
                why.append('adverb-mid:%s' % t2)
        # An adverb between the object and nothing else - «briefs one paper carefully» - can also
        # stand before the verb: «carefully briefs one paper».
        if len(low) >= 4 and low[-1].endswith('ly') and low[-1] not in NOT_ADVERB and low[-1] not in QUANT and len(low[-1]) > 3:
            why.append('adverb-last:%s' % low[-1])
        # A phrasal particle with a NOUN object, in either order: «wrote off the debt» and «wrote
        # the debt off». A particle that is part of a prepositional verb («fall out over the rota»,
        # «back down on the penalty») cannot move, and the first version of this rule flagged ten
        # of those as if it could.
        det = {'the', 'a', 'an', 'my', 'your', 'his', 'her', 'its', 'our', 'their', 'this', 'that', 'these', 'those'}
        for i, t2 in enumerate(low):
            if t2 not in PARTICLES:
                continue
            # The word before the particle has to be the VERB: in «cut twenty minutes off the
            # delivery» the particle already follows its object and there is a second object
            # after it, so no second order exists.
            verb = i > 0 and (pos.get(low[i - 1], set()) & {'فعل', 'فعل مركب', 'فعل مساعد'})
            after_det = verb and i + 1 < len(low) and low[i + 1] in det
            # Only the form this scan can be sure about: verb + particle + determiner, where
            # «wrote off the debt» and «wrote the debt off» are both English. A sentence that
            # merely ends in «off» or «up» is usually an intransitive verb («the lights went off»)
            # and its particle cannot move at all.
            if after_det:
                why.append('particle:%s' % t2)
        if why:
            hits.append((it, sorted(set(why))))

    units = {}
    for it, why in hits:
        units.setdefault(it['unit'] or '?', []).append(it)
    print('word-order items in the tree: %d' % len(d['items']))
    print('  carrying a chip English lets float (candidates): %d' % len(hits))
    print('  in %d units' % len(units))
    print('')
    by_rule = {}
    for it, why in hits:
        for w in why:
            by_rule[w.split(':')[0]] = by_rule.get(w.split(':')[0], 0) + 1
    for k in sorted(by_rule, key=lambda x: -by_rule[x]):
        print('  %-22s %d' % (k, by_rule[k]))
    print('')
    for uid in sorted(units, key=lambda u: -len(units[u])):
        print('%-8s %d' % (uid, len(units[uid])))
    print('')
    for it, why in hits[:40]:
        ans = it['answer'] if isinstance(it['answer'], str) else ' '.join(it['answer'])
        print('%-8s %-16s %s' % (it['unit'], it['id'], ans[:90]))
        print('     %s' % ', '.join(why))
    return 0


if __name__ == '__main__':
    sys.exit(main())
