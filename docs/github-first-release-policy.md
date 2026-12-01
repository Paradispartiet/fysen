# GitHub-first release policy

Owner decision, 2026-12-01: GitHub is the canonical publishing destination. A Vercel deployment queue, quota or failure must not stop completed development work.

- Integrate finished, reviewed changes into `main` using proportionate, focused checks. Do not wait for Vercel before starting the next work batch.
- Batch Vercel releases through the existing `Fysen batched Vercel production release` workflow. Keep its production validation, serialized deployment and maximum three daily production batches intact.
- Record pending releases, including failures and quota deferrals. Retry a failed qualification job after its exact PR CI passes, provided a newer runtime release has not superseded it. Never redeploy an older commit over a newer production version.
- If the daily cap is reached, retain the pending changes for the next release window. Prefer the latest eligible main snapshot over individual historical deploys.
- Distinguish `merged to main`, `pending production release`, `deployment succeeded`, and `public proof passed`. Never describe a queued or failed deployment as live.
- Keep database migration, identity validation, asset rights and security requirements intact. A GitHub-first policy is not permission to publish unresolved third-party media or bypass safeguards.

## Current pending production batch

- Source: `29214f843489a819453c6a1eafebc3999254c30d` (PR #1466, including prior map marker work in #1458).
- Release request: https://github.com/Paradispartiet/fysen/actions/runs/46616012389
- State at recording: main merged; release qualification failed because exact PR CI was still queued (https://github.com/Paradispartiet/fysen/actions/runs/46613085323). Retry only after qualification succeeds and check for a newer eligible batch first.
- The 63 candidate logo bindings are not enabled and are not part of this production batch.
