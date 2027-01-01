# JLPT vocabulary data attribution

The files jlpt-n1.json through jlpt-n5.json are adapted from [OpenJLPT](https://github.com/evanclan/OpenJLPT), source revision [cc55e75](https://github.com/evanclan/OpenJLPT/tree/cc55e75f14e911fa2ad6eb4d6fdfdf93e8779c40), under [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/).

Upstream attribution: OpenJLPT contributors; Jonathan Waller's [JLPT resources](https://www.tanos.co.uk/jlpt/) (CC BY); [JMdict and KANJIDIC2](https://www.edrdg.org/jmdict/j_jmdict.html), copyright Electronic Dictionary Research and Development Group (EDRDG), distributed under its [license terms](https://www.edrdg.org/edrdg/licence.html), including CC BY-SA 4.0. OpenJLPT also credits Tatoeba; its example sentences are not included here.

Changes: selected the word ID, Japanese spelling, kana reading, romaji, English meaning, and part of speech from the upstream level CSVs; removed duplicates across levels; serialized to compact JSON arrays. Each row is [id, spelling, reading, romaji, English meaning, part of speech]. The adapted vocabulary data is licensed CC BY-SA 4.0. The level classifications are community estimates, not an official JLPT vocabulary syllabus. JStudy is not affiliated with OpenJLPT, EDRDG, or Jisho.
