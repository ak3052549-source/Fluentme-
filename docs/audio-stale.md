# Clips whose audio says something other than the tile, or that nobody has heard

Two different things live here, and they are not the same.

`tests/manifest_bank_test.py` compares every manifest entry with the word bank,
after stripping diacritics so عَقْد and عقد are the same word. A clip on the first
table below may disagree, because the disagreement is known and the re-record is
queued. A clip that disagrees and is not there fails the build.

## Waiting for a re-record

| clip | says now | the bank says | what is needed |
| --- | --- | --- | --- |
| (none) | | | |

The five that were here were recorded on 14 Dec: B1U3S-4, B1U4G-27, B1U6G-7,
B1U7G-33 and B1U9G-35.

## Recorded, but nobody has heard them

These say what the bank says as far as anyone can tell, and the transcriber could
not confirm them. If a native ear ever goes over the app, these come first.

| clip | text | why it is here |
| --- | --- | --- |
| B1U4G-27-gloss.mp3 | يحلّ محل | transcribed back as "يا حلو محلا", neither the phrase nor the stale word يستبدل |
| B1U7G-33-gloss.mp3 | يصبّ | transcribed back as "Io so boh", neither the word nor the stale word يسكب |
