# my-app — React + TypeScript + Vite

A minimal React + TypeScript starter using Vite, Tailwind CSS, and ESLint.

**Prerequisites**

- Node.js 16+ (LTS recommended)
- npm (or use `pnpm` / `yarn` if you prefer)

**Install**

Install dependencies:

```bash
npm install
```

**Available Scripts** (defined in `package.json`)

- `npm run dev`: starts the Vite dev server with hot module replacement.
- `npm run build`: runs `tsc -b` then `vite build` to produce a production build.
- `npm run preview`: locally preview the production build.
- `npm run lint`: run ESLint across the project.

Examples:

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

**Project structure**

- `index.html` — app entry
- `src/` — source files
- `src/main.tsx` — React entry
- `src/components/` — React components
- `vite.config.ts` — Vite configuration
- `package.json` — scripts & dependencies

**Notes**

- The `build` script runs TypeScript's project build (`tsc -b`) before `vite build` to ensure types are checked.
- Tailwind is configured in `tailwind.config.js` and PostCSS via `postcss.config.js`.

If you want, I can expand this README with contribution instructions, commit hooks, or deployment steps.
