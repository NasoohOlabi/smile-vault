---
name: dama-deploy
description: Verify and release the Dama Store storefront through GitHub Actions and Firebase Hosting, or route Railway backend and nightly deployment work.
---

# Deploy Dama Store

1. For the production storefront, run `bun install --frozen-lockfile` and `bun run build`. Verify `dist/index.html`, the catalog JSON and a catalog image. Publish the static `dist` artifact through the [production workflow](../../../.github/workflows/production.yml).
2. Maintain `FIREBASE_SERVICE_ACCOUNT` as an environment secret for Firebase project `dama-store`. The GitHub `production` environment allows `main` and requires the user's review, with admin bypass disabled. The CI runner publishes to Firebase after approval. Railway is the backend host for the separate backend cutover.
3. Before any production deployment or rollback, obtain explicit user approval for the target commit and effects. After a merge, give the user the Actions run link so they can approve the deployment. Confirm the job compared the live Firebase response with the built artifact.
4. The `nightly` branch uses its own `dama-store-nightly` Railway project. Follow the [nightly README](https://github.com/NasoohOlabi/smile-vault/blob/nightly/README.md) for testing and deployment. The legacy GitHub Pages release has its own approval gate and should only be changed as part of an approved redirect to Firebase.
