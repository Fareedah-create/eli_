# Engineering Ladies Initiative (ELi)

Website and web app for the Engineering Ladies Initiative (@eliunilag) — a community of
ambitious women in engineering at UNILAG.

## Repo structure

```
frontend/   Vite + React + TypeScript frontend (the public site + web app)
backend/    Reserved for the backend team — no backend code lives here yet
```

See [`frontend/README.md`](frontend/README.md) if present, or just below, for how to run
the frontend. See [`backend/README.md`](backend/README.md) for backend status.

## Running the frontend

```powershell
cd frontend
npm install
npm run dev
```

Other scripts (run from `frontend/`): `npm run build`, `npm run preview`, `npm run lint`,
`npm run typecheck`.

## Status

**Phase 1 (public landing page) is built** — matched to the design reference, responsive at
320–1280px, with the sticker sheet, ribbon, and all sections from the brief.

**Phase 2 (auth/onboarding) and Phase 3 (feed/opportunities/events/profile)** have not been
started.

See [`frontend/docs/decisions.md`](frontend/docs/decisions.md) for assumptions and decisions
made while building the frontend, and [`CLAUDE.md`](CLAUDE.md) for the full project brief and
rules this repo is built under.
