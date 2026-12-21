#!/usr/bin/env python3
"""Build src/dict/entries.ts from the four layers, in the order they answer.

1. The course word bank - his own approved cards, English headword and Arabic meaning. It answers
   first because it is his content, it is right, and it carries no licence.
2. English Wiktionary through the raw wiktextract dump, ranked per sense: the translation whose
   sense matches the entry's first sense wins, then the untagged one over a dialect-tagged one, so
   "school" answers مدرسة and not the university senses.
3. The Arabic extract, Arabic headword with an English gloss, form-of glosses dropped.
4. Gloss inversion, only under the strict filter: a bare English term or a short list of terms, no
   phrase, no "of" construction, no clause. Marked gloss-derived so it can be counted separately.

Every row keeps source, page URL, licence and modification, because the credits are generated from
these fields rather than written by hand.
"""
import json, re, glob, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = '/downloads/dictsrc'
AR = re.compile(r'[\u0600-\u06FF]')
LAT = re.compile(r'^[A-Za-z][A-Za-z\'\- ]*$')
FORM_OF = re.compile(r'^(plural of|singular of|verbal noun of|feminine of|masculine of|alternative (form|spelling) of|obsolete (form|spelling) of|archaic (form|spelling) of|misspelling of|eye dialect of|nonstandard (form|spelling) of|diminutive of|augmentative of|active participle of|passive participle of|inflection of|form of|clipping of|abbreviation of|acronym of|initialism of|short for|ellipsis of|synonym of|compare |see )', re.I)
WIKT_URL = 'https://en.wiktionary.org/wiki/'

def strip_ar(x):
    # Harakat and tatweel go, the shadda stays: كتاب and كُتَّاب are different words.
    return re.sub(r'[\u064B-\u0650\u0652\u0670\u0640]', '', x).strip()

def strip_en(x):
    x = x.strip().lower()
    return x[3:] if x.startswith('to ') else x

def course_bank():
    rows = []
    for f in sorted(glob.glob(os.path.join(ROOT, 'src/data/*.ts'))):
        txt = open(f, encoding='utf-8').read()
        for m in re.finditer(r'"id":\s*"([^"]+)",\s*"unit":\s*"([^"]+)",\s*"en":\s*"([^"]+)",\s*"ar":\s*"([^"]+)"', txt):
            rows.append({
                'en': m.group(3).strip(), 'ar': m.group(4).strip(), 'pos': '',
                'sense': '', 'src': 'course', 'url': '', 'lic': 'FluentMe course content',
                'mod': 'headword and meaning as the course card holds them',
            })
    return rows

def raw_wiktionary(path):
    best = {}
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if not line.endswith('}'):
            continue
        try:
            o = json.loads(line)
        except Exception:
            continue
        if o.get('lang') != 'English':
            continue
        w = (o.get('word') or '').strip()
        if not w:
            continue
        ss = o.get('senses') or []
        first = ''
        if ss:
            g = ss[0].get('glosses') or ['']
            first = (g[0] if g else '').lower()
        tr = [t for t in (o.get('translations') or [])
              if t.get('code') == 'ar' and (t.get('word') or '').strip() and AR.search(t['word'])]
        if not tr:
            continue
        def score(t):
            s = (t.get('sense') or '').lower()
            match = 0 if (first and s and (s in first or first in s)) else 1
            dialect = 1 if any('Arabic' in x for x in (t.get('tags') or [])) else 0
            return (match, dialect)
        tr.sort(key=score)
        for t in tr[:4]:
            key = (w, t['word'].strip())
            if key in best:
                continue
            best[key] = {
                'en': w, 'ar': t['word'].strip(), 'pos': o.get('pos') or '',
                'sense': (t.get('sense') or '').strip(), 'src': 'en.wiktionary',
                'url': WIKT_URL + w.replace(' ', '_'),
                'lic': 'CC BY-SA 4.0',
                'mod': 'translation taken from the entry translation table, ranked by sense',
            }
    return list(best.values())

BANK_EN = set()
POS_RANK = {'noun': 0, 'verb': 1, 'adj': 2, 'adv': 3, 'pron': 4, 'prep': 5, 'conj': 6, 'phrase': 7}

def arabic_extract(path):
    rows = []
    for line in open(path, encoding='utf-8'):
        try:
            r = json.loads(line)
        except Exception:
            continue
        if FORM_OF.match((r.get('en') or '').strip()):
            continue
        gloss = r['en'].strip()
        was_verb_gloss = gloss.lower().startswith('to ')
        if r.get('pos') == 'verb' and gloss.lower().startswith('to '):
            # Wiktionary writes verb glosses with the infinitive marker. A meaning list shows the
            # meaning, so "to work, to perform" is stored as "work, to perform".
            gloss = gloss[3:]
        rows.append({
            'en': gloss, 'ar': r['ar'], 'pos': r.get('pos', ''), 'sense': '',
            '_verb': was_verb_gloss,
            'src': 'en.wiktionary (Arabic entry)', 'url': r.get('src_url', ''),
            'lic': 'CC BY-SA 4.0', 'mod': 'gloss shortened to the first definition',
        })
    # A learner typing نور wants light, not "to flower": within each Arabic headword the noun
    # sense comes before the verb, and the shorter gloss before the longer one. Headwords keep the
    # order they first appear in, so the layer stays stable between runs.
    order = []
    groups = {}
    for r in rows:
        if r['ar'] not in groups:
            groups[r['ar']] = []
            order.append(r['ar'])
        groups[r['ar']].append(r)
    out = []
    for a in order:
        def rank(r):
            # Where the course bank already has a view, it wins: a gloss whose first term is a word
            # the bank teaches leads. Then part-of-speech agreement - a verb headword answers a verb
            # gloss, a noun headword a noun gloss - and only then the source's own order.
            first = r['en'].split(',')[0].strip()
            head = 'verb' if r.get('pos') == 'verb' else 'noun'
            gloss = 'verb' if (r.get('_verb') or first.lower().startswith('to ')) else 'noun'
            in_bank = 0 if first.lower() in BANK_EN else 1
            return (in_bank, 0 if head == gloss else 1, POS_RANK.get(r.get('pos', ''), 9), len(first.split()), len(first))
        out.extend(sorted(groups[a], key=rank))
    return out

def inhouse_rows():
    """Words written and reviewed here, to fill a hole no source fills. Their own layer, so the
    count stays visible and the set can be reviewed and removed as one thing."""
    rows = []
    path = os.path.join(ROOT, 'scripts/inhouse.tsv')
    if not os.path.exists(path):
        return rows
    for line in open(path, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        w, a, p = line.rstrip('\n').split('\t')
        rows.append({'en': w, 'ar': a, 'pos': p, 'sense': '', 'src': 'FluentMe content',
                     'url': '', 'lic': 'FluentMe', 'mod': 'written in-house'})
    return rows


def gloss_inversion(arabic_rows):
    """Only a bare English term or a short list of terms. No phrase, no "of", no clause."""
    out = []
    for r in arabic_rows:
        g = r['en'].strip()
        if not LAT.match(g):
            continue
        if len(g.split()) > 3:
            continue
        if re.search(r'\b(of|the|a|an|to|that|which|who)\b', g, re.I):
            continue
        out.append({
            'en': g, 'ar': r['ar'], 'pos': r.get('pos', ''), 'sense': '',
            'src': 'en.wiktionary (gloss-derived)', 'url': r.get('url', ''),
            'lic': 'CC BY-SA 4.0', 'mod': 'English meaning derived from the Arabic entry gloss',
        })
    return out

def main():
    course = course_bank()
    BANK_EN.update(r['en'].strip().lower() for r in course)
    raw = raw_wiktionary(os.path.join(SRC, 'en_ar_all.jsonl'))
    ar = arabic_extract(os.path.join(SRC, 'ar_en.jsonl'))
    # A source row that contradicts the bank is not shown at all. If the course already gives a
    # headword a meaning, he wrote that meaning and has read it; a row beside it saying school also
    # means "office" is not a second sense, it is a fault, and demoting it would still show it.
    bank_en = {}
    bank_ar = {}
    for r in course:
        bank_en[r['en'].strip().lower()] = strip_ar(r['ar'])
        bank_ar[strip_ar(r['ar'])] = r['en'].strip().lower()

    def first_term(g):
        return strip_en(g.split(',')[0].strip())

    def contradicting(rows, kind):
        kept = []
        dropped = []
        for r in rows:
            if kind == 'en':
                b = bank_en.get(r['en'].strip().lower())
                if b is not None and strip_ar(r['ar']) != b:
                    dropped.append(r)
                    continue
            else:
                b = bank_ar.get(strip_ar(r['ar']))
                if b is not None and first_term(r['en']) != b:
                    dropped.append(r)
                    continue
            kept.append(r)
        return kept, dropped

    # A headword is a word or a term, not a definition. The source files whole glosses in the same
    # field - "adjust, to put into a more proper state" - and a row like that is not a word he can
    # look up, it is a sentence that happens to sit where a word should.
    def a_headword(g):
        return not re.search(r'[,;:()\[\]/]', g) and len(g.split()) <= 4

    before = len(raw) + len(course)
    raw = [r for r in raw if a_headword(r['en'])]
    course = [r for r in course if a_headword(r['en'])]
    print('dropped headwords that read as definitions: %d' % (before - len(raw) - len(course)))

    raw, drop_en = contradicting(raw, 'en')
    ar, drop_ar = contradicting(ar, 'ar')
    print('dropped contradicting bank rows: english-headword %d, arabic-headword %d' % (len(drop_en), len(drop_ar)))
    for r in drop_en[:5]:
        print('  en drop:', r['en'], '->', r['ar'], '(bank says', bank_en.get(r['en'].strip().lower()), ')')
    for r in drop_ar[:5]:
        print('  ar drop:', r['ar'], '->', r['en'][:40], '(bank says', bank_ar.get(strip_ar(r['ar'])), ')')

    house = inhouse_rows()
    print('in-house rows:', len(house))
    layers = [('course', course), ('inhouse', house), ('wiktionary', raw), ('arabic', ar)]
    ordered = []
    pairset = set()
    for name, rows in layers:
        # Deduplicated inside a layer, not across layers. The same pair can arrive from the English
        # side and from the Arabic side, and each lookup wants its own copy: an Arabic lookup reads
        # the layers in a different order and would otherwise lose the Arabic entry's own row to the
        # English translation of the same pair.
        seen = set()
        kept = 0
        for r in rows:
            k = (r['en'].lower(), r['ar'])
            if k in seen:
                continue
            seen.add(k)
            ordered.append(r)
            kept += 1
            pairset.add(k)
        print('%-12s rows=%-7d kept=%d' % (name, len(rows), kept))

    # The gloss-inversion layer is not shipped. Every row it still produces repeats a pair another
    # layer already gives, and the rows that did not were glosses of Arabic rows already dropped for
    # contradicting the bank: the homograph class, where a bare English gloss of an Arabic word is
    # not a meaning of it ("سمك" glossed "thickness" beside the bank's "fish"). Counted, then withheld.
    inv = gloss_inversion(ar)
    unbacked = [r for r in inv if (r['en'].lower(), r['ar']) not in pairset]
    print('gloss-inversion withheld: %d rows; %d repeat a pair another layer already gives, %d are pairs no source backs'
          % (len(inv), len(inv) - len(unbacked), len(unbacked)))
    for r in unbacked[:8]:
        print('  unbacked:', r['en'], '->', r['ar'])
    # A word the dictionary has no entry for at all can still have a meaning: if an Arabic entry's
    # gloss is that bare English word and nothing else, the pair is real, and it fills a hole rather
    # than duplicating anything. Narrow on purpose - only words with no entry, only a bare single
    # word as the gloss - so it can neither repeat a row nor contradict the bank.
    # Only the English side carries English headwords. An Arabic row's "en" is a gloss, so counting
    # those as headwords would make every gloss look like an entry that already exists.
    heads = set(r['en'].strip().lower() for r in course)
    heads.update(r['en'].strip().lower() for r in raw)
    seen_pairs = set((r['en'].lower(), r['ar']) for r in ordered)
    filled = []
    for r in ar:
        g = r['en'].strip()
        if not re.match(r'^[A-Za-z][A-Za-z-]*$', g):
            continue
        gk = g.lower()
        if gk in heads or gk in BANK_EN:
            continue
        k = (gk, r['ar'])
        if k in seen_pairs:
            continue
        seen_pairs.add(k)
        filled.append({'en': gk, 'ar': r['ar'], 'pos': r.get('pos', ''), 'sense': '',
                       'src': 'en.wiktionary (gloss-derived)', 'url': r.get('url', ''),
                       'lic': 'CC BY-SA 4.0', 'mod': 'English headword taken from the Arabic entry gloss'})
    ordered.extend(filled)
    print('narrow gloss inversion filled %d headwords that had no entry' % len(filled))
    for r in filled[:6]:
        print('  filled:', r['en'], '->', r['ar'])

    out = os.path.join(ROOT, 'src/dict/entries.ts')
    with open(out, 'w', encoding='utf-8') as f:
        f.write('// Generated by scripts/gen_dict.py from the course bank and the Kaikki extracts.\n')
        f.write('// Do not edit by hand. Layers answer in order: course, en.wiktionary, the Arabic\n')
        f.write('// extract, then gloss-derived rows last. Every row keeps source, page, licence and\n')
        f.write('// modification, because the credits are generated from these fields.\n\n')
        f.write('export type DictEntry = { en: string; ar: string; pos: string; sense: string; src: string; url: string; lic: string; mod: string };\n\n')
        f.write('export const ENTRIES: DictEntry[] = [\n')
        for r in ordered:
            f.write('    { en: %s, ar: %s, pos: %s, sense: %s, src: %s, url: %s, lic: %s, mod: %s },\n' % tuple(
                json.dumps(r[k], ensure_ascii=False) for k in ('en', 'ar', 'pos', 'sense', 'src', 'url', 'lic', 'mod')))
        f.write('];\n')
    print('total', len(ordered), 'bytes', os.path.getsize(out))

if __name__ == '__main__':
    main()
