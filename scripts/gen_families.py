#!/usr/bin/env python3
"""Word families, taken from the source's own derived terms.

Ahmed typed distract and asked where the noun distraction is. A family is the set of words the
source itself lists as derived from or related to an entry - never a suffix rule, so distract is
not grouped with district. Only members that exist in this dictionary as entries are kept, because
every row in the family group has to be a real meaning he can read, not a dead name.
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = '/downloads/dictsrc'


def headwords():
    out = set()
    pat = re.compile(r'en: ("(?:[^"\\]|\\.)*")')
    with open(os.path.join(ROOT, 'src/dict/entries.ts'), encoding='utf-8') as f:
        for line in f:
            m = pat.search(line)
            if m:
                out.add(json.loads(m.group(1)).strip().lower())
    return out


# A child belongs in a family only when it is the parent plus a productive English affix. adjust is
# ad + just, a Latin prefix on a Latin root: the source says so, and a learner reading "just, justly,
# justify" beside adjust learns something false. So the affixes are named here and nothing else passes.
SUFFIXES = ('ly', 'ness', 'er', 'est', 'ing', 'ed', 's', 'es', 'tion', 'ion', 'sion', 'ation', 'ition', 'ment', 'able',
            'ible', 'ful', 'less', 'ish', 'ity', 'ive', 'al', 'ial', 'y', 'ize', 'ise', 'ous', 'ic',
            'ical', 'ally', 'ily', 'ings', 'ers')
PREFIXES = ('un', 're')


def affixed(parent, child):
    for suf in SUFFIXES:
        if child == parent + suf:
            return True
        if parent.endswith('y') and child == parent[:-1] + 'i' + suf:
            return True
        if parent.endswith('e') and child == parent[:-1] + suf:
            return True
        if child == parent + parent[-1] + suf:
            return True
    for pre in PREFIXES:
        if child == pre + parent:
            return True
        if parent[0] in 'aeiou' and child == pre + 'n' + parent:
            return True
    return False


def etymology_links():
    """The source's own etymology templates: {{suf|en|distract|ion}} on distraction names distract.
    This is how a word that is filed under related, not derived, still reaches its family."""
    out = {}
    path = os.path.join(SRC, 'ety_links.tsv')
    if not os.path.exists(path):
        print('no etymology links at', path)
        return out
    raw = {}
    for line in open(path, encoding='utf-8'):
        child, parent = line.rstrip('\n').split('\t')
        if parent == child or len(parent) < 3:
            continue
        # A suffix or a prefix is a morpheme, not a word: the template that produced
        # {{suf|en|distract|ion}} names distract and ion alike. The base is the one the child is
        # built from, so keep the longest part the child actually contains - distract, not ion.
        if not (child.startswith(parent) or child.endswith(parent)):
            continue
        raw.setdefault(child, [])
        if parent not in raw[child]:
            raw[child].append(parent)
    for child, parents in raw.items():
        best = max(len(p) for p in parents)
        keep = [p for p in parents if len(p) == best]
        for p in keep:
            out.setdefault(p, [])
            if child not in out[p]:
                out[p].append(child)
    print('etymology parents:', len(out))
    return out


def main():
    have = headwords()
    print('headwords in the dictionary:', len(have))
    fam = {}
    all_derived = {}
    dropped_derived = set()
    dropped_ety = set()
    with open(os.path.join(SRC, 'en_ar_all.jsonl'), encoding='utf-8') as f:
        for line in f:
            o = json.loads(line)
            w = (o.get('word') or '').strip().lower()
            if not w or w not in have:
                continue
            # Derived terms only. The related field is associative, not morphological - it is how
            # happy came to list lucky and pleasure - and a learner reading that learns something
            # false, so it is not used at all.
            members = fam.setdefault(w, [])
            for t in o.get('derived') or []:
                x = (t.get('word') or '').strip().lower()
                if not x or x == w or ' ' in x:
                    continue
                if not affixed(w, x):
                    dropped_derived.add((w, x))
                    continue
                all_derived.setdefault(w, [])
                if x not in all_derived[w]:
                    all_derived[w].append(x)
                if x in have and x not in members:
                    members.append(x)
    ety = etymology_links()
    for lemma, kids in ety.items():
        if lemma not in have:
            continue
        for k in kids:
            if not affixed(lemma, k):
                dropped_ety.add((lemma, k))
                continue
            all_derived.setdefault(lemma, [])
            if k not in all_derived[lemma]:
                all_derived[lemma].append(k)
            if k in have:
                fam.setdefault(lemma, [])
                if k not in fam[lemma]:
                    fam[lemma].append(k)
    fam = {k: v for k, v in fam.items() if v}
    # The reverse map keeps every derived term of a lemma that has a family, entry or not: a word
    # he types that we have no entry for still belongs to a family we can show. Lemmas with no
    # family are skipped, so the index stays small enough to load with the screen.
    rev = {}
    for k in have:
        for m in all_derived.get(k, []):
            back = rev.setdefault(m, [])
            if k not in back:
                back.append(k)
    print('dropped as not a productive affix: derived %d, etymology %d' % (len(dropped_derived), len(dropped_ety)))
    print('lemmas with a family:', len(fam), 'members total:', sum(len(v) for v in fam.values()))
    print('members that point back to a lemma:', len(rev))
    for w in ('distract', 'distraction'):
        print(' family of', w, '->', fam.get(w), '| member of', rev.get(w))
    out = os.path.join(ROOT, 'src/dict/families.ts')
    with open(out, 'w', encoding='utf-8') as f:
        f.write('// Generated by scripts/gen_families.py from the source\'s own derived and related terms.\n')
        f.write('// Only members that exist as entries here, so every row in a family can be read.\n\n')
        f.write('export const FAMILIES: Record<string, string[]> = ' + json.dumps(fam, ensure_ascii=False, separators=(',', ':')) + ';\n\n')
        f.write('export const MEMBER_OF: Record<string, string[]> = ' + json.dumps(rev, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('wrote', out, os.path.getsize(out), 'bytes')


if __name__ == '__main__':
    main()
