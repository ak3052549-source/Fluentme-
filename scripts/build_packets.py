#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build the reader packets for B2, eight units to a packet.

A packet is what a reader reads, so it has to be built from the commit the work
finished at, and it has to say which commit that was in its first line. The pass
before this one shipped packets built one commit early, and a reader spent the
night reporting lines that had already been fixed.

    python3 scripts/build_packets.py [--from <rev>] [--out /downloads] [--size 8]
"""
import argparse
import datetime
import io
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
LANG = os.path.join(DATA, 'lang', 'ar')
TZ = datetime.timezone(datetime.timedelta(hours=2))  # the user's clock, EET


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('['):])[0]


def glosses(unit):
    """The gloss sits inside the card for the first nine units and in the language
    file beside it from B2U10 on."""
    path = os.path.join(LANG, '%s.ts' % unit)
    if not os.path.exists(path):
        return {}
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('{'):])[0]


def unit_meta(path, name):
    """The UNIT object is not JSON: its vocab_ids are computed with map(). Read the
    three strings and the section list, which are."""
    s = io.open(path, encoding='utf-8').read()
    i = s.index('export const %s = ' % name)
    block = s[i:]
    meta = {}
    for key in ('title_ar', 'title_en', 'goal_ar', 'goal_en'):
        meta[key] = re.search(r'"%s":\s*"((?:[^"\\]|\\.)*)"' % key, block).group(1)
    meta['sections'] = [{'id': sid, 'title_ar': title}
                        for sid, title in re.findall(
                            r'"id":\s*"(B2U\d+S\d+)",\s*"title_ar":\s*"((?:[^"\\]|\\.)*)"', block)]
    return meta



SPEAKER_VOICE = {'A': 'af_heart', 'B': 'am_michael', 'C': 'af_bella'}
VOICE_SEX = {'af_heart': 'woman', 'af_bella': 'woman', 'am_michael': 'man'}


def cast():
    """Per-dialogue casting overrides, from the file the audio is built from."""
    out = {}
    path = os.path.join(ROOT, 'docs', 'b2', 'voice-cast.tsv')
    if not os.path.exists(path):
        return out
    for line in io.open(path, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) >= 3:
            out[(p[0], p[1])] = p[2]
    return out


def scenes():
    """The scene's own gender where a dialogue declares one, with its evidence."""
    out = {}
    path = os.path.join(ROOT, 'docs', 'b2', 'voice-exceptions.tsv')
    if not os.path.exists(path):
        return out
    for line in io.open(path, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) >= 3:
            out[(p[0], p[1])] = p[2]
    return out


def speaker_note(dialogue_id, who, overrides, declared):
    voice = overrides.get((dialogue_id, who), SPEAKER_VOICE.get(who, ''))
    sex = VOICE_SEX.get(voice, '')
    note = '%s (%s, %s)' % (who, sex, voice) if sex else '%s (%s)' % (who, voice)
    scene = declared.get((dialogue_id, who))
    if scene in ('f', 'm'):
        note += ' [scene: %s, see docs/b2/voice-exceptions.tsv]' % (
            'woman' if scene == 'f' else 'man')
    return note


def grammar_note(unit):
    """The unit's grammar box in one line, so an item can be judged against it."""
    path = os.path.join(DATA, '%sgrammar.ts' % unit)
    if not os.path.exists(path):
        return None
    for g in payload(path):
        return ('%s grammar %s: %s | %s | pattern: %s | pattern (Arabic): %s | rule: %s'
                % (unit, g['id'], g['title_en'], g['title_ar'],
                   g.get('pattern', ''), g.get('pattern_ar', ''), g['rule_ar']))
    return None


def unit_lines(n):
    unit = 'b2u%d' % n
    up = unit.upper()
    out = []
    meta = unit_meta(os.path.join(DATA, '%s.ts' % unit), '%s_UNIT' % up)
    out.append('===== UNIT %s  %s  %s' % (up, meta['title_en'], meta['title_ar']))
    out.append('%s theme (ar): %s' % (unit, meta['goal_ar']))
    out.append('%s theme (en): %s' % (unit, meta['goal_en']))
    for sec in meta['sections']:
        out.append('%s section %s: %s' % (unit, sec['id'], sec['title_ar']))
    note = grammar_note(unit)
    if note:
        out.append(note)
    ar = glosses(unit)
    for i, card in enumerate(payload(os.path.join(DATA, '%s.ts' % unit)), 1):
        out.append('%s card %d headword: %s   part of speech: %s   section: %s'
                   % (unit, i, card['en'], card['pos'], card['section']))
        out.append('%s card %d sense: %s' % (unit, i, card['sense']))
        out.append('%s card %d English example: %s' % (unit, i, card['ex_en']))
        out.append('%s card %d Arabic gloss: %s' % (unit, i, card.get('ar') or ar.get(card['id'], '')))
        out.append('%s card %d Arabic example: %s' % (unit, i, card['ex_ar']))
    overrides = cast()
    declared = scenes()
    for d in payload(os.path.join(DATA, '%sdialogues.ts' % unit)):
        out.append('%s dialogue %s: %s | %s' % (unit, d['id'], d['title_en'], d['title_ar']))
        for i, line in enumerate(d['lines'], 1):
            out.append('%s %s.%d speaker %s: %s || %s'
                       % (unit, d['id'], i, speaker_note(d['id'], line['who'], overrides, declared),
                          line['en'], line['ar']))
    for i, item in enumerate(payload(os.path.join(DATA, '%sexam.ts' % unit)), 1):
        kind = item.get('kind', 'item')
        # The data records no section on an item, so it is derived where it can be:
        # a word item from the card it tests, a grammar item from the box, and the
        # rest are named as underived rather than guessed.
        section = item.get('section') or item.get('section_id')
        if not section and kind == 'word':
            key = item['options'][item['answer']].strip().lower()
            key = re.sub(r'^(a|an|the|to)\s+', '', key)
            for card in payload(os.path.join(DATA, '%s.ts' % unit)):
                if card['en'].lower() == key:
                    section = card['section']
                    break
        if not section and kind == 'grammar':
            for g in payload(os.path.join(DATA, '%sgrammar.ts' % unit)):
                section = g['id']
                break
        out.append('%s exam item %d (%s) section: %s'
                   % (unit, i, kind, section or 'underived (%s)' % kind))
        out.append('%s exam item %d (%s) prompt: %s' % (unit, i, kind, item['prompt']))
        for j, opt in enumerate(item['options']):
            out.append('%s exam item %d (%s) option %s: %s'
                       % (unit, i, kind, 'ABCD'[j], opt))
        out.append('%s exam item %d (%s) key: %s'
                   % (unit, i, kind, 'ABCD'[item['answer']]))
        out.append('%s exam item %d (%s) reason: %s' % (unit, i, kind, item['why']))
    return out



def grammar_lines(n):
    """One grammar box, in full, with its unit and its order."""
    unit = 'b2u%d' % n
    up = unit.upper()
    path = os.path.join(DATA, '%sgrammar.ts' % unit)
    if not os.path.exists(path):
        return []
    out = []
    for g in payload(path):
        out.append('===== GRAMMAR %s  %s  %s  (unit %s, order %d)'
                   % (g['id'], g['title_en'], g['title_ar'], g['unit'], g['order']))
        out.append('%s grammar %s guide before practice: %s'
                   % (unit, g['id'], 'yes' if g.get('guide_before_practice') else 'no'))
        out.append('%s grammar %s rule (Arabic): %s' % (unit, g['id'], g['rule_ar']))
        for form in g.get('forms') or []:
            out.append('%s grammar %s form %s: %s'
                       % (unit, g['id'], form.get('label', ''), form.get('example', '')))
        for i, ex in enumerate(g.get('examples') or [], 1):
            out.append('%s grammar %s example %d: %s' % (unit, g['id'], i, ex))
        if g.get('common_mistake_ar'):
            for line in g['common_mistake_ar'].splitlines():
                if line.strip():
                    out.append('%s grammar %s common mistake: %s' % (unit, g['id'], line.strip()))
        for i, ex in enumerate(g.get('exercises') or [], 1):
            out.append('%s grammar %s exercise %d (%s): %s'
                       % (unit, g['id'], i, ex.get('kind', ''), ex.get('q', '')))
            for j, opt in enumerate(ex.get('options') or []):
                out.append('%s grammar %s exercise %d option %s: %s'
                           % (unit, g['id'], i, 'ABCD'[j], opt))
            if 'answer' in ex:
                ans = ex['answer']
                out.append('%s grammar %s exercise %d answer: %s'
                           % (unit, g['id'], i, ans if isinstance(ans, str) else 'ABCD'[ans]))
    return out


def head(rev):
    r = subprocess.run(['git', 'rev-parse', '--short', rev], cwd=ROOT,
                       capture_output=True, text=True)
    return r.stdout.strip()


def ledger_line():
    """The ledger's numbers at this HEAD, for the packet's first line.

    A packet is read against the ledger, so the two numbers have to travel
    together: a reader who wants to know what is still open should not have to
    open a second file to find out which commit the packet describes.
    """
    path = os.path.join(ROOT, 'docs', 'b2', 'findings.tsv')
    if not os.path.exists(path):
        return ''
    counts = {}
    for line in io.open(path, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) > 3:
            counts[p[3]] = counts.get(p[3], 0) + 1
    order = ['open', 'class', 'verified', 'verified-read', 'closed-inferred',
             'refused', 'clean-verdict', 'needs-reading', 'unmeasured']
    parts = ['%d %s' % (counts[k], k) for k in order if k in counts]
    return '  |  ledger at this commit: ' + ', '.join(parts)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--from', dest='rev', default='HEAD')
    ap.add_argument('--out', default='/downloads')
    ap.add_argument('--size', type=int, default=8)
    ap.add_argument('--units', type=int, default=40)
    ap.add_argument('--grammar', action='store_true',
                    help='one packet of every grammar box instead of the unit packets')
    a = ap.parse_args()
    rev = head(a.rev)
    built = datetime.datetime.now(TZ).strftime('%Y-%m-%d %H:%M %Z')
    paths = []
    if a.grammar:
        lines = ['===== PACKET GRAMMAR B2U1-B2U%d  built from %s at %s  (commit %s)'
                 % (a.units, rev, built, rev) + ledger_line()]
        for n in range(1, a.units + 1):
            lines.extend(grammar_lines(n))
        path = os.path.join(a.out, 'b2-packet-grammar-v7.txt')
        io.open(path, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
        print(path)
        return 0
    for start in range(1, a.units + 1, a.size):
        end = min(start + a.size - 1, a.units)
        lines = ['===== PACKET B2U%d-B2U%d  built from %s at %s  (commit %s)'
                 % (start, end, rev, built, rev) + ledger_line()]
        for n in range(start, end + 1):
            lines.extend(unit_lines(n))
        path = os.path.join(a.out, 'b2-packet-u%d-u%d-v7.txt' % (start, end))
        io.open(path, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
        paths.append(path)
    for p in paths:
        print(p)
    return 0


if __name__ == '__main__':
    sys.exit(main())
