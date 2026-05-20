# Tech Stack

## Runtime & Framework

- **React 19** — UI library, using function components and hooks.
- **Vite 8** — dev server and build tool (`@vitejs/plugin-react`).
- **TypeScript** — used for the service/adapter layer (`src/*.ts`). View components are `.jsx`.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint (flat config, `eslint.config.js`) |
| `npm run preview` | Preview production build |

## Project Structure

```
index.html              — Vite entry point
src/
  main.jsx              — React root mount
  App.jsx               — Main UI component
  App.css / index.css   — Styles
  remoteGitProvider.ts  — Adapter interface & shared types
  ScmService.ts         — Provider-agnostic service facade
  GitHubProviderAdapter.ts
  GitLabProviderAdapter.ts
  BitBucketProviderAdapter.ts
```

## Conventions

- No routing library — single-page app with one view.
- No state management library — local `useState` hooks.
- ESLint with `react-hooks` and `react-refresh` plugins.
- ES modules (`"type": "module"` in package.json).
