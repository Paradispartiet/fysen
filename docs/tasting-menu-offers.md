# Tasting-menu offers, stage 1: contract

A distinct, strictly validated contract exported from @fysen/contracts. It represents an entire menu, with price per person/table and source-backed conditions. It intentionally cannot be supplied as an ordinary MenuItem. Its component courses have no individual prices. Research-only unknown price units must not enter this verified contract.

The listing-state helper checks source freshness and inclusive local calendar dates only. A listable offer is NOT a guarantee of opening, booking or eligibility; weekday, seating, guest-count and additional terms must be displayed beside price in any future profile consumer. The independent menu worker's minimum three ordinary items remains unchanged.

Next stages: source-backed package validation (exact count/price/unit/conditions), persistence and a separate public restaurant profile section; then explicit source-verified promotion of Basso and other restaurants. No new source fetcher, DB table, index, search behavior or production restaurant is activated by this PR.

Related source research #1485. Research JSON is intentionally not consumed by runtime.

## Stage 3b: guarded package archive writer
`replaceFreePackageBundle` prepares an immutable index/manifest pair for an already admitted restaurant, with a separately approved source/ID plan. It requires a complete live bundle, correct venue/currency, bounded freshness, one exact observation per source, and no identity quarantine. It appends dedicated source slots without altering existing ordinary dish rows, rejects shared ordinary sources, and maintains a separate offer count. Existing ordinary refresh now validates the optional extension and removes packages when their venue is quarantined. The function does not write files or deploy; the caller must recompute compressed length and digest before publishing. Reviewed venue admission, live probe, workflow wiring and Nordic writer compatibility remain prerequisites. No real Basso offers are activated here.

## Stage 3c: isolated candidate preparation
The Basso probe output can be passed to `node dist/basso-package-archive-candidate.js <archive-dir> <probe.json> <coordinate.json> <new-output-dir>` with the independently reviewed live coordinate proof from #1515. The candidate CLI uses a fixed, separate six-ID review plan; verifies source archive digest and counts, writes a new gzip/digest pair plus a `publication: none` proof, and never overwrites the input or pushes data. Existing Basso menu pages reconfirmed 2026-12-03. This plan is seasonal and requires revision before the 2027-01-10 Christmas period ends; do not allow an expired seasonal source to starve ordinary refresh. Remaining gates: live parser proof, package-only catalog admission, reader/producer CI, and scheduled publish wiring. No real prices have been promoted.

## Stage 3d: isolated package-only venue candidate
The candidate-only Basso path can append one reviewed venue with exact Storgata 10B identity, a fresh coordinate evidence file and the complete six-offer bundle. It refuses competing identities, existing ordinary dishes, source collisions and quarantine; no empty dish rows or guessed coordinates. The coordinate file's shape and freshness are checked, but its provenance must be established from the actual #1515 workflow artifact. Candidate creation does not change the map, production catalog or public branch. Map admission and serialized publication still require a separate reviewed integration; no real offers activated.
