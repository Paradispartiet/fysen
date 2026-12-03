# Tasting-menu offers, stage 1: contract

A distinct, strictly validated contract exported from @fysen/contracts. It represents an entire menu, with price per person/table and source-backed conditions. It intentionally cannot be supplied as an ordinary MenuItem. Its component courses have no individual prices. Research-only unknown price units must not enter this verified contract.

The listing-state helper checks source freshness and inclusive local calendar dates only. A listable offer is NOT a guarantee of opening, booking or eligibility; weekday, seating, guest-count and additional terms must be displayed beside price in any future profile consumer. The independent menu worker's minimum three ordinary items remains unchanged.

Next stages: source-backed package validation (exact count/price/unit/conditions), persistence and a separate public restaurant profile section; then explicit source-verified promotion of Basso and other restaurants. No new source fetcher, DB table, index, search behavior or production restaurant is activated by this PR.

Related source research #1485. Research JSON is intentionally not consumed by runtime.

## Stage 3b: guarded package archive writer
`replaceFreePackageBundle` prepares an immutable index/manifest pair for an already admitted restaurant, with a separately approved source/ID plan. It requires a complete live bundle, correct venue/currency, bounded freshness, one exact observation per source, and no identity quarantine. It appends dedicated source slots without altering existing ordinary dish rows, rejects shared ordinary sources, and maintains a separate offer count. Existing ordinary refresh now validates the optional extension and removes packages when their venue is quarantined. The function does not write files or deploy; the caller must recompute compressed length and digest before publishing. Reviewed venue admission, live probe, workflow wiring and Nordic writer compatibility remain prerequisites. No real Basso offers are activated here.
