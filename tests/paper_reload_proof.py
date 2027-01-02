"""A level paper in progress survives a reload: answer twenty, reload, read where it reopens.

The walk harness tried this on 1 January and could not: its own seed wrapper rewrote `fm3` on
every page load, so the reload put the seed back over the answers and the paper reopened at item
one. That was read at the time as the app losing the store ("the store at load is already the
smaller one"), which is what a re-seeded store looks like from inside. This file removes the
wrapper from the measurement: it takes the seeded state the walk harness produces once, then
writes that state into the plain build, where nothing rewrites it on load.

What it measures: the item counter (`.fm-ask`) and `fm3`'s `exams['level:C2']` record, before and
after a reload. It asserts the position and the answers are still there and that the paper reopens
on the next item.

What it may not conclude: that a phone's storage behaves like this browser's, or that the paper
resumes after the browser is closed and reopened - only that a reload in the same tab does not
take the sitting away. It answers the paper's first twenty items by clicking the first option,
which is not a learner's answer pattern; the score it produces is meaningless and is not asserted.

Run: python3 tests/paper_reload_proof.py
"""
import json, os, re, subprocess, sys, time
from http.server import ThreadingHTTPServer

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import press_continue as pc

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLAIN = os.path.join(ROOT, 'dist')
SEEDED = '/tmp/wordnav/dist'
PORT_SEED, PORT_PLAIN = 8351, 8352
LEVEL = 'C2'

FM = "(function(){var s=localStorage.getItem('fm3');return s?s:'';})()"
ASK = ("(function(){var e=document.querySelector('.fm-ask');"
       "return e?(e.textContent||'').replace(/\\s+/g,' ').trim():'';})()")
MOUNTED = '!!(document.getElementById("root")||{}).childElementCount'


def serve(root, port):
    os.chdir(root)
    srv = ThreadingHTTPServer(('127.0.0.1', port), pc.H)
    t = __import__('threading').Thread(target=srv.serve_forever, daemon=True)
    t.start()
    return srv


def ar(text):
    """The item counter as two numbers. The app prints Arabic-Indic digits."""
    d = {c: str(i) for i, c in enumerate('٠١٢٣٤٥٦٧٨٩')}
    out = ''.join(d.get(ch, ch) for ch in text)
    m = re.search(r'(\d+)\s*/\s*(\d+)', out)
    return (int(m.group(1)), int(m.group(2))) if m else (None, None)


def sitting(store):
    try:
        p = json.loads(store).get('p') or {}
        return (p.get('exams') or {}).get('level:' + LEVEL)
    except Exception:
        return None


def paper_open(b):
    if not b.wait_for('!!document.querySelector(".fm-mission-btn")', 25):
        return False
    time.sleep(1.0)
    b.js("document.querySelector('.fm-mission-btn').click()")
    return b.wait_for('!!document.querySelector(".fm-choice")', 20)


def ensure_builds():
    """Both builds, or a loud stop. The gate runs its steps in one order and this file cannot
    assume the walk has already built the seeded copy."""
    if not os.path.isdir(SEEDED):
        r = subprocess.run([sys.executable, os.path.join(ROOT, 'tests', 'walk_nav.py'), '--build-only'],
                           cwd=ROOT, capture_output=True, text=True)
        if r.returncode != 0 or not os.path.isdir(SEEDED):
            sys.exit('paper_reload_proof: the seeded build failed\n' + (r.stdout or '')[-800:])
    if not os.path.isdir(PLAIN):
        sys.exit('paper_reload_proof: no plain build at %s - build the repo first' % PLAIN)


def main():
    ensure_builds()

    # 1. the walk harness produces a learner who has done every unit, which is the only state in
    #    which the paper is open. Read the store it writes, once, and take the wrapper out of the
    #    rest of the run.
    srv = serve(SEEDED, PORT_SEED)
    b = pc.Browser()
    try:
        b.open('http://127.0.0.1:%d/?level=%s&seed=done' % (PORT_SEED, LEVEL))
        if not b.wait_for(MOUNTED, 40):
            sys.exit('the seeded build never mounted')
        time.sleep(1.5)
        seed = b.js(FM)
    finally:
        b.close()
        srv.shutdown()
    # The seed carries no paper sitting - it makes the paper available, it does not start one -
    # so the only thing to check here is that a store came out at all.
    if not seed:
        sys.exit('the harness seed wrote no store to copy')

    # 2. the plain build, where no wrapper rewrites the store on load.
    srv = serve(PLAIN, PORT_PLAIN)
    b = pc.Browser()
    try:
        url = 'http://127.0.0.1:%d/?level=%s' % (PORT_PLAIN, LEVEL)
        b.open(url)
        if not b.wait_for(MOUNTED, 40):
            sys.exit('the plain build never mounted')
        b.js("localStorage.setItem('fm3', %s)" % json.dumps(seed))
        b.open(url)
        if not b.wait_for(MOUNTED, 40):
            sys.exit('the plain build never mounted after the state was written')

        if not paper_open(b):
            sys.exit('the paper never opened from the dashboard')
        at, total = ar(b.js(ASK) or '')
        print('paper opens at %s of %s' % (at, total))
        if at != 1:
            sys.exit('the paper did not start at item one')

        # 3. twenty items, clicking the first option of each.
        answered = 0
        for _ in range(20):
            was = b.js(ASK)
            b.js("document.querySelectorAll('.fm-choice')[0].click()")
            if not b.wait_for("(function(){return (document.querySelector('.fm-ask')||{}).textContent!==%s;})()"
                              % json.dumps(was), 10):
                break
            answered += 1
        before = sitting(b.js(FM))
        at_before, _ = ar(b.js(ASK) or '')
        print('answered %d items; store holds i=%s with %d answers; counter %s'
              % (answered, (before or {}).get('i'),
                 len([a for a in ((before or {}).get('answers') or []) if a is not None]), at_before))

        # 4. the reload, then the same way back in.
        b.open(url)
        if not b.wait_for(MOUNTED, 40):
            sys.exit('the plain build never mounted after the reload')
        after_reload = sitting(b.js(FM))
        reopened = paper_open(b)
        at_after, total_after = ar(b.js(ASK) or '') if reopened else (None, None)
        print('after reload: store holds i=%s with %d answers; paper %s'
              % ((after_reload or {}).get('i'),
                 len([a for a in ((after_reload or {}).get('answers') or []) if a is not None]),
                 ('reopens at %s of %s' % (at_after, total_after)) if reopened else 'did not reopen'))

        fails = []
        if answered != 20:
            fails.append('only %d of 20 items could be answered' % answered)
        if not before or before.get('i') != 20:
            fails.append('the store did not record position 20 before the reload (%r)'
                         % (before or {}).get('i'))
        if not after_reload or after_reload.get('i') != 20:
            fails.append('the reload lost the position (%r)' % (after_reload or {}).get('i'))
        kept = len([a for a in ((after_reload or {}).get('answers') or []) if a is not None])
        if kept != 20:
            fails.append('the reload kept %d of 20 answers' % kept)
        if not reopened:
            fails.append('the paper did not reopen after the reload')
        elif at_after != 21:
            fails.append('the paper reopened at item %r, not 21' % (at_after,))
        for f in fails:
            print('FAIL %s' % f)
        print('paper_reload_proof: %s (%d of 20 answered, reopened at %s)'
              % ('PASS' if not fails else 'FAIL', answered, at_after))
        return 0 if not fails else 1
    finally:
        b.close()
        srv.shutdown()


if __name__ == '__main__':
    sys.exit(main())
