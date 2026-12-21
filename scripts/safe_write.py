#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Replace a source file only after the replacement has been checked.

A one-line Python edit opened a file for writing, truncated it, and then raised
before it wrote anything: c2u4exam.ts was zero bytes and looked like a file that
existed. git had the old version, which is the second line of defence, not the
first.

So a rewrite goes to a temporary file beside the original, the temporary file is
checked - it parses, or it contains the markers the caller names - and only then
is it moved into place with os.replace, which is atomic on the same filesystem.

    from safe_write import write_checked
    write_checked(path, text, markers=('export const C2U4_EXAM',), parse='json-block')
"""
import ast
import io
import os
import tempfile


def _parses_json_block(text, marker):
    """The file is TypeScript, so the block after the marker is parsed as JSON."""
    import json
    at = text.find(marker)
    if at < 0:
        return False, 'the marker %r is not in the file' % marker
    start = text.find('[', at)
    if start < 0:
        return False, 'no array after the marker %r' % marker
    try:
        json.JSONDecoder().raw_decode(text[start:])
    except ValueError as exc:
        return False, 'the array after %r does not parse: %s' % (marker, exc)
    return True, ''


def write_checked(path, text, markers=(), parse=None, min_bytes=1):
    """Write text to path, but only if the result is what the caller expected."""
    if len(text.encode('utf-8')) < min_bytes:
        raise SystemExit('%s: refusing to write %d bytes' % (path, len(text.encode('utf-8'))))
    for marker in markers:
        if marker not in text:
            raise SystemExit('%s: the rewrite would lose %r - not written' % (path, marker))
    if parse == 'json-block':
        for marker in markers:
            ok, why = _parses_json_block(text, marker)
            if not ok:
                raise SystemExit('%s: %s - not written' % (path, why))
    elif parse == 'python':
        try:
            ast.parse(text)
        except SyntaxError as exc:
            raise SystemExit('%s: the rewrite does not parse (%s) - not written' % (path, exc))
    directory = os.path.dirname(os.path.abspath(path)) or '.'
    fd, tmp = tempfile.mkstemp(dir=directory, prefix='.tmp-', suffix='.swap')
    try:
        with io.open(fd, 'w', encoding='utf-8') as fh:
            fh.write(text)
        os.replace(tmp, path)
    finally:
        if os.path.exists(tmp):
            os.remove(tmp)
    return True
