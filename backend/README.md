# edoc backend — Backend 1 (execution, judging, scoring)

Day 1 vertical slice: a player's Python code is executed through a
self-hosted Piston instance, judged against an encounter's test cases, and
scored server-side. The backend is the sole source of truth for verdicts —
the frontend never computes a score.

## Architecture

```
Frontend
   |
FastAPI (app/api)
   |
JudgeService / ExecutionService (app/services)
   |
TestHarness (app/judge)  --uses-->  Comparator (app/judge/comparator.py)
   |
PistonClient (app/execution/piston_client.py)
   |
Piston (self-hosted, Docker)
   |
Isolated Python execution
```

- **PistonClient** is the only thing that knows Piston's wire format. It
  normalizes every response into our own `ExecutionResult` — nothing else in
  the app touches Piston's JSON shape.
- **TestHarness** runs a submission against a list of test cases and judges
  each one with the comparator. It knows nothing about scoring or HTTP.
- **scoring_service** turns a list of per-test outcomes into points and one
  overall `Verdict`, using a fixed priority order (`SYSTEM_ERROR` >
  `COMPILATION_ERROR` > `TIME_LIMIT_EXCEEDED` > `RUNTIME_ERROR` >
  `WRONG_ANSWER` > `ACCEPTED`).
- **JudgeService** (SUBMIT) and **ExecutionService** (RUN) are the two
  entry points. RUN only ever touches sample tests and returns an
  informational, unscored result; SUBMIT runs sample + hidden tests and
  returns the authoritative verdict.
- **EncounterService** loads encounters from versioned JSON files under
  `encounters/`. No database yet — this is the seam where Backend 2's
  persistence layer plugs in later without any API change.

## API endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Liveness check (process is up). Cheap, never touches Piston; Docker uses it |
| GET | `/health/ready` | Readiness check: 200 only when Piston answers, has the Python runtime we ask for, and encounters are loaded. Otherwise 503 with the reason. Also reports runs in progress vs the cap. Use this one for the uptime monitor and after a deploy |
| GET | `/api/v1/encounters?module=` | Encounter summaries in play order (id, title, difficulty, order, main concept) - no problem text or tests |
| GET | `/api/v1/encounters/{id}` | Public encounter view (prompt, starter code, sample tests only — never hidden tests, hints, or the failure explanation) |
| POST | `/api/v1/encounters/{id}/hints` | One hint level (1 nudge, 2 approach, 3 walkthrough), asked in order. Body `{level, highest_level_asked}`; 409 if a level is skipped. `cost.stars` is 1, 2 or 4 by level (0 if the level was already asked) |
| POST | `/api/v1/executions/run` | RUN — code against sample tests only, unscored |
| POST | `/api/v1/submissions` | SUBMIT — code against sample + hidden tests, scored, authoritative |

Full schemas are in `/docs` (Swagger UI) once the server is running.

## Encounter format

See `encounters/python/py-001/v1.json` for a full example. Each encounter
is a versioned JSON file at `encounters/{language}/{id}/v{n}.json`, validated
against the `Encounter` Pydantic model in `app/schemas/encounter.py`. Hidden
test inputs/outputs, hints, and the failure explanation are stripped before
anything is returned to a client — enforced by `EncounterPublic`, a
separate model the API is typed to return instead of `Encounter`.

Writing a new encounter? See [AUTHORING.md](AUTHORING.md).

## Verdicts

`ACCEPTED`, `WRONG_ANSWER`, `RUNTIME_ERROR`, `TIME_LIMIT_EXCEEDED`,
`COMPILATION_ERROR`, `SYSTEM_ERROR`. Python has no separate compile stage in
Piston, so `COMPILATION_ERROR` is unused for now but kept for when another
language is added.

**Documented assumption:** Piston doesn't return an explicit "timed out"
flag. We treat "no exit code + a kill signal present" as a timeout
(`app/execution/piston_client.py::_normalize`). This is indistinguishable
from an OOM kill in the raw response, **and also from Piston's own output-size
kill** (`PISTON_OUTPUT_MAX_SIZE`, raised to 64 KB in `docker-compose.yml` -
see below) - all three currently surface as `TIME_LIMIT_EXCEEDED`. Confirmed
by testing: printing 10,000 characters triggered Piston's own
`"stdout length exceeded"` / status `OL` *before our run_memory_limit or
truncation logic ever ran*. Not a correctness risk for our own ~40 short
encounters, but worth a real `OUTPUT_LIMIT_EXCEEDED` verdict if any future
encounter produces genuinely large output.

## Security

This service executes untrusted player code. Rules enforced in this
codebase:
- No `exec()`/`eval()` anywhere in the application process.
- Player code only ever runs inside Piston's sandbox, never in the FastAPI
  process itself.
- `run_timeout` and `run_memory_limit` (256 MB by default, `run_memory_limit_bytes`
  in `app/core/config.py`) are always passed to Piston per request.
- `encounter_id` is validated against `^[a-z]+-\d{3}$` everywhere it's
  accepted (request bodies and the path parameter) - `EncounterService`
  builds a filesystem `glob()` from this value, so this pattern rules out
  path traversal and glob metacharacters, not just malformed IDs.
- `code` is capped at 20,000 characters in request models.
- `RunResponse` stdout/stderr are truncated to `run_output_char_limit`
  (4,000 chars) before being returned - truncation happens only on the
  response, never before scoring, so it can't affect correctness.
- Hidden test inputs/outputs and hints are never serialized into any API
  response (see `EncounterPublic`, `SubmissionResult`, `RunResponse`). The
  failure explanation is sent only in a submission's `defeat` object, and
  only when the player's code was wrong (never for an accepted run or a
  `SYSTEM_ERROR`).

**Not claimed:** this is not a statement that the system is
production-secure. Piston's own sandbox (isolate/cgroups, run as configured
in its Docker image) is the actual isolation boundary, and that has not
been audited here. Network egress from the Piston container, resource
limits under concurrent load, and abuse/rate-limiting are explicitly out of
scope for Day 1 (rate limiting is Backend 2's "costs and rate limits"
responsibility).

**Local development only:** the Piston container in `docker-compose.yml`
runs `privileged: true` (required for its sandboxing) with port 2000
exposed and no authentication in front of it. This is fine on a laptop but
must not be exposed as-is on any shared/staging/production host - it needs
to sit behind a network boundary (not publicly routable) before that
happens, which is a deploy/infra decision for whoever owns that
environment.

## Logging

Structured-ish logging via the standard `logging` module
(`app/core/logging.py`). Submission/execution logs include encounter ID,
submission ID, verdict, and runtime — never the player's source code or
hidden expected outputs.

## Run paths (plan Day 12)

Code runs in two places. The **server** (Piston, Python 3.10) does every scored
run and the "run against the samples" practice run. The **browser** (Pyodide,
`edoc-galaxy/src/lib/pyDebugRunner.js`, the debug console with the player's own
input) is practice only: it never touches the judge, hull, attempts or score.
For a player the two must give the same result, so:

- **Check:** from `edoc-galaxy/`, `npm install --no-save pyodide@0.26.2`, then
  `PYTHON=python3.10 node scripts/check-run-parity.mjs`. It runs the reference
  solution of every encounter on every test input, plus 18 small programs that
  are easy to get different, in both places, and fails if what they print
  differs. It uses the server's comparison rules (`app/judge/comparator.py`:
  line endings unified, trailing spaces and trailing blank lines ignored).
  Last run, 2026-11-12, against Python 3.10 and Pyodide 3.12.1: 40 encounters
  (py-001 to py-040), 280 runs, no differences.
- **What the browser runner does to match the server:** stdin is the test input
  exactly as given, so `input()` and `sys.stdin.read()` see the same text; every
  run starts with an empty set of variables; all output arrives, including text
  with no newline at the end; and a program that never ends is stopped
  (`timedOut: true`, with a plain message) instead of freezing the page. Before
  this, text printed with `end=""` was lost and then appeared in the next run,
  a variable from one run was visible in the next, and an endless loop froze
  the page, because the page's own timer never fires while Python runs.
- **How the stop works, and the one thing that can still beat it:** a line-event
  hook in `sys.monitoring` (Python 3.12, which is what Pyodide 0.26 is) raises a
  `BaseException` on every line of the player's code after the limit. A
  first version used `sys.settrace`, which Python switches off after it raises
  once, so a loop wrapped in a bare `except:` or `except BaseException:` (a
  "read until the end" loop that catches the `EOFError` is the likely
  accident) caught that one raise and ran forever; Frontend 2 found this in
  review of #98. Seven loop shapes are now in the parity check. What can
  still hang the page: a program that deliberately switches the hook off
  (`sys.monitoring`) and one long step inside Python that never reaches
  another line, such as a huge power. The real fix for those is a Web Worker
  with an interrupt buffer, which can be stopped from outside.
- **Still different, on purpose or not fixable in the browser:** Pyodide is
  Python 3.12 and the server is 3.10, so a few error messages read differently;
  the error text is a short message without the file name and line of the
  server's traceback; there is no memory limit in the browser; the browser's
  time limit is 5 seconds (the hook slows Python down a little) against the encounter's
  own limit (usually 2 seconds) on the server; and `sys.exit()` shows as an
  error message.
- **Rule for changes:** if `pyDebugRunner.js` or the server's run settings
  change, run the check again before merging.

## Running it

### With Docker (full stack, including Piston)

```bash
docker compose up --build
```

Piston ships with no language packages installed. After the `piston`
container is up, install Python once:

```bash
curl -X POST http://localhost:2000/api/v2/packages \
  -H "Content-Type: application/json" \
  -d '{"language":"python","version":"3.10.0"}'
```

The backend is then at `http://localhost:8000`, docs at
`http://localhost:8000/docs`.

PostgreSQL and Redis are defined in `docker-compose.yml` for Backend 2 and
future use, but **nothing in `app/` talks to them yet** — see "Deferred"
below.

### Without Docker (API only, no code execution)

```bash
python -m venv .venv
.venv/Scripts/activate   # .venv/bin/activate on macOS/Linux
pip install -r requirements.txt
uvicorn app.main:app --reload
```

`/health`, `/docs`, and `GET /api/v1/encounters/{id}` all work without
Piston. `POST /api/v1/executions/run` and `POST /api/v1/submissions` will
return `503` / a `SYSTEM_ERROR` verdict respectively if Piston isn't
reachable at `PISTON_BASE_URL` (default `http://localhost:2000`) — this is
a real, tested code path, not a guess.

### Tests

```bash
pytest tests/unit          # no Piston required
pytest -m integration       # requires a running, package-installed Piston (see above)
```

## Verified end-to-end (2026-10-06)

Full stack brought up with `docker compose up --build`, Python 3.10.0
installed into Piston, and confirmed live:

- `GET /health` → `{"status":"ok"}`
- `GET /api/v1/encounters/py-001` → hidden tests/hints/failure_explanation
  correctly absent
- `POST /api/v1/executions/run` with a correct solution → both sample
  tests pass, real stdout/stderr returned from the sandboxed run
- `POST /api/v1/submissions`: correct solution → `ACCEPTED`, 100/100;
  `print(a-b)` instead of `print(a+b)` → `WRONG_ANSWER`, 20/100;
  `raise ValueError(1)` → `RUNTIME_ERROR`, 0/100
- `pytest tests/unit` (21 tests) and `pytest -m integration` (4 tests,
  against the live containers above) — **25/25 passing**

Earlier in this project, Docker wasn't available and the public Piston
demo API had gone whitelist-only, so this path was implemented and unit
tested against mocked responses built from Piston's real documented API
shape, but not run live. It has since been verified for real, as above.

## Sandbox limits (plan Day 16)

`pytest -m integration` includes `tests/integration/test_sandbox_limits.py`,
which sends misbehaving code through the real service and checks that every
case ends in a normal answer, never a hang or a crash, and never in
`ACCEPTED`.

**Run on 2026-10-28** in a GitHub Codespace against the stock Piston
image with Python 3.10.0 installed, backend at `main` before PR #50. 9 of the
10 integration tests passed; the one failure is explained below.

| Case | What the test sends | Result |
| --- | --- | --- |
| Infinite loop, Submit | `while True: pass` | Stopped. `TIME_LIMIT_EXCEEDED`, score 0. Measured before Day 52: about 11 s wall time, one 2 s timeout per hidden test. Since Day 52 the tests after the first timeout are not run (about 2 s). |
| Infinite loop, Run | the same | Returned instead of hanging; no test passed. |
| Memory hog | asks for about 2 GB (limit 256 MB) | Stopped. The test accepts `RUNTIME_ERROR` or `TIME_LIMIT_EXCEEDED`, because Piston can report a memory kill as a timeout. |
| Huge output | prints 500,000 characters | Stopped. Response stayed within the output limit plus slack. |
| Network | `urlopen('http://example.com')` | Did not end in `ACCEPTED`. The test accepts any failure verdict, so it shows the call failed, not why (blocked network or no DNS). |
| Service afterwards | health check and a correct solution | Still answers; `ACCEPTED`. |

The failure: `test_infinite_loop_is_stopped_and_reported_as_time_limit`
asserts that the response has a `defeat` field, which was added by PR #50
(Day 19) and was not on `main` yet. The sandbox behaved correctly in that
case (the log shows `verdict=TIME_LIMIT_EXCEEDED score=0/100`). Re-run it on
a checkout that includes #50 to see all 10 pass.

**Not covered:** this was a codespace, not the staging server, so it does not
show that staging is deployed or that its Docker host allows the same limits.
Also not tested: fork bombs, writing to disk, many players at once (plan
Day 25 load test), and whether the 256 MB memory limit is enforced when the
code allocates gradually instead of in one go.

**Setup notes from this run:**

- Port 2000 was already in use in the codespace, so Piston ran on 2001 and
  the tests were run with `PISTON_BASE_URL=http://localhost:2001`.
- Python 3.14 (the codespace default) cannot install the pinned
  `pydantic-core`; a Python 3.12 virtual environment worked.

## Concurrency cap (plan Day 41)

Piston runs on one small VM, so the service lets only a limited number of runs
be inside Piston at once: `MAX_CONCURRENT_EXECUTIONS`, default 8. Extra runs
wait for a free slot, up to `EXECUTION_QUEUE_WAIT_SECONDS` (default 20). If
none frees up, the run fails with the normal "Piston unavailable" error, which
the API reports as a `SYSTEM_ERROR` with no rating, so the player can just try
again and nothing is scored wrong. A submission's hidden tests run one after
another and each takes a slot on its own, so one slow submission cannot hold a
slot for its whole judging. The default is a starting point: re-check it with
the load test (plan Day 25) once the Azure VM exists.

## Scoring is server-side only (plan Day 26)

Checked on 2026-10-31 against `main` at `ec258f1`, by reading every path in
`edoc-galaxy/` that can show or save a result.

**Confirmed:**

- Verdict, score and rating are computed only in this service
  (`app/services/judge_service.py`, `scoring_service.py`). The browser never
  sees hidden tests, so it could not compute them.
- Saved results come only from `edoc-galaxy/src/app/api/approach/submissions/route.js`.
  It calls `POST /api/v1/submissions` itself, server to server, and stores
  the verdict and score from that response. The browser sends only the
  encounter id and the code.
- Everything derived from results (module completion, unlocks, concept
  mastery, profile stats, resume state in `src/lib/server/progressStore.js`
  and the `api/` routes) reads those saved `Attempt` rows. No route lets the
  browser write progress or a verdict directly.
- Run results are never saved. The in-browser debug runner
  (`src/lib/pyDebugRunner.js`) never contacts the judge and never changes
  hull or progress.
- A browser can call this service's `/api/v1/submissions` directly (CORS
  allows the site), but nothing it gets back is saved, so it cannot award
  itself anything.

**Gaps (not scoring bugs, but they need an owner):**

1. **Attempts and time are not passed in** (Backend 2). The submission
   proxy sends only `encounter_id` and `code`, so every submission is judged
   as `attempt_number` 1 with no `elapsed_ms`. That makes
   `first_attempt_clear` and the rating's first-try star wrong from the
   second try on. The proxy should count the player's saved attempts for
   the encounter, pass `attempt_number` and the console's `elapsed_ms`, and
   save `rating` with the attempt.
2. **Hints, the explanation and the worked solution ship with the page**
   (Frontend 1 and 2). `src/data/approach.js` holds them, and
   `src/lib/server/approachData.js` passes them to the console, so the
   walkthrough is in the browser before the player asks for any hint. Now
   that `POST /api/v1/encounters/{id}/hints` is live, the console should ask
   for each hint there (through a proxy that knows the player and passes
   `highest_level_asked`), and the defeat screen should show the result's
   `defeat.explanation` instead of the built-in text.
3. **Hull is tracked in the browser** (Frontend 2). `CodeConsole.js` takes
   `HULL_DAMAGE` off on any non-accepted verdict and adds `HULL_REPAIR` on
   an accepted one. It is driven only by the server's verdict, which is what
   the product rule asks for, but it is not saved, so a reload resets it.
   Fine for now; if hull ever counts towards progress it has to move to the
   server.

## Deferred to Day 2+

- No database wiring in `app/` (SQLAlchemy models, connections). Postgres
  and Redis are defined in `docker-compose.yml` but unused by the app.
  Submission records are computed and returned but not persisted —
  Backend 2 owns the submission/attempt/progress tables (week 2–3 per the
  team plan).
- Hints endpoint (`GET /encounters/{id}/hints/{tier}`) — hints exist in the
  encounter schema but there's no API for them yet; not required for the
  Day 1 scope given.
- Rate limiting / cost controls on execution (explicitly Backend 2's
  "costs and rate limits" responsibility).
- Function-call-style test cases (only stdin/stdout comparison is
  implemented; sufficient for `py-001` and the stated Day 1 scope).

## Day 2

- Two more encounters: `py-002` ("Print Numbers 1 to N", loops/multi-line
  output) and `py-003` ("Even or Odd", conditionals, including negative-number
  edge cases). All three verified live: correct solutions `ACCEPTED`
  100/100, broken ones correctly `WRONG_ANSWER` with partial credit.
- `tests/unit/test_all_encounters_valid.py` — every encounter file is now
  validated automatically by the test suite, not just by manually running
  `scripts/seed_encounters.py`.
- `scripts/new_encounter.py` — scaffolds a new, schema-valid encounter JSON
  stub (`python scripts/new_encounter.py py-004 "Title" --concepts foo
  bar`), so writing one of the ~40 planned encounters means filling in
  blanks instead of retyping the schema.
- `app/mock_main.py` — a second, Piston-free FastAPI app for Frontend 2.
  Same routes, same real Pydantic response shapes (built from real
  encounter data), but every run/submission is canned (`ACCEPTED`,
  full score). Run it on a separate port alongside the real backend:
  ```bash
  uvicorn app.mock_main:app --reload --port 8001
  ```
  This satisfies "fake responses published so frontend isn't blocked"
  without adding a mock branch inside the real scoring path.
