#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The word bank is one place, one id per word.

Ahmed asked for a dictionary screen, English to Arabic and Arabic to English, to be
built once the units are finished. The screen is cheap; a bank that keeps the same
word in two unit files is not. So this holds the shape the dictionary will read:

  one entry per headword   the merged bank (VOCAB) carries each headword once
  one id per word          ids are unique, and a row dropped as a repeat is pointed
                           at the survivor by ALIAS, so nothing is orphaned
  a complete entry         every entry carries the six fields a dictionary needs:
                           id, en, ar, pos, ex_en, ex_ar
  every row accounted for  each row in each unit file resolves to a live entry

It also reports, without failing, the headwords that appear in more than one unit
file with different Arabic glosses. Those are the places where the dictionary will
have to choose one, and they should be choices rather than accidents.

Run: python3 tests/bank_test.py
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/bank_build'

NODE = r'''
const fs = require('fs');
const base = fs.existsSync(process.argv[1] + '/data/indexAll.js') ? process.argv[1] + '/data' : process.argv[1];
const m = require(base + '/indexAll.js');
// The five level banks are behind a dynamic import since the split of 27 Dec, so a
// Node check has to assemble them itself. It calls the app's own merge - not a copy
// of it - so what this test reads is what the app would hold once every level is in.
for (const lv of ['A2', 'B1', 'B2', 'C1', 'C2']) {
  const mod = require(base + '/level' + lv + '.js');
  const bank = mod[lv + '_BANK'];
  if (!bank) { console.error('level ' + lv + ' arrived without a bank'); process.exit(1); }
  m.mergeLevelBank(lv, bank);
}
const D = m.D;
console.log(JSON.stringify({
  vocab: (m.VOCAB || []).map((w) => ({ id: w.id, en: w.en, ar: w.ar, pos: w.pos, ex_en: w.ex_en, ex_ar: w.ex_ar })),
  alias: m.ALIAS || {},
  units: (D.units || []).map((u) => u.id),
}));
'''

FIELDS = ['id', 'en', 'ar', 'pos', 'ex_en', 'ex_ar']




def is_card_file(name):
    """True for the 114 unit card files, decided by the name and not by a failure.

    A skip decided by an exception is a lie about coverage: the check cannot tell a
    grammar file from a card file that is broken, so it skipped both, and the green
    line then covered words it never read. Unit card files are named a1u1.ts,
    b1u3.ts, c2u14.ts and the legacy u1.ts; every other file is not a card file, and
    a card file that will not parse stops the check.
    """
    return bool(re.match(r'^(?:[abc][0-9]+u[0-9]+|u[0-9]+)\.ts$', name))

def card_files():
    """Every file in src/data that declares word cards, parsed or not.

    The near miss this closes: a C2 card was written for a headword the legacy
    u6.ts already carried. bank_test read only what the app's bank imports, the
    duplicate never reached the merged bank, and nothing failed. The generator
    then made 34 clips for 35 ids and only the drill crash noticed.

    So the scan is over every file that declares cards, whether or not the app
    imports it, and a card file that will not parse is a failure rather than a
    skip: a file this check cannot read is a file it cannot vouch for.
    """
    files, unreadable = [], []
    for name in sorted(os.listdir(os.path.join(ROOT, 'src/data'))):
        if not name.endswith('.ts'):
            continue
        path = os.path.join(ROOT, 'src/data', name)
        s = open(path, encoding='utf-8').read()
        i = s.find('= [')
        if i < 0:
            continue
        i += 2
        d = 0
        j = None
        for k in range(i, len(s)):
            if s[k] == '[':
                d += 1
            elif s[k] == ']':
                d -= 1
                if d == 0:
                    j = k
                    break
        if j is None:
            continue
        try:
            data = json.loads(s[i:j + 1])
        except Exception:
            if '"pos":' in s[i:j + 1]:
                unreadable.append(name)
            continue
        rows = [w for w in data if isinstance(w, dict) and w.get('en') and w.get('id') and w.get('pos')]
        if rows:
            files.append((name, rows))
    return files, unreadable


def cross_file_duplicates():
    """A headword carded twice anywhere in src/data, the app's bank or not."""
    seen, dups = {}, []
    files, _ = card_files()
    for name, rows in files:
        for w in rows:
            key = w['en'].strip().lower()
            if key in seen and seen[key][0] != name:
                dups.append((key, seen[key], (name, w['id'])))
            seen.setdefault(key, (name, w['id']))
    return dups


def unit_rows():
    """Every word row in every unit file, with the file it came from."""
    rows = []
    for name in sorted(os.listdir(os.path.join(ROOT, 'src/data'))):
        if not name.endswith('.ts'):
            continue
        path = os.path.join(ROOT, 'src/data', name)
        s = open(path, encoding='utf-8').read()
        i = s.find('= [')
        if i < 0:
            continue
        i += 2
        d = 0
        for j in range(i, len(s)):
            if s[j] == '[':
                d += 1
            elif s[j] == ']':
                d -= 1
                if d == 0:
                    break
        try:
            data = json.loads(s[i:j + 1])
        except Exception as e:
            # An array that will not parse used to be skipped here, and the bank
            # then reported a word as free that the file already held. That is
            # the fault that let two cards through in unit 13. Grammar, dialogue
            # and exam files hold no cards and are named out; everything else
            # that will not parse stops the check.
            if not is_card_file(name):
                continue
            raise SystemExit('bank_test: %s has an array that will not parse: %s' % (name, e))
        for w in data:
            if isinstance(w, dict) and w.get('en') and w.get('id'):
                rows.append((name, w))
    return rows



# ---- how the bank is spelled, in both languages ------------------------------
#
# The faults below all look right on a screen and teach the learner something
# wrong, which is the class Ahmed asked to be held by a test rather than by
# someone noticing. T29-28 was one: the word was I, its English example was
# about "they", and its Arabic example was about Cairo.
#
#   spelling   a headword that is a proper noun or the pronoun I carries its
#              capital. The proper nouns are not a list typed here: they are the
#              words the app's own English capitalises away from the start of a
#              sentence, so a new name or a new month is covered the day it
#              appears, and "tv" was caught this way after the hand sweep missed it.
#   the word   each example actually shows the word it illustrates, in its own
#              language. This is what the matcher can settle; whether the rest of
#              the two sentences say the same thing is still a reader's job, and
#              the limit is stated rather than hidden.
#   language   the gloss is Arabic, the English fields are English, and neither
#              has leaked into the other.

AR_CH = re.compile(r'[\u0600-\u06ff]')
LAT_CH = re.compile(r'[A-Za-z]')
DIACRITIC = re.compile(r'[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]')
WEAK = set('اويىةهءأإآؤئ')
AR_PRE = ['', 'وال', 'بال', 'كال', 'فال', 'لل', 'ال', 'و', 'ف', 'ب', 'ك', 'ل', 'س', 'م', 'ت', 'ي', 'ن']
AR_SUF = ['', 'هما', 'ها', 'هم', 'نا', 'كم', 'ين', 'ون', 'ات', 'ان', 'تا', 'ه', 'ك', 'ي', 'ا']
AR_STOP = set('في من على الى عن مع كل هذا هذه ذلك التي الذي أن لا ما هو هي كان قد ثم او و'.split())

# A gloss Arabic writes as a particle, a construct or an ordinal, where the
# sentence cannot contain the gloss as a separate word. Each one says why.
AR_EXEMPT = {
    'T28-64': 'مئة takes its construct form مئتا before a counted noun',
}

# A gloss that names a grammatical function rather than a word: the sentence
# shows it as a clitic or a construction, so containment cannot judge it.
AR_LABEL = re.compile('(أداة|ضمير|حرف|اسم موصول|ـ)')

# Arabic hollow and defective verbs lose their middle letter in the past, so a
# sentence about yesterday shares almost nothing with the present form the gloss
# teaches. The pairs are named rather than guessed.
# The English forms live in one place, tests/word_forms.py, so this test, the
# example sweep and every pilot test read the same list. EN_IRREG is kept as a name
# because the Arabic checks below are written against it.
from word_forms import IRREGULAR as EN_IRREG, shows_en, en_forms  # noqa: E402


AR_IRREG = {
    'يرى': ['رأى', 'رأيت', 'رأينا', 'رأوا'],
    'يقول': ['قال', 'قلت'],
    'ينام': ['نام', 'نمت'],
    'يموت': ['مات', 'ماتت'],
    'يأتي': ['أتى', 'أتيت', 'تأتي', 'تعال'],
    'يطير': ['طار'],
    'يزور': ['زار'],
    'يعيش': ['عاش'],
    'يبيع': ['باع'],
    'يجيب': ['أجاب'],
    'يسير': ['سار'],
    'يشتري': ['اشترى', 'شراء', 'اشتريت'],
    'يبكي': ['بكى', 'بكيت'],
    'يعطي': ['أعطى', 'أعطيت'],
    'يطوي': ['طوى', 'اطوِ', 'أطوي'],
    'يواجه': ['واجه', 'واجهت', 'واجهته'],
    'يعترف': ['اعترف', 'اعترفت'],
    'ينفي': ['نفى', 'نفت'],
    'يسلّم': ['سلّم', 'سلّمت'],
}
AR_PARTICLE = set('و أو لا أم ثم كـ لـ بـ ال'.split())


def ar_is_label(gloss):
    g = (gloss or '').strip()
    return bool(AR_LABEL.search(g)) or g in AR_PARTICLE







AR_PUNCT = re.compile('[\u060c\u061b\u061f\u066b\u066c\u06d4]')


def ar_normal(text):
    t = AR_PUNCT.sub(' ', DIACRITIC.sub('', text or ''))
    for a, b in (('أ', 'ا'), ('إ', 'ا'), ('آ', 'ا'), ('ى', 'ي'), ('ة', 'ه')):
        t = t.replace(a, b)
    return t


def ar_skeleton(tok):
    s = ''.join(ch for ch in tok if ch not in WEAK)
    return s if len(s) >= 2 else tok


def ar_stems(tok):
    """Every stem a token could be hiding: its prefixes and suffixes taken off."""
    t = ar_normal(tok)
    out = set()
    for p in AR_PRE:
        if not t.startswith(p) or len(t) - len(p) < 2:
            continue
        rest = t[len(p):]
        for p2 in AR_PRE:
            if p2 and rest.startswith(p2) and len(rest) - len(p2) >= 2:
                inner = rest[len(p2):]
                for s2 in AR_SUF:
                    if not inner.endswith(s2) or len(inner) - len(s2) < 2:
                        continue
                    out.add(ar_skeleton(inner[:len(inner) - len(s2)]))
                out.add(ar_skeleton(inner))
        for s in AR_SUF:
            if not rest.endswith(s) or len(rest) - len(s) < 2:
                continue
            out.add(ar_skeleton(rest[:len(rest) - len(s)]))
        out.add(ar_skeleton(rest))
    out.add(ar_skeleton(t))
    return {x for x in out if len(x) >= 2} or {t}


def shows_ar(sentence, gloss):
    """Whether the Arabic example uses the word the gloss names."""
    irregular = {ar_normal(k): v for k, v in AR_IRREG.items()}
    alternatives = [a for a in re.split(r'\s*/\s*|\s*\(', gloss or '') if a.strip()]
    for alt in alternatives:
        words = re.findall(r'[\u0600-\u06ff]+', ar_normal(alt))
        if not words:
            continue
        have = set()
        for tok in re.findall(r'[\u0600-\u06ff]+', ar_normal(sentence)):
            have |= ar_stems(tok)
        for w in words:
            for g in ar_stems(w) | set().union(*[ar_stems(x) for x in irregular.get(w, [])] or [set()]):
                for e in have:
                    if g == e or e.startswith(g) or g.startswith(e):
                        return True
                    if len(g) >= 3 and len(e) >= 3:
                        it = iter(e)
                        if all(ch in it for ch in g):
                            return True
    return False


DAYS_AND_MONTHS = ('Monday Tuesday Wednesday Thursday Friday Saturday Sunday '
                   'January February March April May June July August September '
                   'October November December').split()


def proper_nouns(vocab):
    """The words this app's own English capitalises, so a new name is covered."""
    prop = {'I', *DAYS_AND_MONTHS}
    for w in vocab:
        for text in (w.get('ex_en') or '', w.get('en') or ''):
            for sent in re.split(r'(?<=[.!?])\s+', text):
                toks = re.findall(r"[A-Za-z][A-Za-z'\-]*", sent)
                for tok in toks[1:]:
                    if tok[0].isupper():
                        prop.add(tok)
    return prop


def spelling_and_examples(vocab):
    """The three rules, each returning the entries that break it."""
    bad_spelling, bad_en, bad_ar, bad_lang = [], [], [], []
    prop = {p.lower(): p for p in proper_nouns(vocab)}
    for w in vocab:
        en = (w.get('en') or '').strip()
        head = en.lower()
        if head in prop and en != prop[head]:
            bad_spelling.append('%s: headword %r should be %r' % (w['id'], en, prop[head]))
        elif head not in prop and en[:1].isupper() and not en.isupper():
            bad_spelling.append('%s: headword %r carries a capital English does not give it'
                                % (w['id'], en))
        if not shows_en(w.get('ex_en'), en):
            bad_en.append('%s: the English example does not show %r: %r'
                          % (w['id'], en, w.get('ex_en')))
        if w['id'] not in AR_EXEMPT and not ar_is_label(w.get('ar')) and not shows_ar(w.get('ex_ar'), w.get('ar')):
            bad_ar.append('%s: the Arabic example does not show %r: %r'
                          % (w['id'], w.get('ar'), w.get('ex_ar')))
        ar_fields = [w.get('ar') or '', w.get('ex_ar') or '', w.get('pos') or '']
        en_fields = [en, w.get('ex_en') or '']
        for f in ar_fields:
            if LAT_CH.search(f) or not AR_CH.search(f):
                bad_lang.append('%s: %r is not Arabic' % (w['id'], f))
        for f in en_fields:
            if AR_CH.search(f) or not LAT_CH.search(f):
                bad_lang.append('%s: %r is not English' % (w['id'], f))
    return bad_spelling, bad_en, bad_ar, bad_lang


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    tsc = subprocess.run(
        ['npx', 'tsc', 'src/data/indexAll.ts',
         'src/data/levelA2.ts', 'src/data/levelB1.ts', 'src/data/levelB2.ts',
         'src/data/levelC1.ts', 'src/data/levelC2.ts', '--ignoreConfig', '--outDir', OUT,
         '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck', '--esModuleInterop'],
        cwd=ROOT, capture_output=True, text=True)
    if tsc.returncode != 0:
        print(tsc.stdout + tsc.stderr)
        # The compiler already names the file and the line, and the wrapper that
        # runs this test shows only the tail of the log, so a batch that drops a
        # comma three times costs three round trips to find. Every error is named
        # here in one short line, first, so the tail is enough to act on.
        named = re.findall(r'^(\S+\.ts)\((\d+),(\d+)\): error (TS\d+): (.*)$',
                           (tsc.stdout or '') + (tsc.stderr or ''), re.M)
        for path, line, col, code, msg in named[:20]:
            print('FAIL: %s:%s:%s %s %s' % (path, line, col, code, msg))
        if not named:
            print('FAIL: the data modules do not compile, and the compiler named no file')
        print('FAIL: the data modules do not compile')
        return 1
    run = subprocess.run(['node', '-e', NODE, OUT], capture_output=True, text=True)
    if run.returncode != 0:
        print(run.stderr)
        print('FAIL: the check did not run')
        return 1
    data = json.loads(run.stdout)
    vocab = data['vocab']
    alias = data['alias']
    fails = []

    ids = {}
    heads = {}
    for w in vocab:
        if w['id'] in ids:
            fails.append('id %s appears twice in the bank' % w['id'])
        ids[w['id']] = w
        key = (w['en'] or '').strip().lower()
        if key in heads:
            fails.append('headword %r is in the bank twice (%s, %s)' % (key, heads[key], w['id']))
        heads[key] = w['id']
        for f in FIELDS:
            if not w.get(f):
                fails.append('%s is missing %s' % (w['id'], f))

    for src, dst in alias.items():
        if dst not in ids:
            fails.append('ALIAS points %s at %s, which is not in the bank' % (src, dst))

    # A file that declares cards and will not parse is a file this check cannot
    # vouch for. It used to be skipped in silence.
    _, unreadable = card_files()
    for name in unreadable:
        fails.append('%s declares cards and does not parse, so its rows were never checked' % name)

    # The duplicate rule is over every card file, not over the app's bank: a
    # legacy file the app does not import still owns its headwords.
    for key, a, b in cross_file_duplicates():
        fails.append('headword %r is carded twice in src/data: %s %s and %s %s'
                     % (key, a[0], a[1], b[0], b[1]))

    rows = unit_rows()
    registered = set(data['units'])
    pending = {}
    for name, w in rows:
        wid = w['id']
        unit = w.get('unit') or ''
        if unit and unit not in registered:
            # a unit mid-build: its file exists but the unit is not in the bank yet,
            # because a word screen must not go live before its clips do
            pending.setdefault(unit, []).append(wid)
            continue
        if wid not in ids and wid not in alias:
            fails.append('%s: %s (%s) is in a unit file but not in the bank and has no alias'
                         % (name, wid, w.get('en')))

    # headwords defined in more than one unit file, with the glosses they carry
    seen = {}
    for name, w in rows:
        seen.setdefault(w['en'].strip().lower(), []).append((name, w['id'], w.get('ar', '')))
    multi = {k: v for k, v in seen.items() if len(v) > 1}
    disagree = {k: v for k, v in multi.items() if len({x[2] for x in v}) > 1}

    print('bank: %d entries, %d unit-file rows, %d headwords defined more than once, %d of those with different glosses'
          % (len(vocab), len(rows), len(multi), len(disagree)))
    for unit, wids in sorted(pending.items()):
        print('  not registered yet: %s, %d rows waiting for its clips' % (unit, len(wids)))
    for k, v in sorted(disagree.items()):
        print('  %-12s %s' % (k, ' | '.join('%s %s %r' % x for x in v)))
    # Every row in a unit file, registered or not. A unit mid-build used to be
    # skipped by this check and the line still said PASS, so the same two cards
    # passed in a batch and failed in the gate once their clips were installed:
    # a verdict that depends on how far the build has got is not a pre-flight.
    checked = list(vocab)
    have = {w['id'] for w in checked}
    for _name, w in rows:
        if w.get('id') not in have:
            checked.append(w)
            have.add(w.get('id'))
    bad_spelling, bad_en, bad_ar, bad_lang = spelling_and_examples(checked)
    for title, group in (('spelling: a headword English capitalises', bad_spelling),
                         ('the word: an English example that is not about its word', bad_en),
                         ('the word: an Arabic example that is not about its gloss', bad_ar),
                         ('language: a field in the wrong language', bad_lang)):
        print('%s: %d' % (title, len(group)))
        for line in group[:40]:
            print('  ' + line)
        fails.extend(group)

    if fails:
        print('failures: %d' % len(fails))
        for f in fails[:20]:
            print('  ' + f)
        return 1
    print('PASS: one entry per headword, one id per word, every entry complete, every row accounted for.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
