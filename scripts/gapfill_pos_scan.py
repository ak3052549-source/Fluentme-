"""Every gap-fill item whose keyed word cannot stand in the blank.

C1 unit 7's exam item 1 reads «Nobody has priced the ___ of a second delay» and keys «decisive»,
so the app marks the learner wrong for a sentence its own key turns into «Nobody has priced the
decisive of a second delay». The blank follows a determiner and is followed by «of», where only a
noun can stand, and all four options are adjectives: no answer is winnable there.

This scan reads every gap-fill item in the tree - stored unit exams, the grammar bank, the quiz
bank - and asks of each whether the keyed word can stand in the blank, given the words on either
side of it. Parts of speech come from the word bank's own «pos» field, as a SET of every tag the
bank gives that word: a word the bank tags noun anywhere is allowed in a noun slot.

What it cannot conclude:
  - It judges the KEYED word. An item whose key fits but whose distractors do not is counted only
    in the second list (no option fits), never in the first.
  - It reads the words immediately before and after the blank. A slot whose requirement comes from
    further away, or from the sentence's meaning, is invisible to it: an item it passes can still
    be wrong English.
  - A word the bank does not tag is reported as not judged, never as a pass.
  - It cannot tell a typo in one sentence from a builder that put the blank in the wrong place.
    That is a question for the item's own text.
"""
import json
import os
import re
import sys

DUMP = os.environ.get('GAPFILL_DUMP', '/tmp/gapfill.json')

DET = set('''the a an this that these those its their his her my your our no any some every each
another both either neither'''.split())
NUM = set('two three four five six seven eight nine ten'.split())
COPULA = set('''is was were are be been being am seems seem seemed looks look looked feels feel
felt becomes become became remains remain'''.split())
DEGREE = set('''very so too quite rather fairly extremely really'''.split())
PREP = set('''in on at for with by from about into over under during after before since until between
against through across without within upon per of'''.split())

# A pronoun stands where a noun stands («for her», «by yourself»), and a bank phrase («dead
# letter») is a noun phrase however it is tagged.
NOUN = {'اسم', 'عدد', 'ضمير', 'تعبير', 'عبارة'}
VERB = {'فعل', 'فعل مركب', 'فعل مساعد'}
ADJ = {'صفة'}
ADV = {'ظرف', 'ظرف زمان', 'ظرف مكان', 'ظرف اتجاه', 'حال'}


def words(s):
    return re.findall(r"[A-Za-z']+", s)


def plural_key(pos, word):
    """A plural the bank holds only in the singular («towels» for «towel»)."""
    for cand in (word[:-1] if word.endswith('s') else '', word[:-2] if word.endswith('es') else '',
                 word[:-3] + 'y' if word.endswith('ies') else ''):
        if cand and cand in pos:
            return pos[cand]
    return set()


def requirement(prompt, pos):
    """What the blank must be, from the word before it and the one after."""
    before, _, after = prompt.partition('___')
    bw = words(before)
    aw = words(after)
    prev = bw[-1].lower() if bw else ''
    nxt = aw[0].lower() if aw else ''
    # The slot is a noun slot only when the next word CANNOT be a noun: a preposition, a
    # copula, a conjunction, a relative pronoun, or the end of the sentence. Anything else
    # may be a noun the blank's adjective modifies («the ___ cost», «a ___ move»), and the
    # bank's tags are not complete enough to tell a verb-tagged word from a noun use of it -
    # judging on a bank verb tag turned thirteen correct sentences into faults.
    stop = PREP | COPULA | {'and', 'or', 'but', 'that', 'which', 'who', 'whom', 'whose', 'when',
                            'where', 'if', 'because', 'so', 'than', 'as', 'while', 'until', 'unless'}
    after_raw = after.lstrip()
    punct = bool(after_raw) and after_raw[0] in '.,:;?!'
    next_stops = (not nxt) or punct or nxt in stop
    # «the bereaved were taken to a side room»: after «the», an adjective can BE the noun, and a
    # plural verb after the blank is what tells the two apart from «the decisive of a second
    # delay». A plural verb means no judgement.
    if nxt in ('were', 'are', 'have', 'do', 'can', 'will', 'had'):
        return '', prev
    if prev in DET or prev in NUM:
        # «the ___ of» and «the ___ was» want a noun; «the ___ cost» wants an adjective.
        return ('noun', prev) if next_stops else ('', prev)
    if prev.endswith("'s") and prev not in ("let's", "it's", "that's", "what's", "he's", "she's", "there's", "here's"):
        return 'noun', prev
    if prev in COPULA:
        return '', prev
    if prev in DEGREE:
        return 'adj', prev
    if prev == 'to':
        # «to» is a preposition before a noun and an infinitive marker before a verb, and the
        # difference is not in the two words around the blank. Not judged.
        return '', prev
    if prev in PREP:
        return ('noun', prev) if next_stops else ('', prev)
    return '', prev


def main():
    d = json.load(open(DUMP, encoding='utf-8'))
    pos = {}
    for w in d['vocab']:
        pos.setdefault(str(w['en']).lower(), set()).add(w['pos'])
    items = d['items']

    key_bad, no_option, unknown, checked = [], [], [], 0
    for it in items:
        req, prev = requirement(it['prompt'], pos)
        if not req:
            continue
        checked += 1
        kp = pos.get(it['key'].strip().lower(), set()) or plural_key(pos, it['key'].strip().lower())
        if not kp:
            unknown.append(it)
            continue
        want = {'noun': NOUN, 'verb': VERB, 'adj': ADJ}[req]
        if not (kp & want):
            key_bad.append((it, req, prev, kp))
            if all((pos.get(o.lower(), set()) & want) == set() for o in it['options']):
                no_option.append(it)

    print('gap-fill items in the tree: %d' % len(items))
    print('  slots this scan can judge (a determiner, number, to, degree word or preposition): %d' % checked)
    print('  keyed word cannot stand in the blank: %d' % len(key_bad))
    print('  of those, no option at all can stand there (unwinnable): %d' % len(no_option))
    print('  not judged, keyed word not in the word bank: %d' % len(unknown))
    print('')
    for it, req, prev, kp in key_bad:
        star = 'UNWINNABLE' if any(x is it for x in no_option) else 'wrong-key '
        print('%s %-8s %-9s key=%-13s %-22s needs %-4s after «%s»' % (
            star, it['source'], it['id'], it['key'], '/'.join(sorted(kp)), req, prev))
        print('    %s' % it['prompt'])
    if unknown:
        print('')
        print('not judged (key not in the word bank):')
        for it in unknown[:20]:
            print('   %-8s %-9s key=%s' % (it['source'], it['id'], it['key']))
    return 0


if __name__ == '__main__':
    sys.exit(main())
