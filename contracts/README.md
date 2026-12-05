# contracts/

The shapes the frontend and the backend agree on. Build screens against these; the mock API (`uvicorn app.mock_main:app --port 8001`, run from `backend/`) returns the same shapes.

Anything inside `contracts/` changes by pull request, with the owner's review (see CONTRIBUTING.md).

| File | What it describes | Status |
| --- | --- | --- |
| `encounter.schema.json` + `example-encounter.json` | `GET /api/v1/encounters/{id}` | Live in `backend/` |
| `encounter-list.schema.json` + `example-encounter-list.json` | `GET /api/v1/encounters?module=` | Live in `backend/` |
| `run-result.schema.json` + `example-run-result.json` | `POST /api/v1/executions/run` | Live in `backend/` |
| `submission-result.schema.json` + `example-submission-*.json` | `POST /api/v1/submissions` | Live in `backend/` |
| `hint.schema.json` + `example-hint.json` | `POST /api/v1/encounters/{id}/hints` | Live in `backend/` (plan Day 19). Costs stars (1, 2, 4). |

Base URL: `NEXT_PUBLIC_EXECUTION_API_URL` (mock: `http://localhost:8001`, real local: `http://localhost:8000`). Staging URL to be added once the service is deployed.

## Rules that never change

- **Hidden tests are never returned.** Encounters expose `sample_tests` only. Submissions return a pass/fail per hidden test id and a score, never inputs or expected outputs.
- **Run is informational, Submit is the result.** Only a submission's `verdict` and `score` count for progress and damage. A run result must never be used to award anything.
- **Verdicts** (submission only): `ACCEPTED`, `WRONG_ANSWER`, `RUNTIME_ERROR`, `TIME_LIMIT_EXCEEDED`, `COMPILATION_ERROR`, `SYSTEM_ERROR`. If several tests fail, the worst one wins in this order: `SYSTEM_ERROR`, `COMPILATION_ERROR`, `TIME_LIMIT_EXCEEDED`, `RUNTIME_ERROR`, `WRONG_ANSWER`, `ACCEPTED`.
- **Timeouts stop the run.** After the first test that times out, the remaining tests are not run. In a submission they are still listed, with `"skipped": true`, count as not passed in the score, and never change the verdict, which is `TIME_LIMIT_EXCEEDED`. Show the player "timed out, try again", not a list of failed tests. In a run result the test that hit the limit has `"timed_out": true` and the ones after it have `"skipped": true`. Both fields are always present (false when they do not apply). A stuck loop now costs one time limit (2 s), not one per test (10 s).
- **Encounter id** matches `^[a-z]+-\d{3}$` (for example `py-001`). **Code** is at most 20,000 characters.
- **Output** `stdout` and `stderr` in a run result are cut to 4,000 characters each.
- **Attempts and time.** A submission may carry `attempt_number` (which try this is, default 1) and `elapsed_ms`. The service does not count attempts itself; the caller passes the number in and the result repeats it back with `first_attempt_clear` (true only for an accepted first try). Neither changes the score; both feed the rating.
- **Defeat.** When the player's code was wrong, the result carries `defeat`: the encounter's main concept (`id`, `name`, `note`) and the explanation written for it. It is `null` for an accepted run and when our own system failed. This is the only place the explanation is ever sent.
- **Score** is `earned` out of `total` points. Sample tests are worth 0, hidden tests carry the points.
- **Rating** (plan Day 15) is 0 to 3 stars, kept apart from the score. Accepted earns 1 star, plus 1 if `attempt_number` is 1, plus 1 if `elapsed_ms` is within par time for the difficulty (easy 5 min, medium 10 min, hard 20 min). Any wrong verdict earns 0. `within_par` is `null` when `elapsed_ms` was not sent; that costs the time star but is not treated as slow. `rating` is `null` only for `SYSTEM_ERROR`.

## Errors

All errors use the FastAPI shape, with the HTTP status carrying the meaning.

| Status | Body | When |
| --- | --- | --- |
| 404 | `{"detail": "Encounter not found"}` | Unknown encounter id |
| 422 | `{"detail": [{"loc": ["body","code"], "msg": "...", "type": "..."}]}` | Bad id pattern, code too long, missing field |
| 503 | `{"detail": "Execution backend is unavailable"}` | Run only: the sandbox is down |
| 409 | `{"detail": "Ask hint level 2 first"}` | Hints only: an earlier hint level has not been asked yet (the number is the level to ask next) |

A submission can't be judged when the sandbox is down; it comes back as a normal 200 with `verdict: "SYSTEM_ERROR"`, `score.earned: 0` and an empty `tests` list. Treat that as "try again", not as a loss.

## Hints

Three levels per encounter: 1 is a nudge, 2 points at the approach, 3 is the walkthrough. Asking is a `POST`, not a `GET`, because asking costs the player and will be recorded.

Request: `{"level": 2, "highest_level_asked": 1}`. `highest_level_asked` is the highest level this player already has for this encounter (0, the default, means none). Response: see `example-hint.json`. `cost.stars` is what the hint costs: 1 star for level 1, 2 for level 2, 4 for level 3, and 0 when the player already has that level (asking again is free). The stars come out of the player's total star balance, which never goes below 0: a hint is blocked when the balance is below its cost, so a player with 0 stars cannot ask for hints.

The public encounter carries `hint_levels` (always 3 today), so the console can draw the right number of hint buttons without a separate call.

### Decisions

Agreed in the review of PR #22 (Frontend 2). Backend 2 still to confirm decision 2:

1. **Hints are asked in order.** A player can ask for level N only after asking levels 1 to N-1. Asking for a later level too early returns `409` with `{"detail": "Ask hint level N first"}`, where N is the next level to ask. Asking for a level already asked again is fine and returns the same text. Otherwise a player could buy the walkthrough for the price of a nudge.
2. **The star balance lives in Backend 2's database.** Backend 2's service checks the balance, deducts the cost and blocks the hint when the balance is below the cost (it never goes below 0). This service only reports the cost (`cost.stars`) and never looks at the balance. Decided with Coordination on plan Day 37: 1, 2 and 4 stars, taken from the player's total stars, not from one encounter's rating.
3. **The encounter has a `hint_levels` field**, always 3 for now. It mirrors `levels_total` in the hint response.
4. **The caller says which levels the player already has** (plan Day 19). This service does not know players, so Backend 2's proxy, which has the session, sends `highest_level_asked`, the same way it sends `attempt_number` to submissions. Storing which hints each player used is Backend 2's (plan Day 36).

### Still open

- Whether sample tests need a plain-English description for the console to show why a test failed. Not added yet; `id`, `input` and `expected_output` only.

## Encounter order and concepts

- **Order.** Every encounter has an `order` (1, 2, 3, ...) inside its module. The list endpoint returns encounters in play order, so a screen never sorts them itself. Without a `module` filter, modules come in the order a player meets them: by the lowest encounter id each one holds (so `python-basics`, which holds `py-001`, is first), the same rule the seed uses to number the modules.
- **Concept tags.** Every encounter has at least one concept. The first is its **main concept** (`concept` in the list): it is the concept named when a player is defeated. Tags come from one agreed list, `backend/encounters/concepts.json` (`id`, `name`, `note`), so the same idea is never spelled two ways.
- **Hint tiers.** Every encounter has exactly three hint levels, checked when the encounter file is loaded. That is why `hint_levels` is always 3.

## Not covered yet

The session and the module list (Backend 2). Storing `attempt_number`, `elapsed_ms` and `rating` with each attempt is Backend 2's work. The submission `submission_id` is generated per request and is not stored yet; saving it is Backend 2's work.
