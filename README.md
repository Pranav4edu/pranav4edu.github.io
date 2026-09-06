# Pranav Kumsi — Portfolio

A responsive portfolio for embedded systems, GPU computing, and edge AI, based on Pranav's resume. Built with React, Vinext/Vite, and CSS. Exports to static HTML for GitHub Pages, with no server or account required for visitors.

## Run locally

Requires Node.js 22.13+ and pnpm 11.19.0.

```sh
pnpm install --frozen-lockfile
pnpm dev --hostname 127.0.0.1
```

Open the local URL printed by the server (normally http://127.0.0.1:3000).

On the Mac where this project was created, you can also double-click `Start Portfolio.command`; it locates the bundled runtime if Node and pnpm are not on your PATH.

## Build

```sh
pnpm build
```

The publishable website is in `dist/client`. Only that folder is uploaded by the deployment workflow. The resume is available at `public/Pranav_Resume.pdf` and is intentionally included in the published site.

`pnpm lint` checks the portfolio source and configuration; the unused generated UI component catalog is excluded. `pnpm exec tsc --noEmit` checks TypeScript across the project.

## Publish as pranav4edu

The local site is complete. GitHub publication requires authentication as **pranav4edu**. No remote repository has been created or modified yet.

1. Sign in to GitHub as `pranav4edu` and create a public repository named `pranav4edu.github.io` for the account's main portfolio address. Start it empty.
2. Push this folder's source to that repository's `main` branch. Keep `node_modules` and `dist` excluded; `.gitignore` is already configured.
3. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build source.
4. Run **Deploy portfolio to GitHub Pages** from the Actions tab, or push another commit to `main`.
5. The successful deployment will report the published URL. For the suggested account repository, it will be `https://pranav4edu.github.io/`.

The workflow automatically reads the Pages base path, so a project repository such as `portfolio` is also supported. If building a project path manually, set `NEXT_PUBLIC_BASE_PATH=/portfolio` for the build.

Deployment follows [GitHub's official custom Pages workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Update your portfolio

- `app/page.tsx`: project descriptions, experience, education, skills, and contact links.
- `app/globals.css`: colors, layout, typography, and responsive breakpoints.
- `app/layout.tsx`: page title and search/social metadata.
- `public/Pranav_Resume.pdf`: replace when your resume changes, keeping the filename.
- `public/favicon.svg`: the initials mark.

Metrics are reproduced from the supplied resume. FP8/LNS research is marked in progress. Both education entries and GPAs are retained. Project links point to the supplied GitHub profile; no unverified case-study URLs or benchmark results are invented.
