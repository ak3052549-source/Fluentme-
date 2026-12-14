# Polish notes

Wording and polish items that Ahmed has raised, kept here instead of applied screen by
screen. He set the order on 14 December 2026 by voice: content first, all the way to C2,
and the interface, the colours and the wording come at the very end. He does not want
the same screens revisited twice, so nothing in this file is applied until that pass
starts — unless a screen has to be touched anyway for another reason, in which case the
item for that screen is applied with the change that took you there.

Each item carries who raised it and when, so a later reader can check the source rather
than the summary.

## Wording

### "أقسام التطبيق" should read "الأقسام"

- Raised by Ahmed, 14 December 2026, relayed by the coordinating agent from a voice note.
- Where: the home screen, the section heading above the tool buttons.
- What: drop "التطبيق"; the heading is "الأقسام".
- Status: waiting for the polish pass.

## Not wording, but the same pass

### The download button on the audio card looks enabled while it is working

- Found 14 December 2026 while fixing the day counter's disabled button.
- Where: the audio download card (`src/Learn.tsx`), the button that starts the download.
- What: while a download runs the button is disabled but keeps the solid look, the same
  fault the day counter had. Its label does change to "جارٍ التنزيل…", so the state is
  readable from the text, which is why it is here rather than fixed in place.
- Status: waiting for the polish pass.

## What waits with this file

The chrome strings are to be collected into one dictionary before the Arabic/English
switch is built, so the switch is wiring rather than an extraction. That is not done yet:
the 102 strings still live in the screens. When a screen is touched for any other
reason, move its strings into the dictionary at the same time. Do not build the switch
and do not add the direction mirroring before he asks for them.
