// Every listening and exam listen item whose stem names a participant, checked against
// the speakers the dialogue actually has.
//
// Four B2 units in a row had an item naming someone the clip does not contain: B2U18 item
// 11 reversed Samir and Nour, B2U27's exam named «the man» over two women, B2U28's review
// asked about a person the clip does not have, and B2U29's item 13 asked what «the man»
// tells «the woman» over a clip whose speakers are مريم and هناء, both women. The old scan
// (item_speaker_scan.cjs) only understood «the man» / «the woman»; this one also reads role
// nouns and names, and it does not decide - it lists who the item names and who the clip
// has, so the judgement is made against the transcript rather than by a regex.
//
//   node scripts/participant_scan.cjs            # JSON
//   node scripts/participant_scan.cjs --quiet    # counts only
const fs = require('fs');
const path = require('path');

const ROLE_WORDS = {
  manager: ['مدير', 'مديرة', 'مسؤول', 'مسؤولة'], customer: ['عميل', 'زبون', 'زبونة'],
  editor: ['محرّر', 'محررة', 'التحرير'], chair: ['رئيس', 'رئيسة', 'مدير', 'مديرة'], inspector: ['مفتش', 'مفتشة'],
  neighbour: ['جار', 'جارة'], director: ['مخرج', 'مدير'], guest: ['ضيف', 'ضيفة'],
  reviewer: ['مراجع', 'مراجعة'], agent: ['وكيل', 'مندوب', 'وسيط', 'وسيطة'], instructor: ['مدرّب', 'معلّم', 'أستاذ'],
  clerk: ['موظف', 'موظفة', 'كاتب', 'كاتبة'], minister: ['وزير', 'وزيرة'], adviser: ['مستشار', 'مستشارة'],
  teacher: ['معلّم', 'معلّمة', 'أستاذ', 'أستاذة', 'مدرّس', 'مدرّسة'], student: ['طالب', 'طالبة', 'متعلّم', 'متعلّمة', 'تلميذ', 'تلميذة'],
  shopkeeper: ['بائع', 'صاحب'], doctor: ['طبيب', 'طبيبة'], clinician: ['طبيب', 'طبيبة', 'معالج', 'معالجة'],
  nurse: ['ممرض', 'ممرضة'], patient: ['مريض', 'مريضة'],
  secretary: ['سكرتير', 'سكرتيرة'], driver: ['سائق'], waiter: ['نادل'], guide: ['مرشد'],
  interviewer: ['محاوِر', 'صحفي'], presenter: ['مقدّم'], host: ['مضيف'],
};

function loadListening() {
  const s = fs.readFileSync('src/listening.ts', 'utf8');
  const st = s.indexOf('export const LISTEN_QUESTIONS');
  const eq = s.indexOf('= {', st);
  let d = 0, e = -1;
  for (let i = eq + 2; i < s.length; i++) {
    if (s[i] === '{') d++;
    else if (s[i] === '}') { d--; if (!d) { e = i + 1; break; } }
  }
  const LQ = eval('(' + s.slice(eq + 2, e) + ')');
  const out = [];
  for (const [did, list] of Object.entries(LQ)) list.forEach((it, i) => out.push({ did, n: i + 1, it, where: 'listening' }));
  return out;
}

function loadExams() {
  const out = [];
  for (const f of fs.readdirSync('src/data')) {
    if (!f.endsWith('exam.ts')) continue;
    const t = fs.readFileSync(path.join('src/data', f), 'utf8');
    const m = t.match(/=\s*(\[[\s\S]*\])\s*;?\s*$/);
    if (!m) continue;
    let a; try { a = JSON.parse(m[1]); } catch (e) { continue; }
    a.forEach((it, i) => { if (it && it.kind === 'listen') out.push({ did: null, n: i + 1, it, where: f }); });
  }
  return out;
}

// dialogue -> { A: 'مريم', B: 'هناء' } from the role map the app shows.
function loadRoles() {
  const s = fs.readFileSync('src/listening.ts', 'utf8');
  const out = {};
  for (const m of s.matchAll(/(D\d+): \{([^}]*)\}/g)) {
    const row = {};
    for (const kv of m[2].matchAll(/([a-z]): '([^']*)'/g)) row[kv[1].toUpperCase()] = kv[2];
    if (Object.keys(row).length) out[m[1]] = row;
  }
  return out;
}

const lines = {};
// The scene line is on screen with the clip, and it names who is who: D215's label is رانيا
// and فادي while the scene says مدير, so the director is established without being labelled.
const scenes = {};
for (const f of fs.readdirSync('src/data')) {
  if (!f.endsWith('dialogues.ts')) continue;
  const t = fs.readFileSync(path.join('src/data', f), 'utf8');
  const m = t.match(/=\s*(\[[\s\S]*\])\s*;?\s*$/);
  if (!m) continue;
  let a; try { a = JSON.parse(m[1]); } catch (e) { continue; }
  for (const d of a) if (d && d.id && d.lines) { lines[d.id] = d.lines; if (d.scene_ar) scenes[d.id] = d.scene_ar; }
}
try {
  const c = fs.readFileSync('src/data/core.ts', 'utf8');
  const j = c.slice(c.indexOf('{'));
  const core = JSON.parse(j.slice(0, j.lastIndexOf('}') + 1));
  for (const d of (core.dialogues || [])) if (d && d.id && d.lines) { lines[d.id] = d.lines; if (d.scene_ar) scenes[d.id] = d.scene_ar; }
} catch (e) {}

const cast = {};
for (const row of fs.readFileSync('docs/b2/voice-cast.tsv', 'utf8').split('\n')) {
  if (!row || row.startsWith('#') || row.startsWith('Dialogue')) continue;
  const [d, who, voice] = row.split('\t');
  if (!d || !who || !voice) continue;
  cast[d] = cast[d] || {};
  // bm_/bf_ are the British voices, and reading only am_/af_ left كريم and رامي with no
  // gender at all, so two items that name a man passed unexamined.
  cast[d][who] = /^(am_|bm_)/.test(voice) ? 'm' : /^(af_|bf_)/.test(voice) ? 'f' : '?';
}

// Arabic labels are written with and without the shadda and the short vowels
// (معلمة / معلّمة, محرر / محرّر), so a role match strips them first.
const bare = (x) => String(x || '').replace(/[\u064B-\u0652\u0670]/g, '');

const norm = (x) => x.toLowerCase().replace(/[’']/g, "'").replace(/[.,;:!?"«»]/g, '').replace(/\s+/g, ' ').trim();
const roles = loadRoles();
const allNames = new Set();
for (const row of Object.values(roles)) for (const v of Object.values(row)) if (v && v.split(' ').length === 1) allNames.add(v);

// Who says the line the reveal quotes.
function saysWho(did, why) {
  const quotes = [...String(why || '').matchAll(/"([^"]{6,})"/g)].map((m) => m[1]);
  const out = new Set();
  for (const q of quotes) {
    const nq = norm(q);
    for (const l of (lines[did] || [])) {
      if (norm(l.en || '').includes(nq)) out.add(l.who);
    }
  }
  return [...out];
}


function resolveDialogue(rec) {
  if (rec.did) return rec.did;
  const quotes = [...String(rec.it.why || '').matchAll(/"([^"]{10,})"/g)].map((x) => x[1]);
  for (const [d, ls] of Object.entries(lines)) {
    for (const q of quotes) {
      const nq = norm(q);
      if ((ls || []).some((l) => norm(l.en || '').includes(nq))) return d;
    }
  }
  return null;
}

// Rows read by hand and found correct, with the reason, so a judgement is never a silent pass.
const cleared = new Set();
try {
  for (const row of require('fs').readFileSync('docs/participant-cleared.tsv', 'utf8').split('\n')) {
    if (!row.trim() || row.startsWith('#')) continue;
    const c = row.split('\t');
    if (c.length >= 2) cleared.add(c[0].trim() + ':' + c[1].trim());
  }
} catch (e) { /* no cleared list yet */ }

const items = loadListening().concat(loadExams());
const flagged = [];
let withParticipant = 0;
for (const rec of items) {
  // The options are read as well as the stem. B2U32's exam item 11 asked «what did the woman
  // actually tell the group?» over a clip with two women - the stem was fine - and every
  // option said «the man». The scan read the stem only and passed it.
  const stem = rec.it.q || rec.it.prompt || '';
  const optText = (rec.it.options || []).map((o) => String(o || '')).join(' | ');
  const named = [];
  const g = stem.match(/\bthe (man|woman)\b/i);
  if (g) named.push({ kind: 'gender', word: g[0], gender: g[1].toLowerCase() === 'man' ? 'm' : 'f' });
  // A role or name counts only when the stem makes it the person who speaks: «what does
  // the editor say», «why does the manager want». Otherwise «the letter from the funeral
  // director» reads as a participant and floods the list with people who are being talked
  // about rather than talking.
  const FRAME = /\b(does|do|did|is|are|was|were|will|would|can|could|should|says|said|tells|told|asks|asked|wants|wanted|thinks|thought|means|meant|insists|agrees|refuses)\b/i;
  const frames = (w) => {
    const i = stem.toLowerCase().indexOf(w.toLowerCase());
    if (i < 0) return false;
    // «the letter from the funeral director», «agree for the guest»: talked about, not
    // talking. A participant is the person the stem's question is addressed to.
    const before = stem.slice(Math.max(0, i - 14), i).toLowerCase();
    if (/\b(from|about|of|for|to|with|by|on|at|in)\s+the\s+$/.test(before)) return false;
    const around = stem.slice(Math.max(0, i - 60), Math.min(stem.length, i + w.length + 40));
    return FRAME.test(around);
  };
  for (const [word, ar] of Object.entries(ROLE_WORDS)) {
    if (new RegExp('\\b' + word + 's?\\b', 'i').test(stem) && frames(word)) named.push({ kind: 'role', word, ar });
  }
  for (const [word, ar] of Object.entries(ROLE_WORDS)) {
    if (new RegExp('\\b' + word + 's?\\b', 'i').test(optText)) named.push({ kind: 'role', word, ar, from: 'option' });
  }
  {
    const gm = optText.match(/\bthe (man|woman)\b/i);
    if (gm) named.push({ kind: 'gender', word: gm[0], gender: gm[1].toLowerCase() === 'man' ? 'm' : 'f', from: 'option' });
  }
  for (const nm of allNames) {
    if (new RegExp('(^|[^\\p{L}])' + nm + '([^\\p{L}]|$)', 'u').test(stem) && frames(nm)) named.push({ kind: 'name', word: nm });
  }
  if (!named.length) continue;
  withParticipant += 1;
  const did = resolveDialogue(rec);
  const row = roles[did] || {};
  const speakers = Object.entries(row).map(([who, label]) => ({ who, label, gender: (cast[did] || {})[who] || '?' }));
  // «أنت» is the learner. In A1 and A2 he plays a part the label does not name - the
  // customer, the caller, the patient - so a stem naming that part is naming him, and the
  // learner's own voice is one man.
  const learner = speakers.some((s) => s.label === 'أنت');
  // Which of the named participants is actually in the clip?
  const missing = [];
  // An option that names somebody the clip does not have is a distractor, and distractors are
  // allowed: "The theatre that hosted it" is a wrong answer, not a fault. What is not allowed is
  // every option naming the same person the clip never mentions - that was B2U32 item 11, where
  // the stem was fine and all four options said "the man" over a clip with two women. So an
  // option-sourced name counts only when every option carries it.
  const optNames = named.filter((n) => n.from === 'option');
  const optAll = optNames.length > 0 && (rec.it.options || []).every((o) => {
    const t = String(o || '');
    return optNames.some((n) => new RegExp('\\b' + n.word + 's?\\b', 'i').test(t));
  });
  for (const n of named) {
    if (n.from === 'option' && !optAll) continue;
    if (n.kind === 'name') {
      if (!speakers.some((s) => s.label === n.word)) missing.push(n.word);
    } else if (n.kind === 'role') {
      if (learner) continue;
      const scene = bare(scenes[did] || '');
      // The clip itself may name the role without labelling it: D216's chair is "the chair's
      // admission" at line 12, D115's driver is "the van driver" at line 1, and D107's nurse
      // says "A nurse" at line 8. A stem that names a person the clip mentions is sound.
      const said = ((lines[did] || []).map((l) => String(l.en || '')).join(' ')).toLowerCase();
      if (new RegExp('\\b' + n.word.toLowerCase() + 's?\\b').test(said)) continue;
      if (!speakers.some((s) => (n.ar || []).some((a) => bare(s.label).includes(bare(a)))) &&
          !(n.ar || []).some((a) => a && scene.includes(bare(a)))) missing.push(n.word);
    } else {
      // The question is not whether a man is in the clip - it is whether the person the
      // stem names is the one whose line the key rests on. B2U34 item 11 asked what «the
      // man» calls the form over D195, where رامي is a man and does speak: the keyed line
      // is هناء's, so «the man» named the wrong person and the old test passed it.
      // Only a stem that puts the words in that person's mouth can be checked against the
      // speaker of the keyed line. «what does the woman say» must rest on her line; «why does
      // the woman accept the meeting» rests on whichever line gives the reason, and «what
      // does the director ask the woman to do» rests on the director's line, not hers.
      // An option's «the man» is a distractor and never decides who the question is about.
      if (n.from === 'option') continue;
      // The person the key line must belong to is the subject of the question - the one named
      // right after «does» - not every person the stem mentions. «what does the director ask
      // the woman to do» rests on his line, and «why does the woman write the man's street»
      // rests on his reason; neither makes the woman the speaker.
      const subj = stem.match(/\b(?:does|do|did)\s+(the\s+(?:man|woman|[a-z]+))\b/i);
      const at = stem.indexOf(n.word);
      const SPEECH = /\b(say|says|said|tell|tells|told|ask|asks|asked|mention|mentions|described?|explain|explains|claims?|insists?|agrees?|refuses?|warns?|call|calls|called|name|names|named|mean|means|meant)\b/i;
      if (!subj || subj[1].toLowerCase().replace(/\s+/g, ' ') !== n.word.toLowerCase().replace(/\s+/g, ' ')) continue;
      if (at < 0 || !SPEECH.test(stem.slice(at + n.word.length, at + n.word.length + 40))) continue;
      const quoted = saysWho(did, rec.it.why || '');
      const sexes = quoted.length
        ? quoted.map((w) => (row[w] === 'أنت' ? 'm' : ((cast[did] || {})[w] || '?')))
        : speakers.map((s) => (s.label === 'أنت' ? 'm' : s.gender));
      if (!sexes.includes(n.gender)) missing.push(n.word + (quoted.length ? ' (key line spoken by ' + quoted.join(',') + ')' : ''));
    }
  }
  if (missing.length && !cleared.has(did + ':' + rec.n)) flagged.push({ did, where: rec.where, n: rec.n, stem, named: named.map((x) => x.word), missing, speakers });
}
const out = { items: items.length, participantStems: withParticipant, flagged: flagged.length, rows: flagged };
if (process.argv.includes('--quiet')) {
  console.log(JSON.stringify({ items: out.items, participantStems: out.participantStems, flagged: out.flagged }, null, 1));
} else {
  console.log(JSON.stringify(out, null, 1));
}
