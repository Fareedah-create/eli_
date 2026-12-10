// Shared site-wide config values. See CLAUDE.md "Collaboration rules" before
// adding to this file.
export const siteConfig = {
  contact: {
    generalEmail: "eliunilag@gmail.com",
    sponsorshipEmail: "sponsorship.eliunilag@gmail.com",
    // Same WhatsApp community link already used on the Home page (Hero.tsx, JoinSection.tsx).
    whatsappUrl: "https://chat.whatsapp.com/CxqAfQeJAL56uUae1wJ4FA",
  },
  events: {
    // The calendar feed URL itself lives server-side in the EVENTS_ICS_URL env
    // var (see .env.example and frontend/lib/events/ical.ts) — never put the
    // actual link here, this file is bundled to the client.
    // TODO(team): replace with the real calendar subscribe link once confirmed.
    subscribeUrl: "https://example.com/calendar-subscribe-link-tbd",
  },
} as const;
