import json, os, re, sys, glob
ROOT = '/downloads/fluentme-a1'
sys.path.insert(0, os.path.join(ROOT, 'tests'))


def arr(path, name=None):
    s = open(path, encoding='utf-8').read()
    i = s.index('= [') + 2
    d = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            d += 1
        elif s[j] == ']':
            d -= 1
            if d == 0:
                break
    return json.loads(s[i:j + 1])


IRREG = {
    'ring': ['rang', 'rung'], 'fall': ['fell', 'fallen'], 'dream': ['dreamt', 'dreamed'],
    'build': ['built'], 'keep': ['kept'], 'become': ['became'], 'fry': ['fried'],
    'pour': ['poured'], 'boil': ['boiled'], 'survive': ['survived'], 'hunt': ['hunted'],
    'catch': ['caught'], 'burn': ['burnt', 'burned'], 'spill': ['spilt', 'spilled'],
    'break': ['broke', 'broken'], 'wake': ['woke', 'woken'], 'take': ['took', 'taken'],
    'go': ['went', 'gone'], 'do': ['did', 'done'], 'have': ['had'], 'get': ['got'],
    'buy': ['bought'], 'bring': ['brought'], 'think': ['thought'], 'tell': ['told'],
    'say': ['said'], 'see': ['saw', 'seen'], 'eat': ['ate', 'eaten'], 'drink': ['drank', 'drunk'],
    'give': ['gave', 'given'], 'make': ['made'], 'come': ['came'], 'find': ['found'],
    'leave': ['left'], 'lose': ['lost'], 'meet': ['met'], 'pay': ['paid'], 'put': ['put'],
    'read': ['read'], 'run': ['ran'], 'sit': ['sat'], 'sleep': ['slept'], 'speak': ['spoke', 'spoken'],
    'stand': ['stood'], 'swim': ['swam'], 'write': ['wrote', 'written'], 'feel': ['felt'],
    'keep': ['kept'], 'know': ['knew', 'known'], 'hear': ['heard'], 'send': ['sent'],
    'spend': ['spent'], 'teach': ['taught'], 'understand': ['understood'], 'wear': ['wore', 'worn'],
    'win': ['won'], 'become': ['became'], 'begin': ['began', 'begun'], 'hold': ['held'],
    'hit': ['hit'], 'hurt': ['hurt'], 'cut': ['cut'], 'shut': ['shut'], 'cost': ['cost'],
    'fly': ['flew', 'flown'], 'forget': ['forgot', 'forgotten'], 'choose': ['chose', 'chosen'],
    'drive': ['drove', 'driven'], 'ride': ['rode', 'ridden'], 'sing': ['sang', 'sung'],
    'throw': ['threw', 'thrown'], 'wake up': ['woke up', 'woken up'],
    'hang': ['hung'], 'sell': ['sold'], 'weigh': ['weighed'], 'measure': ['measured'],
    'judge': ['judged'], 'remain': ['remained'], 'suffer': ['suffered'], 'attract': ['attracted'],
    'advise': ['advised'], 'blame': ['blamed'], 'intend': ['intended'], 'suppose': ['supposed'],
    'lack': ['lacked'], 'weigh': ['weighed'],
}

STEMS = {'is': 'is', 'are': 'are', 'was': 'was', 'were': 'were'}


def said(text, word):
    w = word.strip().lower()
    t = text.lower()
    if ' ' in w:
        if w in t:
            return True
        # a phrase whose first word carries the tense: "played an important role"
        head, rest = w.split(' ', 1)
        return any((f + ' ' + rest) in t for f in {head, head + 's', head + 'ed', head + 'd', head + 'ing'}
                   | set(IRREG.get(head, [])))
    base = STEMS.get(w, w)
    for cand in {base, base + 's', base + 'es', base + 'ed', base + 'd', base + 'ing'} | set(IRREG.get(base, [])):
        if re.search(r'\b' + re.escape(cand) + r'\b', t):
            return True
    if base.endswith('e'):
        if re.search(r'\b' + re.escape(base[:-1]) + r'ing\b', t):
            return True
    if base.endswith('y'):
        if re.search(r'\b' + re.escape(base[:-1]) + r'(ies|ied)\b', t):
            return True
    return False


words = arr(os.path.join(ROOT, 'src/data/b1u8.ts'))
def named(path, name):
    s = open(path, encoding='utf-8').read()
    i = s.index('export const ' + name)
    i = s.index('= [', i) + 2
    d = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            d += 1
        elif s[j] == ']':
            d -= 1
            if d == 0:
                break
    return json.loads(s[i:j + 1])


dlg = {d['id']: ' '.join(l['en'] for l in d['lines']) for d in named(os.path.join(ROOT, 'src/data/b1u8dialogues.ts'), 'B1U8_DIALOGUES')}
texts = ['D90', 'D91', 'D92']
print('words:', len(words), 'texts:', {k: len(v.split()) for k, v in dlg.items()})

bank = set()
for f in glob.glob(os.path.join(ROOT, 'src/data/*.ts')):
    if f.endswith('b1u8.ts') or f.endswith('b1u8grammar.ts'):
        continue
    try:
        rows = arr(f)
    except Exception:
        continue
    for r in rows:
        if isinstance(r, dict) and r.get('en'):
            bank.add(r['en'].strip().lower())

bad = 0
for w in words:
    hits = [t for t in texts if said(dlg[t], w['en'])]
    problems = []
    if len(hits) < 2:
        problems.append('said in %d texts %s' % (len(hits), hits))
    if not said(w['ex_en'], w['en']):
        problems.append('example does not use the word: %r' % w['ex_en'])
    if w['en'].lower() in bank:
        problems.append('already in the bank')
    if problems:
        bad += 1
        print('%-9s %-12s %s' % (w['id'], w['en'], '; '.join(problems)))
print('\nflagged:', bad)

# coverage the other way: which of the 36 words are said in only one text
print('\nhits per word:')
for w in words:
    hits = [t for t in texts if said(dlg[t], w['en'])]
    print('  %-12s %s' % (w['en'], ','.join(hits)))
