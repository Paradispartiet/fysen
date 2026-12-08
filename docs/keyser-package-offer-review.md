# Keyser Social Oslo — package offer review (not publishable)

Reviewed public indexed pages on 2026-12-07. These are editorial candidates only. No direct HTTP observation timestamp or freshness deadline has been manufactured. The existing `tastingMenuOfferSchema` requires both before admission.

Currency NOK; prices in minor units. ISO weekday 1 = Monday. Time zone Europe/Oslo. These are booking conditions, not opening hours or availability. Restaurant slug: keyser-social-oslo.

| Candidate ID | Courses | Price minor | Unit evidence | Source |
|---|---:|---:|---|---|
| keyser-social-oslo-experience | 13 | 89500 | explicitly per person | https://keysersocial.no/meny/ |
| keyser-social-oslo-tasting | 10 | 79500 | explicitly per person | https://keysersocial.no/meny/ |
| keyser-social-oslo-omakase | 13 | 74500 | explicitly per person | https://keysersocial.no/omakase/ |
| keyser-social-oslo-after-work | 10 | 59500 | same named tasting menu, promotional price; direct unit confirmation required | https://keysersocial.no/after-work/ |

## Proposed condition mapping

- Experience and Tasting: wholeTable=true; source says everyone at the table must choose the menu. Sunday excluded according to the restaurant's weekly Omakase policy; verify current normal menu weekdays against direct source. Do not invent a party size or exact serving times.
- Omakase: weekdays=[7], advanceBooking=true. Chef-selected rotating seasonal courses; do not invent course names.
- After Work: weekdays=[1,2,3,4,5], localStartTimes=[{weekdays:[1,2,3,4],time:"17:00"},{weekdays:[5],time:"16:00"}], advanceBooking=true, durationMinutes=120. Confirm whole-table restriction and explicit price unit in direct intake. Do not treat a booking window as continuous availability. Separate ID from standard Tasting offer. The recently indexed location page corroborates pricing and exact times: https://keysersocial.no/keyser-social-oslo/.

## Separate research, outside this four-offer batch

- Group All-in: 13 courses plus extras, NOK 995 per person; group page defines 9+ and same menu for everyone: https://keysersocial.no/selskaper/. Review separately, preserving package restrictions.
- Christmas All-in: NOK 1095 per person, 13 courses plus welcome cocktail and coffee/tea. Indexed 2026 Christmas page gives inclusive service interval 2026-11-02 through 2027-01-10, advance booking. The page could not be reopened for complete direct verification; leave unadmitted. Source: https://keysersocial.no/julemeny. Do not transfer these seasonal dates onto regular offers.

## Admission gates

Current contract fields observedAt and freshUntil remain unset; the indexed evidence is not a verified live observation. Re-fetch canonical sources and check conditions, currency, price unit, identity, and all package prices. Only then materialize strict tasting_menu objects; no component-level prices, no duplicate ordinary dishes, no beverage-only package, no guessed expiry. Preserve Keyser's independently validated ten ordinary dishes. Restaurant is not package-only; do not add it to the Basso package-only venue registry. Public API and ordering-notice gates in the existing activation evidence remain required.

## 2026-12-08 — indexed primary-source cross-check

The source reader returned cached official pages (crawl age approximately three months), not a fresh HTTP capture. This does not close the freshness gate.

- /meny/: explicitly confirms both standard food package prices per person and whole-table selection. À la carte is an additional option Monday–Wednesday, not a replacement for these packages. Sunday is Omakase. Do not infer that the standard package is restricted to Thursday–Saturday from the à la carte notice.
- /omakase/: 13 courses, NOK 745 per person, Sunday, advance reservation. Chef-selected content varies; no fixed individual courses inferred.
- /after-work/: confirms NOK 595 for the named 10-course Tasting Menu, Mon–Thu 17:00 or Fri 16:00, two-hour table duration, reservation. Page does not explicitly repeat the per-person unit or whole-table rule. Keep these two terms pending direct confirmation, rather than inherit them silently.
- /selskaper/: group defined as 9 or more and all choose the same menu. Direct booking is offered for 9–20, a separate enquiry for more than 20; do not represent 20 as the maximum party size. All-in includes welcome bubbles and coffee/tea; no component prices. The standard 13- and 10-course group choices have the same quoted prices as the ordinary offers, so do not count them again as new distinct food menus. Group-specific booking instructions can be recorded separately. Beverage pairings (including alcohol-free options) are not standalone food offers in the current contract.
- /meny (without trailing slash), /keyser-social-oslo/ and /julemeny were inaccessible to the source reader; no new claims on freshness, Christmas dates or availability. Keep prior direct-intake requirements intact.
