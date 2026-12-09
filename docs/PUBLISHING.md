# Future publication procedure — not executed

These steps are for **after explicit approval**. This release candidate has not been committed, pushed or published.

1. Recheck [`VALIDATION_REPORT.md`](VALIDATION_REPORT.md) and inspect every file in this package. Keep the private Fitness Agent repository, its remote, credentials and production exports out of the new repository. Treat `52f3454` as a local source reference; do not turn it into a GitHub commit link unless that exact source is deliberately made public later.
2. On GitHub, create a **new public repository** named `fitness-agent-case-study`. Do not import the private repository or copy its Git history.
3. Upload the **contents** of this folder to the root of the new repository, preserving `index.html`, `landing.html`, `architecture.html`, `sequence.html`, the images, `docs/`, `licenses/` and `.nojekyll`. Commit there only after reviewing the staged file list. The static site needs no build or secret.
4. Open the new repository's **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then **Save**. GitHub Pages will use the root `index.html`. [GitHub's publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) describe this current UI.
5. After GitHub reports the **actual** Pages address, open it and test the overview, architecture back link, component selection, sequence details, image loading and mobile layout. Only then add that real address to the repository description or README. No public site URL is assumed in this package.

The site uses relative paths, so it can be served as a GitHub Pages project site without a hard-coded account name or domain. GitHub Pages is public even when a plan permits Pages for a private repository; the source package must remain free of private data. See [GitHub's Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).
