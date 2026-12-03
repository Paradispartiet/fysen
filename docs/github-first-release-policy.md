# GitHub-first release policy

Owner decision, 2026-12-01: GitHub is the canonical publishing destination. A Vercel deployment queue, quota or failure must not stop completed development work.

- Integrate finished, reviewed changes into `main` using proportionate, focused checks. Do not wait for Vercel before starting the next work batch.
- Batch Vercel releases through the existing `Fysen batched Vercel production release` workflow. Keep its production validation, serialized deployment and maximum three daily production batches intact.
- Record pending releases, including failures and quota deferrals. Retry a failed qualification job after its exact PR CI passes, provided a newer runtime release has not superseded it. Never redeploy an older commit over a newer production version.
- If the daily cap is reached, retain the pending changes for the next release window. Prefer the latest eligible main snapshot over individual historical deploys.
- Distinguish `merged to main`, `pending production release`, `deployment succeeded`, and `public proof passed`. Never describe a queued or failed deployment as live.
- Keep database migration, identity validation, asset rights and security requirements intact. A GitHub-first policy is not permission to publish unresolved third-party media or bypass safeguards.

## Original files are mandatory

Owner decision, 2026-12-03: always transfer original image and logo files to the canonical repository when they are eligible for publication. Preserve the original bytes, format and resolution. A compressed web copy, thumbnail, or resized map variant must never replace the original. Store derived variants separately and retain their relationship to the original. Prefer copying an already verified original from its existing archive rather than downloading or recreating it again. Verify SHA-256 before and after transfer and record provenance. Keep third-party assets with unresolved usage rights in non-published review storage until the usage decision is made; this rule does not waive rights or security checks. Do not overwrite an existing original with a derivative.

The next batch uses existing archived original files directly in PR #1501 (LETT, SmoothieXchange and Sumo).

## Current pending production batch

- Source: `29214f843489a819453c6a1eafebc3999254c30d` (PR #1466, including prior map marker work in #1458).
- Release request: https://github.com/Paradispartiet/fysen/actions/runs/46616012389
- State at recording: main merged; release qualification failed because exact PR CI was still queued (https://github.com/Paradispartiet/fysen/actions/runs/46613085323). Retry only after qualification succeeds and check for a newer eligible batch first.
- The 63 candidate logo bindings are not enabled and are not part of this production batch.

## Subsequent pending batch: card logo backing

- PR #1469: `cfff49e88349cea846819d7fd8d008df8f1a1c12` on main (PR head `4782c1a9738cc17eff65955e241b1af4afeba7aa`).
- Adds independent light/dark card logo background, with no new logo assets or activations. Isolated helper passed strict TypeScript and eight focused checks; full CI `46623130130` was queued at merge.
- This runtime batch supersedes the previous pending #1466/#1458 runtime snapshot. Release the latest qualified main batch; do not deploy the older snapshot afterward. Production release still requires CI qualification and public verification.

## Pending production release: cuisine image cards

- PR #1452 (`806e4beb94bfe2d7ac7ce93604907b9e2c3ee075`) is merged into `main`. The PR CI and mobile/iPad proof passed.
- Production run https://github.com/Paradispartiet/fysen/actions/runs/46643906419 reached the web deploy step on 2026-12-01. Vercel rejected it with `api-deployments-free-per-day`, so public verification did not run.
- Include these changes in the latest eligible main batch after the provider quota clears.
