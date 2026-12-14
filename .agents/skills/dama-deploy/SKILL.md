---
name: dama-deploy
description: Verify and release the Dama Store storefront through GitHub Actions and Firebase Hosting, or route Railway backend and nightly deployment work.
---

# Deploy Dama Store

1. Release the static storefront exclusively through the [production workflow](../../../.github/workflows/production.yml). Use the pending run for the current main SHA. If none exists, dispatch `gh workflow run production.yml --repo NasoohOlabi/smile-vault --ref main`. Let CI build and verify the artifact.
2. Maintain `FIREBASE_SERVICE_ACCOUNT` as an environment secret for Firebase project `dama-store`. The GitHub `production` environment allows `main` and requires the user's review, with admin bypass disabled. The CI runner publishes to Firebase after approval. Railway is the backend host for the separate backend cutover.
3. Use a GitHub session for the authorized reviewer, or supply GH_TOKEN through the agent's secret store. No local Firebase login or key is needed. Run `node scripts/approve-firebase.mjs RUN_ID FULL_MAIN_SHA --check`. Identify the commit, changes and live target https://dama-store.web.app for the user. Explicit verbal or written confirmation in chat for this release authorizes the agent to repeat the command with `--approve`. A setup request or past approval never authorizes a new deployment or rollback. If the commit changes, obtain fresh confirmation. Follow the run through the live artifact comparison and report its URL and result.
4. The `nightly` branch uses its own `dama-store-nightly` Railway project. Follow the [nightly README](https://github.com/NasoohOlabi/smile-vault/blob/nightly/README.md) for testing and deployment. The legacy GitHub Pages release has its own approval gate and should only be changed as part of an approved redirect to Firebase.
