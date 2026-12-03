# Deployment runbook

This is the one-time, account-level setup CONTRIBUTING.md assumes already exists ("Merging to `main` deploys to staging automatically"). It can't be done from a code change or a PR — it needs someone with admin access to the `edoc-riksu` GitHub org and a Vercel account to click through it once. Written so that person doesn't have to reconstruct it from scratch.

## 1. Connect the repo to Vercel

1. Sign in to [vercel.com](https://vercel.com) with an account that has (or can get) access to the `edoc-riksu` GitHub org.
2. **Add New... -> Project**, import `edoc-riksu/edoc`.
3. Framework preset: Next.js (auto-detected). Set **Root Directory** to `edoc-galaxy`: the web app lives in that folder, and the repo root has no `package.json`. Build command, output directory and install command can stay default.
4. Do not deploy yet — set environment variables first (next section), then deploy.

This single step is what makes "every merge to `main` auto-deploys to staging" and "every PR gets a preview URL" true — it's handled by Vercel's GitHub integration, not by a GitHub Actions workflow.

## 2. Environment variables (per CONTRIBUTING.md's environments table)

In the Vercel project's **Settings -> Environment Variables**, add, per environment:

| Variable | Development | Preview (per-PR) | Production |
| --- | --- | --- | --- |
| `DATABASE_URL` | dev DB branch | a per-PR or shared staging DB branch | production DB connection string |
| `AUTH_SECRET` | any local value | a real random secret | a real random secret (different from preview) |
| `APP_ENV` | `development` | `staging` | `production` |

Generate `AUTH_SECRET` values with something like `openssl rand -base64 32` — don't reuse the same value across environments.

Never put real values in `.env.example` or any committed file — see `.gitignore` and `CONTRIBUTING.md`'s Secrets section.

## 3. Provisioning the database

No Postgres instance exists yet for any environment. Pick one managed provider (Neon, Supabase and Vercel Postgres all work fine with Prisma) and:

1. Create a **production** database and a **staging** database (separate instances, not just separate schemas — this matches the environments table in `CONTRIBUTING.md`).
2. For local development, each person creates their own branch/database (or uses the provider's branching feature) and points their own `.env.local` at it.
3. Put each environment's connection string into the matching Vercel environment variable from step 2.
4. Once `DATABASE_URL` is live for an environment, run `npm run db:migrate:deploy` from inside `edoc-galaxy/` (migrations are in `edoc-galaxy/prisma/`) against it to create the `users` and `progress` tables.

## 4. Production releases

Per `CONTRIBUTING.md`: production deploys from a tagged release (`v0.3.0`-style) and needs two approvals. In Vercel, set the **Production Branch** to track tags rather than `main` directly if it isn't already, or confirm the team's intended flow (tag -> promote the corresponding deployment to production in the Vercel dashboard) and document whichever is chosen here.

## 5. Confirming it worked

Once connected, `GET /api/health` (in `edoc-galaxy/src/app/api/health/`) on both the staging and production URLs should return `{"status":"ok", ...}`. If it returns a 503 with `checks.env: "error"` and a missing-env-var message, an environment variable from step 2 is missing for that environment; `checks.database: "error"` means the database can't be reached (section 13).

## 6. Gotcha: a leftover Neon marketplace integration silently overrides `DATABASE_URL`

If sign-up/sign-in fail live with `P2021: table does not exist`, even though `DATABASE_URL` in **Settings -> Environment Variables** is set correctly and the target database's tables genuinely exist, check **Settings -> Storage** for a connected Neon integration (it can be connected even if its own page shows a "Connect to Project" button — that button offers connecting *another* project, it doesn't mean this one is disconnected).

A connected Neon/Postgres marketplace integration injects its own `DATABASE_URL` (plus a dozen `DATABASE_PG*`/`DATABASE_POSTGRES_*` variables) into every build, and this takes priority over the project's own manually-set `DATABASE_URL` — even over a value forced via `vercel deploy --env`. The symptom is identical no matter how many times you edit or redeploy. Confirm by hitting a route that prints `process.env.DATABASE_URL`'s hostname at runtime; if it doesn't match what you set, look for a connected Storage integration and remove it (Settings -> Storage -> the integration -> Settings -> Delete).

## 7. Gotcha: intermittent `Can't reach database server` from a cross-region Vercel/Neon pairing

Our Vercel functions run in `iad1` (US East), but the Neon databases are in `ap-southeast-1` (Singapore). That round-trip, combined with Neon's free-tier compute suspending after a few minutes idle and taking a moment to wake back up, can make the *first* connection after idle time out even though the database is healthy (confirm it's not an outage by running `SELECT 1;` directly in Neon's SQL Editor - it'll work fine even while the app is failing). Fix: append `&connect_timeout=30` to `DATABASE_URL` to give Postgres connections more time to establish before giving up.

## 8. Baseline API response times (plan Day 20)

Measured directly against `edoc-drab.vercel.app` (staging), given the cross-region setup in section 7:

| Route | Cold (after idle) | Warm |
| --- | --- | --- |
| `GET /api/health` | ~1.4s | - |
| `GET /api/planets` | ~3.1s | ~0.5-0.6s |
| `GET /api/modules` | ~0.8s | - |
| `GET /api/modules/[slug]` | ~1.2s | - |
| `GET /api/encounters/[id]` | ~1.2s | - |
| `POST /api/auth/signin` | ~1.1s | ~0.6-0.8s |
| `GET /api/auth/me` (no session, no DB call) | ~0.3s | - |

Cold numbers (first request after a few idle minutes) running up to ~3s are expected and come from section 7's cross-region/compute-wake cost, not a code problem. If warm requests start exceeding ~1-1.5s, that's the signal something regressed - these numbers are the baseline to compare against.

**Caching (plan Day 39).** The module and encounter index only changes on a re-seed, so `/api/planets`, `/api/modules`, `/api/modules/[slug]`, `/api/encounters/[id]` and the module lock check read it through a 60-second in-memory cache per server instance (`src/lib/server/readCache.js`). `/api/planets` and `/api/encounters/[id]` are the same for everyone, so they also send `Cache-Control: public, s-maxage=60, stale-while-revalidate=300` and Vercel's CDN serves repeats without running the function. Anything about one player (lock state, progress, stats) is never cached. **After a re-seed, allow about a minute** for every instance and the CDN to show the new index, or redeploy to clear it at once.

## 9. Staging checked under load (plan Day 26)

Ran 25 concurrent requests against `edoc-drab.vercel.app` for each read route - no errors, but latency rises under concurrency (expected: more parallel serverless instances each paying the cross-region DB cost from section 7, not a bug):

| Route | 1 request (warm) | 25 concurrent |
| --- | --- | --- |
| `GET /api/planets` | ~0.5-0.6s | ~2.8-4.4s |
| `GET /api/modules` | ~0.8s | ~1.2-2.6s |

No 500s or dropped requests at this concurrency. Fine for our current traffic; re-check if it ever climbs past ~50 concurrent real users.

**Real gap found — sign-in/sign-up/submission rate limiting does not hold under concurrent requests.** `rateLimit()` (`edoc-galaxy/src/lib/server/rateLimit.js`) keeps its counters in a plain in-memory `Map`, and its own comment says so: "fine for a single dev process ... a real backend brings its own real rate limiter." Confirmed live on staging:

- 12 sign-in attempts sent **one at a time** (300ms apart): attempts 1-8 got `401`, attempts 9-12 correctly got `429` (limit is 8/10min) - works as intended when requests are sequential.
- 15 sign-in attempts sent **all at once** (concurrent): **all 15 got `401`, zero got `429`.**

Cause: Vercel can run multiple separate instances of the function side by side under concurrent load, and each instance has its own private memory - so each one counts attempts independently instead of sharing one real count. The same in-memory design backs the submission rate limiter from Day 13, so it almost certainly has the same gap under concurrent submissions.

Not a correctness bug in normal single-user play (confirmed working sequentially), and not urgent today - the plan already schedules the real fix at Week 6 Day 37 ("Cost controls on code execution") and Week 7 Day 43 ("Rate limits and abuse checks"). The real fix is a shared counter all instances read from (e.g. a Redis/Upstash counter, or a Postgres row with an atomic increment) instead of in-memory. Flagging now so it's not forgotten, not fixing it today - fixing it today would be ahead of the plan's own schedule for this.

**Fixed (plan Day 37).** Sign-in, sign-up and submission limits now count in Postgres (`rate_limit_buckets`, migration `20261114120000_add_rate_limit_buckets`) through `sharedRateLimit()` in `src/lib/server/rateLimit.js`: one atomic insert-or-update per request, timed by the database clock, so every instance shares one count. If the database can't be reached, it falls back to the old per-instance counter rather than blocking everyone. Submissions also have a **daily budget of 300 per player** (24-hour window) as a cost control on sandbox time. To re-check: repeat the 15-concurrent sign-in test above; attempts beyond the 8th should now get `429`.

Still open: practice **Run** goes from the browser straight to the execution service (`NEXT_PUBLIC_EXECUTION_API_URL`), so it isn't limited per player here. Backend 1's concurrency cap (#93) bounds the cost on the server side; routing Run through a proxy like Submit would need a console change (Frontend 2).

**Abuse checks (plan Day 43).** All limits and body-size caps now live in `edoc-galaxy/src/lib/server/abuseLimits.js`. Sign-in is limited per IP and email (8 per 10 min), per account (20 per hour, against guessing spread over many IPs) and per IP (40 per 10 min, against one machine trying many accounts). Sign-up is limited per IP hourly and daily, callsign checks per IP (they reveal whether an account exists), profile saves per player, and submissions also per IP (200 per 5 min, so a classroom on one school IP still fits). Request bodies are capped (16 KB for sign-in and sign-up, 400 KB for profile, 256 KB for submissions): too large gives 413, malformed gives 400 or 422 instead of a 500. The stored limit keys keep only the kind of limit readable (`signin-account:...`) and hash the email or IP, so `rate_limit_buckets` holds no personal data. Each block is logged as `rate limited` with its kind and no personal data, which MONITORING.md uses to count abuse.

## 10. Execution service (`backend/`)

The Python service that runs and judges a player's code. It is **not** deployed by Vercel: it needs Docker, and Piston (the sandbox it runs code in) needs a privileged container, which Vercel and most app platforms don't allow. It runs on its own small server; the Vercel site calls it over HTTPS.

**Host: a single Linux VPS running Docker** (Hetzner, DigitalOcean or similar). *Proposed by Backend 1, to be confirmed with Backend 2; replace this line with the final choice, the monthly cost and who owns the account.* Suggested size to start: 2 vCPU and 2 GB RAM or more, Ubuntu LTS. Re-check after the load test on plan Day 25.

```
Browser / Vercel  --HTTPS-->  Caddy  -->  backend (FastAPI)  -->  Piston (sandbox)
                              :443         internal only          internal only
```

Only Caddy is reachable from the internet. Piston and the backend have no published ports. **Never publish Piston's port 2000:** it runs untrusted code and has no authentication.

### One-time setup

1. Create the server and a DNS name that points at its public IP (for example `api-staging.<our-domain>`). With no domain yet, `<ip-with-dashes>.sslip.io` works (for `203.0.113.5` use `203-0-113-5.sslip.io`).
2. Install Docker (the official convenience script or the Docker apt repository), then allow only SSH and web traffic: `ufw allow 22 && ufw allow 80 && ufw allow 443 && ufw enable`.
3. Clone the repo and configure it:
   ```bash
   git clone https://github.com/edoc-riksu/edoc.git && cd edoc/backend
   cp staging.env.example .env.staging
   nano .env.staging     # set EDOC_DOMAIN and CORS_ALLOWED_ORIGINS
   ```
   `CORS_ALLOWED_ORIGINS` must contain the exact web app URL(s), with no trailing slash. `CORS_ALLOWED_ORIGIN_REGEX` lets Vercel preview URLs call it; leave it empty to disallow previews. `MAX_CONCURRENT_EXECUTIONS` (default 8) is how many code runs may be inside Piston at once; leave it unless the load test says otherwise.
4. Start it:
   ```bash
   docker compose -f docker-compose.staging.yml --env-file .env.staging up -d --build
   ```
5. Install Python into Piston once (it ships with no languages; the package is kept in a volume, so this survives restarts):
   ```bash
   docker compose -f docker-compose.staging.yml --env-file .env.staging exec backend \
     python -c "import httpx; print(httpx.post('http://piston:2000/api/v2/packages', json={'language':'python','version':'3.10.0'}, timeout=300).text)"
   ```
6. Point the web app at it. In Vercel, **Settings -> Environment Variables**, set for Preview and Production: `NEXT_PUBLIC_EXECUTION_API_URL` (used by the browser for Run) and `EXECUTION_API_URL` (used by the server for Submit) both to `https://<EDOC_DOMAIN>`. Redeploy so the new values are picked up.

### Check that it works

```bash
curl https://<EDOC_DOMAIN>/health
# -> {"status":"ok"}

curl https://<EDOC_DOMAIN>/health/ready
# -> {"status":"ok","piston":"ok","python_version":"3.10.0","encounters":48,"executions":{"running":0,"max":8}}

curl -s https://<EDOC_DOMAIN>/api/v1/submissions -H 'content-type: application/json' \
  -d '{"encounter_id":"py-001","code":"a, b = map(int, input().split())\nprint(a + b)"}'
# -> "verdict":"ACCEPTED" with "score":{"earned":100,"total":100}
```

Then open the web app, run code in the console and submit once. If `/health` works but `/health/ready` returns 503 (or a submission returns `SYSTEM_ERROR`), look at its `piston` field: `unreachable` means the execution service can't reach Piston, `python_missing` means Python isn't installed in Piston yet (step 5). Point the uptime monitor at `/health/ready`, not `/health`. If the browser console shows a CORS error, the site's URL isn't in `CORS_ALLOWED_ORIGINS`.

### Updating and operating

- Deploy a new version: `git pull && docker compose -f docker-compose.staging.yml --env-file .env.staging up -d --build`.
- Logs: `docker compose -f docker-compose.staging.yml logs -f backend`. Logs contain encounter id, verdict and runtime, never the player's code.
- The service has no login and no rate limiting yet: anyone who can reach the URL can run code. Rate limits and cost controls are Backend 2's work (plan Day 37); until then keep the URL out of public places.
- Production will be a second server and stack with its own `.env.staging`-style file, following the environments table in `CONTRIBUTING.md`.

## 11. Backup and restore (plan Day 19)

Neon keeps a history of every change to a branch for its history retention window (set per project in the Neon console; check it covers at least 1 day on staging and 7 days on production). A restore is a **new branch created from a past point in time**, so restoring never overwrites the live database.

### Restore drill (run once per environment, and again after big schema changes)

1. In the Neon console, open the project, then **Branches -> Create branch**. Parent: the live branch (e.g. staging's `main`). Choose **Past data**, pick a time a few minutes ago, and name it `restore-test-<date>`.
2. Copy both **direct** (non-pooled) connection strings: the live branch's and the new branch's.
3. From `edoc-galaxy/`, compare them (read-only on both):
   ```bash
   SOURCE_DATABASE_URL="<live direct url>" RESTORED_DATABASE_URL="<restore-test direct url>" \
     node scripts/check-restore.mjs
   ```
   It prints row counts for `users`, `progress`, `attempts`, `modules` and `encounters` on both sides and the latest attempt time. A restore from a past point may have fewer rows than live (anything written since), never more and never a missing table. Add `--exact` when the restore point is "now" and the counts must match.
4. Sign in to a preview deploy pointed at the restored branch with a known test account and check its profile numbers, if you want an end-to-end proof.
5. Record the result in the table below, then delete the `restore-test-*` branch.

| Date | Environment | Restore point | Result | By |
| --- | --- | --- | --- | --- |
| _not run yet_ | staging | | | |

### Real restore (data was lost or damaged)

1. Find the last good time (Vercel logs, the `attempts.createdAt` of the last good write).
2. Create a branch from that point as in step 1, check it with `check-restore.mjs`, then point Vercel's `DATABASE_URL` for that environment at the restored branch's connection string and redeploy. Keep the damaged branch until the cause is understood.
3. Anything written after the restore point is gone; say so in the team channel.

## 12. Migrations that keep player data safe (plan Day 32)

`node scripts/check-migration-safety.mjs` fails if a migration in `edoc-galaxy/prisma/migrations/` can lose or rewrite saved data: `DROP TABLE`/`COLUMN`, `TRUNCATE`, `DELETE`, `UPDATE ... SET`, `RENAME`, a column type change, `SET NOT NULL`, or a new `NOT NULL` column with no `DEFAULT`. CI enforces the same rule on every pull request through `npm test` (`src/lib/server/migrationSafety.test.js` checks every migration in the repo); run the script for a readable report before you push.

Write migrations so they don't need any of these:

- **Add, don't change.** New columns are nullable or have a `DEFAULT` (as `hintsUsed` and `elapsedMs` did). New tables are always fine.
- **Rename or retype in steps.** Add the new column, deploy code that writes both and reads the new one, backfill, and only drop the old column in a later release.
- **Never edit a migration that has been deployed.** Add a new one.

If a destructive step is truly needed:

1. Make a backup branch of production first (section 11, restore point "now").
2. Add this line to the migration, with the reason and the backup branch name:
   ```sql
   -- migration-safety: reviewed old column unused since #NN, backup branch pre-drop-2026-11-10
   ```
   A bare marker with no reason does not pass.
3. Get a second approval on the pull request and say so in the team channel before merging (`CONTRIBUTING.md`: database changes).

Deploy order stays: `npm run db:migrate:deploy` against the environment (direct connection string), then the code that uses it.

## 13. Health check and alerts (plan Day 34)

`GET /api/health` checks the environment variables and runs `SELECT 1` against the database (3 s limit) on every request; it is never cached.

| Response | Meaning |
| --- | --- |
| `200 {"status":"ok","checks":{"env":"ok","database":"ok"},"databaseMs":...}` | Healthy |
| `503`, `checks.env: "error"` | A required variable is missing (section 2); the message names it |
| `503`, `checks.database: "error"` | The database didn't answer within 3 s. The real error is in the Vercel function logs, not the response |

A slow `databaseMs` on the first call after idle is the compute waking up (section 7), not an outage.

### Alerts to set up (once per environment)

1. **Uptime monitor.** In a free uptime service (UptimeRobot, Better Stack or similar), add an HTTP monitor for `https://<site>/api/health`: every 5 minutes, alert when the status is not 200 **twice in a row** (one cold-start timeout is expected), notify the team email or channel.
2. **Execution service.** A second monitor for `https://<EDOC_DOMAIN>/health` (section 10) with the same rule.
3. **Vercel.** Turn on deployment failure notifications for the project (Settings -> Notifications) so a broken build is noticed.
4. **Neon.** Turn on the project's usage emails so we hear before hitting the compute or storage limit.

Record who owns each alert here:

| Alert | Where | Notifies | Owner |
| --- | --- | --- | --- |
| Site health (staging) | _to set up_ | | Backend 2 |
| Site health (production) | _to set up_ | | Backend 2 |
| Execution service health | _to set up_ | | Backend 1 |
