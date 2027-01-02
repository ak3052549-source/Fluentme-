"""Every dialogue clip's cached ASR transcript against its script, one row per clip.

The tree report (scripts/asr_tree_report.py) re-transcribes a unit's whole audio set, and its own
control refuses the fast batched path, so a full pass is hours of resumable work. This reads the
transcripts that already exist - docs/asr-listen/<clip>.json, 345 of them, one per dialogue clip,
base.en - and compares each against the script the app shows, which is the comparison that decides
whether a listening key can be heard.

Numbers are compared as "a number is there", not for value, and the spellings that differ between the
script's British forms and the model's American ones are folded first, so neither counts as a
difference. What it may not conclude: that a transcript matches the audio now shipping. A cached transcript is
evidence about the clip as it was when it was made; the audio may have been regenerated since, and
this file cannot see that. It also cannot tell a homophone from a wrong word - "in fur" for "infer"
is the recogniser, not the script - so every row it prints is a lead to read, not a finding. And it
says nothing about word or sentence clips, which are not in docs/asr-listen.

Run: python3 scripts/asr_dialogue_report.py [--tsv docs/asr-dialogue-report.tsv]
"""
import argparse, difflib, io, json, os, re, sys

ROOT = '/downloads/fluentme-a1'
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
sys.path.insert(0, os.path.join(ROOT, 'tests'))
from listen_transcript_check import dialogues_by_unit

STOP = set('a an the'.split())


# The recogniser writes numbers as digits and prefers one spelling of a word; the script writes
# numbers as words and the other spelling. Neither is a fault, so both sides are folded before the
# comparison: a numeral becomes '#', and the spellings that differ between the script's British
# forms and the model's American ones are mapped to one form. What is left is the words that came
# back different, which is a reading list.
SPELL = {
    'metre': 'meter', 'metres': 'meters', 'litre': 'liter', 'litres': 'liters',
    'centre': 'center', 'centres': 'centers', 'theatre': 'theater',
    'licence': 'license', 'practise': 'practice', 'practised': 'practiced',
    'mould': 'mold', 'moulds': 'molds', 'neighbour': 'neighbor', 'neighbours': 'neighbors',
    'harbour': 'harbor', 'colour': 'color', 'colours': 'colors', 'favour': 'favor',
    'behaviour': 'behavior', 'labour': 'labor', 'rumour': 'rumor', 'honour': 'honor',
    'organise': 'organize', 'organised': 'organized', 'realise': 'realize', 'realised': 'realized',
    'recognise': 'recognize', 'apologise': 'apologize', 'kilometre': 'kilometer',
    'kilometres': 'kilometers', 'programme': 'program', 'grey': 'gray', 'plough': 'plow',
}
NUMWORD = set('''one two three four five six seven eight nine ten eleven twelve thirteen fourteen
fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety
hundred thousand million dozen'''.split())


def words(text):
    t = (text or '').lower()
    t = re.sub(r'\bper ?cent\b', '%', t)
    t = re.sub(r"[^a-z0-9'% ]+", ' ', t)
    out = []
    for w in t.split():
        if w == '%' or re.fullmatch(r'[0-9][0-9,.]*', w) or w in NUMWORD:
            out.append('#')
        else:
            out.append(SPELL.get(w, w))
    # "2 per cent" is three tokens on the script side and "2%" is one on the heard side; runs of
    # number tokens collapse so the two can line up.
    out2 = []
    for w in out:
        if w == '#' and out2 and out2[-1] == '#':
            continue
        out2.append(w)
    return out2

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--tsv', default=os.path.join(ROOT, 'docs', 'asr-dialogue-report.tsv'))
    a = ap.parse_args()
    rows, missing = [], 0
    for unit, clips in sorted(dialogues_by_unit().items()):
        for d in clips:
            p = os.path.join(ROOT, 'docs', 'asr-listen', d['id'] + '.json')
            if not os.path.exists(p):
                missing += 1
                continue
            heard = (json.load(io.open(p, encoding='utf-8')) or {}).get('text') or ''
            script = ' '.join(l['en'] for l in d['lines'])
            sw, hw = words(script), words(heard)
            diffs = []
            for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(a=sw, b=hw).get_opcodes():
                if tag == 'equal':
                    continue
                want, got = ' '.join(sw[i1:i2]), ' '.join(hw[j1:j2])
                if not want and not got:
                    continue
                diffs.append((want, got))
            rows.append((unit, d['id'], len(diffs), len(sw), len(hw), diffs))
    rows.sort(key=lambda r: (-r[2], r[0], r[1]))
    with io.open(a.tsv, 'w', encoding='utf-8') as f:
        f.write('# unit\tclip\tdifferences\tscript words\theard words\tscript -> heard\n')
        for unit, clip, n, ns, nh, diffs in rows:
            f.write('%s\t%s\t%d\t%d\t%d\t%s\n' % (unit, clip, n, ns, nh,
                    '; '.join('%s -> %s' % (w or '(nothing)', g or '(nothing)') for w, g in diffs)))
    total = len(rows)
    clean = sum(1 for r in rows if r[2] == 0)
    print('%d clips compared, %d with no difference, %d with at least one; %d clips had no transcript'
          % (total, clean, total - clean, missing))
    print('worst by difference count:')
    for unit, clip, n, ns, nh, diffs in rows[:12]:
        print('  %-6s %-5s %2d  %s' % (unit, clip, n,
              '; '.join('%s -> %s' % (w or '(nothing)', g or '(nothing)') for w, g in diffs[:4])[:110]))
    print('written to %s' % a.tsv)


if __name__ == '__main__':
    main()
