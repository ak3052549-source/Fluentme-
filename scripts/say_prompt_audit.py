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
# A cue can also disagree with its answers on a detail rather than a tense: the
# hotel item asked for a room with two beds and accepted only "double room".
# These are the details worth checking mechanically - a number, a bracketed hint
# in English, and a small map of the nouns that carry the meaning of a request.
DIGITS = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9'}
WORD_NUM = {'ليلتين':'two', 'ليلة':'night', 'مرتين':'twice', 'مرة':'time', 'ثلاث':'three',
            'أربع':'four', 'خمس':'five', 'سبع':'seven', 'ثماني':'eight', 'عشرين':'twenty'}
NOUNS = {'سريرين':'bed', 'سرير':'bed', 'غرفة':'room', 'تذكرة':'ticket', 'طاولة':'table',
         'كوب':'glass', 'زجاجة':'bottle', 'مفتاح':'key', 'حقيبة':'bag', 'قميص':'shirt',
         'حذاء':'boots', 'فطور':'breakfast', 'غداء':'lunch', 'عشاء':'dinner'}

def detail_flags(cue, acc):
    out = []
    joined = ' '.join(acc).lower()
    for a, e in DIGITS.items():
        if a in cue and e not in joined:
            out.append('digit ' + a)
    for ar, en in WORD_NUM.items():
        if ar in cue and en not in joined:
            out.append(ar + '->' + en)
    for ar, en in NOUNS.items():
        if ar in cue and en not in joined:
            out.append(ar + '->' + en)
    for m in re.finditer(r'\(([A-Za-z][A-Za-z ]+)\)', cue):
        if m.group(1).lower() not in joined:
            out.append('hint ' + m.group(1))
    return out

flags = []
detail = []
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
        d = detail_flags(cue, acc)
        if d:
            detail.append((f.split('/')[-1], cue, acc, d))
print('say items where the Arabic and the accepted answers may disagree on tense:', len(flags))
for f, cue, acc in flags:
    print(' ', f, '|', cue, '|', ' / '.join(acc))
print()
print('say items where a detail in the Arabic is missing from every accepted answer:', len(detail))
for f, cue, acc, d in detail:
    print(' ', f, '|', cue, '|', ','.join(d), '|', ' / '.join(acc))
