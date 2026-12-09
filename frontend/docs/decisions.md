# Decisions log

- **Homepage shifted to a content hub.** The home route now keeps the introduction and join
  call to action, with direct links to programmes, events, opportunities, resources and team
  pages. Detailed destination content stays with the page owners; no event or opportunity
  listings are invented for the homepage. The shared header links to the four primary routes,
  the mobile menu includes the full public route set, and the footer adds the rest plus socials.

- **Reference folder was missing.** The brief pointed at `reference/` in the repo, but the
  working directory was empty. Fetched the live template's actual source (`index.html`,
  `styles.css`, `main.js`, all 18 SVGs, `Nightydemo.otf`) from
  https://clinquant-zabaione-6284e2.netlify.app and committed it verbatim under `reference/`
  so it matches the brief's assumption and stays read-only ground truth.

- **Nightly font license.** `public/assets/fonts/Nightydemo.otf` is a demo build. Added a
  `TODO(license)` comment at the `@font-face` declaration in `src/styles/effects.css` —
  confirm a licensed copy with the designer before shipping to production.

- **Mobile menu is new UI, not in the reference.** The reference template has no hamburger
  menu (nav links are simply hidden under 860px with no replacement). Built one per the
  mobile-parity rule (`Header.tsx` + `MobileMenu.tsx`): a dropdown panel with the three nav
  links + Join button, Escape/outside-tap/link-tap to close, `aria-expanded`/`aria-controls`,
  focus returned to the toggle button on close. **Needs design sign-off** — flagging for the
  UI/UX designer as instructed.

- **Header layout at 320–375px needed to wrap.** The brand rule fixes the horizontal logo at
  a 200px minimum, and the new menu button needs a 44px tap target. Logo(200) + Join button +
  menu button(44) cannot fit on one line at a 320px viewport no matter how tight the spacing
  gets. Fixed by grouping the Join button + menu button in a `.nav__actions` wrapper and
  letting `.nav` wrap (`flex-wrap: wrap`), so at ≥376px everything stays on one row (unchanged
  from the reference), and only at the narrowest phones does the actions group drop to its own
  row, right-aligned under the logo. No element shrinks below its spec'd minimum.

- **Pillar grid overflow at 320px.** The mobile pillar layout (`116px 1fr` grid, blob +
  heading/paragraph) let an unbreakable single-word heading (e.g. "Education") force the
  `1fr` text column past its available width — a classic CSS Grid implicit-min-size bug, not
  a copy issue. Fixed with `minmax(0, 1fr)` plus `min-width: 0` / `overflow-wrap: break-word`
  on the pillar heading/paragraph.

- **Types/mock API (`src/types`, `src/api/mock`) deferred to Phase 2.** The brief drafts
  `Member`/`Opportunity`/`EventItem` and permits thin mock data, but nothing in the Phase 1
  landing page consumes them, and writing sample "members"/"events" data with no real content
  behind it risked inventing placeholder people/events ahead of scope. Will scaffold these
  when Phase 2 (auth/onboarding) starts.

- **Tooling versions.** Vite pinned to `^7.1.0` (Vite 8 doesn't yet satisfy
  `@vitejs/plugin-react`'s peer range); React 19.3 (newer than the "18 or newer" floor);
  Tailwind v4 via `@tailwindcss/vite`, with the Tailwind theme (`src/index.css` `@theme`
  block) reading every color/font/spacing value from `tokens.css` custom properties rather
  than hardcoding — so the designer's tokens file stays the single source of truth.

- **Git commits.** Per the user's explicit choice, no commits have been made yet (no git
  identity was configured in this fresh repo, and git config was not changed). All work sits
  uncommitted on the `feature/landing-page` branch for the user to review and commit.

## Next.js migration (`chore/nextjs-migration`)

- **Framework switch.** Converted from Vite + React Router to Next.js 16 (App Router),
  per the team's decision to deploy on Vercel. `src/` is gone; code now lives in `app/`
  (routes) and `components/` (shared UI) at the `frontend/` root, matching Next's convention.
  `public/assets/` is unchanged — Next serves `public/` the same way Vite did.

- **No visual changes.** `styles/tokens.css` and `styles/effects.css` were moved, not edited.
  Fonts still load exactly as before: Google Fonts via a `<link>` in the root layout's
  `<head>` (not `next/font/google`, to avoid Next's font loader renaming the font-family and
  needing a `tokens.css` edit), and `Nightydemo.otf` via the same `@font-face` rule, served
  from `public/assets/fonts/`. Verified computed styles (font sizes, shadows, colors) and the
  sticker drag/shuffle, ribbon, and mobile menu all match the pre-migration build exactly.

- **One route per planned page.** Home (`/`) is the full existing landing page. The other 13
  planned pages (About, Team, Programs, Events, Opportunities, Resources, Latest updates
  → `/updates`, Join us → `/join`, Gallery, Sponsors, Contact and FAQ → `/contact-faq`, Login,
  Admin) are placeholder routes using a shared `PagePlaceholder` component — none of them had
  a design or content spec, so building anything beyond "coming soon" would be inventing
  scope. "Contact and FAQ" was listed as one planned page, so it got one route, not two.

- **Header nav links kept pointing at the home-page anchors** (`/#about`, `/#departments`,
  `/#teams`, `/#join`) via `next/link`, not the new placeholder pages — e.g. the Join button
  still opens the real, fully-built Join panel on the home page, not the `/join` placeholder.
  The `/join` route exists (per "one route per planned page") but isn't linked from nav, so
  nothing regresses. The logo now links to `/#top` so it still "scrolls to the top" from any
  page.

- **`"use client"` boundaries.** Only components using hooks/refs/browser APIs are marked
  client components: `Header`, `MobileMenu` (via Header; no hooks of its own but tightly
  coupled), `StickerSheet`, `Ribbon`. Everything else (`Button`, `Section`, `Pillar`,
  `TeamTag`, the section components, `Footer`, `PagePlaceholder`) stays a plain Server
  Component — Next renders them fine either way, and this keeps the client bundle smaller.

- **TypeScript pinned to `^6.0.3`**, not the new `latest` (TypeScript 7, the native/Go
  compiler). `eslint-config-next@16`'s peer range is `>=4.8.4 <6.1.0`, so TS 7 isn't supported
  by Next's lint config yet.

- **ESLint config uses `eslint-config-next`'s native flat-config exports**
  (`eslint-config-next/core-web-vitals`, `eslint-config-next/typescript`) directly, not
  `@eslint/eslintrc`'s `FlatCompat` — the older compat-shim approach crashed with a circular
  JSON error against this version of the package. `@next/next/no-img-element` is disabled
  project-wide (small decorative SVGs stay plain `<img>`, matching the original design, not
  `next/image`), and one `@next/next/no-page-custom-font` warning on the root layout's font
  `<link>` is suppressed inline — that rule predates the App Router's single shared layout.

- **`.env.example` vars renamed** `VITE_*` → `NEXT_PUBLIC_*` (Next only exposes
  `NEXT_PUBLIC_`-prefixed vars to the browser). No code reads them yet (Phase 2 still).

- **`AGENTS.md`** at `frontend/` root is auto-generated by `next dev`/`next build` itself
  (new in Next 16) and kept tracked in git per its own instructions, so it doesn't show as an
  uncommitted change on every run.

## Documentation overhaul (team onboarding)

- **`backend/README.md` was stale** — still referenced `frontend/src/api/mock/`,
  `frontend/src/types/`, and `VITE_*` env vars from before the Next.js migration. Missed
  during that migration since it's outside `frontend/`. Fixed to match current paths
  (`frontend/api/mock/`, `frontend/types/`, `NEXT_PUBLIC_*`) and point at
  `docs/api-contract.md`.
- **Single API client file named now, not yet created.** Root `CLAUDE.md` now names
  `frontend/api/client.ts` as the one required entry point for all mock data reads (plus
  `frontend/types/` and `frontend/api/mock/`), extending the earlier "deferred to Phase 2"
  decision above — naming the exact path now (instead of just "api functions") gives a new
  teammate's Claude a concrete target instead of inventing its own structure, without
  actually scaffolding unused code ahead of a page needing it.
- **`docs/api-contract.md` created at the repo root** (not under `frontend/docs/`), since the
  contract is cross-cutting between `frontend/` and `backend/` — both `CLAUDE.md`s point to
  it. Filled with placeholder/draft endpoint names and `Member`/`Opportunity`/`EventItem`
  shapes based on what Phase 2/3 are expected to need, explicitly marked as unagreed
  guesses for the team to confirm, rename, or replace — not a spec to build against.
- **`frontend/CLAUDE.md` and `backend/CLAUDE.md` added** — folder-scoped rules only, each
  pointing back to the root `CLAUDE.md` for anything cross-cutting (git workflow, security),
  so a contributor working in just one folder doesn't have to read the whole root file to
  find what applies to them.
- **Page-ownership table added to root `CLAUDE.md`**, owners left blank for the team to fill
  in as pages are claimed.
- **Reduced motion was already handled** (`effects.css`, global `prefers-reduced-motion`
  block) from the original reference template — this pass only documented the existing rule
  in `CLAUDE.md`, nothing in the CSS changed.

## About and Gallery pages

- **Content source.** About copy (who we are, mission, vision, what we do, key moments, team
  list) comes from the official write-up shared by the ELi team; core values come from the
  brand guidelines. Nothing was invented. Where the write-up had two versions of the pad
  outreach paragraph, the specific one (Sanitary Aid NG, Eletu Odibo Senior High School, 100
  girls) is used — flagged in the PR for the team to confirm.
- **Reuses the home page's visual language** (`Pillar`, `.chip`, `.tag`, `JoinSection`, the
  sticker/graph-paper look) so the new pages don't feel like a separate site. Page-only
  styles live in `styles/about.css` / `styles/gallery.css`, scoped under `.about-page` /
  `.gallery-page`, tokens only — same pattern as `contact.css` / `events.css`.
- **Gallery data is static editorial content in `lib/gallery.ts`, not API data**, so it
  doesn't go through `api/client.ts` (same as the inline `TEAMS`/`SOCIALS` lists on Home).
  All photos are placeholders until the team sources media together; adding one is a
  one-line change there. If photos ever come from the backend, move it behind
  `api/client.ts`. Empty state exists (a filter with no photos); loading/error states don't
  apply to static content.
- **Lightbox uses the native `<dialog>`** (`showModal()` gives focus trapping and Escape for
  free). Open/close is driven by React state; Escape goes through `onCancel` so focus is
  returned to the card that opened it. Swipe uses Pointer Events. Only `GalleryFeatured`,
  `GalleryBrowser` and `GalleryLightbox` are client components.
- **New shared component `PhotoPlaceholder`** — a labelled, colour-coded stand-in for a
  missing photo, used by both pages.
