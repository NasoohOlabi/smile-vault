---
name: dama-deploy
description: Prepare, verify, and release Smile Vault to nightly Railway or to production on Firebase Hosting and Railway. Use for deployments, CI setup, and release failures.
---

# Deploy Dama Store

1. Select the destination by Git branch. `nightly` deploys to the `dama-store-nightly` Railway project. `main` deploys the static customer storefront to Firebase project `dama-store` and the API, media, Studio and MCP to the separate `dama-store` Railway project. Confirm the full project name because both Railway environments are named `production`.
2. Verify with `bun run build` and `bun run check:nightly` against disposable Postgres. Follow the [nightly instructions](../../../README.md#ship-to-nightly) for nightly release. Use the [production runbook](production.md) for production setup, promotion, and recovery.
3. Before any production deployment, including rollback, obtain explicit user approval for the target commit and effects. The user approves the `production` job in GitHub Actions. Keep production credentials scoped to that environment and release through its workflow.
4. Use the waiting release for the current main SHA. If none exists, dispatch `gh workflow run production.yml --repo NasoohOlabi/smile-vault --ref main`. Run `node scripts/approve-firebase.mjs RUN_ID FULL_MAIN_SHA --check`. The approval covers **both** Railway and Firebase. State the SHA, changes, checkout effects and both targets. Only after explicit user confirmation for that release may an authorized reviewer repeat with `--approve`. Recheck if main changes. Follow the workflow through the live storefront check.
