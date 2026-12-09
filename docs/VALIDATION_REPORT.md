# Release candidate validation report

**Status:** ready for human publication approval; **not published**. Review date: 9 December 2026.

## Scope and source state

This package is independent from the private Fitness Agent application. The architecture and sequence cite **local source commit** `52f3454928ff9299b8b0d98f532bf37d72d353fe`, which exists in Git locally and on the local branch `codex/runtime-linux-portability`. This worktree has detached `HEAD` at that commit. The local `origin/main` tracking ref and a separate read-only query of the connected GitHub `main` both point to its parent, `bb92675a9078df9c95e353b9d42182a24f37cf6f`. The connected GitHub commit endpoint returned “No commit found” for `52f3454`. No fetch, synchronization or push was performed.

The diagrams were prepared against a worktree containing 21 pre-existing changes after the local commit. An audit compared 32 cited ranges in 18 source files against `HEAD`; all cited text matched. The `web/lib/api.ts` file has a local edit outside its cited range. This supports the depicted core relationships at the local commit, but does **not** make the whole dirty worktree identical to it or make the citations publicly reproducible. `docs/TECHNICAL_DECISIONS.md` separates the local drafts from the code-backed architecture. No application file was edited, committed or pushed.

The previous technical review recorded 118 selected isolated tests passing. **No application test was run for this release candidate.** No production service was queried or changed, and no notification was sent.

## Release candidate checks

| Check | Result | Scope and limitation |
| --- | --- | --- |
| Navigation and local links | Pass | All local HTML/Markdown links point to files in the package. `index.html` is the Pages entry point; Archify has a visible back link to it. |
| Offline use | Pass | Chrome opened the four HTML files with network emulation offline. No HTTP(S) request was made while loading them. The external Archify attribution link is optional and was not requested during load. |
| Mobile and desktop | Pass | At 360, 390, 768 and 1440 px, `scrollWidth` equaled viewport width on all four HTML pages. The detailed graph remains intentionally compact on mobile; the overview is the primary mobile explanation. |
| Interaction | Pass | On the 390 px architecture view, selecting the MCP node set `aria-pressed=true`; **Explain** revealed the source path and evidence text. The sequence transaction detail expanded. The back link remained visible. |
| Visual review | Pass with limitation | The Archify back link was inspected at 360 and 1440 px without toolbar overlap. The full-size landing PNG was regenerated from RC2 and inspected with the author credit visible. This was a targeted visual check, not a full accessibility audit. |
| Privacy | Pass for scanned package | The only case-study-specific personal identifiers are the approved author name and two public profile links; dependency notices retain their required public attributions. No home paths, email, phone, credentials, subscription endpoints, private host URLs or PNG text metadata were found. No Fitness Agent source file or production data was packaged. |
| Attribution | Included | Archify Apache 2.0, NOTICE, historical MIT notice, third-party notices and JetBrains Mono OFL are preserved in `licenses/`. |
| Deployment claims | Limited | The portfolio states code-backed implementation and prior isolated validation. It does not assert current production health, accepted Web Push deliveries or device display. |

The original V2 Archify HTML passed its generated-artifact validation and browser gates. This release candidate adds navigation markup/style and changes the evidence label from “verified commit” to “local commit”; the original hash-bound Archify receipt therefore no longer applies to this copy. The release candidate was instead tested in Chrome as described above; no new native Archify provenance claim is made.

**RC2 rerun:** 16 offline viewport loads had no horizontal page overflow and made no remote request. The MCP node and **Explain** interaction exposed the local-commit evidence; the sequence detail opened. A link/privacy scan resolved 41 local links, found no private-path or secret pattern, parsed the SVGs and found no PNG text metadata. The two approved public profile links were checked against the connected GitHub account and the public LinkedIn profile result. These are targeted checks of this static package, not tests of the Fitness Agent application.

## References and known limits

- Codebase Memory MCP reported a ready index for this worktree (4,448 nodes, 20,636 edges); the cited paths had no recorded coverage gaps. A partial parse at `web/components/strength-group-detail.tsx:48` is unrelated to the depicted command flow. Graph coverage is a best-effort signal, so material relations were also checked in source.
- The architecture viewer contains a link to the real, public Archify project. The author links point to the connected GitHub account and a public LinkedIn profile matching the author name. The package contains no invented URL for the private Fitness Agent code. GitHub Pages instructions link to GitHub's official documentation.
- There is no live backend in this static package. The HTML demonstrates architecture and interaction, not production behavior.
- The package has no separate reuse license for its original case-study content. Dependency license notices are preserved; choosing a license for the case study itself is optional before publication.

## Publication gate

Before publishing, inspect the ZIP contents, approve this static case study and then follow [`PUBLISHING.md`](PUBLISHING.md). Use only the actual GitHub repository and Pages addresses created at that time. The release candidate itself did not create either one.
