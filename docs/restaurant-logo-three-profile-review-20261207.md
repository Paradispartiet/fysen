# Logo review: IndiSpice, Feniqia and Brasserie Blanche – 2026-12-07

Review only. No public activation or use permission inferred. Original byte archive: [run 47763312464](https://github.com/Paradispartiet/fysen/actions/runs/47763312464), [artifact 16035450557](https://github.com/Paradispartiet/fysen/actions/runs/47763312464/artifacts/16035450557), expires 2027-01-06. All three file hashes independently verified against the downloaded manifest; all raster images decoded and inspected.

| Restaurant | Original response | Dimensions | Bytes | SHA-256 | Review |
|---|---|---|---:|---|---|
| IndiSpice Oslo | [WebP](https://indispiceoslo.no/wp-content/uploads/2025/01/logo-indispice-1.webp) | 148 × 45 RGBA | 3278 | `f97ddc5d0d3acbd029ce8a3d4e6dcc3d320efd1b531d5e39ac37c5278ab3cfe7` | Authentic-looking red/green wordmark from official site, low resolution |
| IndiSpice Oslo | [PNG](https://indispiceoslo.no/wp-content/uploads/2025/01/logo-indispice.png) | 148 × 45 RGBA | 6893 | `2fa961a865c4fe7e0b778670dcde1ae1be4e4602589d1c4e4a3bde4dfea59f41` | Preferred small-format candidate, cleaner visible outlines; no enlargement |
| Feniqia Oslo | [CDN response](https://images.squarespace-cdn.com/content/v1/6548f8c1f154ec662e9103e9/bca8ccb7-e264-4ff2-9a77-4b0d1138781c/FEniqia-logo.png?format=1500w) | 665 × 665 RGBA | 13598 | `ae2d713d7de77425805679241942403015ff6b85e95c32c3dabe85b068cc59ae` | Gold bilingual wordmark; suitable for contrast review on dark backing; actual response WebP despite PNG URL |

Exact identity candidates: IndiSpice Oslo, Welhavens gate 2, 0166 Oslo (indi-spice-welhavens-gate-oslo); Feniqia Oslo, Rostockgata 66, 0194 Oslo (feniqia-oslo). Existing branch-specific photos must remain intact. Prefer adding logo-specific provenance instead of overwriting photo source. Check current main identity and permission before release; map use must also be assessed separately.

Brasserie Blanche: the [official homepage](https://blanche.no/) now responds and embeds [Blanche_logo.png](https://blanche.no/wp-content/uploads/2017/05/Blanche_logo.png) in its header with alt text “Brasserie Blanche”. Downloaded and visually inspected the burgundy wordmark and double-B monogram. Original PNG, 183 × 91, 2985 bytes, SHA-256 `e68286093e6eb5324362fba5683b3cc01659a7cb0901f52c67660e4f24448d95`. This source is separate from the earlier temporary artifact. Big Horn already covered in #1518. Do not duplicate.

All four original candidate files are preserved in the [review archive](restaurant-logo-originals/profile-review-20261207/). The three `.bin` files contain the original response bytes. Decode `brasserie-blanche.png.b64` as Base64 to recover the original PNG. All four restored files match the SHA-256 values above. The logos remain review-only.

Profile identities verified against `apps/web/lib/restaurant-profile-facts.ts` on `main`. The addresses and official sources match `indi-spice-welhavens-gate-oslo` (Welhavens gate 2), `feniqia-oslo` (Rostockgata 66), and `brasserie-blanche-oslo` (Josefines gate 23).

## Logo backing on restaurant cards

At a maximum display size of 160 × 64 px without upscaling, measured the share of logo pixels with alpha ≥ 80% whose source RGB achieved a 3:1 luminance ratio against each sample backing. This comparison guides visual review at card size.

| Candidate | Dark `#141414` | Warm light `#FAF8F2` | Backing for preview |
|---|---:|---:|---|
| IndiSpice PNG | 41% | 97% | Warm light |
| Feniqia WebP | 100% | 0% | Dark |
| Brasserie Blanche PNG | 0% | 100% | Warm light |

Use these backings only within the logo area when preparing a card preview. Check the restaurant name and fine details visually at the final rendered size.

## Browser preview check

The [standalone card preview](restaurant-logo-card-preview-20261207.html) uses the archived originals and keeps all card text on dark backgrounds. Chromium loaded all three logos without horizontal overflow at 320, 390, 768, 820, and 1024 px. The grid used one, one, two, three, and three columns respectively. Physical iPad Safari remains to be checked.
