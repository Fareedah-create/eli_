# CLAUDE.md

Project brief and rules for working on the ELi (Engineering Ladies Initiative) website/app —
a community platform for women in engineering at UNILAG (@eliunilag). Read this before making
changes. If you're only working inside `frontend/` or `backend/`, that folder's own
`CLAUDE.md` (`frontend/CLAUDE.md`, `backend/CLAUDE.md`) has the folder-specific rules; this
file is still the source of truth for anything cross-cutting (git rules, overall scope).

## Role and scope

This repo is **frontend only** today. A separate backend person and a separate UI/UX designer
own their parts — don't do backend work, and don't redesign without checking with the
designer.

- `frontend/` — the Next.js (App Router) + React + TypeScript app (the public site + web
  app), deployed on Vercel. All frontend work happens here. See `frontend/CLAUDE.md`.
- `backend/` — reserved for the backend team. No server, database, API route, auth logic,
  migration, or ORM code belongs in this repo yet. See `backend/CLAUDE.md`.

## Setup

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:3000. Other scripts (run from `frontend/`): `npm run build`,
`npm run start` (serve a production build), `npm run lint`, `npm run typecheck`. There is no
backend to run yet — see `backend/CLAUDE.md`.

### Routes and page ownership

One route per planned page, under `frontend/app/`. Only Home is built; the rest render the
shared `PagePlaceholder` component until designed — don't invent content for a placeholder
page, just wire up the route if it doesn't exist yet. The Header's nav still points at the
core destination routes; the Join button links to the Home-page `/#join` section. Most
destination routes are placeholders until their page owners finish them — see
`frontend/docs/decisions.md` for the navigation decision.

Fill in the Owner column as pages are claimed (GitHub username or name); leave a row blank if
unclaimed.

| Page | Route | Status | Owner |
| --- | --- | --- | --- |
| Home | `/` | Built | — |
| About | `/about` | Built | Tiara |
| Team | `/team` | Placeholder | |
| Events | `/events` | Built | — |
| Opportunities | `/opportunities` | Placeholder | |
| Resources | `/resources` | Placeholder | |
| Latest updates | `/updates` | Placeholder | |
| Join us | `/join` | Placeholder | |
| Gallery | `/gallery` | Built (photos pending) | Tiara |
| Sponsors | `/sponsors` | Placeholder | |
| Contact | `/contact` | Built | — |
| Login | `/login` | Placeholder (Phase 2) | |
| Admin | `/admin` | Placeholder (Phase 2) | |

`/programs` permanently redirects to `/events`; ELI treats programmes and events as one
destination, so there is no separate Programs page.

### Phases (build in order, don't start the next until the current one is done)

1. **Phase 1 — public landing page.** Built on the Home route, adapted into a concise hub
   with direct links to the planned destination pages.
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
  `frontend/api/mock/`, and **one** api client file, `frontend/api/client.ts`, that every
  component goes through to read mock data (e.g. `getOpportunities()`) — no component calls
  `fetch`, imports mock data directly, or adds a second entry point. None of these exist yet
  (see `frontend/docs/decisions.md` for why); create them when a page actually needs data,
  not speculatively. Draft types: `Member`, `Opportunity`, `EventItem`.
- The real API shape is **not agreed yet** — see `docs/api-contract.md` (currently a draft
  template). Until the team agrees it, `frontend/api/client.ts` only ever returns mock data,
  regardless of env vars.
- Mock mode is the default (`NEXT_PUBLIC_USE_MOCKS`). A single unused real-request helper may
  exist, switched by `NEXT_PUBLIC_USE_MOCKS`/`NEXT_PUBLIC_API_BASE_URL`, but don't build it
  out or test it. Next.js only exposes `NEXT_PUBLIC_`-prefixed vars to the browser.
- Every screen needs loading, empty, and error (with retry) states.
- Never write real keys/tokens/passwords anywhere — only variable names go in `.env.example`.
  No API keys belong in frontend code at all (see Security below) — a real backend sits
  between the browser and any key-requiring service.
- **One scoped exception**: the Events page (`frontend/lib/events/ical.ts`) reads a real,
  public, read-only Google Calendar feed server-side (a plain async function + Server
  Component data fetch, not a Route Handler, no auth, no database) — explicitly authorized by
  the team lead for that one feature. It's unrelated to the mock-API system above; see
  `frontend/docs/decisions.md` ("Events page") and `docs/events-calendar.md`. Don't treat this
  as license to add other server-side integrations without asking first.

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
- Respect `prefers-reduced-motion`: already handled globally in `effects.css` (disables all
  animations/transitions and forces `scroll-behavior: auto` when set) — any new animation or
  transition must keep working within that blanket rule, not bypass it with `!important` or
  an inline style.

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

## Code conventions

- **Pages** live at `frontend/app/<route>/page.tsx` (Next.js App Router convention) —
  route folders are lowercase, hyphenated if multi-word (e.g. `my-new-page/`). A page should
  stay thin: compose components, don't put large chunks of markup/logic directly in it.
- **Components** live flat in `frontend/components/`, one component per file, filename
  matching the exported component in PascalCase (`Hero.tsx` exports `Hero`). No subfolders
  per component (no `Button/index.tsx`).
- **Shared/primitive components** (reusable across any page): `Button.tsx`, `Section.tsx`,
  `icons.tsx`, `PagePlaceholder.tsx`. Reuse these instead of writing a new button, section
  wrapper, or icon — e.g. wrap every page section in `<Section id="..." ariaLabelledBy="...">`
  rather than a bare `<section>`, and use `<Button variant="pink" | "paper" href="..." | onClick={...}>`
  rather than a raw `<a>`/`<button>` for anything styled like a button.
  - Section-specific composites (`PillarsSection.tsx`, `DepartmentsSection.tsx`,
    `TeamsSection.tsx`, `JoinSection.tsx`) are one-per-page-section components that use the
    shared primitives above — follow that pattern for a new page section rather than inlining
    markup in the page file.
- Only mark a file `"use client"` per the rule above; keep client components as small/low as
  possible in the tree (wrap the interactive bit, not the whole page).
- Match existing naming: types/interfaces PascalCase, functions/variables camelCase, CSS
  classes follow the reference template's existing BEM-ish convention (`.btn--pink`,
  `.section__head`) — don't introduce a different CSS naming style.

## API rules

- `docs/api-contract.md` is the draft contract for the real backend API — endpoint names and
  request/response shapes, marked **"to be agreed by the team"**. It is not final; don't
  build frontend code that assumes it is.
- Until the team agrees the contract, the frontend only ever reads mock data, and only
  through **one** file: `frontend/api/client.ts` (not created yet — create it when a page
  first needs data, alongside `frontend/types/` and `frontend/api/mock/`). No other file
  calls `fetch`, imports from `frontend/api/mock/` directly, or defines a second client.
- When the contract is agreed, update `docs/api-contract.md` first (remove the "to be agreed"
  marker, note it in `frontend/docs/decisions.md`), then wire `frontend/api/client.ts` to the
  real endpoints behind `NEXT_PUBLIC_USE_MOCKS`.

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

## Security

- Never commit `.env` files, real API keys, tokens, or passwords — only variable *names* go
  in `.env.example`, and keep it up to date whenever a variable is added or removed.
- No API keys in frontend code, ever — not even behind `NEXT_PUBLIC_*` (anything with that
  prefix ships to the browser, visible to anyone). A key-requiring service is called from a
  real backend once one exists, never directly from this app.
- If you ever commit a secret by mistake, don't just delete it in a new commit — it's still
  in history. Flag it to the team lead immediately so the key can be rotated.

## Definition of done (per feature)

Builds, typechecks, and lints cleanly. Matches the reference at phone/tablet/desktop widths.
Nothing on desktop is missing on mobile. Loading/empty/error states exist where data is
involved, through `frontend/api/client.ts` only. Uses tokens only. No backend code. No
secrets committed. Decisions worth remembering are logged in `frontend/docs/decisions.md`.

.
