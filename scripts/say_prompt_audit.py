#!/usr/bin/env python3
"""List say items where the Arabic cue and the accepted answers may disagree.

This is a review aid, not a gate. The Arabic cue is usually an instruction
("تسأل زميلك..."), not a sentence to translate, so most of what it prints is
a false positive and a person has to read the pair. It exists because a say
item can be wrong in a way no other check sees: the learner follows the Arabic
and the accept list says something else, in another tense or another meaning.
A2U2's passive item was exactly that - the cue said صُنعت (was made) and every
accepted answer said is made.

Run: python3 scripts/say_prompt_audit.py
"""
import re, glob, json
PAST_AR = ['صُنعت','زرت','لعبت','كنت','سمعت','رنّ','رجعت','اشتريت','ذهبت','كان','كانت','قال','قالت','وصل','وصلت','درست','عملت','أكلت','شربت','نسيت','تذكرت','انتهى','بدأت','بدأ','سافر','سافرت','قابلت','ساعدت','ساعدتك','هربت','وقعت']
PAST_EN = re.compile(r"\b(was|were|did|didn't|did not|have|has|had|used to|went|saw|heard|made|came|bought|played|visited|said|arrived|rang|returned|cooked|stopped|started|finished|met|helped|forgot|remembered|drank|ate|studied|worked|travelled|traveled)\b|\b\w+ed\b", re.I)
PRESENT_EN = re.compile(r"\b(is|are|am|do|does|don't|doesn't|can|could|will|going to)\b", re.I)
flags = []
for f in sorted(glob.glob('src/data/*grammar.ts')):
    s = open(f).read()
    for m in re.finditer(r'\{\s*\n\s*"kind": "say",\s*\n\s*"prompt_ar": "([^"]+)",\s*\n\s*"accept": \[(.*?)\],', s, re.S):
        cue = m.group(1)
        acc = re.findall(r'"([^"]+)"', m.group(2))
        has_past_ar = any(w in cue for w in PAST_AR)
        acc_past = any(PAST_EN.search(a) for a in acc)
        acc_pres = any(PRESENT_EN.search(a) for a in acc)
        if has_past_ar and not acc_past:
            flags.append((f.split('/')[-1], cue, acc))
        elif (not has_past_ar) and acc_past and not acc_pres:
            flags.append((f.split('/')[-1], cue, acc))
print('say items where the Arabic and the accepted answers may disagree:', len(flags))
for f, cue, acc in flags:
    print(' ', f, '|', cue, '|', ' / '.join(acc))
