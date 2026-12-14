import { buildLessons, buildExercises } from '../src/Lesson';
import { D } from '../src/data';
const out: any[] = [];
for (const l of buildLessons() as any[]) {
  const missing = (l.words as string[]).filter((id) => !(D.vocab || []).some((w: any) => w.id === id));
  let err = '';
  try { buildExercises(l); } catch (e: any) { err = String(e && e.message); }
  if (missing.length || err) out.push({ id: l.id, n: l.words.length, missing, err });
}
console.log(JSON.stringify(out, null, 1));
