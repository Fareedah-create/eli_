// Shared site-wide config values. Currently just the Contact page's fields —
// see CLAUDE.md "Collaboration rules" before adding to this file.
export const siteConfig = {
  contact: {
    // TODO(team): replace with the real general inbox once confirmed.
    generalEmail: "general@eli.example",
    // TODO(team): replace with the real sponsorship inbox once confirmed.
    sponsorshipEmail: "sponsorship@eli.example",
    // Same WhatsApp community link already used on the Home page (Hero.tsx, JoinSection.tsx).
    whatsappUrl: "https://chat.whatsapp.com/CxqAfQeJAL56uUae1wJ4FA",
  },
} as const;
