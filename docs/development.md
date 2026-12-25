# Development and deployment

## Requirements

- Node.js and npm.
- Git for working with the repository.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local address, usually `http://localhost:5173/bingo/`. The Vite base path is `/bingo/` to match the public repository's Pages URL.

## Test and build

```sh
npm test
npm run build
```

`npm test` runs the Vitest domain suite. `npm run build` runs `tsc -b` and then creates the static site in `dist/`.

## Publish

The public repository is published with GitHub Pages at <https://epersonf.github.io/bingo/>. Pushing to `main` starts `.github/workflows/deploy.yml`. The workflow installs dependencies, runs the tests, builds `dist/`, uploads the official Pages artifact, and deploys it with `actions/deploy-pages`. It can also be started manually with **Actions → Test and deploy Pages → Run workflow**.

No backend or paid service is required. The Vite base path and workflow target this repository's `/bingo/` path; update them if the repository or site path changes.
