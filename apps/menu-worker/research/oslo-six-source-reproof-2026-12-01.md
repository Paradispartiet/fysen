# Oslo source reproof – 2026-12-01

Research only. Existing canonical catalog checked before this intake; all six named venues lack exact canonical manifest as of this review. No production writes or publication claims.

| Venue | Current official source | Decision |
|---|---|---|
| Brasserie Opera | https://www.brasserieopera.no/meny | Intake: at least 21 named food items excluding sides, unspecified daily dishes and packages; bilingual duplicate risks. Separate foyer venue from Havsmak at shared address (https://www.operaen.no/en/your-visit-at-oslo-operahouse/food-and-drinks). |
| Ekebergrestauranten | https://www.ekebergrestauranten.com/middagsmeny | Intake: 14 named priced dinner items; parallel English translations and price-before-title. Separate lunch source not yet included. |
| Keyser Social | https://keysersocial.no/meny/ | Intake: 10 individually priced named food courses; verify ordering terms, separate shared snack and package prices, reject beverage leakage. |
| Basso Social | https://bassosocial.no/meny/ | Hold: 10/13-course packages 700/800 NOK per person; linked food PDF returned 404 in research. No current individual price claims. Verify Oslo-specific menu before intake. |
| Grotto | https://www.grottooslo.no/ links https://www.grottooslo.no/s/GrottoMain-Menu_nov18.pdf | Hold: latest linked PDF redirects to a CDN URL research retrieval could not open. Do not substitute older April 2026 PDF. Address Hallingsgate 5; venue identity official. |
| Solsiden | https://solsiden.no/meny-menu | Hold: official site states closed for season. Recheck current menu when restaurant reopens. No availability claims. |

All reviewed 2026-12-01. Batch seed `oslo-reproof-three-20261201.seed.json` uses current first-party sources only, real price anchors and conservative counted floors for named dishes. Geographic verification delegated to standard Kartverket intake. Full semantic review of every observed output required before promotion; no lowered thresholds to conceal extraction loss. Existing catalog and Kanpai registration unchanged.

## First batch result (46659557432)
- Opera: 5/21 extracted; trailing bilingual price ownership needs recovery.
- Ekeberg: 33 rows, nine anchors matched but waiter instructions and English labels assigned next-card prices. New paired-price recovery deliberately emits only 14 named offers (unnamed daily dishes excluded).
- Keyser: title assertion failed. Official menu explicitly restricts Thu–Sat to tasting menus and Sun to omakase. A separate title/ordering-context fix is necessary; do not imply everyday à la carte availability.
