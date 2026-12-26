# Build and deploy WordForge

WordForge is exported by Next.js into `out/` and hosted at [wordforge.in](https://wordforge.in/) through the existing Cloudflare Pages Git integration. Normal pushes to the production branch trigger a Pages deployment. The Pages project root stays at the repository root, with the build command `npm run build` and the output directory `out`. Do not point Pages at `web/`, because Pages discovers production middleware in the root `functions/` folder. Do not create a new repository or configure a second provider for this project.

## Check before releasing

Run these from the repository root with Node.js 24:

```sh
npm ci --legacy-peer-deps --no-audit --no-fund
npm test
CIRCLE_NODE_TOTAL=3 npm run build
```

The existing Cloudflare build command and local `npm run build` both use the release gate in `web/scripts/check.sh`. It rejects lint or export failures, missing or empty required files, and more than 20,000 files in `out/`. The root `.node-version` pins the tested runtime; any Pages `NODE_VERSION` override must also use Node.js 24. Use `npm run build:export` only when debugging the static export locally; it bypasses the release gate.

The export checker validates sitemap coverage, headings, canonical URLs, destinations and fragments, and required AdSense markup. For a UI change, also test the affected flow against a static export with an installed Chromium and Playwright. The browser scripts in `web/scripts/browser-*.mjs` accept a `SITE` base URL; set `CHROMIUM` or `PLAYWRIGHT_MODULE` when using a separate installation. For example:

```sh
python3 -m http.server 8080 --directory out
# In a second shell:
SITE=http://127.0.0.1:8080 node --test web/scripts/browser-unscramble-share.mjs
```

## Publish and verify

1. Keep the release to the tested changes. Note the last known-good commit.
2. Push the approved update through the existing Git integration.
3. Check the Cloudflare Pages status on the exact GitHub commit, then load the actual changed pages at wordforge.in. Test links, downloadable files, and mobile interactions as applicable. A successful build alone does not prove the custom domain has updated.
4. If the release is broken, revert the specific commit and verify the resulting deployment. Do not force-push or rewrite history.

For a **documentation-only** change that leaves runtime files unchanged, Cloudflare supports the `[CF-Pages-Skip]` commit prefix to omit an unnecessary deployment. Continue running any affected local tests. Do not use it for changes to app code, deploy configuration or public assets.

See [Cloudflare’s GitHub integration guide](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) and the [historical setup notes](archive/DEPLOYMENT.md) if you need background. The current procedure above takes precedence.
