#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No question in the app offers two options that are both right.

The rule, in the user's terms: a learner who picks the other correct answer must
not be marked wrong, and every distractor has to be wrong for a reason you can
say out loud.

The check reads data, not screens. tests/optprobe.ts dumps every option set the
screens can show - lesson, review, grammar, listening, exam - with its prompt,
its options and its key. Then:

  exact     two options that are the same after normalisation (diacritics, alef
            forms, ta marbuta, case, articles).
  family    two options whose headwords share one Arabic gloss in the bank, so
            one is a translation of the other. Only asked of translation sets,
            where the options ARE meanings; in a gap-fill "in" and "at" share
            the gloss في and are still not interchangeable.
  synonym   two options in one hand-written family of true synonyms that the
            bank does not record: the greetings and the politeness words are
            the ones the user found on his own phone.

What it cannot do: judge an arbitrary pair of sentences. A gap whose options are
both grammatical is a judgment call, so those are listed in docs/content-rules.md
as the ones a person reads.

Run: python3 tests/two_correct_test.py
"""
import json
import os
import re
import shutil
import subprocess
import time
import sys
import unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROBE = os.path.join(ROOT, '.optprobe')

# Families the bank does not record: the same meaning in two words.
SYNONYM_FAMILIES = [
    {'hello', 'hi', 'hey'},
    {'bye', 'goodbye', 'farewell'},
    {'please', 'kindly'},
    {'sorry', 'excuse me', 'pardon'},
    {'thanks', 'thank you'},
    {'big', 'large'},
    {'small', 'little'},
    {'fast', 'quick'},
    {'begin', 'start'},
    {'end', 'finish'},
    {'buy', 'purchase'},
    {'speak', 'talk'},
    {'look', 'see', 'watch'},
    {'shop', 'store'},
    {'flat', 'apartment'},
    {'film', 'movie'},
    {'taxi', 'cab'},
    {'phone', 'telephone'},
    {'sick', 'ill'},
    {'near', 'close'},
    {'under', 'below'},
    {'above', 'over'},
    {'almost', 'nearly'},
    {'choose', 'pick'},
    {'wrong', 'mistake'},
    {'too', 'also'},
    {'well', 'fine'},
    {'talk', 'speak'},
    {'home', 'house'},
    {'road', 'way'},
    {'sport', 'exercise'},
    {'hot', 'spicy'},
    {'long', 'tall'},
    {'ice', 'snow'},
    {'class', 'row'},
    {'desk', 'office'},
    {'no', 'not'},
    {'past', 'after'},
    {'before', 'ago'},
    {'pair', 'husband'},
    {'all', 'every'},
    {'any', 'which'},
    {'sure', 'certain'},
    {'arrange', 'reschedule'},
    {'reply', 'answer'},
    {'keep', 'hold'},
    {'look for', 'find'},
]
# Arabic glosses that mean the same and are written differently.
SYNONYM_GLOSSES = [
    {'مرحبا', 'اهلا', 'اهلا وسهلا'},
    {'مع السلامه', 'وداعا', 'الى اللقاء'},
    {'من فضلك', 'لو سمحت'},
    {'اسف', 'معذره', 'اعتذر'},
    {'شكرا', 'شكرا لك'},
    {'نقود', 'مال'},
    {'طريق', 'شارع'},
    {'سياره', 'عربيه'},
    {'هاتف', 'تليفون'},
    {'بيت', 'منزل'},
    {'عمل', 'وظيفه'},
    {'كبير', 'ضخم'},
    {'صغير', 'صغير السن'},
    {'سريع', 'سريع جدا'},
    {'جميل', 'حسن'},
    {'طعام', 'اكل'},
    {'يسال', 'يسال عن'},
]


def nar(s):
    s = unicodedata.normalize('NFKD', s or '')
    # every combining mark, not only the eight harakat: the hamza above in
    # أهلاً is U+0654 and it changes the string without changing the word.
    s = re.sub(r'[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]', '', s)
    for a, b in [('أ', 'ا'), ('إ', 'ا'), ('آ', 'ا'), ('ٱ', 'ا'), ('ى', 'ي'), ('ة', 'ه'), ('ؤ', 'و'), ('ئ', 'ي')]:
        s = s.replace(a, b)
    s = re.sub(r'[^\w\u0600-\u06FF]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def nen(s):
    s = (s or '').lower().strip()
    s = re.sub(r"[^a-z0-9 ]+", ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def key_of(o):
    return nar(o) if re.search(r'[\u0600-\u06FF]', o) else nen(o)


def family_of(o, families):
    """Which hand-written family this option belongs to, or None.

    The families are stored already normalised, so the option is normalised the
    same way it will be compared: Arabic through nar, English through nen.
    """
    k = key_of(o)
    for f in families:
        if k in f:
            return id(f)
    return None


CACHE = '/tmp/optprobe-cache'


def tree_hash():
    """The staged tree, or the working tree when nothing is staged."""
    for args in (['git', 'write-tree'], ['git', 'stash', 'create']):
        r = subprocess.run(args, cwd=ROOT, capture_output=True, text=True)
        if r.returncode == 0 and r.stdout.strip():
            return r.stdout.strip()
    return ''


PRUNE_KEEP_SECONDS = 20 * 60


def prune_cache(current):
    """Keep the current tree's directory and anything being written right now."""
    if not os.path.isdir(CACHE):
        return
    now = time.time()
    removed = 0
    for name in os.listdir(CACHE):
        path = os.path.join(CACHE, name)
        if not os.path.isdir(path) or name == current:
            continue
        try:
            if now - os.path.getmtime(path) < PRUNE_KEEP_SECONDS:
                continue
        except OSError:
            continue
        shutil.rmtree(path, ignore_errors=True)
        removed += 1
    if removed:
        print('probe: pruned %d stale cache director%s' % (removed, 'y' if removed == 1 else 'ies'))


def build_probe():
    """Build the probe once per tree, and say which path was taken.

    The build is a vite bundle of 1334 modules: thirty seconds this morning, and
    by half past ten it no longer finished inside the shell call the gate gives a
    slice, so the gate stopped being able to record a green and the commit stopped
    behind it. The probe's source is in the tree, so the tree hash keys it - a
    different tree cannot hit the cache. The output says "built" or "reused
    <hash>" on every run, because a cache nobody can see is indistinguishable
    from a test nobody ran.

    The cache is pruned on every build: the current tree's directory and
    anything touched in the last twenty minutes stay, everything else goes. A
    keyed cache that is never pruned is the fault it was built to prevent, one
    level up - it was 57 directories and 35 GB on 30 December, 621 MB per
    commit, with nothing ever removed. The twenty minutes is the guard for a
    second probe copying into its own directory while this one prunes.
    """
    h = tree_hash()
    prune_cache(h)
    cache = os.path.join(CACHE, h) if h else ''
    probe = os.path.join(cache, 'optprobe.js') if h else ''
    if probe and os.path.exists(probe):
        print('probe: reused %s' % h[:12])
    else:
        if os.path.isdir(PROBE):
            shutil.rmtree(PROBE)
        r = subprocess.run(['npx', 'vite', 'build', '--bypass-lock', '--ssr', 'tests/optprobe.ts',
                            '--outDir', '.optprobe', '--logLevel', 'error'],
                           cwd=ROOT, capture_output=True, text=True)
        if r.returncode != 0:
            raise SystemExit('FAIL: the probe did not build\n' + r.stdout + r.stderr)
        print('probe: built %s' % (h[:12] if h else '(no tree hash)'))
        if h:
            os.makedirs(cache, exist_ok=True)
            for name in os.listdir(PROBE):
                src = os.path.join(PROBE, name)
                dst = os.path.join(cache, name)
                if os.path.isdir(src):
                    shutil.copytree(src, dst, dirs_exist_ok=True)
                else:
                    shutil.copy2(src, dst)
            # A server-side bundle leaves react external, so the cache needs the
            # repo's node_modules reachable from its own directory - the same
            # symlink the walk makes for its copy.
            link = os.path.join(cache, 'node_modules')
            if not os.path.exists(link):
                os.symlink(os.path.join(ROOT, 'node_modules'), link)
            probe = os.path.join(cache, 'optprobe.js')
    r = subprocess.run(['node', probe or os.path.join(PROBE, 'optprobe.js')], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit('FAIL: the probe did not run\n' + r.stderr)
    return json.loads(r.stdout)


def translation(st):
    if st['source'] == 'review':
        return st['lang'] == 'ar'
    if st['source'] in ('lesson', 'quiz'):
        return st['lang'] in ('ar', 'en')
    return False


def offenders(data):
    sets = data['sets']
    vocab = data['vocab']
    fam_en = {}
    for w in vocab:
        fam_en.setdefault(nar(w['ar']), set()).add(w['en'].strip().lower())
    fam_of = {}
    for k, v in fam_en.items():
        if len(v) > 1:
            for e in v:
                fam_of[e] = k
    out = []
    for st in sets:
        if not st['key']:
            continue
        opts = [o.strip() for o in st['options']]
        if len(opts) < 2:
            continue
        # exact, after normalisation
        seen = {}
        for o in opts:
            k = key_of(o)
            if k in seen:
                # Say why, not only that. Two options that differ by a comma are
                # one sentence to a learner, and that is the fault this line
                # exists for; two that differ by a word are a different fault and
                # the message should not read the same.
                bare = lambda t: re.sub(r'[^a-z0-9\u0600-\u06FF]', '', t.lower())
                why = ('the two options differ only by punctuation, spacing or case'
                       if bare(seen[k]) == bare(o)
                       else 'the two options are one sentence once normalised')
                out.append((st['level'], st['source'], st['id'], st['prompt'], opts, st['key'],
                            '%s: %r and %r' % (why, seen[k], o)))
                break
            seen[k] = o
        else:
            # hand-written synonym families, either side of the language. Asked
            # of translation sets only, for the same reason as the bank
            # families: in a gap-fill "after" and "past" share a gloss and are
            # still not interchangeable in "___ work, I go home and eat".
            if not translation(st):
                continue
            fams = {}
            for o in opts:
                f = family_of(o, SYNONYM_GLOSSES if re.search(r'[\u0600-\u06FF]', o) else SYNONYM_FAMILIES)
                if f is not None:
                    fams.setdefault(f, []).append(o)
            kf = None
            for o in opts:
                if o == st['key']:
                    kf = family_of(o, SYNONYM_GLOSSES if re.search(r'[\u0600-\u06FF]', o) else SYNONYM_FAMILIES)
            hit = [(f, v) for f, v in fams.items() if len(v) > 1 and f == kf]
            if hit:
                out.append((st['level'], st['source'], st['id'], st['prompt'], opts, st['key'], 'same family: %s' % hit[0][1]))
                continue
            # the bank's own gloss families, translation sets only
            if translation(st):
                kf = fam_of.get(st['key'].strip().lower())
                if kf:
                    sibs = [o for o in opts if o != st['key'] and fam_of.get(o.strip().lower()) == kf]
                    if sibs:
                        out.append((st['level'], st['source'], st['id'], st['prompt'], opts, st['key'], 'bank family: %s' % sibs))
    return out


def main():
    data = build_probe()
    found = offenders(data)
    # prove the check can fail: a planted pair must be caught
    planted = {'sets': [{'source': 'review', 'id': 'P1', 'prompt': 'hello', 'options': ['مرحبًا', 'أهلًا', 'مساء الخير', 'صباح الخير'], 'key': 'مرحبًا', 'lang': 'ar', 'level': 'A1'}],
               'vocab': data['vocab']}
    caught = bool(offenders(planted))
    print('planted pair caught: %s' % caught)
    if not caught:
        print('FAIL: the check cannot see a pair it should see')
        return 1
    print('option sets read: %d, flagged: %d' % (len(data['sets']), len(found)))
    for f in found:
        print('  %s %s %s | %s | %s | key %s | %s' % f)
    if found:
        print('FAIL: %d option set(s) offer two answers that are both right' % len(found))
        return 1
    print('PASS: no option set offers two answers that are both right.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
