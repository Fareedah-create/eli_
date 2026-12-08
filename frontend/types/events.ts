export type EventCategory = "workshop" | "talk" | "hangout";

export type EventItem = {
  id: string;
  title: string;
  category: EventCategory;
  start: string; // ISO datetime (UTC instant)
  end: string; // ISO datetime (UTC instant)
  allDay: boolean;
  location?: string;
  description: string;
  rsvpUrl?: string;
};
