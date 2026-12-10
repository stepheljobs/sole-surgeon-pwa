# Sole Surgeon Sales Module

A mobile-first PWA order form (React) backed by a Cloudflare Worker (Hono) that proxies the existing Sole Surgeon Airtable base. The Airtable token lives only in the Worker.

```
apps/web         React + Vite + Tailwind PWA (390 px mobile first)
apps/api         Hono Worker: /api/v1/health today; catalog and orders come in later epics
packages/shared  Zod schemas and types used by both (the API contract)
scripts          Secret scan, post-deploy smoke test
```

## Quickstart

```bash
npm ci                                                                        # 1. setup
cp apps/api/.dev.vars.example apps/api/.dev.vars && cp apps/web/.env.example apps/web/.env.local   # 2. configure
npm run dev                                                                   # 3. run
```

Then open http://localhost:5173 (PWA) and http://localhost:8787/api/v1/health (Worker).

Verification status: steps 1 and 3 were executed in the hosted sandbox (`npm install`, and `npm run dev` starting Vite on 5173 and Wrangler on 8787). Step 2 is unverified in the hosted sandbox (writing `.env`-style files is blocked there); it is a plain file copy.

Edit `apps/api/.dev.vars` and put a token for the development Airtable base in it (see below). Without real values the Worker still starts; `/api/v1/health` reports `"airtable": "unreachable"`.

## Environment variables

| Name | Where | Purpose |
|------|-------|---------|
| `AIRTABLE_TOKEN` | Worker secret (`apps/api/.dev.vars` locally) | Personal access token for one base, scopes `data.records:read` and `data.records:write` only. |
| `AIRTABLE_BASE_ID` | Worker secret | Base ID such as `appXXXXXXXXXXXXXX`. |
| `TURNSTILE_SECRET` | Worker secret | Cloudflare Turnstile secret key (used by the orders epic). |
| `ALLOWED_ORIGIN` | `wrangler.jsonc` var | The one PWA origin CORS allows. |
| `AIRTABLE_MAPPING_CHECK` | `wrangler.jsonc` var | `true` verifies the Airtable field mapping on the first request. |
| `VITE_API_BASE_URL` | `apps/web/.env.local` / CI variable | Worker base URL used by the PWA, no trailing slash. Browser-visible; never put secrets in it. |

If a required Worker setting is missing, every `/api/v1` request answers 500 with a message that names the missing setting (never its value).

## Commands

| Command | What it does |
|---------|--------------|
| `npm run dev` | PWA on 5173 and Worker on 8787 together. |
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript across all packages. |
| `npm test` | Unit tests for shared, Worker (inside the Workers runtime) and PWA, plus script tests. |
| `npm run test:e2e` | Worker end-to-end check (boots `wrangler dev`) and the PWA smoke test at 390 px (Playwright; run `npx playwright install chromium` once). |
| `npm run build` | Dry-run Worker bundle and the PWA production build. |
| `npm run scan:secrets` | Fails if an Airtable token appears in `apps/web/dist`. |

## Airtable setup (owner tasks)

1. Duplicate the production base into a development base, or create a test base with 5 to 10 catalog items (at least one product, one service and one with no photo).
2. Confirm table and field names against `apps/api/src/airtable/field-mapping.ts`. If a name differs, change it there; nothing else needs to change. Confirm line items live in a separate `Order Items` table (the assumption recorded in `docs/375-database-schema-v1.1.1.md`).
3. Add the fields the Worker writes if missing: `Source` and `Idempotency Key` on Orders, and the `Order Items` table.
4. Create a personal access token scoped to that one base with `data.records:read` and `data.records:write` only, and put it in `apps/api/.dev.vars`.
5. Start `npm run dev` and call `/api/v1/health`. Any other `/api/v1` route first verifies the mapping; a wrong field name or type is reported in the 500 response and in the Worker log, by name.

## Deployment (Cloudflare)

Pull requests run CI and get a Pages preview. Merging to `main` deploys to staging, smoke-tests it, then deploys to production (add required reviewers to the `production` GitHub environment for a manual gate).

One-time setup:

1. In GitHub, add repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, and optionally `AIRTABLE_TOKEN` (used only so CI can scan build output for it).
2. Add repository variables `STAGING_API_URL`, `PRODUCTION_API_URL` (the deployed Worker URLs) and optionally `CLOUDFLARE_PAGES_PROJECT` (default `solesurgeon`). Create GitHub environments `staging` and `production`.
3. Create the Pages project once: `npx wrangler pages project create solesurgeon --production-branch=main`.
4. Set Worker secrets for each environment (you are prompted for the value; nothing is stored in the repository):

   ```bash
   cd apps/api
   npx wrangler secret put AIRTABLE_TOKEN --env staging
   npx wrangler secret put AIRTABLE_BASE_ID --env staging
   npx wrangler secret put TURNSTILE_SECRET --env staging
   npx wrangler secret put AIRTABLE_TOKEN --env production
   npx wrangler secret put AIRTABLE_BASE_ID --env production
   npx wrangler secret put TURNSTILE_SECRET --env production
   ```

5. Update `ALLOWED_ORIGIN` for `staging` and `production` in `apps/api/wrangler.jsonc` if your Pages domain differs from `solesurgeon.pages.dev`.

Use separate Airtable bases (or tokens) for staging and production.
