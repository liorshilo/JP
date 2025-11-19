# JP React + Vite + Tailwind

Converted static institutional finance template to React (Vite) + Tailwind.

## Scripts
- `npm run dev` – start dev server (http://localhost:5174)
- `npm run build` – production build to `dist/`
- `npm run preview` – preview built assets

## Structure
```
src/
  main.jsx        # Entry mounts <App/>
  App.jsx         # Composes page sections
  components/     # Individual section components
index.html        # Vite HTML shell (root div only)
legacy-static.html# Archived original static HTML
```

## Tailwind
Configured via `tailwind.config.js` scanning `index.html` and `src/**/*.{js,jsx,ts,tsx}`.
Imported in `src/index.css` with `@tailwind` directives.

## Debug (Microsoft Edge Tools)
Use launch config: `Open React site with Edge Tools` (preLaunchTask `Run Dev Server`).

## Customization
Update placeholders `[Brand Name]`, `[Tagline]` in `App.jsx` or centralize later in a config/context.

## Next Steps
1. Replace placeholders with real data.
2. Add routing / code-splitting if needed.
3. Implement accessibility audit & testing.
