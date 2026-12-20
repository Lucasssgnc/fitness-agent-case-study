# Fitness Agent — AI Engineering Case Study

[Read this README in Spanish](README.es.md). The portfolio opens in English by default; the EN/ES selector keeps the chosen language across the overview, architecture and MCP sequence.

**Reliable state for conversational AI.** Fitness Agent explores a practical boundary: ChatGPT interprets natural language and resolves ambiguity, while a deterministic Python backend records facts, applies domain rules and returns authoritative results. A Next.js PWA and an independent follow-up worker use the same application services.

Designed and developed by Lucas Guinnot Cumplido · [GitHub](https://github.com/Lucasssgnc) · [LinkedIn](https://es.linkedin.com/in/lucas-guinnot-cumplido-0b4263329)

This repository is a **static technical portfolio**, not the Fitness Agent application, a live demo or a production status page. It contains no private application source, credentials or fitness records.

## Explore

**[Open the interactive portfolio](https://lucasssgnc.github.io/fitness-agent-case-study/)**

- [Recruiter overview](https://lucasssgnc.github.io/fitness-agent-case-study/)
- [Interactive architecture map](https://lucasssgnc.github.io/fitness-agent-case-study/architecture.html?theme=dark) — select a component, then use **Explain** for responsibilities, dependencies, validation status and source references.
- [MCP transaction sequence](https://lucasssgnc.github.io/fitness-agent-case-study/sequence.html) — follow `fitness_record_meal` through validation, idempotency, commit and rollback behavior.

The interactive portfolio is live on [GitHub Pages](https://lucasssgnc.github.io/fitness-agent-case-study/). GitHub's repository viewer displays HTML as source code, so use the Pages links above to explore the rendered site. The HTML files also work locally without a build step.

<a href="https://lucasssgnc.github.io/fitness-agent-case-study/"><img src="assets/landing-mobile.png" width="250" alt="Mobile preview of the recruiter overview"></a>

![Architecture map with three independent entries](architecture.png)

![MCP transaction sequence](sequence.png)

## Engineering demonstrated

| Area | Demonstrable capability |
| --- | --- |
| Conversational integration | Typed MCP tools and an adapter translate resolved intent into backend commands. |
| Application architecture | Separate MCP, HTTP and worker entry points share application services and domain rules. |
| Reliable state | SQLAlchemy repositories, SQLite, a Unit of Work and idempotency receipts support transactional writes. |
| Product interface | A Next.js/React PWA calls the Starlette HTTP API rather than accessing persistence directly. |
| Follow-up | A separate worker evaluates deterministic eligibility and uses a configured delivery transport. |

**Stack:** Python 3.12+, MCP, Starlette/Uvicorn, Pydantic, SQLAlchemy, SQLite, pytest, Next.js and React. The diagrams distinguish implemented code, isolated validation and behavior that still needs real-world verification.

## Evidence and limits

The source reference is **local commit** `52f3454928ff9299b8b0d98f532bf37d72d353fe`. It exists in Git locally but is **not present on the connected GitHub remote**. The diagrams were prepared from a worktree with 21 later, uncommitted edits; 32 cited source ranges were checked and match the local commit exactly. File and line references are retained as an audit trail, not as publicly navigable source links or proof that the full worktree equals that commit. A previous isolated review recorded **118 selected tests passing**; this release candidate did not rerun application tests. The 21 local edits and their new test files are not credited as verified behavior here.

The diagrams do **not** establish current production health, Web Push provider acceptance or notification display on an iPhone. No deployment claim is made.

Read [technical decisions](docs/TECHNICAL_DECISIONS.md), the [validation report](docs/VALIDATION_REPORT.md), [attributions](docs/ATTRIBUTIONS.md) and [future publication instructions](docs/PUBLISHING.md).

