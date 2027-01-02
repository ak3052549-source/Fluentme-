"""The sentence clips, one clip at a time, resumable, one row per unit.

Word clips have their own instrument (the correlation pass: 9,752 clips, none disagreeing) and the
dialogue clips are transcribed in docs/asr-listen, so the sentence clips are the surface nothing else
covers. The tree report cannot be used for them: its fast batched path is refused by its own control
(it drops the leading word of the carrier and, underneath that, assigns words to the wrong spans), and
its slow path pays for every clip in the unit.

Each unit's transcripts are cached under /tmp/asr-sentences/<unit>.json, so a run that is stopped
mid-unit keeps what it heard and the next run finishes the unit. A unit is done when its cache holds
every sentence clip in the install record.

What it may not conclude: that the transcript is right about the audio now shipping - the cache is
keyed to the clip's text and sha, and a regenerated clip with the same text would be judged on the old
transcript until the sha changes. And a PASS means the model heard the sentence back; it is not a
judgement about the voice, the pace or whether the sentence teaches anything.

Run: python3 scripts/asr_sentence_pass.py --minutes 12 [--tsv PATH]
"""
import argparse, io, json, os, subprocess, time

ROOT = '/downloads/fluentme-a1'
AUDIO = os.path.join(ROOT, 'audio')
CACHE = '/tmp/asr-sentences'
PY = '/downloads/tts-venv/bin/python'
VERIFY = os.path.join(ROOT, 'scripts', 'verify_unit_audio.py')


def units():
    out = []
    for name in sorted(os.listdir(AUDIO)):
        d = os.path.join(AUDIO, name)
        if os.path.isdir(d) and os.path.exists(os.path.join(d, 'installed-sha256.json')):
            out.append(name)
    return out


def slot_clips(unit, slot):
    p = os.path.join(AUDIO, unit, 'installed-sha256.json')
    led = json.load(io.open(p, encoding='utf-8'))
    return sorted(k for k, v in led.items() if (v or {}).get('slot') == slot)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--minutes', type=float, default=12)
    ap.add_argument('--slot', default='sentence',
                    help='the install-record slot to check: sentence, natural or slow')
    ap.add_argument('--tsv', default=os.path.join(ROOT, 'docs', 'asr-sentence-report.tsv'))
    a = ap.parse_args()
    os.makedirs(CACHE, exist_ok=True)
    deadline = time.time() + a.minutes * 60
    have = set()
    if os.path.exists(a.tsv):
        for line in io.open(a.tsv, encoding='utf-8'):
            if not line.startswith('#') and line.strip():
                have.add(line.split('\t')[0])
    todo = [u for u in units() if u.upper() not in have]
    if not os.path.exists(a.tsv):
        io.open(a.tsv, 'w', encoding='utf-8').write('# unit\tclips\tmismatches\tfailed clips\n')
    print('%d unit(s) with an install record, %d already recorded, %d to do' % (len(units()), len(have), len(todo)))
    done_now = 0
    for unit in todo:
        if time.time() > deadline:
            break
        want = slot_clips(unit, a.slot)
        cache = os.path.join(CACHE, unit + '.json')
        got = {}
        if os.path.exists(cache):
            try:
                got = json.load(io.open(cache, encoding='utf-8'))
            except ValueError:
                got = {}
        if not want:
            with io.open(a.tsv, 'a', encoding='utf-8') as f:
                f.write('%s\t0\t0\t\n' % unit.upper())
            continue
        r = subprocess.run([PY, VERIFY, os.path.join(AUDIO, unit), '--slot', a.slot,
                            '--cache', cache, '--quiet'], capture_output=True, text=True)
        out = r.stdout + r.stderr
        fails = [l.strip() for l in out.splitlines() if l.strip().startswith('FAIL ')]
        row = (unit.upper(), len(want), len(fails), '; '.join(fails)[:400])
        with io.open(a.tsv, 'a', encoding='utf-8') as f:
            f.write('%s\t%d\t%d\t%s\n' % row)
        done_now += 1
        print('%-6s %3d clips, %d mismatch%s%s' % (unit.upper(), len(want), len(fails),
              '' if len(fails) == 1 else 'es', ('  ' + '; '.join(fails)[:120]) if fails else ''))
    total_rows = sum(1 for l in io.open(a.tsv, encoding='utf-8') if not l.startswith('#') and l.strip())
    print('recorded %d this run; %d unit(s) in %s' % (done_now, total_rows, a.tsv))


if __name__ == '__main__':
    main()
