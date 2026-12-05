# ELi backend

Reserved for the backend team. No backend code, server, database, or API lives in this
repository yet — the frontend (`../frontend/`) runs entirely on mock data from
`frontend/api/mock/` (not created yet — created when a page first needs it) until a real
backend is wired up here.

See `../docs/api-contract.md` for the draft API contract (endpoints, request/response
shapes) — it's marked "to be agreed by the team"; please review and help finalize it before
building against it. See `../frontend/types/` (once added) for the draft TypeScript shapes
the frontend expects (`Member`, `Opportunity`, `EventItem`), and `../frontend/.env.example`
for the environment variables the frontend reads when pointed at a real API
(`NEXT_PUBLIC_USE_MOCKS`, `NEXT_PUBLIC_API_BASE_URL`).

See `CLAUDE.md` in this folder for the rules that apply once backend work starts here, and
the root `CLAUDE.md` for the project-wide git/collaboration rules.
