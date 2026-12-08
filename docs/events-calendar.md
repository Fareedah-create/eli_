# Adding an event to the Events page

The Events page (`/events`) reads events straight from a shared Google Calendar — add an
event there and it shows up on the site within about 5 minutes, no code change needed.

## How to add an event

1. Open the shared ELi events calendar in Google Calendar (ask the team lead for access if
   you don't have it).
2. Create a new event with:
   - **Title**, starting with a category tag in square brackets: `[Workshop]`, `[Talk]`, or
     `[Hangout]`. For example: `[Workshop] Design sprint`. If you leave the tag off, it shows
     up as a Workshop by default.
   - **Date and time** — set these normally in Google Calendar. All-day events and events
     that span more than one day both work.
   - **Location** — fill in the location field normally (a venue name, or "Online").
   - **Description** — write it as you normally would. If there's somewhere people should
     register, add a line that starts with exactly `Register:` followed by the link, e.g.:
     ```
     A hands-on session. Bring a laptop and a friend.
     Register: https://forms.example.com/workshop-signup
     ```
     That line won't be shown on the site — it's read separately to power the "Register"
     button. Leave it out if there's nothing to register for (the site just won't show a
     Register button for that event).
3. Save the event. It'll appear on the site automatically within about 5 minutes.

## Things to know

- Times are shown in Africa/Lagos time, however your own calendar's timezone is set.
- Recurring events are supported, but only the basics — if something looks off for a
  recurring event, flag it to whoever's maintaining the Events page.
- If the calendar link is ever broken or not set up, the site falls back to a small set of
  sample events automatically — it will never show a broken or blank page.
