# -*- coding: utf-8 -*-
"""Walk the app's navigation: every screen in, and back out, drawn.

Run: python3 tests/walk_nav.py                 every level, the lesson path
     python3 tests/walk_nav.py A1              one level
     python3 tests/walk_nav.py --depth A1      every screen of that level, in and out
     python3 tests/walk_nav.py --depth A1 B2   several levels

A learner's most common move is not forward. He opens a lesson from the path,
closes it, and is back on the path - and on 22 December 2026 that path came back
blank: the level bar drawn, the screen above it empty, every time. The blocks
were in the page and none of them was visible, so a check that only asked
whether the path existed would have called that screen healthy.

So this walks in a browser and asks what a learner sees. Every block on a screen
is at opacity 0 until the screen reveals it, so "drawn" here means the reveal ran
and the block is visible, not that the element exists. Each step is walked twice
where it can be: once out through the app's own X, once out through the phone's
back (history.back), because those are two different ways to the same place and
the second one used to leave the app entirely.

What it cannot check: whether the screen behind is the one he expected, or that
its content is right. It checks that every step lands on a screen with something
drawn on it.
"""
import json, os, re, shutil, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORK = '/tmp/wordnav'
PORT = 8343
LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

HARNESS = """import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './style.css';
import { D, ensureLevel } from './data';
import { buildLessons } from './Lesson';
import { UNIT_DIALOGUE, UNIT_TEXTS } from './pathmap';

// The walk's own script runs outside this module, so the units and points it checks against are
// handed over here rather than imported twice.
(window as any).__D = D;

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const q = new URLSearchParams(location.search);
const level = q.get('level') || 'A1';
const at = LEVELS.indexOf(level);
// Two learners, and the walk has to say which one it is walking. By default it is
// the day-one learner: the levels below are done and nothing inside this level is,
// which is the state he is actually in and leaves most of a level locked. With
// seed=full every lesson and unit is done, so the locked entries open and the walk
// covers the screens instead of the fifth of them a new learner can reach. A green
// from the second is not a green from the first, so the summary line names the mode.
const SEEDMODE = q.get('seed') || '';
const FULL = SEEDMODE === 'full' || SEEDMODE === 'done' || SEEDMODE === 'none' || SEEDMODE === 'mission';
// 'done' is the second half of the two-run split. 'full' keeps the first unit open with its
// circles, which is the only seed in which a lesson can be opened; 'done' finishes every unit,
// so every unit collapses to a row and a row is where a unit exam lives. No single seed can
// produce both screens: the exam needs every lesson done and a circle needs one undone.
const ALLDONE = SEEDMODE === 'done' || SEEDMODE === 'none';
// Two more learners, both for the gate rule of 27 December: one who has
// finished the first unit of the level and nothing else, and one who has passed
// the level paper with the units unfinished. The first must find the second unit
// open; the second must not find the next level open.
const UNIT1 = SEEDMODE === 'unit1';
const PAPER = SEEDMODE === 'paper';
// The banks load on demand since the startup split, so the seed has to be written after
// this level's bank is in. Before it lands D holds A1 alone, and a seed built from that
// marks nothing done, leaves every unit uncollapsed and every unit exam correctly disabled.
ensureLevel(level).then(() => {
{
    // A learner reaches B2 with A1 behind him, not by jumping. Seed the levels
    // below as done so the path opens where he would actually be standing.
    const lessons = buildLessons();
    const units: any = {};
    const done: any = {};
    // A finished unit collapses to one row, and a row carries no lesson circles - so a
    // seed where everything is done leaves nothing to walk into. The first unit of the
    // level under test stays half-done on purpose: it keeps its circles, which is the
    // lesson screen, while every unit after it is finished and can be opened as a row,
    // which is where the unit exam lives.
    const firstUnit = ((D.units || []) as any[]).find((x: any) => (x.level || 'A1') === level);
    const openUnitId = FULL && !ALLDONE && firstUnit ? firstUnit.id : null;
    // The unit under test is not passed, so it does not collapse to a row and keeps its
    // circles and its step list on the path; its lessons are done, which is what enables
    // the unit exam. Every other unit is finished and passed.
    for (const u of ((D.units || []) as any[])) {
        if (u.id === openUnitId) continue;
        if (FULL || LEVELS.indexOf(u.level || 'A1') < at) units[u.id] = { passed: true, day: '' };
    }
    for (const l of lessons) {
        const u = ((D.units || []) as any[]).find((x: any) => x.id === l.unitId);
        if (u && u.id === openUnitId) continue;   // keeps that unit's circles, which is the lesson screen
        if (u && (FULL || LEVELS.indexOf(u.level || 'A1') < at)) done[l.id] = { score: 8, total: 8, day: '' };
    }
    // A unit exam is enabled on three things, not one: the unit's lessons, its grammar
    // points and its conversations. The last two are recorded in p.steps under the
    // grammar point's own id and 'D:' + the dialogue id (App's grammarDone and convDone),
    // so a seed that sets only the lessons leaves the exam correctly disabled - which is
    // what the walk found before it was told to look here.
    const steps: any = {};
    if (FULL) {
        for (const g of ((D.grammar || []) as any[])) steps[g.id] = 1;
        const ids = new Set<string>();
        for (const k of Object.keys(UNIT_TEXTS)) for (const d of UNIT_TEXTS[k]) ids.add(d);
        for (const k of Object.keys(UNIT_DIALOGUE)) ids.add(UNIT_DIALOGUE[k]);
        ids.forEach((d) => { steps['D:' + d] = 1; });
    }
    if (UNIT1 && firstUnit) {
        for (const l of lessons) if (l.unitId === firstUnit.id) done[l.id] = { score: 8, total: 8, day: '' };
        for (const g of ((D.grammar || []) as any[])) if (g.unit === firstUnit.id) steps[g.id] = 1;
        const t = UNIT_TEXTS[firstUnit.id] || (UNIT_DIALOGUE[firstUnit.id] ? [UNIT_DIALOGUE[firstUnit.id]] : []);
        for (const d of t) steps['D:' + d] = 1;
    }
    const levelsRec: any = {};
    if (PAPER) levelsRec[level] = { passed: true, day: '', route: 'exam' };
    // Two states press_continue needs and no earlier seed could produce. 'mission' is a learner who
    // has finished today's three lessons, which is the only way the button says «تابع التعلّم»; the
    // seed writes every lesson with an empty day, so it never counted as today's work. 'none' is a
    // learner with every unit done and the level paper passed, where the button has nothing left to
    // open and must say so. Both are the app's own records, stamped, not a second copy of a rule.
    if (SEEDMODE === 'mission') {
        const d = new Date();
        const t = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
        Object.keys(done).slice(0, 3).forEach((k) => { done[k].day = t; });
    }
    if (SEEDMODE === 'none') {
        levelsRec[level] = { passed: true, day: '', route: 'exam',
                             paper: { passed: true, day: '', score: 20, total: 20 } };
    }
    window.localStorage.setItem('fm3', JSON.stringify({ v: 2, p: {
        xp: 0, streak: 0, lastDay: '', lessons: done, weak: {}, seen: {}, placement: level,
        days: {}, paid: {}, placed: true, srs: {}, units, steps, start: '', levels: levelsRec,
    } }));
}
const root = createRoot(document.getElementById('root')!);
root.render(
    <React.Suspense fallback={null}>
        <App />
    </React.Suspense>,
);
});
"""

AUDIT = """<script>
(function () {
  var DEPTH = new URLSearchParams(location.search).get('depth') === '1';
  // Every seeded mode, not only 'full'. The unit1 and paper seeds are seeded runs too, and
  // they were skipping the deep screens entirely: they printed "unit exam NOT OPENED" and
  // passed. A run that does not open a screen must say so, never look green about it.
  var SEEDED = !!new URLSearchParams(location.search).get('seed');
  var out = { mode: DEPTH ? 'depth' : 'lesson', steps: [], fails: [], deepfails: [] };
  // The gate rule, recorded once the path is drawn: how many circles are locked,
  // and which levels the bar offers. Measured after the app renders - read at
  // script start it counts an empty page and reports zero of everything.
  function gateRecord() {
    out.path = { units: document.querySelectorAll('[data-unit]').length,
                 // A crashed app draws its error screen and no path at all, and the walk used to
                 // call that a pass: on 30 December every returning learner's dashboard threw a
                 // ReferenceError, the walk found zero entries on the path and printed PASS. An
                 // empty path is the loudest failure there is, not an absence of evidence.
                 crash: /حدث خطأ/.test(document.body.innerText || ''),
                 lockedCircles: document.querySelectorAll('.fm-locked').length,
                 lockText: (document.querySelector('.fm-unitlock') || {}).textContent || '',
                 bar: Array.prototype.slice.call(document.querySelectorAll('.fm-levelbar button')).map(function (b) {
                     return { lv: (b.textContent || '').trim().slice(0, 2), locked: !!b.disabled };
                 }) };
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function q(sel) { return document.querySelector(sel); }
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function opacity(el) {
    var cs = window.getComputedStyle(el);
    var o = parseFloat(cs.opacity);
    var box = el.getBoundingClientRect();
    if (!box.height && !box.width) return 0;
    return isNaN(o) ? 1 : o;
  }
  // The app draws an overlay over the path rather than replacing it, so the
  // path is still in the page while a screen is open: the screen has to be
  // asked for first or every overlay reads as the home screen.
  function screenName() {
    if (q('.fm-celebrate')) return 'celebrate';
    if (q('.fm-lessontop')) return 'lesson';
    if (q('.fm-lesson')) return 'lesson';
    if (q('.fm-screen')) return 'screen';
    if (q('.fm-app')) return 'home';
    return 'unknown';
  }
  // What a learner sees: which screen, how many of its blocks are drawn, and the
  // first words of it, so a blank screen is named by what it is not showing.
  // What is actually on the screen: text-bearing elements with a box, whether
  // or not they animate. A screen whose blocks carry no [data-rev] used to
  // measure "0 of 0 drawn", which is a vacuous pass dressed as a measurement.
  // A unit whose grammar all moved away must read as a unit with no grammar. The heading over the
  // unit's step list used to say "قواعد الوحدة" whatever the unit held, so an emptied unit promised
  // grammar and then listed none. The heading now follows the unit, and this holds both directions
  // to it: a heading that promises grammar must have a grammar step under it, and one that does not
  // must have none. The fixed steps are the words button, the review, the dialogues and the exam,
  // so anything else in the group is a grammar point. The step list sits on the path screen under a
  // unit's last lesson, so this runs there and after every screen the walk opens.
  var FIXED_STEPS = ['كلمات الوحدة', 'مراجعة من', 'المحادثة', 'استماع', 'امتحان الوحدة'];
  function headingCheck(label) {
    try {
      var heads = all('.fm-stepgroup');
      for (var h = 0; h < heads.length; h++) {
        var text = (heads[h].textContent || '').trim();
        if (text.indexOf('قواعد') < 0 && text.indexOf('خطوات') < 0) continue;
        var box = heads[h].parentElement;
        var kids = box ? Array.prototype.slice.call(box.children) : [];
        var at = kids.indexOf(heads[h]);
        var grammarSteps = 0;
        for (var k = at + 1; k < kids.length; k++) {
          if (!kids[k].classList || !kids[k].classList.contains('fm-step')) continue;
          var t = (kids[k].textContent || '').replace(/\s+/g, ' ').trim();
          var fixed = FIXED_STEPS.some(function (f) { return t.indexOf(f) >= 0; });
          if (!fixed) grammarSteps++;
        }
        out.headed = (out.headed || 0) + 1;
        if (text.indexOf('قواعد') >= 0 && grammarSteps === 0) {
          out.fails.push(label + ': the heading promises grammar ("' + text + '") and the unit lists none');
        }
        if (text.indexOf('خطوات') >= 0 && grammarSteps > 0) {
          out.fails.push(label + ': the heading says "' + text + '" and the unit lists ' + grammarSteps + ' grammar step(s)');
        }
      }
    } catch (err) {
      out.fails.push(label + ': the heading check itself threw - ' + err);
    }
  }
  function content() {
    var els = all('button, p, h1, h2, h3, .fm-bigcard, .fm-card, .fm-prompt, .fm-answers');
    var shown = els.filter(function (e) {
      var b = e.getBoundingClientRect();
      if (!b.height || !b.width) return false;
      var cs = window.getComputedStyle(e);
      if (cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
      return (e.innerText || e.textContent || '').replace(/\s+/g, '').length > 0;
    });
    return shown.length;
  }
  function look() {
    var revs = all('[data-rev]');
    var drawn = revs.filter(function (e) {
      return e.classList.contains('fm-in') && opacity(e) > 0.5;
    });
    return {
      screen: screenName(),
      content: content(),
      revs: revs.length,
      drawn: drawn.length,
      text: (document.body.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 70),
      // The whole visible screen, for the one question a screen name cannot answer: did this row
      // land anywhere, or on the screen the row before it already showed?
      sig: (document.body.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 400),
    };
  }
  function where() {
    var b = q('.fm-screenh') || q('.fm-h3') || q('.fm-lessontop') || q('.fm-screen');
    return b ? (b.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 40) : '';
  }
  async function waitHome() {
    await wait(50);
    gateRecord();
    var t = 0;
    while (t < 80 && !q('.fm-node') && !q('.fm-lessontop')) { await wait(25); t++; }
    await wait(250);
    return look();
  }
  async function homeAgain(label, before, how, step) {
    var back = q('.fm-x');
    if (how === 'history') {
      history.back();
    } else if (back) {
      back.click();
    } else {
      out.fails.push(label + ': opened ' + step.inside.screen + ' with no back control');
      return false;
    }
    await wait(800);
    var after = await waitHome();
    step.after = after;
    if (after.screen !== 'home') {
      out.fails.push(label + ' (' + how + '): back did not return to the path, it landed on ' + after.screen);
      history.back();
      await wait(800);
      await waitHome();
      return false;
    }
    if (after.drawn === 0 && after.content === 0) {
      out.fails.push(label + ' (' + how + '): the path came back blank - ' + after.text);
      return false;
    }
    if (before && after.drawn < before.drawn) {
      out.fails.push(label + ' (' + how + '): the path came back with ' + after.drawn + ' of ' +
                     after.revs + ' blocks drawn and had ' + before.drawn + ' before');
      return false;
    }
    return true;
  }

  async function lessonWalk() {
    var home = await waitHome();
    out.steps.push({ at: 'home', state: home });
    // The plain walk never recorded what it saw, and the report asserts that the path drew an entry:
    // so this walk failed that assertion on every level while drawing 39 blocks. An assertion reading a
    // field its own path does not fill is not a check, it is a permanent failure that trains a reader
    // to ignore the line. Recorded here, and it still fails when the path really offers nothing.
    var circles = all('.fm-circle');
    out.entries = circles.map(function (b, i) {
      return 'lesson ' + ((b.getAttribute('aria-label') || '').slice(0, 40) || ('#' + i));
    });
    var start = all('.fm-circle').filter(function (b) { return !b.disabled; })[0];
    if (!start) { out.fails.push('the path offered no lesson to open'); return; }
    out.opened = (start.getAttribute('aria-label') || '').slice(0, 80);
    start.click();
    var t = 0;
    while (t < 200 && !q('.fm-lessontop')) { await wait(25); t++; }
    await wait(150);
    var opt = q('.fm-opts button');
    if (opt) { opt.click(); await wait(400); }
    out.steps.push({ at: 'lesson', state: look() });
    var step = { inside: look() };
    await homeAgain('lesson', home, 'x', step);
    out.steps.push({ at: 'back', state: step.after || {} });

    var again = all('.fm-circle').filter(function (b) { return !b.disabled; })[0];
    if (again) {
      again.click();
      t = 0;
      while (t < 200 && !q('.fm-lessontop')) { await wait(25); t++; }
      await wait(150);
      var step2 = { inside: look() };
      await homeAgain('lesson', home, 'history', step2);
      out.steps.push({ at: 'back-history', state: step2.after || {} });
    }
  }

  // Every entry on the path and every tool on the home screen, opened and closed
  // twice: once with the app's X, once with the phone's back.
  // The unit list's own order, asserted where the learner sees it: the exam is the
  // last row of its unit, a row that is done is never shut, and no row is open after
  // a shut one. This is the check that would have caught the list sitting locked
  // under a finished row - the fault he reported on 27 December.
  function rowOrderCheck(label) {
    var lists = all('.fm-unitsteps');
    for (var li = 0; li < lists.length; li++) {
      var rows = Array.prototype.slice.call(lists[li].children).filter(function (e) {
        return e.classList && e.classList.contains('fm-step');
      });
      var shutSeen = false;
      for (var ri = 0; ri < rows.length; ri++) {
        var r = rows[ri];
        var done = r.classList.contains('fm-step-done');
        var shut = !!r.disabled;
        var name = (r.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 24);
        if (done && shut) out.fails.push(label + ': a done row is shut - ' + name);
        if (r.classList.contains('fm-step-exam') && ri !== rows.length - 1) {
          out.fails.push(label + ': the unit exam is not the last row - ' + name);
        }
        if (shut && !done) shutSeen = true;
        else if (!shut && !done && shutSeen) {
          out.fails.push(label + ': a row is open after a shut one - ' + name);
        }
      }
    }
    out.roworder = (out.roworder || 0) + lists.length;
  }

  async function depthWalk() {
    var home = await waitHome();
    out.steps.push({ at: 'home', state: home });
    headingCheck('path');
    rowOrderCheck('path');
    var tools = all('.fm-tool').length;
    var unitSteps = all('.fm-step').length;
    var entries = [];
    for (var i = 0; i < tools; i++) {
      var el = all('.fm-tool')[i];
      entries.push({ kind: 'tool', idx: i, label: 'tool ' + (el.innerText || '').replace(/\\s+/g, ' ').trim() });
    }
    for (var j = 0; j < unitSteps; j++) {
      var st = all('.fm-step')[j];
      entries.push({ kind: 'step', idx: j, label: 'step ' + (st.innerText || '').replace(/\\s+/g, ' ').trim() });
    }
    out.entries = entries.map(function (e) { return e.label; });

    var lastSig = '';
    for (var k = 0; k < entries.length; k++) {
      var e = entries[k];
      var before = look();
      if (before.screen !== 'home') {
        out.fails.push(e.label + ': the walk was not on the path when it started this entry');
        break;
      }
      var target = (e.kind === 'tool' ? all('.fm-tool') : all('.fm-step'))[e.idx];
      if (!target) { out.fails.push(e.label + ': the entry disappeared from the path'); continue; }
      // A locked step is not a defect: it is closed until the unit's lessons are
      // done, and the walk counts it as not walked instead of calling it broken.
      if (target.disabled) { out.locked = (out.locked || 0) + 1; continue; }
      target.click();
      await wait(800);
      var inside = look();
      if (inside.screen === 'home') {
        out.fails.push(e.label + ': tapping it opened nothing');
        continue;
      }
      // A row that lands on the screen the previous row landed on did nothing, and the walk
      // counted it as walked because it only asked whether the screen was non-empty. Two rows
      // can share a screen name honestly - every listen opens the same kind of screen - so the
      // comparison is the whole visible text, and it is only made against the row just walked.
      if (lastSig && inside.sig === lastSig) {
        out.fails.push(e.label + ': landed on the same screen as the entry before it (' + inside.screen + ') - it did nothing');
      }
      lastSig = inside.sig;
      // A failing step has to carry the screen it actually landed on, not only a
      // description of it: "nothing on it" cost a morning of guessing at a cause
      // that was not there. The DOM is kept for the first failure only.
      if (!out.blank && (inside.screen === 'unknown' || inside.content === 0)) {
        out.blank = { label: e.label, screen: inside.screen, revs: inside.revs,
                      html: ((document.getElementById('root') || document.body).innerHTML || '').slice(0, 1200) };
      }
      // A unit with no grammar point must read as a unit with no grammar, not as one where the
      // list failed to load. A2U4 is the case: its points moved to A1, so its group holds the words
      // button and nothing else. What that must never become is a heading with nothing under it.
      var heads = all('.fm-stepgroup');
      for (var h = 0; h < heads.length; h++) {
        var after = heads[h].parentElement ? heads[h].parentElement.children : [];
        var at = Array.prototype.indexOf.call(after, heads[h]);
        var steps = 0;
        for (var k = at + 1; k < after.length; k++) {
          if (after[k].classList && after[k].classList.contains('fm-step')) steps++;
        }
        if (steps === 0) {
          out.fails.push(e.label + ': the group "' + (heads[h].textContent || '').trim()
            + '" has no step under it - ' + where());
        }
      }
      headingCheck(e.label);
      var counterEl = q('.fm-count') || q('.fm-ask.fm-dim') || q('.fm-ask');
      var counter = counterEl ? (counterEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
      out.steps.push({ at: e.label + ' in', state: inside, where: where(), counter: counter });
      // A counter that reads 1 of 0 is a lesson that does not know how long it is.
      var zero = counter.match(/\/\s*([\u0660-\u0669]+|\d+)/);
      if (zero) {
        var n = zero[1].replace(/[\u0660-\u0669]/g, function (c) {
          return String(c.charCodeAt(0) - 0x0660);
        });
        if (Number(n) === 0) out.fails.push(e.label + ': the screen counted 1 of 0 - ' + where());
      }
      dump();
      if (inside.content === 0) {
        out.fails.push(e.label + ': opened ' + inside.screen + ' with nothing on it - ' + inside.text);
      } else if (inside.revs > 0 && inside.drawn === 0) {
        out.fails.push(e.label + ': opened ' + inside.screen + ' with every block invisible - ' + inside.text);
      }
      var step = { inside: inside };
      var okX = await homeAgain(e.label, before, 'x', step);
      if (okX) {
        var again = (e.kind === 'tool' ? all('.fm-tool') : all('.fm-step'))[e.idx];
        if (again) {
          again.click();
          await wait(800);
          var step2 = { inside: look() };
          await homeAgain(e.label, before, 'history', step2);
        }
      }
    }

    // Everything below this line is the deep chain: the picture shelf and the three
    // deep screens. It reports into deepfails, not fails, because it is being
    // demoted while it is broken (Ahmed's call, 28 December): it still runs on every
    // commit and its result is printed loudly, but it does not fail the commit. It
    // stays a release blocker - a demoted check must not become a deleted one.
    out.gatefails = out.fails;
    out.fails = out.deepfails;
    // One deep chain: the picture shelf, a topic, a word card, and back out.
    var shelf = all('.fm-tool').filter(function (b) {
      return (b.innerText || '').indexOf('بالصور') >= 0;
    })[0];
    if (shelf) {
      shelf.click();
      await wait(800);
      var card = q('.fm-topiccard');
      if (card) {
        card.click();
        await wait(600);
        var tile = q('.fm-tile');
        if (tile) {
          tile.click();
          await wait(500);
          var wordCard = q('.fm-wcback') || q('.fm-wcspk');
          var deep = { at: 'word card', state: look(), where: where() };
          out.steps.push(deep);
          if (q('.fm-wcback')) { q('.fm-wcback').click(); await wait(400); }
          var tiles = look();
          out.steps.push({ at: 'back to tiles', state: tiles });
          if (tiles.revs > 0 && tiles.drawn === 0) {
            out.fails.push('word card back: the tile grid came back blank - ' + tiles.text);
          }
        }
        var backTopic = q('.fm-x');
        if (backTopic) { backTopic.click(); await wait(600); }
        var list = look();
        out.steps.push({ at: 'back to shelf', state: list });
        if (list.revs > 0 && list.drawn === 0) {
          out.fails.push('topic back: the shelf came back blank - ' + list.text);
        }
      }
      // Out of the chain means out of it. The picture shelf nests one level deeper
      // than this chain assumed (the topic opens a card of its own), so one click
      // left the walk on a screen it thought was the path and reported a failure
      // that was its own counting. Close until nothing is left to close, capped,
      // and then ask whether the path is really there.
      for (var hops = 0; hops < 4 && q('.fm-x'); hops++) {
        q('.fm-x').click();
        await wait(600);
      }
      var home2 = look();
      out.steps.push({ at: 'back home', state: home2 });
      if (home2.screen !== 'home') out.fails.push('shelf: back did not return to the path');
      else if (home2.drawn === 0) out.fails.push('shelf: the path came back blank - ' + home2.text);
    }

    // The dictionary's own controls are an about panel and the rows themselves, so the depth here is
    // a row, not the first button. The progress screen is one report with no screen inside it; the
    // "in" step is its depth, and deepen records that there is nothing further to open.
    await deepen('dictionary', 'قاموس', '.fm-dictrow');
    await deepen('progress', 'تقدّمي', null, settingsCheck);
    // The deep screens run only in the seeded mode: the unit exam is reached through a
    // collapsed row and that route is not wired yet, so a default depth walk must not
    // carry a known-red step.
    if (SEEDED) await deepScreens();
    out.fails = out.gatefails;
  }

    // The dictionary and my progress are opened and backed out by the path walk above, which is not
    // depth. This takes each one a level further: the first control inside the screen is pressed, and
    // what it opens has to draw its own content and then come back to a screen that still does.
    // The three screens where a blank would hurt most, and the ones the ten tools never
    // reach: a lesson inside a unit, that unit's exam, and the level paper. A walk that
    // only opens the tools is green about the home screen; this is the part of the app
    // he actually goes into, and where he was bitten on 22 December. Each one is opened,
    // asked to draw its own content, and backed out to a path that still draws.
    async function deepScreens() {
      // Read here rather than closed over: this block is its own script.
      var ALLDONE = new URLSearchParams(location.search).get('seed') === 'done';
      out.deep = {};
      out.deepcounts = {
        screen: screenName(),
        circles: all('.fm-circle').length,
        circlesEnabled: all('.fm-circle').filter(function (b) { return !b.disabled; }).length,
        units: all('[data-unit]').length,
        pathswitch: all('.fm-pathswitch').length,
        steps: all('.fm-step').length,
      };
      async function openAndCheck(tag, el, isRight) {
        if (!el) { out.fails.push(tag + ': there was nothing on the path to open it with'); return; }
        var before = look();
        el.click();
        await wait(900);
        var inside = look();
        out.steps.push({ at: tag + ' in', state: inside, where: where() });
        out.deep[tag] = { screen: inside.screen, content: inside.content, drawn: inside.drawn };
        // Opening something is not the same as opening the thing that was asked for: a lesson
        // and a level paper both read as "a screen with blocks", and a click that lands on the
        // wrong one keeps the count looking right.
        if (isRight && !isRight(inside)) {
          out.fails.push(tag + ': opened the wrong screen - ' + inside.text);
        }
        if (inside.screen === 'home') { out.fails.push(tag + ': tapping it opened nothing'); return; }
        if (inside.content === 0) {
          out.fails.push(tag + ': opened ' + inside.screen + ' with nothing on it - ' + inside.text);
        } else if (inside.revs > 0 && inside.drawn === 0) {
          out.fails.push(tag + ': opened ' + inside.screen + ' with every block invisible - ' + inside.text);
        }
        var step = { inside: inside };
        await homeAgain(tag, before, 'x', step);
      }
      // A lesson: the circle on the path. With full progress every lesson is done, so the
      // first enabled circle is a real one and not a lock.
      function isLesson(i) { return i.screen === 'lesson'; }
      function isExam(i) { return i.screen === 'screen' && i.text.indexOf('امتحان المستوى') !== 0; }
      function isPaper(i) { return i.screen === 'screen' && i.text.indexOf('امتحان المستوى') === 0; }
      out.deepnote = [];
      if (ALLDONE) {
        out.deepnote.push('lesson: not this seed - full progress leaves no enabled circle; the full run walks it');
      } else {
        var circle = all('.fm-circle').filter(function (b) { return !b.disabled; })[0];
        await openAndCheck('lesson inside a unit', circle, isLesson);
      }
      // The unit exam lives inside a unit row, and with full progress the rows are closed.
      // The unit exam is only enabled where the unit's lessons are done, and a unit whose
      // lessons are all done is collapsed to one row - so the row has to be opened first.
      function unitExam() {
        return all('.fm-step-exam').filter(function (b) { return !b.disabled; })[0]
          || all('.fm-step').filter(function (b) {
               return (b.textContent || '').indexOf('امتحان الوحدة') >= 0 && !b.disabled;
             })[0];
      }
      // A finished unit draws one row; the row's button expands it back into its step list
      // (setOpenUnits), which is where its exam lives. So the route is the row, not a
      // scroll to it.
      // Not every unit has a unit exam at all - the step only renders when hasExam(unit) is
      // true - so the walk opens rows until one of them carries an exam step rather than
      // assuming the first finished unit has one.
      var exam = unitExam();
      if (!exam) {
        var rows = all('.fm-unitrow-btn').length;
        for (var ri = 0; ri < rows && !exam; ri++) {
          var row = all('.fm-unitrow-btn')[ri];
          if (!row) continue;
          row.click();
          await wait(700);
          exam = unitExam();
        }
        out.deepexam = { rows: rows, steps: all('.fm-step').length, found: !!exam,
                         list: all('.fm-step').map(function (b) { return (b.textContent || '').trim().slice(0, 14) + '|' + (b.disabled ? 'off' : 'on'); }) };
      }
      if (!exam && !ALLDONE) {
        out.deepnote.push('unit exam: not this seed - no enabled exam step on this level while its only exam is in the unit this seed keeps open; the done run walks it');
      } else {
        await openAndCheck('unit exam', exam, isExam);
      }
      // The level paper is a switch in the path's own head, not a tool.
      var paper = all('.fm-pathswitch').filter(function (b) {
        return (b.textContent || '').indexOf('امتحان المستوى') >= 0;
      })[0];
      await openAndCheck('level paper', paper, isPaper);
    }

    // Settings has no screen of its own: it is the about block at the foot of the progress screen,
    // under a heading that reads "الإعدادات". A learner who scrolls down for it must find the
    // heading and every line under it drawn, so this asks for them by name instead of trusting that
    // the report above them rendered. Missing heading and undrawn lines are two different faults:
    // the first means the block is gone, the second means it is there and invisible.
    function settingsCheck(label) {
      try {
        var head = all('.fm-about .fm-h3').filter(function (h) {
          return (h.textContent || '').indexOf('الإعدادات') >= 0;
        })[0];
        if (!head) { out.fails.push(label + ': the progress screen carries no settings block'); return; }
        var lines = all('.fm-about p');
        var shown = lines.filter(function (p) {
          var b = p.getBoundingClientRect();
          if (!b.height || !b.width) return false;
          var cs = window.getComputedStyle(p);
          if (cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
          return (p.textContent || '').replace(/\\s+/g, '').length > 0;
        });
        out.settings = (out.settings || 0) + 1;
        out.settingslines = Math.max(out.settingslines || 0, shown.length);
        if (lines.length < 3) {
          out.fails.push(label + ': settings holds ' + lines.length + ' line(s), and it has three');
        } else if (shown.length < lines.length) {
          out.fails.push(label + ': settings drew ' + shown.length + ' of ' + lines.length + ' lines');
        }
      } catch (err) {
        out.fails.push(label + ': the settings check itself threw - ' + err);
      }
    }

    async function deepen(label, match, innerSel, after) {
      var tool = all('.fm-tool').filter(function (b) {
        return (b.innerText || '').indexOf(match) >= 0;
      })[0];
      if (!tool) return;
      tool.click();
      await wait(800);
      var inside = look();
      out.steps.push({ at: label + ' in', state: inside, where: where() });
      if (inside.content === 0) out.fails.push(label + ': opened with nothing on it - ' + inside.text);
      if (after) after(label);
      if (innerSel === '.fm-dictrow') {
        // The dictionary lists nothing until something is typed, so depth here means a real lookup:
        // type a word the bank certainly holds, wait for the rows, then open one.
        var inp = q('input');
        if (inp) {
          var setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
          setter.call(inp, 'work');
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          await wait(900);
        }
      }
      var inner = all(innerSel || 'button, [role="button"], .fm-card, .fm-bigcard').filter(function (e) {
        if (e.closest('.fm-x') || e.classList.contains('fm-x')) return false;
        var b = e.getBoundingClientRect();
        return b.height > 0 && b.width > 0;
      })[0];
      if (inner) {
        inner.click();
        await wait(700);
        var deeper = look();
        out.steps.push({ at: label + ' deeper', state: deeper, where: where() });
        if (deeper.content === 0) {
          out.fails.push(label + ': the first control inside opened a screen with nothing on it - ' + deeper.text);
        }
        var x = q('.fm-x');
        if (x) { x.click(); await wait(600); }
        var backIn = look();
        out.steps.push({ at: label + ' back', state: backIn });
        if (backIn.content === 0) {
          out.fails.push(label + ': coming back from inside left the screen empty - ' + backIn.text);
        }
      } else {
        out.steps.push({ at: label + ' no inner navigation', state: inside });
      }
      var out2 = q('.fm-x');
      if (out2) { out2.click(); await wait(700); }
      var home3 = look();
      out.steps.push({ at: label + ' home', state: home3 });
      if (home3.screen !== 'home') out.fails.push(label + ': back did not return to the path, it landed on ' + home3.screen);
      else if (home3.drawn === 0 && home3.content === 0) out.fails.push(label + ': the path came back blank - ' + home3.text);
    }

  function dump() {
    var pre = document.getElementById('nav');
    if (!pre) { pre = document.createElement('pre'); pre.id = 'nav'; document.body.appendChild(pre); }
    pre.textContent = JSON.stringify(out);
  }

  async function run() {
    try {
      if (DEPTH) await depthWalk(); else await lessonWalk();
    } catch (e) {
      out.fails.push('the walk threw: ' + (e && e.message ? e.message : String(e)));
    }
    dump();
    document.title = 'NAV_DONE';
  }
  window.addEventListener('load', function () { setTimeout(run, 60); });
})();
</script>
"""


def tree_bytes(root):
    """What the walk is about to copy: the repo without the parts it excludes."""
    total = 0
    for base, dirs, files in os.walk(root):
        dirs[:] = [d for d in dirs if d not in ('node_modules', 'dist', '.git')]
        for f in files:
            try:
                total += os.path.getsize(os.path.join(base, f))
            except OSError:
                pass
    return total


def clean():
    """Leave no copy behind.

    The walk copies the repo into /tmp and builds there. That copy is the size of
    the repo - gigabytes, because the audio and the cards live in src/assets - and
    it used to stay behind after the walk passed, so a second walk started on a
    disk already full and the machine went over its cap during the one command
    that runs before every push. A push that fails because the machine ran out of
    room is a bad way to lose a morning.
    """
    if os.path.exists(WORK):
        shutil.rmtree(WORK, ignore_errors=True)


def build():
    clean()
    need = tree_bytes(ROOT)
    free = shutil.disk_usage(os.path.dirname(WORK)).free
    if free < need + (512 << 20):
        sys.exit('walk: not enough room in %s for the copy: %d MB free, %d MB needed'
                 % (os.path.dirname(WORK), free >> 20, (need >> 20) + 512))
    os.makedirs(WORK)
    subprocess.run(['rsync', '-a', '--exclude', 'node_modules', '--exclude', 'dist', '--exclude', '.git',
                    ROOT + '/', WORK + '/'], check=True)
    os.symlink(os.path.join(ROOT, 'node_modules'), os.path.join(WORK, 'node_modules'))
    open(os.path.join(WORK, 'src', 'main.tsx'), 'w', encoding='utf-8').write(HARNESS)
    idx = os.path.join(WORK, 'index.html')
    html = open(idx, encoding='utf-8').read()
    # The reveal is a CSS transition, and a headless browser on virtual time
    # freezes transitions at their start: every block reads as opacity 0 and a
    # healthy screen looks exactly like the blank one this check hunts. Turning
    # the transition off leaves the end state the learner ends up seeing.
    #
    # The same trap sits in style.css on .fm-body's own children, which carry
    # `animation: fmrise .3s ... backwards` with 45/90/135ms delays. `fmrise` runs
    # from `opacity: 0; transform: translateY(10px)`, and `backwards` holds the
    # element at that start state during its delay, so under virtual time a fresh
    # element both reads as invisible AND sits ten pixels low.
    #
    # Both halves bit measurements on 29 December. The exam's verdict card read
    # opacity 0 on all thirteen items, including the ones a reader had just read
    # as fine. And a newly mounted advance button measured 10px lower than it
    # settles - which looked exactly like the layout shifting under the learner's
    # thumb, and was not. The override below only names [data-rev], so it fixes
    # neither for anything else.
    #
    # The only safe number is one taken with the animation off: add
    # `.fm-body > *, .fm-screen > * { animation: none !important; transition: none
    # !important }` to the probe before measuring geometry, and never conclude
    # from a blank or shifted element that the screen is empty or moving.
    css = '<style>[data-rev],[data-rev].fm-in,.fm-node[data-rev],.fm-node[data-rev].fm-in' \
          '{transition:none!important;animation:none!important}</style>'
    open(idx, 'w', encoding='utf-8').write(html.replace('</head>', css + AUDIT + '</head>'))
    b = subprocess.run(['npm', 'run', 'build'], cwd=WORK, capture_output=True, text=True)
    if b.returncode != 0:
        print(b.stdout[-2000:])
        print(b.stderr[-2000:])
        sys.exit('build failed')


def run(level, depth, seeded=False, seedmode=None):
    mode = seedmode or ('full' if seeded else '')
    query = '?level=%s' % level + ('&depth=1' if depth else '') + ('&seed=' + mode if mode else '')
    srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=os.path.join(WORK, 'dist'),
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    try:
        budget = 600000 if depth else 180000
        r = subprocess.run([
            'google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
            '--window-size=430,900', '--virtual-time-budget=%d' % budget, '--dump-dom',
            'http://localhost:%d/%s' % (PORT, query),
        ], capture_output=True, text=True, timeout=300)
        dom = r.stdout
    finally:
        srv.terminate()
    m = re.search(r'<pre id="nav">(.*?)</pre>', dom, re.S)
    if not m:
        print(dom[:1200])
        sys.exit('%s: the walk did not finish' % level)
    raw = (m.group(1).replace('&quot;', '"').replace('&amp;', '&')
           .replace('&lt;', '<').replace('&gt;', '>'))
    return json.loads(raw)


def main():
    args = [a for a in sys.argv[1:]]
    depth = '--depth' in args
    args = [a for a in args if a != '--depth']
    no_build = '--no-build' in args
    args = [a for a in args if a != '--no-build']
    # The build and each seed are separate steps so that every one of them fits
    # inside one shell call and can be recorded against the tree, the way the
    # content ranges already are. Built once, walked twice: the second seed used
    # to rebuild a copy of the repo it already had.
    build_only = '--build-only' in args
    args = [a for a in args if a != '--build-only']
    seeded = '--seeded' in args
    args = [a for a in args if a != '--seeded']
    seedmode = None
    for m in ('unit1', 'paper', 'done'):
        if '--' + m in args:
            seedmode = m
            args = [a for a in args if a != '--' + m]
    levels = [a.upper() for a in args] or LEVELS
    for lv in levels:
        if lv not in LEVELS:
            sys.exit('unknown level %r; one of %s' % (lv, ', '.join(LEVELS)))
    if build_only:
        build()
        return
    if not no_build:
        build()
    fails = []
    deepfails = []
    for lv in levels:
        got = run(lv, depth, seeded, seedmode)
        fails.extend('%s: %s' % (lv, f) for f in got.get('fails', []))
        # The deep chain is reported, never waived silently: it runs on every commit,
        # its problems are printed under their own heading, and it stays a release
        # blocker even though it no longer decides this commit.
        deepfails.extend('%s: %s' % (lv, f) for f in got.get('deepfails', []))
        # A screen that drew nothing is a failure, not a seed that found nothing to do. The walk
        # reported PASS on a crashed app because every count it printed was zero and zero was
        # never checked against what the level actually holds.
        pth0 = got.get('path') or {}
        if pth0.get('crash'):
            fails.append('%s: the app drew its error screen (حدث خطأ) - the path never rendered' % lv)
        if not got.get('entries'):
            fails.append('%s: the path drew no entry at all - an empty screen is not a pass' % lv)
        if depth and not pth0.get('units'):
            fails.append('%s: no unit on the path' % lv)
        if depth and not (pth0.get('bar') or []):
            fails.append('%s: the level bar drew no level' % lv)
        if depth:
            ins = [s for s in got.get('steps', [])
                   if s.get('at', '').endswith(' in') or 'deeper' in s.get('at', '')]
            locked = got.get('locked', 0)
            print('%s [%s]: %d entries, %d opened and walked, %d locked and not walked, %d failures, %d unit heading(s) checked, '
                  '%d settings block(s) checked with %d line(s) drawn'
                  % (lv, 'seeded: full progress' if seeded else 'real learner: day one',
                     len(got.get('entries', [])), len(ins), locked, len(got.get('fails', [])),
                     got.get('headed', 0), got.get('settings', 0), got.get('settingslines', 0)))
            if got.get('deepfails'):
                print('   DEEP CHAIN (not gating, release blocker): %d problem(s)' % len(got['deepfails']))
            pth = got.get('path') or {}
            if pth:
                print('   gate: %d units on the path, %d circles locked, bar %s'
                      % (pth.get('units', 0), pth.get('lockedCircles', 0),
                         ' '.join('%s%s' % (b['lv'], '(locked)' if b['locked'] else '') for b in pth.get('bar', []))))
            deep = got.get('deep') or {}
            for name in ('lesson inside a unit', 'unit exam', 'level paper'):
                d = deep.get(name)
                print('   %-24s %s' % (name, 'opened %s, %d blocks of content' % (d['screen'], d['content'])
                                       if d else 'NOT OPENED'))
            # A screen a seed cannot reach is said out loud with its reason, never left as a bare
            # NOT OPENED next to a PASS: that is how the deep screens went uncovered for a week.
            for note in (got.get('deepnote') or []):
                print('   not this seed: %s' % note)
            for s in ins:
                st = s['state']
                print('   %-28s %-9s %3d of %3d blocks drawn  %s'
                      % (s['at'][:28], st['screen'], st['drawn'], st['revs'], s.get('where', '')[:28]))
        else:
            steps = {s['at']: s['state'] for s in got.get('steps', [])}
            home = steps.get('home', {})
            back = steps.get('back', {})
            hist = steps.get('back-history', {})
            print('%s: path %d blocks, %d drawn before; after the X: %d drawn; after the phone back: %s'
                  % (lv, home.get('revs', 0), home.get('drawn', 0), back.get('drawn', 0),
                     hist.get('drawn', 'not walked')))
            if not hist:
                fails.append('%s: the phone back was never walked' % lv)
            elif hist.get('drawn', 0) == 0:
                fails.append('%s: after the phone back the screen drew nothing - %s'
                             % (lv, hist.get('text', '')[:70]))
    clean()
    if deepfails:
        print('\nDEEP CHAIN (not gating, release blocker): %d problem(s)' % len(deepfails))
        for f in deepfails:
            print('  deep: ' + f)
    if fails:
        print('\nFAIL: %d' % len(fails))
        for f in fails:
            print('  ' + f)
        sys.exit(1)
    print('\nPASS: every step walked landed on a screen that draws its own content. Mode: %s.'
          % ('seeded: full progress' if seeded else 'real learner: day one'))


if __name__ == '__main__':
    main()
