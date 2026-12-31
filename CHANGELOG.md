# Changelog

## 2.2.6

- Refreshed security override pins to patched releases: `minimatch` 11.0.25 (GHSA-p9q2-3w37-w9wr, superlinear compile-time CPU denial of service in `mergeRows`), `js-yaml` 4.3.3 (uncontrolled resource consumption), `glob` 15.0.14 (ignore-pattern bypass advisories including the CVE-2026-144291 family), and `js-beautify` 2.1.0. `npm audit` reports zero vulnerabilities and rendered template output is unchanged.

## 2.2.5

- Updated `@azure/msal-browser` to 5.32.0 and rebuilt the Outlook add-in bundles.

## 2.2.4

- Added overrides pinning transitive HTML-parsing dependencies to patched releases: `parse5` 8.1.1 with matching `parse5-parser-stream` 8.1.1 and `parse5-htmlparser2-tree-adapter` 8.0.2 adapters (GHSA-wp8c-jm64-5g84, denial of service through low-surrogate pairing), `domutils` 4.1.2 (GHSA-42h4-gpjh-8xhf, GHSA-67qx-9g9r-35qr, and the related deep-document advisories), and `postcss-selector-parser` 7.2.1 (GHSA-67xj-gfww-g738). `npm audit` reports zero vulnerabilities and rendered template output is unchanged.

## 2.2.3

- Updated transitive `semver` from 7.8.5 to 7.8.6 to fix the range-parsing denial-of-service advisory GHSA-rfgr-cjwv-66j6.
- Organized contribution and security policies and issue/PR templates under `.github`, updated documentation links, and added repository metadata. The AGPL-3.0-only license is unchanged.

## 2.2.2

- Updated `@azure/msal-browser` to 5.31.2, `express-rate-limit` to 8.7.6, and `jose` to 6.3.1, and rebuilt the Outlook add-in bundles.

## 2.2.1

- Header links on the signature page and staff directory have icons. On phones they become equal-size icon buttons, with their labels kept for screen readers, instead of wrapping text or an empty box.

## 2.2.0

The staff directory added in 2.1.14 should have started a minor version, so its follow-up changes ship as 2.2.0.

- Staff directory columns are sortable; click a heading to sort and click again to reverse. People are listed alphabetically by name by default, and blank values stay at the bottom.
- The staff directory shows an **Admin** link to IT administrators and Communications editors.
- The admin sidebar links back to **My signature** and the **Staff directory**.

## 2.1.14

- Added a staff directory at `/directory`, behind the same Cloudflare Access sign-in as the signature picker. It lists visible staff with enabled Entra accounts, with search and office/team filters, and updates with every Entra sync.
- Entra sync now reads each user's department (shown as the team). The database schema moves to version 211; existing 2.0 and 2.1 databases and backups are upgraded in place.
- Extensions are read from the end of the business phone (`x250`, `ext. 250`, `;ext=250`). New `{{phoneNumber}}` and `{{extension}}` merge tags expose the two parts.
- Pinned the transitive `css-what` dependency (used by MJML through `cheerio` and `svgo`) to 8.1.0 to resolve GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, and GHSA-9j36-46c5-8qff. Version 8 is ESM-only; it loads through Node's `require()` of ES modules, available in every supported Node release.

## 2.1.13

- Updated `@azure/msal-browser` to 5.31.0 and `jose` to 6.3.0, and rebuilt the Outlook add-in bundles.

## 2.1.12

- Updated the transitive `glob` and `minimatch` overrides to 14.0.7 and 11.0.10 to resolve newly reported security advisories that Dependabot could not fix through the previous exact pins.

## 2.1.11

- Updated `@azure/msal-browser` to 5.30.0, `express-rate-limit` to 8.7.5, and `jose` to 6.2.18, and rebuilt the committed Outlook add-in bundles.
- Upload and deploy the product website in separate dependent jobs to avoid GitHub Pages looking up an artifact before it becomes visible.

## 2.1.10

- Upgrade Alpine packages during Docker builds to pick up security fixes independently of the Node base-image release schedule.
- Remove npm and Yarn from the runtime image, including their separate bundled dependency trees. Application dependencies remain managed by `package-lock.json`.
- Pull fresh base images and disable cached layers for published images; verify the non-root runtime, package-manager removal, and SQLite support in CI.

## 2.1.9

- Updated `@azure/msal-browser` to 5.29.1, `express-rate-limit` to 8.7.4, and `jose` to 6.2.17, and rebuilt the committed Outlook add-in bundles.
- Added verified-commit auto-merging for Dependabot patch/minor groups after both Node CI jobs, dependency auditing, and reported CodeQL/check statuses complete successfully. Ordinary PRs, major updates, and changes beyond dependency version updates remain manual.
- Rebuild Outlook browser bundles inside the Docker build so future automatically merged MSAL updates cannot ship stale committed bundles. Versioned releases remain tag-driven.

## 2.1.8

- Updated `@azure/msal-browser` to 5.29.0, `express-rate-limit` to 8.7.3, `grapesjs` to 0.23.9, and `jose` to 6.2.15, and rebuilt the committed Outlook add-in bundles.
- Patched the MJML dependency tree with `glob` 14.0.2 and `minimatch` 11.0.4 overrides to address GHSA-3g3m-2fjr-6pw4 and GHSA-g3hv-75wg-m249 without downgrading MJML.

## 2.1.7

- Fixed dashboard analytics card spacing so the From-address chart stays near its heading instead of being pushed down by the Outlook client details.
- Limited the platform/version detail list to a keyboard-scrollable area and adapted chart legends to narrow cards.
- Used compact notation for dashboard and chart totals of 10,000 or more, preserving exact counts in tooltips and accessible labels.
- Updated `@azure/msal-browser` to 5.27.0, `express-rate-limit` to 8.7.2, and `jose` to 6.2.14, and rebuilt the committed Outlook add-in bundles.

## 2.1.6

- Updated `@azure/msal-browser` to 5.26.0 and `jose` to 6.2.13, and rebuilt the Outlook add-in bundles.
- Patched compatible transitive `body-parser`, `ip-address`, and `undici` dependencies identified by the dependency audit.
- Updated the production container and release tooling to Node.js 26. CI checks both the minimum supported Node.js 24 runtime and Node.js 26.
- Updated the Pages artifact upload action to v5 and grouped future weekly Dependabot updates by ecosystem, with separate security update groups for npm and GitHub Actions.

## 2.1.5

- Updated `express` to 5.3.0 (Dependabot).
- Updated the GitHub Actions used by CI, release, container and product site workflows to their current major versions (Dependabot).

## 2.1.4

- Updated `@azure/msal-browser` to 5.25.1, `express-rate-limit` to 8.7.1, `grapesjs` to 0.23.8, `jose` to 6.2.12, and the `office-addin-manifest` development dependency to 3.0.1 (Dependabot).
- Rebuilt the Outlook add-in bundles against the updated `@azure/msal-browser`.
- Updated the transitive `fast-uri` dependency to 3.1.9 for GHSA-hrr3-gc8f-f4qj.

## 2.1.3

- Updated the transitive `source-map-js` development dependency (Dependabot).

## 2.1.2

- Added drag-and-drop ordering for administrator-managed professional designations. The saved order now controls both the user picker and the rendered `{{designations}}` value.
- Added keyboard reordering with the Up and Down arrow keys on each designation drag handle.

## 2.1.1

- Added Office-provided client diagnostics to distinguish Classic Outlook for Windows, desktop Outlook for Mac, new Outlook for Windows, Outlook on the web by operating system, iOS/iPadOS, and Android.
- Corrected Outlook on the web on macOS being classified as the desktop Mac client when only a browser user agent was available.
- Added accessible pie charts for Outlook client-family and From-address usage analytics while retaining platform and version detail.

## 2.1.0

- Added administrator-managed professional designations and user self-service selection through the `{{designations}}` merge tag.
- Added an optional default location mapping for staff whose Entra office location is blank.
- Added privacy-preserving, aggregate 30-day analytics for successful deliveries by Outlook client/version and primary versus alternate From address.
- Added automatic in-place migration for existing Cornerstone Signatures 2.0 databases and compatible database imports.

## 2.0.3

- Restored Classic Outlook signature retrieval by serving an absolute signature API URL in the classic runtime.

## 2.0.0

- First public Cornerstone Signatures release.
- Clean v2 database baseline with one-way import from final Siggen schema 13 exports.
- Removed organization-specific staff, taglines, locations, links, assets, domains, tenant identifiers, and deployment hosts.
- Added environment-driven Outlook configuration and manifest generation.
- Added container publishing, release automation, deployment documentation, and AGPL-3.0-only licensing.
