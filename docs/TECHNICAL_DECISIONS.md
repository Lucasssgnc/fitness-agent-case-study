# Technical decisions and evidence boundaries

## 1. Conversation and authoritative state

ChatGPT owns natural-language interpretation and ambiguity resolution. The backend owns structured state, deterministic calculations, transitions and transactions. The portfolio therefore draws ChatGPT as an independent caller of typed MCP tools, not as the database or business-rule engine. See `docs/ARCHITECTURE.md:144` and `src/fitness_agent/mcp/server.py:594–631` at **local source commit** `52f3454928ff9299b8b0d98f532bf37d72d353fe`.

## 2. Three entry points, one application core

The MCP interface delegates through `src/fitness_agent/mcp/adapter.py:436–467`. The Next.js PWA calls the HTTP API through `web/lib/api.ts:583` and `src/fitness_agent/api/server.py`. The worker enters follow-up services through `src/fitness_agent/worker.py` and `src/fitness_agent/bootstrap.py:49–119`. These are separate entry paths into shared services; the browser does not open SQLite directly.

The Codebase Memory graph for this worktree was ready at review time and the cited paths had no recorded coverage issue. That is a best-effort structural signal. The material paths were also checked directly in source. No public repository URL is asserted.

**Provenance limit:** this commit exists in local Git on `codex/runtime-linux-portability`, one commit after the `origin/main` commit `bb92675a9078df9c95e353b9d42182a24f37cf6f`. A read-only query of the connected GitHub repository found no commit for `52f3454`; its `main` branch still points to `bb92675`. The diagrams were authored while 21 uncommitted edits were present. An audit compared 32 cited line ranges across 18 files with `HEAD`: all match the local commit, including the cited `web/lib/api.ts:583` range. The full working tree is **not** identical to the commit, and public readers cannot open the private source or independently reproduce these citations from GitHub.

## 3. Transactional, idempotent writes

For `fitness_record_meal`, the MCP boundary validates typed input, the adapter delegates, the application command resolves the principal and the observation service checks a command receipt. A matching request returns the recorded result; conflicting reuse of the same request ID is rejected. New facts and receipt are committed through the Unit of Work. An exception before commit rolls back the session. See `src/fitness_agent/application/integration_service.py:183–204,308–326`, `src/fitness_agent/application/observation_service.py:276–339,671–711` and `src/fitness_agent/persistence/uow.py:107–136`.

The sequence is a code-path explanation, not a trace of a production request.

## 4. Follow-up and transport

The worker and follow-up policy are implemented in code. The delivery adapter selects the configured transport, including Web Push or ntfy. A provider accepting a request would not by itself prove display on a device. This portfolio does not assert current worker uptime, provider acceptance or iPhone delivery.

## 5. Verified commit versus local draft

The 21 pre-existing uncommitted changes relative to `52f3454` comprise **216 inserted and 78 deleted lines** across these groups:

| Local draft area | Files | What the diff changes | Evidence status |
| --- | ---: | --- | --- |
| Nutrition `all` range in API/service and Python tests | 4 | Adds full-history nutrition progress handling and test cases. | Code and test files inspected; tests not run for this release candidate. |
| Weight, nutrition, measurements and strength presentation | 13 | Reorders/defaults ranges, fetches full weight history for the home card and computes a recent average; updates web tests. | Local draft only; not attributed to the local source commit. |
| Web Push registration recovery | 4 | Adds an explicit stale-subscription replacement path and browser-side tests. | Local draft only; no notification send or device validation performed. |

The locally committed architecture and the previously recorded isolated test result support the core MCP, HTTP, worker, domain and persistence story. They do not prove the local draft features above, their new tests, or any current deployment state.
