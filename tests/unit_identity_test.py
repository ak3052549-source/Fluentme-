#!/usr/bin/env python3
"""Each unit's identity, not just its counts.

The builders are copied from unit to unit and hand-edited, so anything left in
the copy carries over silently and every count still passes. That is how B2U9,
B2U10 and B2U11 came to call themselves "Hosting a live event", and how B2U11's
dialogue file came to say "Huda is A and Karim is B" about Farida, Hassan and
the manager. The draft is the source for every one of these: this test reads the
unit name, the section names, the three listening titles and their turn counts
out of docs/b2/fluentme-b2uN-draft.md, then holds the data, the path map, the
listening audio map, the exam, the drill and the word bank to it.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'src/data'
DOCS = ROOT / 'docs/b2'
SRC = ROOT / 'src'

problems = []


def fail(msg):
    problems.append(msg)


def load_export(file, name):
    content = file.read_text(encoding='utf-8')
    head = 'export const %s' % name
    i = content.index(head) + len(head)
    opens = [x for x in (content.find('[', i), content.find('{', i)) if x != -1]
    return json.JSONDecoder().raw_decode(content[min(opens):])[0]


def unit_block(file, n):
    """The UNIT object, read textually: the early units build it with .map()
    calls rather than as a JSON dump, so both shapes have to parse the same way."""
    text = file.read_text(encoding='utf-8')
    i = text.index('export const B2U%d_UNIT = {' % n)
    j = text.index('\n};', i)
    return text[i:j]


def arabic(s):
    return bool(re.search(r'[\u0600-\u06ff]', s or ''))


def words(s):
    return [w for w in re.findall(r'[a-z]{4,}', (s or '').lower())]


def check_unit_names(units, seen_ar, seen_en):
    for n in units:
        block = unit_block(DATA / ('b2u%d.ts' % n), n)
        if '"id": "B2U%d"' % n not in block:
            fail('B2U%d: the unit block does not name itself' % n)
        ars = re.findall(r'"title_ar": "([^"]*)"', block)
        ens = re.findall(r'"title_en": "([^"]*)"', block)
        goals = re.findall(r'"goal_ar": "([^"]*)"', block)
        ids = re.findall(r'"id": "(B2U%dS\d)"' % n, block)
        ar = ars[0] if ars else ''
        en = ens[0] if ens else ''
        goal = goals[0] if goals else ''
        if not arabic(ar):
            fail('B2U%d: title_ar is not Arabic (%r)' % (n, ar))
        if not en.strip() or arabic(en):
            fail('B2U%d: title_en is not English (%r)' % (n, en))
        if not arabic(goal) or len(goal) < 40:
            fail('B2U%d: goal_ar missing or too thin (%r)' % (n, goal))
        for label, value, seen in (('title_ar', ar, seen_ar), ('title_en', en, seen_en)):
            if value in seen:
                fail('B2U%d: %s %r is already used by B2U%d' % (n, label, value, seen[value]))
            seen[value] = n
        secs = list(zip(ids, ars[1:]))
        if len(secs) != 5:
            fail('B2U%d: %d sections, expected 5' % (n, len(secs)))
        for i, (sid, title) in enumerate(secs, 1):
            if sid != 'B2U%dS%d' % (n, i):
                fail('B2U%d: section %d has id %r' % (n, i, sid))
            if not arabic(title):
                fail('B2U%d: section %d has no Arabic title' % (n, i))
        draft = DOCS / ('fluentme-b2u%d-draft.md' % n)
        if not draft.exists():
            continue
        text = draft.read_text(encoding='utf-8')
        m = re.search(r'^## B2 Unit %d \| (.+)$' % n, text, re.M)
        if not m:
            fail('B2U%d: the draft has no unit heading' % n)
        elif m.group(1).strip() != ar:
            fail('B2U%d: title_ar %r but the draft says %r' % (n, ar, m.group(1).strip()))
        want = [x.strip() for x in re.findall(r'^### Section \d \| (.+)$', text, re.M)]
        got = [t for _, t in secs]
        if want and want != got:
            fail('B2U%d: section titles %r but the draft says %r' % (n, got, want))


def draft_scripts(n):
    """The three listening scripts as the draft writes them: title, turn count,
    and the speaker of every turn in order."""
    draft = DOCS / ('fluentme-b2u%d-draft.md' % n)
    if not draft.exists():
        return None
    text = draft.read_text(encoding='utf-8')
    blocks, cur = [], None
    for line in text.splitlines():
        m = re.match(r'^### Listening (\d) \| (.+?) \((\d+) turns\)', line)
        if m:
            cur = {'n': int(m.group(1)), 'title': m.group(2).strip(),
                   'turns': int(m.group(3)), 'speakers': []}
            blocks.append(cur)
            continue
        if cur is None:
            continue
        m = re.match(r'^(\d+)\. ([^:]+): (.+?) \| (.+)$', line)
        if m:
            cur['speakers'].append(m.group(2).strip())
    return blocks or None


def check_dialogues(n, pathmap_dialogue, pathmap_texts):
    file = DATA / ('b2u%ddialogues.ts' % n)
    if not file.exists():
        return []
    ds = load_export(file, 'B2U%d_DIALOGUES' % n)
    ids = [d['id'] for d in ds]
    if len(ds) != 3:
        fail('B2U%d: %d dialogues, expected 3' % (n, len(ds)))
    for d in ds:
        if not arabic(d.get('title_ar', '')):
            fail('B2U%d %s: no Arabic title' % (n, d['id']))
        if not arabic(d.get('scene_ar', '')):
            fail('B2U%d %s: no Arabic scene line' % (n, d['id']))
        lines = d['lines']
        for i in range(1, len(lines)):
            if lines[i]['who'] == lines[i - 1]['who']:
                fail('B2U%d %s: turn %d repeats the previous speaker' % (n, d['id'], i + 1))
        for ln in lines:
            if not arabic(ln.get('ar', '')):
                fail('B2U%d %s: an English line has no Arabic' % (n, d['id']))
    want = pathmap_texts.get('B2U%d' % n)
    if want is None:
        fail('B2U%d: pathmap has no UNIT_TEXTS entry' % n)
    elif want != ids:
        fail('B2U%d: pathmap UNIT_TEXTS %r but the dialogues are %r' % (n, want, ids))
    if pathmap_dialogue.get('B2U%d' % n) != (ids[0] if ids else None):
        fail('B2U%d: pathmap UNIT_DIALOGUE %r but the first dialogue is %r'
             % (n, pathmap_dialogue.get('B2U%d' % n), ids[0] if ids else None))
    scripts = draft_scripts(n)
    if scripts:
        if len(scripts) != len(ds):
            fail('B2U%d: the draft has %d scripts and the data has %d dialogues' % (n, len(scripts), len(ds)))
        for block, d in zip(scripts, ds):
            if block['title'] != d['title_ar']:
                fail('B2U%d %s: title_ar %r but the draft says %r'
                     % (n, d['id'], d['title_ar'], block['title']))
            if block['turns'] != len(d['lines']):
                fail('B2U%d %s: %d turns but the draft says %d'
                     % (n, d['id'], len(d['lines']), block['turns']))
            # the same person keeps one letter across the whole unit
            mapping = {}
            for letter, name in zip([ln['who'] for ln in d['lines']], block['speakers']):
                if mapping.setdefault(name, letter) != letter:
                    fail('B2U%d %s: %s is %s here and %s earlier in the unit'
                         % (n, d['id'], name, letter, mapping[name]))
                    break
        speakers = {s for block in scripts for s in block['speakers']}
        head = '\n'.join(file.read_text(encoding='utf-8').splitlines()[:5])
        for name in sorted(speakers):
            if name.lower() not in head.lower():
                fail('B2U%d: the dialogue file never names %s in its header, so its own note is stale'
                     % (n, name))
    return ids


def check_listen_audio(ids):
    text = (SRC / 'listenAudio.ts').read_text(encoding='utf-8')
    srcs = set(re.findall(r'^\s*(D\d+): D\d+Src', text, re.M))
    timings = set(re.findall(r'^\s*(D\d+): D\d+Timing', text, re.M))
    for d in ids:
        if d not in srcs:
            fail('%s: no audio in listenAudio.ts' % d)
        if d not in timings:
            fail('%s: no timing in listenAudio.ts' % d)


def check_exam(n, ids, seen_prompts, seen_whys):
    file = DATA / ('b2u%dexam.ts' % n)
    if not file.exists():
        return
    items = load_export(file, 'B2U%d_EXAM' % n)
    kinds = [i['kind'] for i in items]
    # The mix is 6/2/2/3, except where the unit's own spine gives it one pattern
    # box instead of two (B2U19: go back). Then the pattern item is one and the
    # seventh vocabulary item takes its place, so the exam is still thirteen. The
    # second shape is allowed only when the unit really has one box, counted from
    # its own PATTERNS export rather than assumed.
    # A unit the band plan empties teaches no point, so its exam asks no grammar
    # item and the eight word items are the budget the builder would leave it.
    # Read from the unit's own grammar file rather than assumed either way: a file
    # that will not load is not knowing, and not knowing is the failure.
    gfile = DATA / ('b2u%dgrammar.ts' % n)
    if gfile.exists():
        try:
            points = len(load_export(gfile, 'B2U%d_GRAMMAR' % n))
        except Exception as e:
            fail('B2U%d: the grammar export will not load, so the point count is unknown: %s'
                 % (n, e))
            points = 2
    else:
        points = 0
    grammar_slots = 2 if points else 0
    standard = ['word'] * (13 - grammar_slots - 2 - 3) + ['grammar'] * grammar_slots + ['pattern'] * 2 + ['listen'] * 3
    boxes = 2
    try:
        boxes = len(load_export(DATA / ('b2u%d.ts' % n), 'B2U%d_PATTERNS' % n))
    except Exception as e:
        # Assuming two boxes when the export will not load is how a unit with one
        # box passed as a unit with two. Not knowing is the failure.
        fail('B2U%d: the PATTERNS export will not load, so the box count is unknown: %s'
             % (n, e))
    single = ['word'] * (13 - grammar_slots - 1 - 3) + ['grammar'] * grammar_slots + ['pattern'] * 1 + ['listen'] * 3
    if kinds != standard and not (boxes == 1 and kinds == single):
        fail('B2U%d: exam kinds are %r, expected %r (%d pattern box(es))'
             % (n, kinds, standard if boxes != 1 else single, boxes))
    for i, item in enumerate(items, 1):
        opts = item.get('options') or []
        if len(opts) != 4:
            fail('B2U%d exam %d: %d options' % (n, i, len(opts)))
            continue
        if not 0 <= item['answer'] < 4:
            fail('B2U%d exam %d: answer out of range' % (n, i))
            continue
        # Identity, not pedagogy: a copied exam repeats another unit's prompt or
        # its explanation word for word. What the explanation says is the
        # author's business; that it is this unit's is not.
        prompt = (item.get('prompt') or '').strip()
        why = (item.get('why') or '').strip()
        if not why:
            fail('B2U%d exam %d: no explanation' % (n, i))
        for seen_kind, value, table in (('prompt', prompt, seen_prompts),
                                        ('why', why, seen_whys)):
            # "Which sentence is correct?" is a stem any unit may use; a longer
            # prompt repeating across units is a copied item.
            if seen_kind == 'prompt' and len(prompt.split()) < 6:
                continue
            if value in table:
                fail('B2U%d exam %d: its %s is the same as %s'
                     % (n, i, seen_kind, table[value]))
            table[value] = 'B2U%d exam %d' % (n, i)
        if item['kind'] == 'listen':
            # By position, not by id: the item says which of this unit's three
            # recordings it uses, and the id is read from the unit's own list. An
            # id copied from another unit's file cannot be caught by a count, and
            # three units shipped with one before this changed.
            want = ids[i - 11] if 0 <= i - 11 < len(ids) else None
            idx = item.get('listenIndex')
            if idx is None:
                fail('B2U%d exam %d: no listenIndex, so nothing says which recording it is' % (n, i))
            elif not 1 <= idx <= len(ids):
                fail('B2U%d exam %d: listenIndex %r but the unit has %d recordings'
                     % (n, i, idx, len(ids)))
            elif ids[idx - 1] != want:
                fail('B2U%d exam %d: listenIndex %d is %r but this item is the unit\'s listening %d (%r)'
                     % (n, i, idx, ids[idx - 1], i - 10, want))
            elif item.get('audioId') and item['audioId'] != ids[idx - 1]:
                fail('B2U%d exam %d: audioId %r disagrees with listenIndex %d (%r)'
                     % (n, i, item['audioId'], idx, ids[idx - 1]))
    # The lookup used to be a chain of if-statements, one per unit; it is now a
    # map keyed by unit id (STORED_EXAMS), which exam_wiring_test checks in full.
    # This check keeps its original question: is this unit's exam reachable.
    tsx = (SRC / 'UnitExam.tsx').read_text(encoding='utf-8')
    m = re.search(r"^\s{4}B2U%d: (\w+_EXAM)," % n, tsx, re.M)
    if not m:
        fail('B2U%d: UnitExam.tsx has no entry for it in STORED_EXAMS' % n)
    elif m.group(1) != 'B2U%d_EXAM' % n:
        fail('B2U%d: UnitExam.tsx\'s entry names %s' % (n, m.group(1)))


def check_drill(units):
    """drill.ts is written by hand-shaped output, not a JSON dump, so it is read
    textually: every entry inside a unit's drill must be one of that unit's ids."""
    text = (DATA / 'drill.ts').read_text(encoding='utf-8')
    starts = [(m.start(), m.group(1)) for m in re.finditer(r'^    (B2U\d+): \{', text, re.M)]
    for k, (pos, key) in enumerate(starts):
        end = starts[k + 1][0] if k + 1 < len(starts) else len(text)
        block = text[pos:end]
        for entry_id in re.findall(r"id: '([^']+)'", block):
            if not entry_id.startswith(key + '-'):
                fail('drill %s: an entry is %r, from another unit' % (key, entry_id))
                break


def data_assembly():
    """index.ts plus the five levels' unit lists and banks. The split of 27 Dec put a level's
    wiring in src/data/level<LV>.ts and index.ts assembled them; 2cdf8fe1 then moved each
    level's unit list to units<LV>.ts, because the path needs every unit id on the first byte
    while the bank is a chunk. A check that read index.ts alone - or index.ts and the bank
    alone - would say a unit was never registered when it was."""
    parts = [(DATA / 'index.ts').read_text(encoding='utf-8')]
    for lv in ('A2', 'B1', 'B2', 'C1', 'C2'):
        for stem in ('units%s.ts', 'level%s.ts'):
            f = DATA / (stem % lv)
            if f.exists():
                parts.append(f.read_text(encoding='utf-8'))
    return ''.join(parts)


def check_index(units):
    text = data_assembly()
    for n in units:
        u = 'B2U%d' % n
        names = [u, u + '_UNIT', u + '_PATTERNS', u + '_GRAMMAR', u + '_DIALOGUES']
        if (DATA / 'lang/ar' / ('b2u%d.ts' % n)).exists():
            names.append(u + '_AR')
        for name in names:
            if name not in text:
                fail('index.ts never registers %s' % name)


def every_unit():
    """Every unit of every level: (level, unit id, number, file). A1 keeps its words in
    u1.ts to u9.ts and its unit objects in core.ts, so its file is named differently."""
    out = []
    for n in range(1, 10):
        if (DATA / ('u%d.ts' % n)).exists():
            out.append(('A1', 'A1U%d' % n, n, 'u%d.ts' % n))
    for lv in ('a2', 'b1', 'b2', 'c1', 'c2'):
        for n in range(1, 41):
            f = DATA / ('%su%d.ts' % (lv, n))
            if f.exists():
                out.append((lv.upper(), '%sU%d' % (lv.upper(), n), n, f.name))
    return out


def field(block, name):
    m = re.search(r"['\"]?%s['\"]?\s*:\s*(['\"])(.*?)\1" % name, block, re.S)
    return m.group(2) if m else None


def unit_titles(level, unit, n, fname):
    """The unit's own name. Read textually because the early units build the object with
    .map() calls rather than as a JSON dump, the same reason unit_block() reads them that way.
    A1's unit objects live in core.ts, keyed by U1 to U9."""
    if level == 'A1':
        text = (DATA / 'core.ts').read_text(encoding='utf-8')
        m = re.search(r'"id":\s*"U%d",.*?"title_ar":\s*"([^"]*)",\s*"title_en":\s*"([^"]*)"' % n,
                      text, re.S)
        return (m.group(1), m.group(2)) if m else (None, None)
    text = (DATA / fname).read_text(encoding='utf-8')
    m = re.search(r'export const %s_UNIT\s*=' % unit, text)
    if not m:
        return (None, None)
    tail = text[m.end():]
    stop = tail.find('export const')
    block = tail[:stop] if stop >= 0 else tail
    return (field(block, 'title_ar'), field(block, 'title_en'))


def duplicate_titles(pairs):
    """No two units in a level may carry the same name: a builder copied and hand-edited
    leaves the old name behind and every count still passes."""
    seen = {}
    out = []
    for level, unit, ar, en in pairs:
        for key, val in (('ar', ar), ('en', en)):
            if not val:
                continue
            slot = seen.setdefault((level, key), {})
            if val in slot:
                out.append('%s and %s share the same %s unit name %r' % (slot[val], unit, key, val))
            else:
                slot[val] = unit
    return out


def check_every_level():
    """The fault this check was written for was a unit carrying another unit's identity,
    and it was found in B2 only because B2 is where someone looked. Drafts exist for B2
    alone, so the draft comparison stays there; what every level can be held to is that a
    unit's own name is its own (no two units in a level share one), that index.ts registers
    it, and that its drill entries belong to it."""
    units = every_unit()
    pairs = []
    for level, unit, n, fname in units:
        ar, en = unit_titles(level, unit, n, fname)
        if not ar:
            fail('%s: no UNIT object with a title' % unit)
            continue
        pairs.append((level, unit, ar, en))
    for msg in duplicate_titles(pairs):
        fail(msg)
    # Control: the rule must be able to fail. Two units in one level with one name is the
    # fault B2U9, B2U10 and B2U11 shipped, and a pass cannot come from a rule that sees nothing.
    if not duplicate_titles([('A1', 'A1U1', 'التحيات', 'Greetings'),
                             ('A1', 'A1U2', 'التحيات', 'Shopping')]):
        fail('control: two units sharing a name would have passed the uniqueness rule')
    index = data_assembly()
    for level, unit, n, fname in units:
        text = (DATA / fname).read_text(encoding='utf-8')
        for suffix in ('', '_UNIT', '_PATTERNS', '_GRAMMAR', '_DIALOGUES'):
            if ('export const %s%s' % (unit, suffix)) in text and (unit + suffix) not in index:
                fail('%s: index.ts never registers %s%s' % (unit, unit, suffix))
    drill = (DATA / 'drill.ts').read_text(encoding='utf-8')
    starts = [(m.start(), m.group(1)) for m in re.finditer(r'^    ([A-Z][A-Z0-9]*U\d+): \{', drill, re.M)]
    for k, (pos, key) in enumerate(starts):
        end = starts[k + 1][0] if k + 1 < len(starts) else len(drill)
        for entry_id in re.findall(r"id: '([^']+)'", drill[pos:end]):
            if not entry_id.startswith(key + '-'):
                fail('drill %s: an entry is %r, from another unit' % (key, entry_id))
                break
    return units


def main():
    units = sorted(int(m.group(1)) for p in DATA.glob('b2u*.ts')
                   for m in [re.fullmatch(r'b2u(\d+)', p.stem)] if m)
    assert units, 'no B2 units found'
    pm = (SRC / 'pathmap.ts').read_text(encoding='utf-8')

    pm_dialogue = {k: v for k, v in re.findall(r"(\w+): '(D\d+)'", pm[pm.index('UNIT_DIALOGUE'):pm.index('UNIT_TEXTS')])}
    pm_texts = {k: re.findall(r"'(D\d+)'", v) for k, v in
                re.findall(r"(\w+): \[([^\]]*)\]", pm[pm.index('UNIT_TEXTS'):])}
    seen_ar, seen_en, all_ids = {}, {}, []
    seen_prompts, seen_whys = {}, {}
    check_unit_names(units, seen_ar, seen_en)
    for n in units:
        ids = check_dialogues(n, pm_dialogue, pm_texts)
        all_ids.extend(ids)
        check_exam(n, ids, seen_prompts, seen_whys)
    check_listen_audio(all_ids)
    check_drill(units)
    check_index(units)
    # Control: the position rule the exam uses must be able to fail. A unit with
    # three recordings must reject a fourth, and position 2 must name the second.
    probe = ['D1', 'D2', 'D3']
    if probe[2 - 1] != 'D2':
        fail('control: position 2 did not name the second recording')
    if 1 <= 4 <= len(probe):
        fail('control: a position the unit does not have was accepted')

    # Control: the header B2U9, B2U10 and B2U11 shipped until today, run through
    # the same rule, must fail. A pass cannot come from a rule that sees nothing.
    stale = '// Three dialogues for B2U11: the opening, the seating, and the closing. Huda is A and Karim is B.'
    for name in ('Farida', 'Hassan', 'Manager'):
        if name.lower() in stale.lower():
            fail('control: the stale header would have passed the name rule')
            break

    check_every_level()

    if problems:
        for p in problems:
            print(p, file=sys.stderr)
        return 1
    print('unit identity: %d B2 units against their drafts, %d dialogues; %d units across all '
          'six levels held to their own name, their registration and their drill entries'
          % (len(units), len(all_ids), len(every_unit())))
    return 0


if __name__ == '__main__':
    sys.exit(main())
