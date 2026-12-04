# Decisions log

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
