# Production release

## First release

1. In GitHub, verify that the `production` environment allows branch `main`, requires the user's review, and disables admin bypass. Store `RAILWAY_TOKEN` (a project token scoped to the production environment of `dama-store`) and `FIREBASE_SERVICE_ACCOUNT` (a dedicated Firebase Hosting service account JSON) in that environment. Keep the Firebase credential scoped to project `dama-store` with Firebase Hosting Admin and any API or service usage permissions required by the CLI.
2. Before merging the first release, verify the production Railway service has zero native GitHub deployment triggers. Removing the trigger preserves the running deployment. Verify its domain still responds. Set the service's `/health` healthcheck during approved provisioning and keep `dama-store.up.railway.app` on the Bun service. Use [the exact production service and environment IDs](../../../.github/workflows/production.yml). The nightly source stays connected to `nightly`.
3. After the user's approval to provision production, add a dedicated Postgres 18 service with a persistent volume to the production project. On the app service, set `DATABASE_URL` to `${{Postgres.DATABASE_URL}}`, set `APP_ORIGIN` to `https://dama-store.up.railway.app`, and set `STOREFRONT_ORIGINS` to `https://dama-store.web.app,https://dama-store.firebaseapp.com`. The first origin is the redirect destination for the Railway storefront URL. Add a verified Firebase custom-domain origin here when enabling one. Set a production-only `ADMIN_PASSWORD` (15–256 characters) and `SESSION_SECRET` (at least 24 characters) via Railway.
4. Confirm the checkout cutover with the user and make the fulfillment owner aware that the new storefront sends one Dama Studio order for mixed carts. It stops sending orders to SheetDB. Verify the approved catalog and copy. A fresh database uses the repository seeds. Use private exports and the [historical order importer](../../../README.md#import-historical-orders) if the user approves importing prior orders. Keep nightly customer data out of production.
5. Before merging, move the legacy GitHub Pages URL off `main`. With user approval, publish a redirect to Firebase from a dedicated Pages branch and verify the legacy URL reaches Firebase. Keep the `github-pages` reviewer gate while the legacy deployment exists. Verify any other published URLs before redirecting them or connecting a custom domain to Firebase. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Release after a merge

1. Confirm the `main` SHA and the Production workflow's `verify` job. Give the user the run link and request explicit approval for that SHA. The approved job checks both deployment credentials, deploys to Railway, checks the SHA and cross-origin API, and publishes the verified static artifact to Firebase.
2. Verify [Railway health](https://dama-store.up.railway.app/health) reports that SHA, and verify the [Firebase storefront](https://dama-store.web.app/) loads its catalog and images. Confirm the order preflight without submitting a live test order. Check that unauthenticated Studio order requests receive `401` on Railway.
3. On failure, use the Actions run, Railway deployment logs, and Firebase Hosting release history to identify the active versions. If Railway has advanced and Firebase publishing failed, check compatibility while the prior Firebase release remains live. Obtain approval before retrying against the current `main` SHA or restoring prior releases. Restore the prior static Firebase release first if rolling back both services, then roll back Railway and recheck health. Preserve production database changes and orders during app rollbacks.

## References

- [GitHub deployment environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)
- [Railway project tokens for GitHub Actions](https://railway.com/guides/github-actions)
- [Firebase Hosting CLI](https://firebase.google.com/docs/cli)
