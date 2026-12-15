# -*- coding: utf-8 -*-
"""A unit's pattern items come from its own phrases, and no exam asks one prompt twice.

Two faults this exists for, both found by reading an exam rather than by a test.
A unit with fewer than two phrases of its own borrowed the rest from earlier
units, so U7 asked the same "How much is it?" item as U3 and U9 repeated U5's
and U6's. And two grammar points in one unit carried the same sentence as their
first exercise, so a learner met "She has two ___." twice in a row and the
answer changed the second time.

What it does: compiles the app, builds every unit's exam ten times, and requires
that every pattern item's prompt is one of that unit's own phrases, and that no
two items in one exam share a prompt.

Run: python3 tests/pattern_pool_test.py
"""
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/exambuild'
NODE_PATH = os.path.join(ROOT, 'node_modules')

PROBE = r'''
const Module=require('module');const orig=Module._resolveFilename;
Module._resolveFilename=function(r){if(/\.(mp3|png|jpg|svg|css)$/.test(r))return '/tmp/stub.'+r.split('.').pop();return orig.apply(this,arguments);};
['.mp3','.png','.jpg','.svg','.css'].forEach(e=>{require.extensions[e]=(m,p)=>{m.exports=p;};});
const U=require(process.env.EXAMBUILD+'/UnitExam.js');
const Dm=require(process.env.EXAMBUILD+'/data/index.js');const D=Dm.D||Dm.default||Dm;
const byUnit={};for(const p of D.phrases){(byUnit[p.unit]=byUnit[p.unit]||[]).push(p);}
let cross=0,dup=0,units=0;
for(const u of D.units.map(x=>x.id)){
  units++;
  const own=new Set((byUnit[u]||[]).map(p=>p.when_ar));
  const ownIds=new Set((byUnit[u]||[]).map(p=>p.id).filter(Boolean));
  for(let run=0;run<10;run++){
    const items=U.buildItems(u);
    for(const it of items){
      if(it.kind==='pattern' && !(it.patternId ? ownIds.has(it.patternId) : own.has(it.prompt))){cross++;console.log('CROSS '+u+': '+it.prompt);}
    }
    const seen=new Set();
    for(const it of items){const k=it.kind+'|'+it.prompt;if(seen.has(k)){dup++;console.log('DUP '+u+' '+it.kind+': '+it.prompt);}seen.add(k);}
  }
}
console.log(units+' units, ten builds each: pattern items from another unit '+cross+', repeated prompts inside one exam '+dup);
process.exit(cross||dup?1:0);
'''


def main():
    shutil.rmtree(BUILD, ignore_errors=True)
    for e in ('mp3', 'png', 'jpg', 'svg', 'css'):
        open('/tmp/stub.' + e, 'w').close()
    subprocess.run(['npx', 'tsc', 'src/UnitExam.tsx', '--ignoreConfig', '--outDir', BUILD,
                    '--module', 'commonjs', '--jsx', 'react-jsx', '--target', 'es2020',
                    '--esModuleInterop', '--skipLibCheck'],
                   cwd=ROOT, capture_output=True)
    if not os.path.exists(os.path.join(BUILD, 'UnitExam.js')):
        print('FAIL: the app did not compile')
        return 1
    probe = '/tmp/pattern_pool_probe.cjs'
    open(probe, 'w', encoding='utf-8').write(PROBE)
    env = dict(os.environ, NODE_PATH=NODE_PATH, EXAMBUILD=BUILD)
    r = subprocess.run(['node', probe], cwd=ROOT, env=env, capture_output=True, text=True)
    print(r.stdout.strip())
    if r.returncode != 0:
        print('FAIL: a pattern item comes from another unit, or one prompt is asked twice')
        return 1
    print('PASS: every pattern item is the unit\'s own, and no exam repeats a prompt.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
