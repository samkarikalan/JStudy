# JStudy – Japanese learning

Version 1.39. A standalone mobile-first PWA adapted from the IBStudy card navigation, study and theme patterns. IBStudy remains unchanged.

- 11 original lessons: hiragana, katakana, introductions, particles, polite verbs, kanji and five IB Japanese B thematic practice groups.
- Study cards, example sentences, notes, Japanese text-to-speech (requires a device Japanese voice), spaced-review flashcards, multiple-choice quizzes and a rolling 7-day study plan.
- Vocabulary & Kanji opens eight category cards: All (search across 7,943 cards), Hiragana, Katakana, and estimated JLPT N5–N1 collections with 7,808 imported entries plus JStudy supplemental words. Category search includes Japanese, reading, romaji, English and available Tamil translations; all writing features are reused.
- Vocabulary card controls use accessible icon-only buttons for pronunciation, stroke order, trace, write, playback, reset, undo and clear. Kana cards show a large character, Romaji, Tamil and the stroke count without a redundant selector.
- Redesigned bilingual vocabulary cards: tap any word or kana for pronunciation, Tamil and English meanings, character-by-character stroke count, animated stroke order, step diagrams, tracing, and freehand writing.
- Global furigana ON/OFF in the header: curated kana above kanji across all study pages, including vocabulary, flashcards and reading questions. The setting is remembered on the device.
- English / Tamil learning language switch: localized lessons, notes, vocabulary, practice, reading translations and explanations, with shared progress and optional approximate Tamil kana pronunciation hints. Japanese text and audio remain Japanese.
- Dedicated reading practice: 12 graded original passages, 36 comprehension questions, optional furigana, vocabulary help, Japanese read-aloud, explanations, English translations after submission, repeatable scoring and reading progress.
- Device-local study progress, JSON backup and restore, light/dark/system themes. Offline access after initial successful load.
- Public course content only; no private student data or tokens are committed.

## Hosting

GitHub Pages: select Settings → Pages → Deploy from a branch → main / (root). The app requires no server, dependency installation or Cloudflare. Install from Safari's Add to Home Screen or a supported browser's install option.

The actual IB Japanese course variant is unconfirmed. The five themes are supplemental Japanese B practice, not a full official IB or JLPT syllabus. The initial course can be extended in lessons.js.

## Third-party stroke-order data
Derived from [KanjiVG](https://kanjivg.tagaini.net/) by Ulrich Apel and contributors, CC BY-SA 3.0. See [STROKE-DATA-LICENSE.md](STROKE-DATA-LICENSE.md). Jisho.org links are for optional external dictionary reference; the app is independently designed.


## Vocabulary data

The master vocabulary is stored in data/jlpt-n5.json through data/jlpt-n1.json. The five imported counts are N5 674, N4 630, N3 1,658, N2 1,776 and N1 3,070. See [source and license](data/LICENSE.md). Existing kana and supplemental JStudy words are preserved. Imported entries include English meanings; Tamil meanings are retained when a matching JStudy entry exists, otherwise explicitly marked unavailable.

The PWA pre-caches the vocabulary files for offline use and imports a level into IndexedDB when first opened, with indexes for level, Japanese, reading, romaji and search terms. Category search and incremental display operate on that level's loaded records; no server or API key is required. Additional KanjiVG stroke diagrams require an internet connection on first use and are then cached. The existing lesson flashcard/review deck remains separate.

## On-demand example sentences
Tap the book icon on a vocabulary word card to retrieve Japanese examples in batches of five, with a plus icon to reveal or retrieve more from the documented [Tatoeba v1 sentence-search API](https://api.tatoeba.org/openapi), including direct English and Tamil translations where available. Sources, sentence authors and licenses are shown with each example; only CC BY 2.0 FR or CC0 1.0 material is displayed. Results are cached locally in IndexedDB after successful retrieval. The app uses device speech and known furigana readings. New lookups require network/API access; Jisho's sentence search is a direct fallback. Kana alphabet cards are excluded because they are characters, not vocabulary words. Corpus entries are community-contributed, not independently reviewed by JStudy.

Version 1.10 introduced color-coded vocabulary: gold Japanese words and example targets, teal readings, blue English, lavender Tamil, purple example panels, and green writing practice. JLPT category colors are consistent across cards and level markers, with separate light/dark theme palettes.

Version 1.11 supports API cursor pagination, deduplication, persisted retrieval progress and common inflected forms for explicitly tagged verbs/adjectives. Existing cached examples are preserved; more pages are retrieved only when requested.

Version 1.12 retrieves Tatoeba Japanese kana transcriptions along with new examples and upgrades previously cached visible sentences by ID on demand. The app validates that the transcription reconstructs the original sentence and generates its own ruby markup; no third-party HTML is inserted. Source readings are used for all annotated kanji, with existing dictionary readings as fallback when the source has no reading. Explicit readings in JStudy reading practice are retained.

Version 1.13 collapses per-example source and license information by default. The information icon expands the full attribution, and the source is linked in the examples footer.

Version 1.14 adds a persistent Normal/High contrast option in Settings → Appearance. High contrast strengthens text, card boundaries, placeholders and writing controls in both light and dark themes. The default remains Normal.

Version 1.15 adds a compact Verb Forms icon on verb vocabulary cards. Its separate dialog explains dictionary POS-based conjugation patterns, shows Japanese forms with optional furigana and audio, and localizes labels and rules to Tamil. Exceptional patterns are handled conservatively.

Version 1.16 extends the same Forms popup to i-adjectives and na-adjectives, including the irregular いい pattern and separate patterns for words that are both verbs and adjectives.

Version 1.17 introduces a shared level dashboard (All, N5–N1), scoped vocabulary, flashcards and quizzes from the full dictionary, approximate lesson/reading grouping, and scoped progress. Dedicated N2/N1 lessons and passages are not yet available. Kana remains available in All and N5.

Version 1.18 removes the duplicate learning-language selector from the level-selection home screen; Settings remains the only language control.

Version 1.19 adds on-demand reading practice packs, English/Tamil translations and explanations, and IndexedDB reading pack storage. JStudy original practice is separate from linked official JLPT workbooks. To expand the library, add an immutable reading-<level>-<id>.json pack and append its entry to data/reading-index.json; no app version bump required for content-only packs.

Version 1.20 improves reading typography and highlights known word categories using theme-aware colors: nouns, verbs, adjectives and time/number expressions. Uncertain matches use the default text color. Existing question flow and scoring are unchanged.

Version 1.21 makes recognized verbs and adjectives in reading passages tappable. The shared forms popup includes conjugation rules, pronunciation, and stroke-order, trace and freehand writing practice for individual forms. Uncertain matches are not linked. Reading answers remain in place.

Version 1.22 restores the actual calling page on Back/Close, including reading answers, quiz and flashcard session state, vocabulary search and list position. Closing writing practice first returns to the same forms list and scroll position; closing Forms returns to the original passage. Choosing Levels explicitly resets the navigation stack.

Version 1.23 adds a book icon to every supported conjugation in the shared Forms popup. Exact-spelling sentence queries use Tatoeba, cache separately by written form and reading, display licensed translations and furigana where available, and offer more results on demand. Closing Examples returns to the selected form. A matching spelling alone does not guarantee the same grammatical use or sense.

Version 1.24 increases normal body text to 17px and sets ordinary labels, hints and source text to at least 16px. The reading passage, answer options and relative ruby/furigana sizes remain unchanged; compact furigana control caption and stroke numbers are 14px.

Version 1.25 displays Tamil first in Tamil mode. Tatoeba's direct Tamil translations take priority; missing example or vocabulary meanings use bundled JStudy translations when present, otherwise the public MyMemory GET service for English-to-Tamil. The separate IndexedDB translations store (schema version 4) preserves successful translations for offline use. Vocabulary lists are cache-only to avoid bulk requests; opening a vocabulary card or examples loads translations on demand. Reading passages continue to use their bundled Tamil texts, with a fallback for missing translations after comprehension. Machine results are labeled and may be inaccurate; English remains visible. Only public learning content is sent, not personal notes or searches. The API is rate-limited and can be unavailable. No paid key is embedded.

Version 1.26 reduces the hamburger menu to Home (selected-level dashboard, default All), Levels (level selector), and Settings. Menu floats over a dimmed, non-interactive current page; tapping outside, pressing Escape or Back, or selecting an item closes it.

Version 1.27 adds a pre-deck learning direction screen, compact flashcards, a single-symbol furigana toggle, and separate kanji stroke animation and writing-practice controls. Reverse-direction flashcards hide Japanese and its kanji until the answer is revealed. Writing closes back to the original card. Stroke data retains KanjiVG attribution.

Version 1.28 disables native text selection and long-press context menus on study pages and dialogs while preserving text editing in search and note fields.

Version 1.29 adds offline grammar study across N5–N1: 78 original bilingual topics, 156 annotated example sentences, formation rules, usage explanations, example audio, and one quick check per topic. Progress is kept locally and included in backup/restore. Level groupings are approximate, not an exhaustive official syllabus.

Version 1.30 shows Done after a correct grammar practice answer (returning to the originating grammar list), and Try again only after an incorrect answer. Existing completion records are preserved.

Version 1.31 treats direction selection as part of the flashcard session: Back and completion Done return directly to the calling lesson or deck picker, restoring its scroll position.

Version 1.32 adds All, Hard, Good and Easy lists inside Flashcards, searchable with individual-card and full-list practice, including lesson-only kana. Each review stores its latest rating and existing scheduling remains unchanged. Older zero-interval reviews are classified Hard; other legacy reviews start in Good until rated again.

Version 1.33 adds persistent multi-level selection, including any combination of N5–N1 or All. The selected dashboard becomes the default Home across launches. All modules share the selection; existing card and lesson IDs and review schedules are unchanged. Level selections are also included in progress backup.

Version 1.34 remembers vocabulary filters, search, loaded list size and scroll position separately for every level combination. The explicit Studied marker is stored by vocabulary record ID, shared between combinations, independently of flashcard scheduling. Type filters use dictionary POS codes (multi-role words appear in multiple filters), with an unclassified group for missing tags. Vocabulary tracking is stored locally and included in progress backups.

Version 1.35 consolidates vocabulary card counts into the study progress counter and moves vocabulary and stroke-data source/license text into compact accessible information controls. The underlying source links and licenses remain available.


Version 1.36: N5-first Kanji Memory popup with 125 beginner characters (JStudy learning selection, not an official JLPT list). Original English/Tamil visual memory cues and common readings, related N5 vocabulary, selected similar-character comparisons and reveal-based recall. Colored component tiles are visual study aids, not etymological claims. Selected verified stroke group diagrams reuse KanjiVG paths under the existing stroke license. The popup is available from vocabulary writing controls and the beginner memory list; closing restores the caller. Related word Tamil translations use existing cached translations or English fallback.


Version 1.37: Smart flashcard creator on All/Hard/Good/Easy review lists. Filter by existing vocabulary word types (including all adjectives and verbs + adjectives), select 5–100 cards, All or custom quantity, and choose shuffled or existing list order. Search and word type restrict both preview and generated deck; matching count and effective session size update immediately. Defaults are 20 random cards; preferences are stored per review list on the device and included in progress backups. Existing rating, learning direction, return navigation and review IDs are preserved.

Version 1.38: Icon-only Forms shortcut beside pronunciation in flashcard sessions, using the existing conjugation popup with rules, examples and writing practice. Shown for supported verbs and adjectives whenever the Japanese side is visible. Closing restores the current card and review state.

Version 1.39: Create reading practice from the smart flashcard list using existing Tatoeba examples and cached vocabulary records. Respects the current filters, card count and order; requests examples in batches of five words, with at most two lookups in parallel. Independent sentences (not a generated story), clickable target words, pronunciation, furigana, optional translations and per-sentence attribution. Missing examples are reported with retry; no new AI, keys or backend.
