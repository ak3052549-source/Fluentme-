# Clips whose audio says an older line

A manifest entry records the text a clip was recorded from. When the word bank
changes afterwards, the clip keeps saying the old thing and the tile says the
new one, which is a learner hearing one word and reading another.

`tests/manifest_bank_test.py` compares every manifest entry with the bank, after
stripping diacritics so عَقْد and عقد are the same word. A clip on this page is
allowed to disagree, because the disagreement is known and the re-record is
queued. A clip that disagrees and is not here fails the build.

| clip | says now | the bank says | what is needed |
| --- | --- | --- | --- |
| B1U3S-4-sentence.mp3 | We agreed to start early. | I agree to start early. | re-record the sentence |
| B1U4G-27-gloss.mp3 | يستبدل | يحلّ محل | re-record the gloss |
| B1U6G-7-gloss.mp3 | مرتاح | مسترخٍ | re-record the gloss |
| B1U7G-33-gloss.mp3 | يسكب | يصبّ | re-record the gloss |
| B1U9G-35-gloss.mp3 | اتجاه | نزعة | re-record the gloss |
