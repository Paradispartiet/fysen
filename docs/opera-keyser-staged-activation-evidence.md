# Opera and Keyser — staged activation evidence

Reviewed 2026-12-07. No publication or catalog admission is authorized by this document.

## Immutable intake evidence

- Exact parser head: fce5b76c9234ce4226fab35d6b23391adc4f8f37 (merged in #1570).
- Successful run: https://github.com/Paradispartiet/fysen/actions/runs/47624382289
- Artifact: https://github.com/Paradispartiet/fysen/actions/runs/47624382289/artifacts/15977440119
- ZIP SHA-256: 8e0fd01e3c1811dc6bb5bbab77e09a29d1c1c5f4f7593f1ef926408e590ae9d9 (independently recomputed).
- Requested 2, generated 2, failed 0; zero catalog/identity collisions or geocode failures in this intake against the then-current catalog of 990 venues.
- Candidate Git blob hashes recomputed from artifact bytes and compared with GitHub: Opera f11f7ea62a14e76c7a26f808a4d37413440247ff (this branch), Keyser a531ab9796efdc9192d99f9af99b7aa9de6c0af5 (main).

| Venue | Source | Canonical items | Required price/name assertions | Verified address |
| --- | --- | ---: | ---: | --- |
| Brasserie Opera | https://www.brasserieopera.no/meny | 21 | 9 | Kirsten Flagstads plass 1, 0150 Oslo |
| Keyser Social | https://keysersocial.no/meny | 10 | 7 | Frognerveien 9C, 0257 Oslo |

Kartverket coordinate report: Opera 59.907776627658436, 10.752057850390443; Keyser 59.916527948415386, 10.715331326795768. Both exact address matches, no address fallback. Hours remain unverified.

Opera observed 2026-12-06T07:46:17.600Z: 24 reviewed cards, 21 distinct price/name pairs, 21 exact matches, no missing or unexpected pairs. Selected actual body heading indices 32,69,121,131,165,214,223,255; child boundary 263. Direct recovery, runtime and canonical counts each 21. The named child dish must retain its under-12 restriction. Exclude unnamed daily dishes, packages, sides and duplicate translations.

Keyser: 10 observed items and seven assertions passed. The artifact does not contain an independent full ten-row name/price comparison; do not claim otherwise. À la carte Monday–Wednesday only; Thursday–Saturday fixed menus, Sunday omakase. Preserve source-bound ordering notices in all public presentation paths, and recheck the official source.

## Activation gates

1. Public API health currently returns HTTP 500 (checked 2026-12-07 at 17:05 Oslo time). PR #1577 integrates pinned CLI and staged proof before promotion. The 3/3 daily release quota is exhausted.
2. Verify successful staged and public API health, archive status, search and browse. Do not claim legacy DB or booking proof from archive-only checks.
3. Verify current source observations, exact restaurant identities and no catalog collisions against current main. Preserve the five existing identity quarantines; do not lower item floors or bypass source assertions.
4. Verify actual published Keyser notices across search, map and archive views; preserve Opera child-menu context. No implied opening times.
5. Only then use the existing reviewed catalog intake and normal publication workflow; verify published rows and coordinates. Keep new candidates separate from existing records.

No additional workflow dispatch, live deployment, catalog activation or archive mutation in this preparation.

## 2026-12-07 — source freshness and offer separation

Secondary web-index review only; this is not a new live HTTP intake. Do not change the immutable candidates on the strength of cached pages.

- Opera: https://www.brasserieopera.no/meny returned an indexed menu crawled approximately four months earlier, with a different set of dishes than the December 6 artifact. Examples include hake and butcher's steak at NOK 435 and a mango tart at NOK 185. This is evidence of a different historical snapshot, not evidence that the December artifact is wrong. Re-fetch the canonical URL directly, record its observation time, and compare distinct name/price pairs before activation. Keep the child menu restricted to under-12s. Indexed lunch hours and dinner start times must not be promoted as verified current kitchen hours.
- Keyser: https://keysersocial.no/meny direct web-reader access failed; the trailing-slash Norwegian page is an older summary. The indexed English menu at https://keysersocial.no/en/meny/ corroborates all seven existing price anchors (185, 195, 165, 235, 165, 255, 185 NOK), but is not a fresh direct Norwegian source observation. Its translated duck description is internally inconsistent; do not import it as canonical text.
- The restaurant's more recently indexed location page https://keysersocial.no/keyser-social-oslo/ separately advertises 13 courses at NOK 895, 10 at NOK 795, Sunday omakase at NOK 745 and weekday After Work (10 courses) at NOK 595. These are package candidates, not individual dishes. Recheck the package-specific official pages for per-person pricing, whole-table requirements, days, booking windows, exclusions and validity; do not fabricate an expiry date. Christmas packages must remain distinct from ordinary menus.
- Main catalog contains 990 filename entries, neither candidate slug is present, and all five quarantine entries are unchanged. A separate Havsmak entry exists; do not merge it into Opera solely on address. Filename comparison is not full source-URL or identity-collision proof.

The fresh direct-source gate remains open for both restaurants. No price floors, candidate files, archive records, or public ordering notices are changed by this review.

## 2026-12-08 — successful fresh intake with parser v6

PR #1593 merged to main as 276b645e8c78abb85b5ef921f0ee0bdd2b440002. Verified exact PR head 4ca81c3ea38e5ef5abbfb7d7637615b96f1f2012: CI 47999609035, targeted restaurant validation 47999609120 and intake 47999609028 all completed successfully. Intake job 147251244651 logs report 2 requested, 2 generated, 0 failed, 2 address points against catalog baseline 990, reproof=false. Opera observed 2026-12-08T06:15:19.190Z: 21 observed, 21 canonical, 21 exact comparison matches, zero missing/unexpected, ten required assertions including Pølser og pommes frites (barn under 12 år) at NOK 119. Keyser: ten observed and seven required assertions. Strict live validation passed for both. Kitchen hours remain unverified.

New immutable artifact: https://github.com/Paradispartiet/fysen/actions/runs/47999609028/artifacts/16141391906 (GitHub-reported ZIP SHA-256 06484b38b4e1345809dfa47e394eb55b866ea073fe217495f9118866d071fa98; not independently downloaded or recomputed in this review). Before admission, obtain exact candidate bytes from this artifact and compare them with the older candidate blobs; do not assume byte identity across parser versions or alter canonical records based solely on logs.

Main refresh run 48006224244 succeeded; job 147272977315 reported 12 attempted, 10 accepted, 2 previous versions preserved, 985 public restaurants, 1000 sources, 47707 dishes, 5 identity quarantines. This is ordinary archive refresh, not activation of these candidates.

API health returned HTTP 500 at 2026-12-08T09:13:43Z. Two canceled Vercel production entries for merge 276b645 were observed, no READY entries since Oslo midnight in the listed results. The production release workflow excludes parser-only source/seed changes from its push paths, so the merged parser does not itself invoke the batched release. Manual dispatch target api on main remains required absent a qualifying app change. Do not bypass the staged verification/promotion gate. No restaurant activation in this update.

## 2026-12-08 — downloaded artifact integrity and staged byte parity

Artifact 16141391906 was downloaded and independently inspected. SHA-256 of the 8341-byte ZIP: `06484b38b4e1345809dfa47e394eb55b866ea073fe217495f9118866d071fa98`, identical to GitHub metadata. All five ZIP entries passed CRC verification. The coordinate report confirms 2 requested, 2 resolved, catalog baseline 990, zero catalog/identity collisions, zero geocode failures and no address fallbacks. Both exact Kartverket address coordinates equal the earlier candidates. The intake summary confirms both generated using parallel-language-price-v6; Opera 21 observations and ten assertions, Keyser ten observations and seven assertions. The artifact contains candidate manifests and proof reports, not a full independent ten-row Keyser name/price comparison.

- Keyser candidate blob `a531ab9796efdc9192d99f9af99b7aa9de6c0af5` equals current main byte-for-byte; unchanged.
- Opera candidate blob `f5e272224f7439fcd6e215d9c1c2b33136b27c2e` supersedes `f11f7ea62a14e76c7a26f808a4d37413440247ff`; only the additional required child dish name and NOK 119 price assertion are added. Staged commit `a3f3e35750d4f6f48680de9a23f944a3c7c2be1a` has been read back from GitHub and matches the fresh artifact blob exactly. No catalog admission or activation.

The byte-parity gate is closed for these exact manifests. Production API and public display gate remain open; recheck freshness and identity if activation is delayed.
