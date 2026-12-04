# ELi backend

Reserved for the backend team. No backend code, server, database, or API lives in this
repository yet — the frontend (`../frontend/`) runs entirely on mock data from
`frontend/src/api/mock/` until a real backend is wired up here.

See `../frontend/src/types/` (once added) for the data shapes the frontend expects
(`Member`, `Opportunity`, `EventItem`), and `../frontend/.env.example` for the environment
variables the frontend reads when pointed at a real API (`VITE_USE_MOCKS`,
`VITE_API_BASE_URL`).
