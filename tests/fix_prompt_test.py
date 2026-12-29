#!/usr/bin/env python3
"""A correction item must say what it is asking for.

The free-text correction items are framed «صحّح الجملة». That frame tells the learner
the sentence in front of him is wrong. For most of the 88 items it is: a missing
article, a wrong pronoun, a past tense after "yesterday". Five did not hold up under
reading on 29 December 2026:

  G10  «It is my friend.»  - the sentence fixes nothing about the friend's sex, so
       «She is my friend.» was marked wrong for being right.
  G37  «You close the door.»  - a correct statement. Only the task ("make it an
       order") makes «Close the door.» the answer.
  A2G23 «Yes, I'm waiting.»  - correct English. The item wants the short answer,
       and nothing said so.
  A2G4 «It's very expensive for me.»  - correct English. The change to «too» is
       about what the speaker means, not about an error.
  B1G21 «I was going to call you, and I called.»  - correct English, and «but I
       called anyway» repairs it just as well as «but I didn't».

G10 is fixed by naming a man in the source. The other four carry prompt_ar, which
GrammarRun renders as the ask line under «المطلوب» instead of «الجملة الخطأ». An item
without prompt_ar renders exactly as before, which is what the other 83 need.

Run: python3 tests/fix_prompt_test.py
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

# id -> (wrong, accept[0], prompt_ar or None). The agreed text, 29 December 2026.
AGREED = {
    'G10': ('It is my brother.', 'He is my brother.', None),
    'G37': ('You close the door.', 'Close the door.',
            'حوّل هذه الجملة إلى أمر: You close the door.'),
    'A2G23': ("Yes, I'm waiting.", 'Yes, I am.',
              'صديقك سألك: Are you waiting for the manager? أجب بجواب قصير مثبت.'),
    'A2G4': ("It's very expensive for me.", "It's too expensive for me.",
             'تقول للبائع إن السعر أكثر من اللازم بالنسبة لك.'),
    'B1G21': ('I was going to call you, and I called.',
              "I was going to call you, but I didn't.",
              'كنت تنوي الاتصال به، لكنك لم تتصل. قل ذلك بـ was going to.'),
}

ARABIC = re.compile(r'[\u0600-\u06FF]')


def items():
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        try:
            s = open(path, encoding='utf-8').read()
        except OSError:
            continue
        if 'export const' not in s:
            continue
        try:
            body = json.JSONDecoder().raw_decode(s[s.index('= ') + 2:])[0]
        except ValueError:
            continue
        # The exercise carries no id of its own; the card above it does, and that is
        # how the tree names an item. Carry the card down so a row can be named.
        stack = [(body, '')]
        while stack:
            node, card = stack.pop()
            if isinstance(node, dict):
                here = node.get('id') or card
                if node.get('kind') == 'fix' and 'wrong' in node:
                    yield os.path.basename(path), node, here
                stack.extend((v, here) for v in node.values())
            elif isinstance(node, list):
                stack.extend((v, card) for v in node)


def fault(item):
    """Why this correction item cannot stand as it is, or ''."""
    prompt = item.get('prompt_ar')
    if prompt is None:
        return ''
    if not isinstance(prompt, str) or not prompt.strip():
        return 'prompt_ar is empty'
    if not ARABIC.search(prompt):
        return 'prompt_ar has no Arabic in it'
    if not prompt.strip().endswith(('.', '؟', '!', ':')):
        return 'prompt_ar does not end like a sentence'
    return ''


def main():
    found = list(items())
    by_id = {}
    for _, item, card in found:
        by_id.setdefault(card, item)
    bad = []
    for iid, (wrong, accept0, prompt) in sorted(AGREED.items()):
        item = by_id.get(iid)
        if item is None:
            bad.append('%s is missing from the tree' % iid)
            continue
        if item.get('wrong') != wrong:
            bad.append('%s wrong is %r, agreed %r' % (iid, item.get('wrong'), wrong))
        if not (item.get('accept') or []) or item['accept'][0] != accept0:
            bad.append('%s first accepted answer is %r, agreed %r'
                       % (iid, (item.get('accept') or [None])[0], accept0))
        if (item.get('prompt_ar') or None) != prompt:
            bad.append('%s prompt_ar is %r, agreed %r' % (iid, item.get('prompt_ar'), prompt))
    # The frame change is for these items only: an item without prompt_ar keeps the
    # old screen, and one with prompt_ar must say something a learner can act on.
    with_prompt = [(c, i) for _, i, c in found if i.get('prompt_ar')]
    for _, item, card in found:
        why = fault(item)
        if why:
            bad.append('%s: %s' % (card, why))
    extra = [c for c, _ in with_prompt
             if c not in {k for k, v in AGREED.items() if v[2]}]
    if extra:
        bad.append('prompt_ar on an item that was not read: %s' % ', '.join(sorted(extra)))
    # The old screen has to survive: 84 of the 88 items have no prompt_ar and must
    # still read «صحّح الجملة» over «الجملة الخطأ».
    src = open(os.path.join(ROOT, 'src', 'GrammarRun.tsx'), encoding='utf-8').read()
    if "'صحّح الجملة'" not in src or "'الجملة الخطأ'" not in src:
        bad.append('GrammarRun no longer has the plain correction frame for items without prompt_ar')
    if 'fixPrompt ?' not in src:
        bad.append('GrammarRun does not consult fixPrompt: the four prompts never reach the screen')
    # Planted: the check must reject the shapes it names.
    for planted in ({'kind': 'fix', 'prompt_ar': ''},
                    {'kind': 'fix', 'prompt_ar': 'make it an order'},
                    {'kind': 'fix', 'prompt_ar': 'حوّل هذه الجملة إلى أمر'}):
        if not fault(planted):
            bad.append('planted prompt %r was not caught' % (planted['prompt_ar'],))
    for b in bad:
        print('FAIL ' + b)
    if bad:
        return 1
    print('ok: %d correction items read, %d carry a stated task, %d keep the plain frame'
          % (len(found), len(with_prompt), len(found) - len(with_prompt)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
