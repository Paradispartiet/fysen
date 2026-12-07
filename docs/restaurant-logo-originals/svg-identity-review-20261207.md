# SVG identity and source review — 2026-12-07

Review only. This is a fresh static source-text inspection of three existing archive files on main after #1583, not a new visual inspection, XML-parser security proof, permission grant or production binding. The original source bytes remain untouched.

| Restaurant | Archive | Git blob | Source | Geometry | Static inspection |
|---|---|---|---|---|---|
| Alex Sushi | wave1-20261204/alex-sushi-1.svg.bin | dd44d4c4a4e4b934c82a6adc9c73f47365282dce | https://alexsushi.no/kontakt-oss#embedded-svg-0 | 58 × 53 viewBox | svg + 8 path elements; white fill |
| Punjab Tandoori | waves2-5-20261204/punjab-tandoori-2.svg.bin | 462e7766feb6c69d4071a61ce510ecac5ad4db20 | https://punjabtandoori.no/uploads/24/logos/logo_navbar.svg | 700 × 152.28 viewBox | svg, defs, style, g, 1 path; static cream fill |
| Punjab Tandoori | waves2-5-20261204/punjab-tandoori-3.svg.bin | bf49e1b44e972049a780a1ba5b0b106a72051c28 | https://punjabtandoori.no/uploads/24/logos/logo.svg | 800 × 428.83 viewBox | svg, defs, style, g, 1 path; static cream fill |

All three: no href/src, CSS url(), event attributes, script, image, foreignObject, DOCTYPE or ENTITY declarations found; no ampersands. Alex attributes: svg width/height/viewBox/fill/xmlns; path d/fill. Punjab attributes: svg id/xmlns/viewBox; g id; path class/d. Both Punjab style blocks contain only `.cls-1{fill:#ffd;fill-rule:evenodd;}`; both have a conventional UTF-8 XML declaration. Character lengths match the archived manifest byte counts for the inspected ASCII source text (5130, 41843, 42278); SHA-256 not recalculated here. The recorded Git blobs come from GitHub. This bounded lexical check is not a general SVG sanitizer.

## Proposed presentation
- Alex Sushi: compact white wordmark, dark backing; test card and marker independently.
- Punjab Tandoori: retain both variants. Wide navbar candidate for card; taller candidate for alternative card/marker review, not automatic marker approval. Cream on dark backing; do not crop lettering.
- Exact active profile identities: alex-sushi-oslo, Cort Adelers gate 2, 0254 Oslo; punjab-tandoori-gronland-oslo, Grønland 24, 0188 Oslo. The source manifests and current curated facts agree. Preserve Punjab's existing historical exterior photograph and metadata.
- These candidates may contribute two additional curated card bindings beyond the three overlapping #1533 candidates and the IndiSpice/Blanche pair, provided rights, renderer isolation and actual visibility are independently accepted. No count of live bindings is increased by this note.

## Bambus: branch identity verified, artwork remains on hold
Four official first-party branch pages confirm the existing curated identities:

| Slug | Address | Official page |
|---|---|---|
| bambus-byporten-oslo | Biskop Gunnerus gate 6, 0155 Oslo | https://www.bambussushi.no/restauranter/byporten-sushi/ |
| bambus-frogner-oslo | Niels Juels gate 29, 0257 Oslo | https://www.bambussushi.no/restauranter/frognerveien/ |
| bambus-lambertseter-oslo | Cecilie Thoresens vei 21, 1153 Oslo | https://www.bambussushi.no/restauranter/lambertseter-senter/ |
| bambus-storo-oslo | Vitaminveien 7, 0485 Oslo | https://www.bambussushi.no/restauranter/thon-senter-storo/ |

The linked ordering site https://bambussushi.munu.shop/places lists Byporten Sushi and Byporten Noodles separately and uses Jernbanetorget 6 for both; it lists Storo as Vitaminveien 7–9. Preserve existing exact first-party profile addresses; do not merge the two Byporten concepts or confuse Bambus with Bamboo. The previously collected SVG remains quarantined (image element and nonlocal href), as documented in #1583. No standalone safe raster source was established in this check. Do not download the same quarantined SVG again or reconstruct the logo from a menu screenshot.

## Release gate
Preserve the three originals. Require a strict offline XML/allowlist review, network-disabled isolated rendering and visual comparison at card and map sizes before preparing any display derivative. Confirm actual use basis and current exact runtime binding without replacing existing photographs. No live activation, new source download, public file, deployment or production change.
