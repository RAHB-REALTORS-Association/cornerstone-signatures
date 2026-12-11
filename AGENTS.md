# Cornerstone Signatures contributor notes

- Node.js 24 or later is required because the service uses `node:sqlite`. The production container uses Node.js 26; CI checks both Node.js 24 and 26.
- Never commit `.env`, SQLite databases, staff exports, secrets, or generated `outlook-addin/manifest.xml`.
- Run `npm run build:addin` after changing `outlook-addin/src/*`.
- Run `npm run configure:addin` with deployment environment variables before validating or uploading a manifest.
- Run `npm test` before committing.
- Preserve `/app/data` across container upgrades.
- Require manual review and merge for any PR that requires changes to application settings, including Microsoft Entra app registrations and Coolify configuration, or to Cloudflare settings. Record the settings changes and rollout order in the PR.
- A fresh v2 database is expected. Import compatibility intentionally accepts only v2 exports and final v1 schema-13 exports.
- This project is AGPL-3.0-only. Deployed modifications must have complete corresponding source available to network users.
- Read `docs/AGENT_NOTES.md` for local runtime, dashboard verification, release, and Coolify deployment notes learned in previous sessions.
- Use `RAHB-REALTORS-Association/cornerstone-signatures` on `main` for release work. After the tag workflows publish the release assets and GHCR image, update the pinned image tag in Coolify. Verify the running image and check `/api/health` through an authenticated session if prompted.
- For cross-app maintenance, see the [shared maintenance runbook](../deployed-app-maintenance/RUNBOOK.md) when available.
