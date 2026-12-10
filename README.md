# Engineering Ladies Initiative (ELi)

Website and web app for the Engineering Ladies Initiative (@eliunilag) — a community of
ambitious women in engineering at UNILAG.

## Repo structure

```
frontend/   Next.js (App Router) + React + TypeScript frontend (the public site + web app)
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

Open http://localhost:3000. Other scripts (run from `frontend/`): `npm run build`,
`npm run start` (serve a production build), `npm run lint`, `npm run typecheck`. Deployed on
Vercel.

## Status

**Phase 1 (public landing page) is built** — based on the design reference and responsive at
320–1280px. The Home route (`/`) introduces ELi and links visitors to programmes, events,
opportunities and other destinations. One route exists for every planned page (About, Team,
Programs, Events, Opportunities, Resources, Latest updates, Join us, Gallery, Sponsors,
Contact and FAQ, Login, Admin) — all placeholders except Home. See [`CLAUDE.md`](CLAUDE.md)'s
page-ownership table for who's building what.

**Phase 2 (auth/onboarding) and Phase 3 (feed/opportunities/events/profile)** have not been
started.

## Docs

- [`CLAUDE.md`](CLAUDE.md) — the full project brief, page list/ownership, and rules this
  repo is built under (also [`frontend/CLAUDE.md`](frontend/CLAUDE.md) and
  [`backend/CLAUDE.md`](backend/CLAUDE.md) for folder-specific rules).
- [`docs/api-contract.md`](docs/api-contract.md) — the draft API contract between frontend
  and backend (not agreed yet).
- [`docs/events-calendar.md`](docs/events-calendar.md) — how to add an event to the Events
  page (it reads from a shared Google Calendar).
- [`frontend/docs/decisions.md`](frontend/docs/decisions.md) — log of assumptions and
  decisions made while building the frontend.
