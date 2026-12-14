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

## Confirmed by the user's ear

On 14 Dec the user listened to the single-word glosses of U1 and U2 as one file and
said every one is correct. That is a stronger confirmation than anything a
transcriber can give, so it is recorded here rather than folded in with the
machine checks.

U1: U1G-1, U1G-2, U1G-8, U1G-11, U1G-12, U1G-13, U1G-15, U1G-16, U1G-17, U1G-18, U1G-19, U1G-20
U2: U2G-1, U2G-2, U2G-3, U2G-4, U2G-5, U2G-6, U2G-7, U2G-8, U2G-11, U2G-12, U2G-14, U2G-15, U2G-18

## Recorded, but nobody has heard them

These say what the bank says as far as anyone can tell, and no ear has confirmed
them. If a native ear goes over the app, these come first.

| clip | text | why it is here |
| --- | --- | --- |
| B1U4G-27-gloss.mp3 | يحلّ محل | transcribed back as "يا حلو محلا", neither the phrase nor the stale word يستبدل |
| B1U7G-33-gloss.mp3 | يصبّ | transcribed back as "Io so boh", neither the word nor the stale word يسكب |

U3's single-word glosses are in the same state, waiting for a listening pass:

U3G-5, U3G-6, U3G-7, U3G-8, U3G-9, U3G-10, U3G-11, U3G-12, U3G-13, U3G-14, U3G-16, U3G-17, U3G-18, U3G-19, U3G-20

U4:

U4G-1, U4G-2, U4G-3, U4G-4, U4G-5, U4G-6, U4G-7, U4G-8, U4G-9, U4G-10, U4G-11, U4G-12, U4G-13, U4G-14, U4G-15, U4G-17, U4G-18, U4G-19, U4G-20, U4G-21, U4G-22, U4G-23

U5:

U5G-1, U5G-2, U5G-3, U5G-4, U5G-5, U5G-6, U5G-7, U5G-8, U5G-9, U5G-12, U5G-13, U5G-15, U5G-16, U5G-17, U5G-20

## The user heard these and says they are wrong

He listened to the U4 glosses and repeated these two words back, which reads as a
vowel fault rather than a consonant one. The replacements are being generated with
the vowel written into the delivery note, and these rows come off when they land.
The U4 drill still plays the current files, so it is wrong for these two words
until it is rebuilt.

| clip | text | what he said |
| --- | --- | --- |
| U4G-2-gloss.mp3 | أرز | repeated the word, read as أرُزّ with a damma on the rāʾ and a shadda on the zāy |
| U4G-14-gloss.mp3 | خضروات | repeated the word, read as خُضْرَوات with a damma and a clear wāw |
