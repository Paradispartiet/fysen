# Fysen translation coverage

Target: complete product localization for all 14 registered locales. Locale registry inclusion, preview selection, structural coverage, native-language review and production release are separate states.

Run `cd apps/web && node --test tests/locale-coverage-audit.test.mjs` for one JSON diagnostic row per locale. The existing web test script and affected-package CI also run this test.

The first audit measures six exported UI dictionaries against Bokmål, including placeholder parity, and each canonical food knowledge article's body and summary against the manifest. Article coverage requires the actual localization resolver to return the requested locale and nonempty, structurally matching sections. Missing targets and fallbacks are listed by key or dish ID. Equal strings are not necessarily untranslated (proper names and identical words are legitimate). The test fails for missing source content but reports incomplete target content without blocking unrelated development. This is structural coverage, not linguistic approval.

Not yet measured: hard-coded UI outside those dictionaries (including map and settings), photo labels, all cuisine/dish/gallery names, native clients, accessibility strings outside dictionaries, unpublished drafts, menu-source text and actual rendered screens. Extend the inventory and add screen checks before calling any locale complete. Preserve canonical dish IDs, verified evidence, source menus, prices, currencies, restaurant names and image assets. Do not silently translate original menu evidence as though it were the source.

Priority:
1. Inventory remaining UI strings and accessibility labels, migrate into audited dictionaries.
2. Fill missing Nordic articles and summaries (nn, sv, da, fi, is).
3. Integrate and review fo, kl and se drafts and complete missing content.
4. Review all locales with fluent speakers, check recipe quantities and regional vocabulary, run mobile/iPad and desktop checks, and only then enable production locales through the existing release mechanism.

A full release requires complete measured coverage, no unresolved fallback for translated editorial/UI content, linguistic review, verified behavior and explicit production activation. Do not infer language quality or activation from a green CI audit.
