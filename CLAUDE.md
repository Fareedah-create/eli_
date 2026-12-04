# CLAUDE.md

Project brief and rules for working on the ELi (Engineering Ladies Initiative) website/app.
Read this before making changes.

## Role and scope

This repo is **frontend only**. A separate backend person and a separate UI/UX designer own
their parts — don't do backend work, and don't redesign without checking with the designer.

- `frontend/` — the Next.js (App Router) + React + TypeScript app (the public site + web
  app), deployed on Vercel. All frontend work happens here.
- `backend/` — reserved for the backend team. No server, database, API route, auth logic,
  migration, or ORM code belongs in this repo yet.

### Routes

One route per planned page, under `frontend/app/`: Home (`/`), `/about`, `/team`,
`/programs`, `/events`, `/opportunities`, `/resources`, `/updates` (Latest updates), `/join`
(Join us), `/gallery`, `/sponsors`, `/contact-faq` (Contact and FAQ), `/login`, `/admin`.
Only Home is built; the rest render the shared `PagePlaceholder` component until designed —
don't invent content for a placeholder page, just wire up the route. The Header's nav still
points at the Home-page anchors (`/#about`, `/#departments`, `/#teams`, `/#join`), not the
new placeholder pages — see `frontend/docs/decisions.md` for why.

### Phases (build in order, don't start the next until the current one is done)

1. **Phase 1 — public landing page.** Done. Matches `frontend/reference/` at 320–1280px, on
   the Home route.
2. **Phase 2 — auth screens** (sign up, log in, forgot password: UI + client-side validation
   only) then onboarding (department, level, interests). Not started — `/login` and `/admin`
   are currently placeholders.
3. **Phase 3 — personalised feed, opportunities board, events list with RSVP, member
   profile**, all on mock data. Not started.

Out of scope, don't build: mentorship matching, learning library, Market Day directory, FAQ
assistant, gamification, admin tools, dark mode, payments, push notifications.

## No backend work (strict)

- No server, database, API route, serverless function, auth logic, migration, ORM, or Docker
  setup. No Supabase/Firebase/hosted backend. Don't install backend packages. This includes
  Next.js's own server features that cross into backend territory — no Route Handlers
  (`app/api/`), Server Actions that touch real data, or middleware doing auth/data work.
- Forms validate client-side only and show success/error from mock data — never really submit.
- The only data code allowed: types in `frontend/types/`, mock data in
  `frontend/api/mock/`, thin functions in `frontend/api/` returning that mock data
  (e.g. `getOpportunities()`). Draft types: `Member`, `Opportunity`, `EventItem` (see
  `frontend/docs/decisions.md` for why these aren't scaffolded yet).
- Mock mode is the default (`NEXT_PUBLIC_USE_MOCKS`). A single unused real-request helper may
  exist, switched by `NEXT_PUBLIC_USE_MOCKS`/`NEXT_PUBLIC_API_BASE_URL`, but don't build it
  out or test it. Next.js only exposes `NEXT_PUBLIC_`-prefixed vars to the browser.
- Every screen needs loading, empty, and error (with retry) states.
- Never write real keys/tokens/passwords anywhere — only variable names go in `.env.example`.

## Design reference and tokens

- `frontend/reference/` (index.html, styles.css, main.js, assets/) is the design source —
  **read only**. Fetched from the live Netlify template; see `frontend/docs/decisions.md`.
- `frontend/styles/tokens.css` is owned by the UI/UX designer — don't edit values there
  without checking with them first. Tailwind's theme (`frontend/app/globals.css`) reads from
  these tokens; never hardcode colors/fonts/spacing in components.
- `frontend/styles/effects.css` holds raw-CSS effects Tailwind utilities can't express
  (sticker filters, graph paper, ribbon, ruler, keyframes).
- Fonts load via a plain `<link>` in `frontend/app/layout.tsx`'s `<head>` (Google Fonts) and
  the `@font-face` rule in `effects.css` (Nightly) — deliberately not `next/font`, which would
  rename the font-family and require editing `tokens.css`. Don't "fix" this without checking.

## Mobile parity rule (applies to everything)

Everything on desktop must also exist on mobile — only size/ratio/layout/spacing may change.
Nothing is hidden, removed, or downgraded on phones. No horizontal scroll at 320/375/414/768px.
Tap targets ≥44px, text ≥14px. Hover effects need a touch equivalent (`@media (hover: hover)`
+ `:active` fallback). See `frontend/docs/decisions.md` for bugs already found and fixed here
(nav wrapping at 320px, a CSS Grid overflow in the pillars section).

## Languages and tools (use exactly these)

TypeScript strict mode, Next.js (App Router) with React 19 function components in TSX,
Tailwind CSS + raw CSS (`tokens.css`/`effects.css`) — no CSS-in-JS/jQuery/Bootstrap/component
libraries, SVG for graphics, Pointer Events API for drag (no drag/animation library), ESLint +
Prettier. Only mark a component `"use client"` when it actually uses hooks/refs/browser
APIs (see `frontend/docs/decisions.md` for the current boundaries) — default to a plain
Server Component otherwise.

## Git rules

- Never commit or push directly to `main`.
- Work on a branch named for the page you're building, e.g. `feature/events-page` (a
  non-page branch still uses `feature/<short-name>` or `chore/<short-name>`).
- Before starting, pull the latest `main` into your branch.
- Only change files for your own page, plus shared files when the team has agreed to it
  (see Collaboration rules below for which shared files need extra care).
- When a page is ready, push the branch and open a pull request into `main`. Someone other
  than the author reviews it before it's merged — `main` requires an approval to merge (see
  below for the one exception).
- Never commit `.env` files, keys, or passwords.
- Show the team lead what will be committed before every commit — when Claude is making the
  change, this means showing the diff/`git status` and waiting for an explicit go-ahead
  before running `git commit`, every time, not just the first time.

`main` is protected on GitHub: merging requires at least one approving review, except for
repo Admins (the team lead and one other designated person), who can merge without it.
Everyone else needs a PR + review, no exceptions.

## Collaboration rules

- Small, focused commits, one purpose each.
- Touch only the files a task needs — don't reformat/rename/move files you weren't asked to.
- Don't overwrite teammates' work; keep shared-file edits minimal and flag them first.
- Don't change `frontend/types/` or the `frontend/api/` folder shape without flagging — the
  backend person depends on them.
- Update `.env.example` whenever a variable is added; log meaningful decisions in
  `frontend/docs/decisions.md` (2–3 lines, with the why).

## Definition of done (per feature)

Builds, typechecks, and lints cleanly. Matches the reference at phone/tablet/desktop widths.
Nothing on desktop is missing on mobile. Loading/empty/error states exist where data is
involved. Uses tokens only. No backend code. No secrets committed.
