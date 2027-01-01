# Stroke data attribution
The ordered SVG path geometry in `strokes.js` is adapted from **KanjiVG**, copyright © Ulrich Apel and contributors, licensed under [Creative Commons Attribution-ShareAlike 3.0 Unported](https://creativecommons.org/licenses/by-sa/3.0/).

- Project: https://kanjivg.tagaini.net/
- Repository: https://github.com/KanjiVG/kanjivg
- Source commit: https://github.com/KanjiVG/kanjivg/tree/9b39713b8901dbd8ac7fc69d27935168e3e44553/kanji
- Changes: extracted the numbered SVG paths from the source files for 300 characters used in JStudy, preserving their order and geometry; stored as JavaScript data. The resulting stroke-path dataset is distributed under CC BY-SA 3.0 Unported.
- The stroke diagrams and animations in JStudy render those paths with a custom display and writing-practice interface. The app is not affiliated with KanjiVG or Jisho.

Version 1.07 also retrieves additional individual SVG paths on demand from the same pinned KanjiVG revision, extracts just the numbered geometry, and caches it in IndexedDB. These paths remain CC BY-SA 3.0 Unported.
