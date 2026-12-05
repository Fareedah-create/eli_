# CLAUDE.md — backend/

Folder-specific rules for `backend/`. The root `CLAUDE.md` has the project-wide rules (git
workflow, overall scope, security) — read that too; this file only adds what's specific to
backend work.

## Status

Not started. This folder has no code in it yet — just this file and `README.md`. The
frontend (`../frontend/`) currently runs entirely on mock data and does not call a real API.

## Before writing any backend code

1. Agree the API contract with the frontend team in `../docs/api-contract.md` — it's a draft
   template today (language/framework, endpoints, request/response shapes are all
   placeholders). Update it and clear its "to be agreed" marker as decisions are made, and
   log each decision in `../frontend/docs/decisions.md`.
2. Pick and document the language/framework/database/auth strategy in that same file — this
   repo doesn't prescribe one.
3. Don't build ahead of what `../docs/api-contract.md` says the frontend needs. Check the
   page-ownership table and Phase list in root `CLAUDE.md` for what's actually in scope.

## Rules

- Don't touch `frontend/` — that's a different team's folder. If a shared file (like
  `../docs/api-contract.md` or `../frontend/types/`) needs to change, propose it and get the
  frontend team's agreement first, per root `CLAUDE.md`'s collaboration rules.
- Same git rules as the rest of the repo apply here: no direct commits/pushes to `main`,
  feature/chore branches, PR + review to merge (see root `CLAUDE.md` "Git rules").
- Same security rules apply: never commit `.env` files, keys, tokens, or passwords. Keep a
  `backend/.env.example` (once there are env vars) with variable names only, no real values.
- Whatever framework is chosen, keep real secrets out of the repo entirely (use the hosting
  platform's own secret/env management, not files committed to git).
