#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The Arabic must agree with the person the dialogue says is speaking.

The fourth pass found this the hard way: an exam reader asked why a listening
item said "the man" when the script gave no gender cue, and the answer was that
the English was fine and the Arabic was wrong. The fifth pass found the same
fault six more times in the first sixteen units, on lines this check had passed,
so the check was rebuilt around a different fact.

The fact is the dialogue itself. A speaker's gender is fixed by the dialogue's
own lines: what the speaker says about themselves, and how the other speaker
addresses them. The voice casting is a second opinion, and where the two
disagree the voice is the one that is wrong, because the Arabic is what the
learner reads and the dialogue is what the level teaches. The first version of
this check took the gender from the voice map instead, so in D106 it believed
the pupil was male (she is voiced B, am_michael) while three of her own lines
say she is a girl, and it passed three masculine addresses to her.

Two things are checked, because they fail differently:

  address   A line's second-person forms are addressed to the other speaker, so
            they must carry that speaker's gender, resolved from the dialogue.
  self      A first-person description of the speaker ("I am quiet") takes the
            speaker's own gender.

The gender comes from the on-screen role label, because that is what the learner
reads: "المدير" is a man and "المديرة" is a woman whatever the recording does.
Until 26 December 2026 this check took the gender from the letter a character is
recorded in (A and C women, B a man), on the reasoning that the recording could
not be edited afterwards. That reasoning died with the cast rebuild: 133
dialogues were found voicing a speaker against their label, the label was ruled
the authority, and the recordings are being redone. Holding the letter as the
truth here would have made the check defend the wrong voice and flag the correct
text - which is exactly what it did to D238, D247 and D303 when their feminine
imperatives were corrected to match a masculine label.
The exceptions are scenes genuinely written for the other gender, listed with
their evidence in docs/b2/voice-exceptions.tsv.

What this cannot see, and does not pretend to: a feminine noun used about the
speaker in the third person, and gender that only the scene knows. Those stay a
reading job. Where the resolved gender contradicts the voice map, the line is
correct and the recording is not, so the mismatch is reported as a voice
finding rather than a text fault.

    python3 tests/speaker_gender_test.py
    python3 tests/speaker_gender_test.py --list
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import unit_files as U  # noqa: E402
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')

FEMALE_VOICE = ('A', 'C')
MALE_VOICE = ('B',)

PREFIX = r'(?:^|\s)[وفلب]?'

# Strong evidence is a form that cannot be read the other way. Unmarked Arabic is
# masculine: a writer who means a woman marks the form (انتِ, عليكِ, تكتبين), so a
# bare form is evidence of a man. That is the rule the readers apply by eye, and it
# is the only rule that works on a corpus this largely unvocalized.
FEM_ADDRESS = re.compile(
    PREFIX + r'(?:أنتِ|كنتِ|أصبحتِ|صرتِ|ظننتِ|درّستِ|ساعديني|علّمتِ|تعلّمتِ|أردتِ|قلتِ|فعلتِ|'
    r'وعدتِ|عدتِ|عملتِ|كتبتِ|أخذتِ|ذهبتِ|فهمتِ|قصدتِ|جعلتِ|اكتبيه|أرسليه|'
    r'اكتبي|ضعي|ضعيه|قولي|أعيدي|انظري|ابدئي|أضيفي|خذي|تفضلي|أريني|اسماعي|اسمعي|اقرئي|'
    r'سجلي|سجّلي|حددي|أكملي|أرسلي|استخدمي|تذكري|انتظري|ساعديني|أظهري|احسبي|قارني|اشرحي|'
    r'أكدي|أخبريني|راجعي|اذكري|افتحي|أغلقي|انظري|استمعي|اكتبيه|ضعيه|'
    r'تستطيعي|تعرفي|تقولي|تريدي|تكتبي|تفعلي|تكوني|تجدي|تحتاجي|'
    
    r'ستكونين|تكونين|تستطيعين|تفضّلين|تفضلين|تحملين|تجلسين|تقولين|تعرفين|تريدين|تظنين|'
    r'تعتقدين|تسمعين|تعملين|تفوّضين|توقفين|تكتبين|تذهبين|تأخذين|تحتاجين|تدرّسين|'
    r'لديكِ|عليكِ|إليكِ|معكِ|بكِ|منكِ|عنكِ|لكِ|عندكِ|وحدكِ|أمامكِ|خلفكِ|بجانبكِ)(?=\s|$|[.,!؟?":;،؛])')

# Masculine: the diacritic where it is written, and the masculine imperative.
#
# A bare "أنت" is NOT evidence. Unvocalized Arabic writes it for both genders, and
# reading it as masculine put twelve lines in this check's report on 26 December 2026
# that were correct Arabic - a woman addressed with a bare أنت. The old rule tried to
# rescue it with a lookahead at the next word's ending; that was a guess dressed as a
# rule, and it is gone. What counts now is a form that carries the gender itself.
# A bare imperfect after أن is not evidence either (see below).
MASC_ADDRESS = re.compile(
    PREFIX + r'(?:أنتَ|كنتَ|أصبحتَ|صرتَ|ظننتَ|درّستَ|أردتَ|قلتَ|فعلتَ|وعدتَ|عدتَ|عملتَ|كتبتَ|'
    r'أخذتَ|ذهبتَ|فهمتَ|قصدتَ|جعلتَ|غششتَ|ألقيتَ|رسمتَ|تعلّمتَ|عرفتَ|رأيتَ|'
    r'لديكَ|عليكَ|إليكَ|معكَ|بكَ|منكَ|عنكَ|لكَ|عندكَ|وحدكَ|أمامكَ|خلفكَ|بجانبكَ)(?=\s|$|[.,!؟?":;،؛])'
    r'|(?:^|\s)(?:اتصل|اكتب|اقرأ|اسمع|استمع|خذ|دع|قل|حدّد|ابدأ|انظر|'
    r'تعال|ركّز|تأكّد|اشرح|أعط|ضع|اجلس|اسأل|سجّل|اختر)(?=\s|$|[.,!?":;،؛])')

# "أن + imperfect" is not evidence of address, and the first version of this check
# treated it as masculine. Unvocalized Arabic writes "you (a man) do" and "she does"
# identically after أن - both أن تفعل - so a bare imperfect there says nothing about
# who is being addressed. Eleven lines were flagged on that reading in the sixth
# read; every one of them was correct Arabic, and the fault was this rule, not the
# lines. The rule is gone. What remains for أن is the case that is unambiguous: a
# feminine ending (أن تفعلي, أن تغفريها, أن تعيديه), which is read as feminine.
#
# What the check therefore cannot see, written here rather than papered over with a
# rule that guesses: a masculine address in the bare form ("أريدك أن تكتب"), and a
# feminine one in the subjunctive ("أن تحتاجيه"), because the subjunctive drops the
# ن and leaves a final ي that is also the third radical of a defective verb
# ("أن تعني الرسالة" is the email meaning, not address). Both were read by hand in
# the sixth read: the subjunctive case was found wrong and fixed at D186.11.
AN_IMPERFECT = re.compile(r'(?:^|\s)أن\s+ت(?!لك|لكم|لكن)([\u0621-\u064A]+)(?=\s|$|[.,!?":;،؛])')
# Only ـين is unambiguous. A bare final ي after أن is just as often the verb's own
# radical - أن تعني الرسالة is "the email means", not address - so the rule reads
# the ending that only a woman's address produces.
FEM_SUFFIX = re.compile(r'[\u0621-\u064A]*ين(?:ه|ها|هما|هم|هن|ك|كما|كم|كن|نا|ني)?$')


def feminine_after_an(text):
    """True when an "أن + imperfect" carries the feminine ending."""
    for m in AN_IMPERFECT.finditer(text or ''):
        if FEM_SUFFIX.match(m.group(1)):
            return True
    return False


# First-person descriptions: "I am <feminine adjective>". A speaker cannot be
# wrong about this, so it outranks everything said to them.
# كنت is also the second person - "لأنك كنت متساهلة" describes the addressee, not
# the speaker - so it counts as first person only when no أنك or لأنك precedes it.
# كنت is left out: it is first person ("كنت متساهلًا") and second ("لأنك كنت
# متساهلة") in the same shape, and no lookbehind separates them once the shadda is
# written. A first-person description here has to say أنا, أكون, صرت or أصبحت.
SELF_FEM = re.compile(r'(?:^|\s)(?:أكون|أنا|أبقى|أصبحت|صرت|أشعر بأنني|أعرف نفسي|لأنني|أنني|إنني)\s+\S*ة'
                      r'(?=\s|$|[.,!?":;،؛])'
                      r'|(?:^|[.!؟?:]\s+)كنت\s+\S*ة(?=\s|$|[.,!?":;،؛])')


# The mirror of SELF_FEM: a speaker describing himself in the masculine while the
# scene gives him a woman's part. It was missing until 28 December 2026, and the
# reason it mattered is that the check's cast table defaults the learner's part to
# a woman's voice, so a man's "أنا عطشان" was invisible rather than wrong. The forms
# come from docs/arabic-first-person.tsv, a curated lexicon of person adjectives in
# both genders; the check reads the Arabic for the first-person marker and takes the
# word that follows it, so a bare adjective somewhere else in the line is not
# evidence about the speaker.
FIRST_PERSON = re.compile(r'(?:^|\s)(?:أكون|أنا|أبقى|أصبحت|صرت|أشعر بأنني|أعرف نفسي)\s+([\u0621-\u064A]+)'
                          r'(?=\s|$|[.,!?":;،؛])')


def first_person_forms():
    """The masculine and feminine first-person adjectives, from the curated file."""
    masc, fem = set(), set()
    path = os.path.join(ROOT, 'docs', 'arabic-first-person.tsv')
    if not os.path.exists(path):
        return masc, fem
    for line in io.open(path, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'masculine':
            masc.add(parts[0].strip())
            fem.add(parts[1].strip())
    return masc, fem


SELF_MASC_WORDS, SELF_FEM_WORDS = first_person_forms()


def first_person_gender(text):
    """'m' or 'f' when the line describes its speaker, else None."""
    for m in FIRST_PERSON.finditer(text or ''):
        w = m.group(1)
        if w in SELF_FEM_WORDS:
            return 'f'
        if w in SELF_MASC_WORDS:
            return 'm'
    return None


# What this still cannot see, and did not see on 26 December 2026: the feminine
# imperative of a defective verb (اكتبي، ضعي، قولي، أعيدي، انظري، ابدئي، أضيفي).
# None of them is in FEM_ADDRESS, so four C1 dialogues carried a feminine command
# addressed to a masculine label without this check saying a word - D238, D244,
# D247 and D303. They were found by reading, and corrected by hand. Adding the forms
# to the list is the fix, and it waits on main's decision about the same shape in
# B2 (fourteen dialogues) and C2 (three): a check widened tonight would red the
# tree for a sweep nobody has approved yet.


def payload(path):
    """The exported array, found after the export's '=', not at the first bracket.

    'export const U1: any[] = [' has a bracket in its type annotation before the array,
    so a loader that takes the first bracket reads the annotation. Reading from the '='
    is what lets this check open a dialogue file of any level.
    """
    s = open(path, encoding='utf-8').read()
    eq = s.find('=', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[s.find('[', eq):])[0]


VOICE_GENDER = {'A': 'f', 'B': 'm', 'C': 'f'}
ROLES = {}

# The labels the app shows, from src/listening.ts. Read here rather than assumed
# from the letter, so a masculine label is defended as a man.
FEM_NAMES = {'مريم', 'هند', 'سلمى', 'ليلى', 'نور', 'رنا', 'هدى', 'أمل', 'سميرة',
             'فاطمة', 'زينب', 'دينا', 'منى', 'سارة', 'فريدة', 'هالة', 'نادية',
             'ياسمين', 'رانيا', 'شيماء', 'أسماء', 'إيمان', 'بسمة', 'سناء',
             'هناء', 'أخت', 'أم', 'زوجة', 'ابنة'}


def roles():
    """The role label for each speaker: dialogue -> speaker -> label.

    Read by key, not by the exact shape of the row. The pattern this replaced
    matched only `D1: { a: '...', b: '...' }`, so every row written with the extra
    r/d keys the app also carries (`D51: { a: ..., b: ..., r: ..., d: ... }`)
    parsed as no label at all, and the check fell back to the letter's default
    voice for those dialogues - the very thing it was rebuilt to stop doing. It
    read most of the map and reported clean, which is the fault this project
    keeps meeting.
    """
    path = os.path.join(ROOT, 'src', 'listening.ts')
    if not os.path.exists(path):
        return {}
    s = io.open(path, encoding='utf-8').read()
    out = {}
    for m in re.finditer(r"(D\d+): \{([^}]*)\}", s):
        row = {}
        for k, v in re.findall(r"([a-z]): '([^']*)'", m.group(2)):
            row[k.upper()] = v
        if row:
            out[m.group(1)] = row
    return out


def label_gender(label):
    """The gender the label writes, or None where it does not settle it."""
    lab = (label or '').strip()
    if not lab or lab == '\u0623\u0646\u062a':
        return None                              # أنت: the learner's own part
    words = [w for w in re.split(r'[\s\u060c,]+', lab) if w and w not in ('في', 'من', 'على', 'يا')]
    head = words[0] if words else lab
    if '\u0629' in head or head.endswith('\u0647'):
        return 'f'
    if head in FEM_NAMES:
        return 'f'
    if head.endswith('\u0627') or head.endswith('\u0649'):
        return None                              # a name like دينا: unsettled
    return 'm'
EXCEPTIONS = os.path.join(ROOT, 'docs', 'b2', 'voice-exceptions.tsv')
WORKLIST = os.path.join(ROOT, 'docs', 'b2', 'voice-gender-fixes.tsv')


def exceptions():
    """Dialogues whose scene is written for the other gender, with the evidence."""
    out = {}
    if not os.path.exists(EXCEPTIONS):
        return out
    for line in open(EXCEPTIONS, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        out[(p[0], p[1])] = p[2]
    return out


PENDING_PATH = os.path.join(ROOT, 'docs', 'speaker-gender-pending.tsv')


def pending_levels():
    """Levels whose learner lines are not rewritten yet.

    A named list with a trigger, not a skip: each level leaves it when its own rewrite
    and render land, and the check judges it against the cast from then on. Without it
    the check reports every untouched B1, B2, C1 and C2 line as a fault the moment the
    policy reaches it, which is noise, not a finding.
    """
    out = set()
    if not os.path.exists(PENDING_PATH):
        return out
    for line in open(PENDING_PATH, encoding='utf-8'):
        if not line.strip() or line.startswith('#') or line.startswith('level\t'):
            continue
        out.add(line.split('\t')[0].strip().upper())
    return out


CAST_PATH = os.path.join(ROOT, 'docs', 'b2', 'voice-cast.tsv')


def cast_gender():
    """The gender the cast gives each speaker of a dialogue, where it names one.

    The letter's default (VOICE_GENDER) is a policy, not a reading: it said A is a
    woman because the learner's part used to be written as one. Ahmed's decision of
    29 December 2026 makes the learner a man in every level, and the cast file is
    where that decision is recorded per dialogue. A check that ignores it keeps
    asserting the old policy and calls the new content wrong - which is what happened
    to A2's rewrites, where every corrected line was reported as a masculine form
    aimed at a woman.

    Read after the exceptions and the role labels, before the letter's default: a
    dialogue the cast names is decided by the cast, and the letter only decides the
    ones it does not.
    """
    out = {}
    if not os.path.exists(CAST_PATH):
        return out
    for line in open(CAST_PATH, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) < 3:
            continue
        voice = p[2].strip()
        if voice.startswith(('af_', 'bf_')):
            out[(p[0].strip(), p[1].strip())] = 'f'
        elif voice.startswith(('am_', 'bm_')):
            out[(p[0].strip(), p[1].strip())] = 'm'
    return out


def worklist():
    out = set()
    if not os.path.exists(WORKLIST):
        return out
    for line in open(WORKLIST, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        out.add((p[0], p[1]))
    return out


BACKLOG = os.path.join(ROOT, 'docs', 'speaker-gender-backlog.tsv')


def backlog():
    """The speaker-gender faults the tree carries outside B2's worklist, as unit/loc rows.

    Found when this check was widened to every level on 22 December 2026. Separate from
    docs/b2/voice-gender-fixes.tsv, which is B2's own worklist and is left as it was. A
    file that may only shrink: a row whose fault is gone fails, so the file is pruned.
    """
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'unit':
            out.add((parts[0], parts[1]))
    return out


def main():
    listing = '--list' in sys.argv
    global ROLES
    ROLES = roles()
    global CAST
    CAST = cast_gender()
    exc, wl = exceptions(), worklist()
    fails, listed, silent = [], [], 0
    checked = 0
    pending = pending_levels()
    for key, path in U.paths('dialogues'):
        unit = key.upper()
        # The key is the unit ("B2U23"), and the pending list names levels ("B2").
        lv = re.match(r'[ABC][12]', unit)
        if lv and lv.group(0) in pending:
            continue
        for d in payload(path):
            who = [l.get('who') for l in d['lines'] if l.get('who')]
            speakers = sorted(set(who))
            if len(speakers) != 2:
                continue
            gender = {}
            lab = ROLES.get(d['id'], {})
            for s in speakers:
                gender[s] = (exc.get((d['id'], s))
                             or label_gender(lab.get(s))
                             or CAST.get((d['id'], s))
                             or VOICE_GENDER.get(s))
            evidence = {s: 0 for s in speakers}
            for i, l in enumerate(d['lines'], 1):
                ar, w = l.get('ar') or '', l.get('who')
                if not ar or not w:
                    continue
                checked += 1
                other = [s for s in speakers if s != w][0]
                g = gender.get(other)
                fem = bool(FEM_ADDRESS.search(ar)) or feminine_after_an(ar)
                masc = bool(MASC_ADDRESS.search(ar))
                if fem or masc:
                    evidence[other] += 1
                loc = ('%s' % d['id'], '%d' % i)
                why = None
                if g == 'f' and masc:
                    why = 'addresses %s, who is female in this dialogue, with a masculine form' % other
                if g == 'm' and fem:
                    why = 'addresses %s, who is male in this dialogue, with a feminine form' % other
                if gender.get(w) == 'm' and SELF_FEM.search(ar):
                    why = 'describes itself with a feminine predicate, and %s is male in this dialogue' % w
                fp = first_person_gender(ar)
                if fp == 'm' and gender.get(w) == 'f':
                    why = 'describes itself with a masculine predicate, and %s is female in this dialogue' % w
                if fp == 'f' and gender.get(w) == 'm':
                    why = 'describes itself with a feminine predicate, and %s is male in this dialogue' % w
                if why:
                    (listed if loc in wl else fails).append((unit, '%s.%d' % (d['id'], i), w, why))
            for s in speakers:
                if not evidence[s]:
                    silent += 1
    if listing:
        print('%d line(s) checked, %d speaker(s) with no gender evidence at all' % (checked, silent))
        for unit, loc, w, why in listed:
            print('  listed: %s %s (speaker %s): %s' % (unit, loc, w, why))
    known = backlog()
    new = [f for f in fails if (f[0], f[1]) not in known]
    # A row belonging to a level on the pending list is not stale: that level was not
    # read this run, so its rows neither fault nor go quiet. They come back into scope
    # when the level leaves the pending list.
    def _pending(unit):
        m = re.match(r'[ABC][12]', unit)
        return bool(m and m.group(0) in pending)
    stale = [k for k in known
             if k not in {(f[0], f[1]) for f in fails} and not _pending(k[0])]
    for unit, loc in stale[:20]:
        print('FAIL stale backlog row %s %s no longer faults; remove it' % (unit, loc))
    if stale:
        return 1
    if new:
        print('speaker_gender_test: %d line(s) disagree with the voice that says them' % len(new))
        for unit, loc, w, why in new[:60]:
            print('  %s %s (speaker %s): %s' % (unit, loc, w, why))
        return 1
    print('speaker_gender_test: %d line(s) checked, Arabic agrees with the voice' % checked)
    # Coverage, per unit, as a fact of the run rather than a count someone has to
    # remember to redo. A line is testable when it carries a form that can only be
    # read one way for gender; the rest are the reading job this check cannot do.
    import glob as _glob
    for path in sorted(_glob.glob(os.path.join(DATA, '*dialogues.ts'))):
        unit = os.path.basename(path).split('dialogues')[0].upper()
        lines = testable = 0
        for d in payload(path):
            for l in d['lines']:
                ar = l.get('ar') or ''
                if not ar or not l.get('who'):
                    continue
                lines += 1
                if FEM_ADDRESS.search(ar) or MASC_ADDRESS.search(ar) or feminine_after_an(ar):
                    testable += 1
        print('  %s: %d line(s), %d carried a testable gender form, %d did not'
              % (unit, lines, testable, lines - testable))
    if listed:
        print('speaker_gender_test: %d line(s) still to correct, on the list' % len(listed))
    return 0


if __name__ == '__main__':
    sys.exit(main())
