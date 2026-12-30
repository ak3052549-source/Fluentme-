"""What each unit presents, joined against what its exam asks.

An exam item's tag says what kind of question it is, not what it tests. C1 unit 6 has no grammar
row at all, yet its exam asks two pattern items about phrasal-verb object placement - so the
question "does this unit present what it tests" cannot be answered from tags, and every count in
the tree read clean while it was open.

This scan builds a presentation index per unit - its grammar rows (titles, rule, examples), its
pattern phrases, its dialogue lines, its words - and joins each exam item to it:

  word     the keyed word must be one of the unit's own words
  grammar  the item's pointId must be one of the unit's grammar rows
  pattern  the keyed sentence must share a two-word sequence with something the unit says
           (a phrase, a dialogue line, a grammar example); an earlier unit's phrase is reported
           separately, because the exam builder is allowed to borrow one
  listen   the item's audioId must be one of the unit's own recordings

What it cannot conclude:
  - It reads the SURFACE of a sentence. A unit can present the words of a construction without
    presenting the rule that governs it: C1U6 says «The plan allows for one delay» as a phrase and
    never explains where the object goes. That is a presentation-depth fault this scan does not
    count, and a unit it passes can still leave a learner unable to answer.
  - A shared two-word sequence is evidence of a shared construction, not proof of one.
  - It cannot see whether the screen that shows a grammar row is reachable, or whether the learner
    read it.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from key_grounded_scan import stems  # noqa: E402  (the tree's one stemmer, so this scan and the
# key-grounded scan cannot disagree about whether «wrote» is «write»)

DUMP = os.environ.get('PRESENTATION_DUMP', '/tmp/presentation.json')
STOP = set('''a an the and or but if of to in on at for with by from as is are was were be been
this that these those it its they them he she his her we you i not no do does did have has had'''.split())


def norm(s):
    return re.sub(r'[^a-z ]+', ' ', str(s or '').lower()).split()


LIGHT = set('''a an the of to in on at for with by from and or but'''.split())


def bigrams(s):
    # The full stop list ate «did you» and «see the», which are exactly the words two sentences
    # about the same moment share, so 49 pattern items looked like they shared nothing with their
    # unit. Only articles and prepositions are dropped now.
    w = [x for x in norm(s) if x not in LIGHT and len(x) > 1]
    return set(zip(w, w[1:]))


def main():
    d = json.load(open(DUMP, encoding='utf-8'))
    units = {u['id']: u for u in d['units']}
    # every phrase in the tree, so a borrowed sentence can be named rather than just flagged
    phrase_grams = [('%s#%d' % (u['id'], i), u['id'], bigrams(p.get('en', '')))
                    for u in d['units'] for i, p in enumerate(u['phrases'])]

    counts = {'word': 0, 'grammar': 0, 'pattern': 0, 'listen': 0}
    unmapped = []
    borrowed_words = []
    # every unit's words, stemmed once, so a word tested by the wrong unit can be named
    word_owner = {}
    for ou, ou_unit in units.items():
        st = set()
        for w in ou_unit['words']:
            st |= stems(str(w['en']).lower())
        word_owner[ou] = st
    bad = {'word': [], 'grammar': [], 'pattern': [], 'listen': []}
    borrowed = []
    for uid, u in units.items():
        words = {str(w['en']).lower() for w in u['words']}
        word_stems = set()
        for w in words:
            word_stems |= stems(w)
        gids = {g['id'] for g in u['grammar']}
        corpus = []
        for g in u['grammar']:
            corpus.append(g['title_en'] + ' ' + ' '.join(g['examples']))
        for p in u['phrases']:
            corpus.append(p['en'])
        corpus.extend(u['lines'])
        for w in u['words']:
            corpus.append(w.get('ex_en', ''))
        grams = set()
        for c in corpus:
            grams |= bigrams(c)
        texts = set(u['texts'])
        for it in u['items']:
            k = it['kind']
            counts[k] = counts.get(k, 0) + 1
            if k == 'word':
                # An inflected form of a word the unit teaches («wrote» for «write», «towels»
                # for «towel») is presented: the tree's stemmer decides, so this scan and the
                # key-grounded scan agree about what counts as the same word.
                if not (stems(str(it['key'])) & word_stems):
                    owner = sorted({ou for ou, ow in word_owner.items()
                                    if stems(str(it['key'])) & ow})
                    if owner:
                        borrowed_words.append((uid, it, owner[0]))
                    else:
                        bad['word'].append((uid, it))
            elif k == 'grammar':
                if not it['pointId']:
                    # An item with no point id cannot be joined to anything: it is unmapped, not
                    # mismatched. 148 of the 210 grammar items in the tree are like this, and
                    # saying so is the difference between "the unit does not present it" and
                    # "nothing in the item says what it tests".
                    unmapped.append((uid, it))
                elif it['pointId'] not in gids:
                    bad['grammar'].append((uid, it))
            elif k == 'pattern':
                g = bigrams(it['key'])
                if g and not (g & grams):
                    owner = [(pid, puid) for pid, puid, pg in phrase_grams if g & pg]
                    if owner:
                        borrowed.append((uid, it, owner[0][1]))
                    else:
                        bad['pattern'].append((uid, it))
            elif k == 'listen':
                if it['audioId'] not in texts:
                    bad['listen'].append((uid, it))

    total = sum(counts.values())
    print('exam items in the tree: %d (%s)' % (total, ', '.join('%s %d' % (k, v) for k, v in sorted(counts.items()))))
    for k in ('word', 'grammar', 'pattern', 'listen'):
        print('  %-8s items whose target the unit does not present: %d' % (k, len(bad[k])))
    print('  pattern items whose sentence comes from ANOTHER unit\'s phrase: %d' % len(borrowed))
    print('  grammar items carrying NO point id (cannot be joined to any presentation): %d' % len(unmapped))
    print('  word items whose word belongs to ANOTHER unit: %d%s' % (
        len(borrowed_words), (' (' + ', '.join(sorted({b[2] for b in borrowed_words}))[:80] + ')') if borrowed_words else ''))
    print('')
    for k in ('word', 'grammar', 'pattern', 'listen'):
        for uid, it in bad[k]:
            print('%-8s %-6s %-9s %s' % (k, uid, it.get('pointId') or it.get('audioId') or '', str(it['key'])[:70]))
            if k == 'pattern':
                print('     asks: %s' % str(it['prompt'])[:90])
    return 0


if __name__ == '__main__':
    sys.exit(main())
