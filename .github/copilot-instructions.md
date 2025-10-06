# Copilot / AI agent instructions for fe-healthcare-adviser

Quick orientation
- This is a minimal React + Vite frontend. Entry point: `src/main.jsx` mounts `App` into `#root` in `index.html`.
- Build tool: Vite (see `package.json` scripts: `dev`, `build`, `preview`). Plugin: `@vitejs/plugin-react` configured in `vite.config.js`.
- Linting: ESLint configured in `eslint.config.js`. Project currently uses JS/JSX files (no TypeScript enabled by default).

What to change and how
- Small UI components live under `src/components/`. `App.jsx` is the top-level application component.
- If adding functionality, prefer adding files under `src/` and import them from `App.jsx` or new routes (this project is very small — avoid adding heavy infra unless requested).

Developer workflows & commands (concrete)
- Start dev server with: npm run dev
- Create production build with: npm run build
- Preview production build locally: npm run preview
- Run linter: npm run lint

Project-specific patterns and conventions
- Files are plain `.js`/`.jsx` (ES module, `type: module` set in `package.json`). Use default export for React components (example: `export default App`).
- CSS lives next to components in `src/` and is imported from JS (see `import './index.css'` and `import './App.css'`).
- ESLint note: `no-unused-vars` is configured to ignore identifiers matching `^[A-Z_]` (this is used to allow some React-style capitalized globals). Avoid introducing unused lowercase vars.
- Vite uses the virtual path `/vite.svg` for public root assets (see `index.html` and `App.jsx`). For assets in `public/`, reference them as `/path`.

Integration points & external deps
- UI library: MUI (@mui/material) and Emotion for styling — prefer using these for consistent UI patterns.
- React 19 is the target runtime; use hooks and the new root API (see `createRoot` usage in `src/main.jsx`).

Examples (copyable snippets)
- Mount a new component `Hello.jsx` in `src/components/` and import in `App.jsx`:
  import Hello from './components/Hello.jsx'
  // ... in JSX: <Hello />

- Reference a public asset from `public/`: <img src="/vite.svg" alt="logo" />

Files to inspect when changing behavior
- `package.json` — scripts and deps
- `vite.config.js` — vite plugins and build settings
- `eslint.config.js` — linting rules
- `src/main.jsx`, `src/App.jsx` — app wiring

What I cannot infer (ask the user)
- Preferred branching, commit message, or CI rules (no `.github/workflows` found). Ask for CI expectations before changing build/CI.
- Any runtime environment variables or API backends — none referenced in code. Ask where the app will fetch backend data from before implementing API calls.

If you want me to continue
- I can add examples, small components, or tests. Tell me which direction: UI changes, build/CI, or add TypeScript + stricter lint rules.

Please review this file and tell me if you want the instructions expanded or merged with existing content (none was found).