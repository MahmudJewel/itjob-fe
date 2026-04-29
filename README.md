# IT Job FE

Astro + React + Tailwind starter structure for an IT job preparation platform.

## Tech stack

- Astro
- React
- Tailwind CSS
- TypeScript
- Zustand

## Getting started

1. Install Bun (if not installed): [https://bun.sh](https://bun.sh)
2. Install dependencies:

```bash
bun install
```

3. Run development server:

```bash
bun run dev
```

## Scripts

- `bun run dev` - start local dev server
- `bun run build` - build for production
- `bun run preview` - preview production build

## Environment variables

Create a `.env` file:

```env
PUBLIC_API_BASE_URL=http://localhost:8000/api
```

## Project structure

Core folders:

- `public/` static assets
- `src/components/` UI and domain components
- `src/layouts/` Astro layouts
- `src/pages/` route-based pages
- `src/lib/` API client, hooks, utils, config
- `src/store/` global state
- `src/types/` TypeScript domain types

## Notes on auth

- `src/lib/auth/` holds cookie/token helper utilities
- `src/middleware.ts` protects private routes and redirects to login when unauthenticated
- Replace placeholder token strategy with your backend session/JWT flow
