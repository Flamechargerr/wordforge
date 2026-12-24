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
node --test scripts/test-*.mjs
CIRCLE_NODE_TOTAL=3 npm run build
node scripts/check-export.mjs
```

A full export can take several minutes. See [the deployment guide](docs/DEPLOYMENT.md) for release and rollback steps.

## Repository map

| Location | What belongs there |
| --- | --- |
| [src/app/](src/app/) | Pages, static routes and page metadata |
| [src/components/](src/components/) | Word-tool, game, printable and shared UI components |
| [src/lib/wordforge/](src/lib/wordforge/) | Word lists, puzzle logic, catalogue and printable source data |
| [public/](public/) | Deployable assets, free downloads, and crawl configuration |
| [scripts/](scripts/) | Generators, build checks, and browser tests |
| [docs/](docs/) | Current operating docs and [archived plans and screenshots](docs/archive/) |

Keep built output, dependency folders, customer records and paid printable masters out of the repository. Only publish the intended free PDFs and public assets.

## Maintaining WordForge

- [Build and deploy](docs/DEPLOYMENT.md)
- [Shop fulfilment and AdSense checklist](docs/MONETIZATION.md)
- [Historical plans and QA screenshots](docs/archive/)
