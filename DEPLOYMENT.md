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

## Deploying to GitHub Pages

1. Create an empty repository on GitHub.
2. Replace the placeholder remote with the repository URL, then push `main`:

```bash
git remote remove origin
git remote add origin https://github.com/<your-account>/<your-repository>.git
git push -u origin main
```

3. The included GitHub Actions workflow builds the site and publishes it to GitHub Pages.
4. In the GitHub repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
5. Open the workflow run under **Actions**. After it completes, GitHub will show the Pages URL.

For a project site, the URL is usually `https://<your-account>.github.io/<your-repository>/`.

## Notes

- This is a **frontend-only** portfolio. No backend or database is required.
- The resume PDF is in `public/Ashutosh-Kumar-Resume.pdf`.
- The contact email/phone and social links are in `src/data/portfolio.ts`.
- Update `src/data/portfolio.ts` to change personal details, projects, or experience.
- If you want a custom domain, set it up in your chosen host’s dashboard after deploying.

## Need help?

- TanStack Start docs: https://tanstack.com/start/latest
- Tailwind CSS v4 docs: https://tailwindcss.com/docs
