# CLAUDE.md — frontend/

Folder-specific rules for `frontend/`. The root `CLAUDE.md` (one level up) has the
project-wide rules (git workflow, overall scope, page list, security) — read that first;
this file only adds/restates what's specific to working inside this folder.

## Stack

Next.js (App Router) + React 19 + TypeScript (strict mode), Tailwind CSS v4 + raw CSS
(`styles/tokens.css`, `styles/effects.css`), ESLint + Prettier. Deployed on Vercel. No
CSS-in-JS, no component library, no drag/animation library (Pointer Events API only).

```powershell
npm install
npm run dev     # http://localhost:3000
npm run build
npm run start    # serve the production build
npm run lint
npm run typecheck
```

## Folder layout

```
app/          Routes (Next.js App Router) — one folder per page, page.tsx per route
components/   Shared + page-section components, flat, one per file
styles/       tokens.css (designer-owned) and effects.css (raw CSS, reduced-motion rule)
public/       Static assets served at site root (images, fonts)
reference/    Read-only design source — never edit
docs/         decisions.md — log of decisions/assumptions made while building this folder
types/        (not created yet) draft data types — see root CLAUDE.md "API rules"
api/          (not created yet) client.ts + mock/ — see root CLAUDE.md "API rules"
```

## Rules specific to this folder

- Don't edit `reference/` — it's the read-only design source, fetched verbatim from the live
  template (see `docs/decisions.md`).
- Don't edit `styles/tokens.css` values without checking with the UI/UX designer first —
  Tailwind's theme (`app/globals.css`) reads every color/font/spacing from these tokens.
  Never hardcode a color, font, or spacing value in a component.
- Keep `prefers-reduced-motion` working — it's handled globally in `effects.css`; don't
  bypass it with `!important` or an inline style on a new animation/transition.
- Only mark a component `"use client"` if it actually uses hooks/refs/browser APIs (see
  `docs/decisions.md` for the current boundaries: `Header`, `MobileMenu`, `StickerSheet`,
  `Ribbon`). Default to a plain Server Component otherwise.
- Follow the existing component conventions (see root `CLAUDE.md` "Code conventions"):
  reuse `Button`/`Section`/`icons`/`PagePlaceholder` rather than writing new ones; one
  component per file in `components/`, PascalCase filename matching the export.
- No backend work here — see root `CLAUDE.md` "No backend work" and "API rules". All data is
  mock, read through the single `api/client.ts` file once it exists.
- Log meaningful decisions/assumptions in `docs/decisions.md` (2–3 lines, with the why), and
  keep `.env.example` current whenever a `NEXT_PUBLIC_*` variable is added or removed.
