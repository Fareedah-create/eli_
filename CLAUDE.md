# CLAUDE.md

Project brief and rules for working on the ELi (Engineering Ladies Initiative) website/app.
Read this before making changes.

## Role and scope

This repo is **frontend only**. A separate backend person and a separate UI/UX designer own
their parts — don't do backend work, and don't redesign without checking with the designer.

- `frontend/` — the Vite + React + TypeScript app (the public site + web app). All frontend
  work happens here.
- `backend/` — reserved for the backend team. No server, database, API route, auth logic,
  migration, or ORM code belongs in this repo yet.

### Phases (build in order, don't start the next until the current one is done)

1. **Phase 1 — public landing page.** Done. Matches `frontend/reference/` at 320–1280px.
2. **Phase 2 — auth screens** (sign up, log in, forgot password: UI + client-side validation
   only) then onboarding (department, level, interests). Not started.
3. **Phase 3 — personalised feed, opportunities board, events list with RSVP, member
   profile**, all on mock data. Not started.

Out of scope, don't build: mentorship matching, learning library, Market Day directory, FAQ
assistant, gamification, admin tools, dark mode, payments, push notifications.

## No backend work (strict)

- No server, database, API route, serverless function, auth logic, migration, ORM, or Docker
  setup. No Supabase/Firebase/hosted backend. Don't install backend packages.
- Forms validate client-side only and show success/error from mock data — never really submit.
- The only data code allowed: types in `frontend/src/types/`, mock data in
  `frontend/src/api/mock/`, thin functions in `frontend/src/api/` returning that mock data
  (e.g. `getOpportunities()`). Draft types: `Member`, `Opportunity`, `EventItem` (see
  `frontend/docs/decisions.md` for why these aren't scaffolded yet).
- Mock mode is the default (`VITE_USE_MOCKS`). A single unused real-request helper may exist,
  switched by `VITE_USE_MOCKS`/`VITE_API_BASE_URL`, but don't build it out or test it.
- Every screen needs loading, empty, and error (with retry) states.
- Never write real keys/tokens/passwords anywhere — only variable names go in `.env.example`.

## Design reference and tokens

- `frontend/reference/` (index.html, styles.css, main.js, assets/) is the design source —
  **read only**. Fetched from the live Netlify template; see `frontend/docs/decisions.md`.
- `frontend/src/styles/tokens.css` is owned by the UI/UX designer — don't edit values there
  without checking with them first. Tailwind's theme reads from these tokens; never hardcode
  colors/fonts/spacing in components.
- `frontend/src/styles/effects.css` holds raw-CSS effects Tailwind utilities can't express
  (sticker filters, graph paper, ribbon, ruler, keyframes).

## Mobile parity rule (applies to everything)

Everything on desktop must also exist on mobile — only size/ratio/layout/spacing may change.
Nothing is hidden, removed, or downgraded on phones. No horizontal scroll at 320/375/414/768px.
Tap targets ≥44px, text ≥14px. Hover effects need a touch equivalent (`@media (hover: hover)`
+ `:active` fallback). See `frontend/docs/decisions.md` for bugs already found and fixed here
(nav wrapping at 320px, a CSS Grid overflow in the pillars section).

## Languages and tools (use exactly these)

TypeScript strict mode, React 18+ (currently 19) function components in TSX, Tailwind CSS +
raw CSS (`tokens.css`/`effects.css`) — no CSS-in-JS/jQuery/Bootstrap/component libraries, SVG
for graphics, Pointer Events API for drag (no drag/animation library), Vite, React Router,
ESLint + Prettier.

## Collaboration rules

- Feature branches (`feature/<short-name>`), never commit straight to `main`.
- Small, focused commits, one purpose each. Don't commit `.env`, keys, or personal data.
- Touch only the files a task needs — don't reformat/rename/move files you weren't asked to.
- Don't overwrite teammates' work; keep shared-file edits minimal and flag them first.
- Don't change `frontend/src/types/` or the `frontend/src/api/` folder shape without flagging
  — the backend person depends on them.
- Update `.env.example` whenever a variable is added; log meaningful decisions in
  `frontend/docs/decisions.md` (2–3 lines, with the why).

## Definition of done (per feature)

Builds, typechecks, and lints cleanly. Matches the reference at phone/tablet/desktop widths.
Nothing on desktop is missing on mobile. Loading/empty/error states exist where data is
involved. Uses tokens only. No backend code. No secrets committed.
