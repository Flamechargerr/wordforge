# WordForge

[WordForge](https://wordforge.in/) is a free browser-based word toolbox with an [unscrambler](https://wordforge.in/unscramble/), [daily puzzles](https://wordforge.in/practice/), [word ladders](https://wordforge.in/word-ladder/), and [printable worksheets](https://wordforge.in/worksheets/). The tools work without an account. Paid packs use email-first ordering and manual fulfilment.

## Run locally

Use Node.js 24 and the checked-in npm lockfile.

```sh
npm ci --legacy-peer-deps --no-audit --no-fund
npm run dev
```

Open [localhost:3000](http://localhost:3000). To run checks and create the same kind of static export used by Cloudflare Pages:

```sh
npm test
CIRCLE_NODE_TOTAL=3 npm run build
npm run check:export
```

A full export can take several minutes. See [the deployment guide](docs/DEPLOYMENT.md) for release and rollback steps.

## Repository map

| Folder | What belongs there |
| --- | --- |
| [web/](web/) | Next.js [pages](web/src/app/), [components](web/src/components/), [word and puzzle logic](web/src/lib/wordforge/), [public assets and free downloads](web/public/), [tests and scripts](web/scripts/) |
| [docs/](docs/) | Maintenance guides and [archived plans, screenshots and old scaffolding](docs/archive/) |
| [functions/](functions/) | Cloudflare Pages middleware for the counter and crossword subdomains. Pages discovers this folder at the repository root. |

The only other root entries are this README, npm's manifest and lockfile, Cloudflare and Vercel hosting settings, and Git housekeeping files. Run npm commands from the root. The build runs in `web/` and prepares the same root `out/` directory used by Cloudflare Pages.

Keep built output, dependency folders, customer records and paid printable masters out of the repository. Only publish the intended free PDFs and public assets.

## Maintaining WordForge

- [Build and deploy](docs/DEPLOYMENT.md)
- [Shop fulfilment and AdSense checklist](docs/MONETIZATION.md)
- [Historical plans and QA screenshots](docs/archive/)
