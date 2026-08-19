# Ashutosh Kumar Portfolio — Deployment Guide

This project is built with **TanStack Start** (React + TypeScript + Vite) and uses **Tailwind CSS v4** for styling.

## Included files

- `src/` — All React components, hooks, data, and routes
- `public/` — Resume PDF, favicon, robots.txt
- `package.json` — Dependencies and scripts
- `vite.config.ts`, `tsconfig.json`, `src/styles.css` — Build and styling config

## Quick start (local)

```bash
# 1. Extract the zip and open the folder
cd ashutosh-portfolio-source

# 2. Install dependencies
npm install
# or: bun install
# or: yarn install
# or: pnpm install

# 3. Start the dev server
npm run dev
# Open http://localhost:8080
```

## Build for production

```bash
npm run build
```

This outputs a static/client bundle suitable for most static hosts.

## Deploying to common platforms

### Vercel
1. Push the project to GitHub/GitLab/Bitbucket.
2. Import the repo in Vercel.
3. Framework preset: **Other** (or leave blank).
4. Build command: `npm run build`
5. Output directory: `dist` (check what `vite.config.ts` produces; usually `dist` or `dist/client`).
6. Deploy.

#### Fix: repository or commit reference not found

The project must have at least one commit on the branch selected by Vercel. From the project directory, run:

```bash
git status
git branch --show-current
git remote add origin https://github.com/<your-account>/<your-repository>.git
git push -u origin main
```

If `origin` already exists, skip the `git remote add` command. In Vercel, open **Project Settings > Git**, confirm that the connected repository is the same one you pushed to, and set the production branch to `main`. Then redeploy the latest commit. If Vercel still references an old branch or commit, disconnect and reconnect the repository before redeploying.

### Netlify
1. Drag-and-drop the `dist/` folder after building, or connect a Git repo.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add a `_redirects` file in `public/` only if your host does not support SPA fallbacks (TanStack Start normally handles this internally).

### Cloudflare Pages
1. Connect your Git repo or upload the build folder.
2. Build command: `npm run build`
3. Output directory: `dist`

### GitHub Pages
1. Set `base: "/your-repo-name/"` in `vite.config.ts` if deploying to a subpath.
2. Use a GitHub Action to run `npm run build` and push `dist/` to the `gh-pages` branch.
3. Enable GitHub Pages from that branch.

## Notes

- This is a **frontend-only** portfolio. No backend or database is required.
- The resume PDF is in `public/Ashutosh-Kumar-Resume.pdf`.
- The contact email/phone and social links are in `src/data/portfolio.ts`.
- Update `src/data/portfolio.ts` to change personal details, projects, or experience.
- If you want a custom domain, set it up in your chosen host’s dashboard after deploying.

## Need help?

- TanStack Start docs: https://tanstack.com/start/latest
- Tailwind CSS v4 docs: https://tailwindcss.com/docs
