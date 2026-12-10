# API contract (DRAFT — to be agreed by the team)

**Status: draft template, not agreed.** Nothing here is final. The frontend must not assume
any of this is real — see `frontend/CLAUDE.md` / root `CLAUDE.md` "API rules": until this
doc says otherwise, the frontend only reads mock data through `frontend/api/client.ts`.

When the team agrees a section below, remove its "(draft)" marker, update the date at the
bottom, and log the change in `frontend/docs/decisions.md`. Until every section below is
agreed, treat the whole document as draft.

## Backend language & framework (draft)

*To be filled in by the backend team.* Example of the level of detail needed once decided:

- Language/runtime: _TBD_ (e.g. Node.js + TypeScript, Python, etc.)
- Framework: _TBD_ (e.g. Express, Fastify, Django, FastAPI, etc.)
- Database: _TBD_
- Auth strategy: _TBD_ (e.g. session cookie, JWT — affects how the frontend stores/sends it)
- Base URL convention: _TBD_ (what `NEXT_PUBLIC_API_BASE_URL` should point at in each env)

## Conventions (draft)

- Request/response bodies: JSON, `Content-Type: application/json`.
- Error shape (draft, placeholder — agree a real one):
  ```json
  { "error": { "code": "string", "message": "string" } }
  ```
- Auth header (draft, placeholder): `Authorization: Bearer <token>`.
- Pagination (draft, placeholder, if a list endpoint needs it): `?page=1&pageSize=20`,
  response includes `{ "items": [...], "total": number, "page": number, "pageSize": number }`.

## Data shapes (draft)

These match the draft TypeScript types referenced in `frontend/CLAUDE.md`. Field names/types
below are placeholders for the team to confirm, rename, or extend — not a spec to build against yet.

### Member (draft)

```ts
type Member = {
  id: string;
  name: string;
  department: string; // one of the departments listed in the Home page's Departments section
  level: string; // e.g. academic year/level
  interests: string[];
  avatarUrl?: string;
};
```

### Opportunity (draft)

```ts
type Opportunity = {
  id: string;
  title: string;
  type: string; // e.g. "internship" | "scholarship" | "competition" — to be agreed as an enum
  description: string;
  link: string; // external application link
  deadline?: string; // ISO date
};
```

### EventItem — implemented, but for a different feature than this draft covers

The Events page (`/events`) implements its own `EventItem` already — see
`frontend/types/events.ts`. It's **not** part of this mock-API/backend-RSVP system: it reads
a real, public, read-only Google Calendar feed server-side (`frontend/lib/events/ical.ts`),
not mock data, and has no RSVP/auth of its own. The real, in-use shape:

```ts
type EventCategory = "workshop" | "talk" | "hangout";

type EventItem = {
  id: string;
  title: string;
  category: EventCategory;
  start: string; // ISO datetime (UTC instant)
  end: string; // ISO datetime (UTC instant)
  allDay: boolean;
  location?: string;
  description: string;
  rsvpUrl?: string; // from a "Register:" line in the calendar event's description
};
```

The row below (`/api/events`, `/api/events/:id/rsvp`) is still a separate, unbuilt, draft
concept — a personalized/RSVP-able events list on mock data for Phase 3, distinct from this
public calendar display. See `frontend/docs/decisions.md` ("Events page") and
`docs/events-calendar.md` for how the real calendar integration works.

## Endpoints (draft)

Placeholder names only — confirm paths, methods, and auth requirements with the backend team
before building against any of these.

| Endpoint (draft) | Method | Request | Response (draft) |
| --- | --- | --- | --- |
| `/api/members/me` | GET | auth header | `Member` |
| `/api/opportunities` | GET | query: pagination (draft) | `Opportunity[]` (paginated, draft) |
| `/api/events` | GET | query: pagination (draft) | `EventItem[]` (paginated, draft) |
| `/api/events/:id/rsvp` | POST | auth header | `{ "status": "confirmed" }` (draft) |
| `/api/auth/login` | POST | `{ "email": string, "password": string }` | auth token (draft) |
| `/api/auth/signup` | POST | `{ "email": string, "password": string, ... }` (draft) | auth token (draft) |

## Open questions for the team

- Final backend language/framework/hosting.
- Final auth strategy and token storage (cookie vs. localStorage — affects frontend code).
- Final error shape and status code conventions.
- Whether pagination is needed for Phase 3's opportunities/events lists, and in what shape.
- Final field names/types for `Member`, `Opportunity`, `EventItem` (the draft shapes above are
  guesses based on what Phase 2/3 are expected to need — not confirmed with the backend team).

---
*Last updated: 2026-12-05. Status: draft, not agreed.*
