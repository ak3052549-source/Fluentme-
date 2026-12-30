#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The ASR pass over every unit, resumable, with one row per unit.

verify_unit_audio.py checks one unit and keeps its transcripts in a cache; this
runs it unit by unit over the whole tree and records what each unit came back
with, so the pass can be stopped and picked up instead of needing one long run.

  /downloads/tts-venv/bin/python scripts/asr_tree_report.py --minutes 2
  /downloads/tts-venv/bin/python scripts/asr_tree_report.py --unit b2u39

Writes docs/asr-tree-report.tsv: unit, clips checked, mismatches, allowance,
number comparisons, and the words that came back wrong. A unit already in the
file with the same inputs key is not transcribed again.
"""
import argparse
import io
import json
import os
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = '/downloads/b2audio'
REPORT = os.path.join(ROOT, 'docs', 'asr-tree-report.tsv')
VERIFY = os.path.join(ROOT, 'scripts', 'verify_unit_audio.py')


def units():
    # The install record ships in the repo, one directory per unit under audio/. /downloads/b2audio holds
    # the generation workspaces: only some of them still carry an install record, so reading there found
    # 114 units, skipped ten, and reported nothing at all for the units whose record had moved. The repo's
    # audio/ directory is the record of what shipped.
    out = []
    base = os.path.join(ROOT, 'audio')
    for name in sorted(os.listdir(base)):
        d = os.path.join(base, name)
        if os.path.isdir(d) and os.path.exists(os.path.join(d, 'installed-sha256.json')):
            out.append(name.upper() if name[0].isalpha() else name)
    return out


def done():
    if not os.path.exists(REPORT):
        return {}
    rows = {}
    for line in io.open(REPORT, encoding='utf-8').read().splitlines():
        if not line.strip() or line.startswith('#'):
            continue
        c = line.split('\t')
        rows[c[0]] = c
    return rows


def total_clips(unit):
    d = os.path.join(ROOT, 'audio', unit.lower())
    p = os.path.join(d, 'installed-sha256.json')
    if not os.path.exists(p):
        return 0
    try:
        # Carrier rows are in the record and are never judged on their own: they are the audio of the
        # sentence beside them. Counting them made every unit read PARTIAL for ever, and a unit that is
        # complete looked like a run that had not finished.
        return sum(1 for v in json.load(io.open(p, encoding='utf-8')).values()
                   if (v or {}).get('slot') != 'carrier')
    except ValueError:
        return 0


def key(unit):
    p = os.path.join(ROOT, 'audio', unit.lower(), 'inputs.sha256')
    return io.open(p, encoding='utf-8').read().strip()[:12] if os.path.exists(p) else ''


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--minutes', type=float, default=2.0)
    ap.add_argument('--unit')
    ap.add_argument('--batch', type=int, default=20, help='clips to transcribe in this pass')
    ap.add_argument('--no-control', action='store_true', help='skip the one-at-a-time control (do not)')
    a = ap.parse_args()
    deadline = time.time() + a.minutes * 60
    have = done()
    todo = [a.unit] if a.unit else [u for u in units() if u not in have or have[u][1] != key(u)]
    if not os.path.exists(REPORT):
        io.open(REPORT, 'w', encoding='utf-8').write(
            '# unit\tclips\tmismatches\tallowance\tnumbers\treheard\tsynth\tinput key\tthe words that came back wrong\n')
    # The control, before any number is printed: the same ten clips judged one at a time and in a batch.
    # One at a time is the ground truth the script's own docstring trusts. If the two disagree, the batch
    # path is what is wrong and no failure count from it counts for anything - so the run stops instead of
    # reporting. This exists because a batched pass reported 82 failures on C2U6 whose samples looked like
    # a recogniser dropping a leading «the», and there was no way to tell a real fault from a broken
    # harness without asking the same question twice, two different ways.
    cfg_name = os.environ.get('FLUENTME_ASR_MODEL') or 'small.en'
    if not a.no_control and cfg_name == 'small.en':
        unit0 = todo[0] if todo else (units() or [None])[0]
        if unit0:
            d0 = os.path.join(ROOT, 'audio', unit0.lower())
            single = os.path.join('/tmp', 'control-single.json')
            batched = os.path.join('/tmp', 'control-batch.json')
            for f in (single, batched):
                if os.path.exists(f):
                    os.remove(f)
            subprocess.run(['/downloads/tts-venv/bin/python', VERIFY, d0, '--quiet', '--limit', '10',
                            '--cache', single], capture_output=True, text=True)
            if a.batch > 1:
                # Only worth the cost when the pass itself uses the batch path; a run at --batch 0 has
                # nothing to compare and the line below says so.
                subprocess.run(['/downloads/tts-venv/bin/python', VERIFY, d0, '--quiet', '--limit', '10',
                                '--batch', '10', '--cache', batched], capture_output=True, text=True)
            def norm(t):
                # The two paths are compared on what was heard, not on how it was punctuated: the batched
                # recogniser capitalises the first word of a segment and the single one does not.
                return ' '.join(str(t or '').lower().replace('.', ' ').replace(',', ' ').split())

            def verdicts(path):
                try:
                    return {k: norm((v or {}).get('heard')) for k, v in json.load(io.open(path, encoding='utf-8')).items()}
                except Exception:
                    return {}
            one, bat = verdicts(single), verdicts(batched)
            if a.batch <= 1:
                # The pass this run makes judges one clip at a time, so the batch comparison has nothing to
                # compare against and is not evidence either way. Said out loud rather than skipped quietly:
                # the batch path is unproven (four of ten control clips disagreed at beam 1, eight at beam 5),
                # and the moment a run passes --batch again this control is back and refuses on disagreement.
                print('control: this pass judges one clip at a time (--batch %d), so the batch path is not in '
                      'use and cannot be compared; %d clips judged singly, first heard %r'
                      % (a.batch, len(one), (list(one.values()) or [''])[0]))
                if not one:
                    print('control: the single-clip path judged nothing, so there is no ground truth - '
                          'refusing to report a rate')
                    return 2
            else:
                disagree = [k for k in one if k in bat and one[k] != bat[k]]
                print('control: %s, %d clips judged one at a time and in a batch, %d disagree'
                      % (unit0, len(one), len(disagree)))
                for k in disagree[:5]:
                    print('  %s: one at a time %r, batched %r' % (k, one[k], bat[k]))
                if not one:
                    print('control: the single-clip path judged nothing, so there is no ground truth to '
                          'compare against - refusing to report a rate')
                    return 2
                if disagree:
                    print('control: the batch path disagrees with the one-at-a-time path, so any failure '
                          'count from it is the harness and not the audio - refusing to report a rate')
                    return 2
    # A configuration change is gated the same way a path change is: the same ten clips, judged under the
    # configured model and under small.en, and any clip whose verdict differs stops the run. A model that
    # agrees on ten known-good clips is a claim about those ten, and it is the most the control can say.
    if not a.no_control and cfg_name != 'small.en':
        unit0 = todo[0] if todo else (units() or [None])[0]
        if unit0:
            d0 = os.path.join(ROOT, 'audio', unit0.lower())
            cfg = os.path.join('/tmp', 'control-config.json')
            base = os.path.join('/tmp', 'control-small.json')
            for f in (cfg, base):
                if os.path.exists(f):
                    os.remove(f)
            out_cfg = subprocess.run(['/downloads/tts-venv/bin/python', VERIFY, d0, '--quiet', '--limit', '10',
                                      '--cache', cfg], capture_output=True, text=True)
            env = dict(os.environ)
            env['FLUENTME_ASR_MODEL'] = 'small.en'
            out_base = subprocess.run(['/downloads/tts-venv/bin/python', VERIFY, d0, '--quiet', '--limit', '10',
                                       '--cache', base], capture_output=True, text=True, env=env)

            def failed(out):
                return set(l.split()[1] for l in out.stdout.splitlines()
                           if l.strip().startswith('FAIL ') and len(l.split()) > 1)

            def readings(path):
                try:
                    return dict((k, (' '.join(str((v or {}).get('heard') or '').lower().split()),
                                     ' '.join(str((v or {}).get('bare') or '').lower().split())))
                                for k, v in json.load(io.open(path, encoding='utf-8')).items())
                except Exception:
                    return {}
            rc_cfg, rc_base = readings(cfg), readings(base)
            differ = sorted(k for k in rc_cfg if k in rc_base and rc_cfg[k] != rc_base[k])
            fc, fb = failed(out_cfg), failed(out_base)
            print('control: %d clips judged under %s and under small.en; %d reading(s) differ, '
                  '%d verdict(s) differ' % (len(rc_base), cfg_name, len(differ), len(fc ^ fb)))
            for k in differ[:6]:
                print('  %s: %s %r | small.en %r' % (k, cfg_name, rc_cfg[k], rc_base[k]))
            if not rc_base:
                print('control: the small.en ground truth judged nothing - refusing to report a rate')
                return 2
            if fc != fb:
                print('control: %s and small.en disagree on the verdict of %s - the configuration is not '
                      'calibrated and no count from it counts'
                      % (cfg_name, ', '.join(sorted(fc ^ fb)[:5])))
                return 2
    ran = 0
    for unit in todo:
        if time.time() > deadline:
            break
        # The clips are installed in the repo; the generation workspace under /downloads/b2audio is not
        # where the record or the shipped files live.
        t0 = time.time()
        d = os.path.join(ROOT, 'audio', unit.lower())
        cache = os.path.join(d, 'asr-transcripts.json')
        # Transcribe a batch first, then judge everything the cache holds. A unit is hundreds of
        # clips and one pass cannot finish inside a shell call, so the batch is what makes this
        # resumable; the cache is what makes the next pass continue instead of starting again.
        subprocess.run(['/downloads/tts-venv/bin/python', VERIFY, d, '--quiet',
                        '--batch', str(a.batch), '--cache', cache],
                       capture_output=True, text=True)
        r = subprocess.run(['/downloads/tts-venv/bin/python', VERIFY, d, '--quiet',
                            '--cache-only', '--cache', cache],
                           capture_output=True, text=True)
        out = r.stdout
        clips = mism = allow = nums = reheard = synth = 0
        wrong = []
        for line in out.splitlines():
            s = line.strip()
            if 'checked ' in s and 'clips,' in s:
                try:
                    parts = s.split('checked ')[1].split(',')
                    clips = int(parts[0].split()[0])
                    mism = int(s.split('mismatches ')[1].split()[0])
                except Exception:
                    pass
            elif 'passed only after the small.en re-hear' in s:
                try:
                    reheard = int(s.split(':')[1].split()[0])
                except Exception:
                    pass
            elif 'passed on a synthesis match' in s:
                try:
                    synth = int(s.split(':')[1].split()[0])
                except Exception:
                    pass
            elif s.startswith('allowance used on '):
                try:
                    allow = int(s.split('on ')[1].split()[0])
                except Exception:
                    pass
            elif s.startswith('number comparison normalised on '):
                try:
                    nums = int(s.split('on ')[1].split()[0])
                except Exception:
                    pass
            elif s.startswith('FAIL ') and 'expected' in s:
                wrong.append(s[5:].strip())
        total = total_clips(d)
        partial = 'PARTIAL ' if total and clips < total else ''
        row = '%s\t%d\t%d\t%d\t%d\t%d\t%d\t%s\t%s%s\n' % (
            unit, clips, mism, allow, nums, reheard, synth, key(unit), partial, ' ; '.join(wrong[:12]))
        # One row per unit, replaced rather than appended: an earlier run of this script appended a
        # row per attempt, so a unit that was still transcribing left duplicates that read as passes.
        lines = []
        if os.path.exists(REPORT):
            lines = [l for l in io.open(REPORT, encoding='utf-8').read().splitlines()
                     if l.startswith('#') or (l.split('\t')[0] != unit)]
        with io.open(REPORT, 'w', encoding='utf-8') as fh:
            fh.write('\n'.join(lines) + '\n' + row)
        ran += 1
        took = time.time() - t0
        print('%s: %d of %s clips judged, %d mismatches, %d allowed, %d re-heard pass(es), %d synth pass(es), %d number(s)%s  '
              '[%.0fs, %.2fs/clip]'
              % (unit, clips, total or '?', mism, allow, reheard, synth, nums, ' PARTIAL' if partial else '',
                 took, took / max(1, clips)), flush=True)
    print('units left: %d' % max(0, len(todo) - ran))


if __name__ == '__main__':
    sys.exit(main())
