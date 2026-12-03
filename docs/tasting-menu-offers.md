# Tasting-menu offers, stage 1: contract

A distinct, strictly validated contract exported from @fysen/contracts. It represents an entire menu, with price per person/table and source-backed conditions. It intentionally cannot be supplied as an ordinary MenuItem. Its component courses have no individual prices. Research-only unknown price units must not enter this verified contract.

The listing-state helper checks source freshness and inclusive local calendar dates only. A listable offer is NOT a guarantee of opening, booking or eligibility; weekday, seating, guest-count and additional terms must be displayed beside price in any future profile consumer. The independent menu worker's minimum three ordinary items remains unchanged.

Next stages: source-backed package validation (exact count/price/unit/conditions), persistence and a separate public restaurant profile section; then explicit source-verified promotion of Basso and other restaurants. No new source fetcher, DB table, index, search behavior or production restaurant is activated by this PR.

Related source research #1485. Research JSON is intentionally not consumed by runtime.

## Stage 2: separate profile presentation
The map restaurant menu accepts an optional verified `tastingMenus` response array. It validates the strict contract, restaurant identity and unique ids; hides stale, future or expired offers; shows package price/unit, count and every structured restriction beside the source. A missing or invalid array displays no packages, without affecting ordinary dishes. No research JSON is read. The public archive producer, API field production, static preview transport and package-only restaurant admission are still future work; no Basso package is activated by this change. Existing map and list dish search semantics remain unchanged.

## Stage 3a: public archive read and transport
The digest-protected index may contain `tastingMenus` alongside ordinary items, with a separately matching manifest count. Each offer must validate, bind to a unique restaurant and exact source URL/observation timestamp, match venue currency and pass the quarantine checks. Invalid package extensions are suppressed without dropping ordinary dish data. API and static map projection carry the verified packages separately. No manual research data or new live prices are injected. A source can have zero ordinary items, but still needs approved identity and catalog admission. Remaining: reviewed writer/refresh pipeline, source-specific evidence and package-only venue onboarding, then verified Basso activation. Existing archive without the field is unchanged.
