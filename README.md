# motodoc
Motorcycle financial planning, INR, manual inputs, local-only data.

## Run
Node 22+ and npm required. `npm install`, `npm run dev`, open http://localhost:3000. `npm run build` generates static `out/` with offline precache; deploy that folder at the root of an HTTPS static host. `npm start` serves the export. `npm test` runs dependency-free financial tests; `npm run typecheck` checks types; `npx playwright install chromium` then `npm run test:e2e` runs browser tests.

## Architecture
`app/page.tsx` client workspace, `app/style.css` responsive design tokens, `src/engine.ts` pure financial calculations, `public/sw.js` offline service worker, `scripts/precache.mjs` static asset manifest. No backend. LocalStorage is not encrypted; export JSON backups. PDF uses jsPDF. Reports use INR text for PDF font compatibility.

## Assumptions and limitations
On-road price includes initial insurance; annual insurance is a renewal reserve, averaged from purchase. Maintenance is also averaged; no actual service calendar. Interest is nominal reducing balance, fixed rate, monthly payments; extra payments reduce tenure, no lender-specific fees. Ownership is whole years, resale uses reducing-balance depreciation, operating expenses inflate annually. Gross cost includes remaining principal at resale, net subtracts resale. Basic mode uses income share only; advanced default expenses are illustrative and must be replaced. Opportunity returns are hypothetical. Reverse affordability assumes constant running costs and excludes one-time prepayments. Comparison uses last four saved plans. Stress test supports fuel, income and one repair. No live prices. PWA requires successful initial online install and HTTPS (localhost works). Browser storage can be cleared. No analytics.

## Verification status
Financial tests run in the authoring environment. npm registry DNS unavailable there, so dependency install, Next build, TypeScript project check, browser tests and offline verification could not be run. This is an initial implementation, not a certified production release. Planned refinements: full scheduled maintenance, alternative depreciation models, EMI-reduction prepayment, job-loss timeline, detailed scenario reports, accessibility audit, and richer recommendation simulations. Stack simplified to React state, CSS and native Node tests rather than adding unused libraries. No lockfile until npm install succeeds.

## v1.1 update
Riding gear has separate upfront categories and optional periodic replacement costs. Existing gear field remains other equipment/accessories; avoid entering the same amount twice. Replacement is charged at the end of each selected interval, including the final ownership year. Regular monthly commitment excludes one-time loan prepayments; peak commitment includes them. Older saved plans receive new defaults. Type inference fix is included. Run npm install, npm test, npm run typecheck, npm run test:e2e and npm run build before release. Browser and full build verification were not performed for this revision in the authoring environment.
