# Cross-asset dashboard

Next.js (App Router) UI for the quantitative outputs in `public/data/`.

## Scripts

```bash
npm install
npm run dev
```

Production:

```bash
npm run build
npm start
```

## Testing

Unit tests use [Vitest](https://vitest.dev/) and React Testing Library.

```bash
npm run test       # watch mode
npm run test:run   # CI-friendly single run
```

Refresh analytics by re-exporting JSON from the Python pipeline into `public/data/`.

**Screenshots:** Preview images live in [`screenshots/`](screenshots/) and are referenced from the root [`README.md`](../README.md). They are not embedded in the Next.js UI.

Full phased methodology (research spec): [`../PROJECT.md`](../PROJECT.md).
