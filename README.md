# nealmanocha.com

My personal site. Built with Next.js, Tailwind CSS, and Framer Motion, exported as static files and deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml` on every push to `main`.

Design based on [wendoj/developer-portfolio](https://github.com/wendoj/developer-portfolio) (MIT, see `LICENSE.md`).

## Where to edit

- **Text and content:** the arrays at the top of `src/pages/index.tsx` (experience, projects, leadership, skills)
- **Colors:** the palettes in `src/styles/globals.css`
- **Loading screen words:** `src/components/Preloader.tsx`
- **Resume:** replace `public/Neal_Manocha_Resume.pdf`

## Run locally

```bash
pnpm install
pnpm dev      # http://localhost:3000
```
