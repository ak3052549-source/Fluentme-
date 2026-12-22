"""Read the assembled app bank; fail if a unit on disk is not in the app."""
import json
import subprocess

import unit_files


def snapshot():
    data = json.loads(subprocess.check_output(
        ['node', 'tests/word_bank_snapshot.mjs'], cwd=unit_files.ROOT, text=True,
    ))
    keys = {key.upper() for key, _ in unit_files.paths('card')}
    if not keys:
        raise ValueError('no unit card files matched')
    units = [unit['id'] for unit in data['units']]
    seen = set(units)
    if len(units) != len(seen) or keys != seen:
        raise ValueError('unit roster mismatch: files missing from app %s; app units without files %s; duplicate app units %d'
                         % (sorted(keys - seen), sorted(seen - keys), len(units) - len(seen)))
    return data
