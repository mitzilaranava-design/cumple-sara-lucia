/**
 * Opens Google Calendar event creation page in a new tab.
 * @param {{ title: string, date: Date, duration?: number, description?: string, location?: string }} opts
 */
export function openGoogleCalendar({ title, date, duration = 180, description = "", location = "" }) {
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const start = fmt(date);
  const end = fmt(new Date(date.getTime() + duration * 60000));

  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action", "TEMPLATE");
  url.searchParams.set("text", title);
  url.searchParams.set("dates", `${start}/${end}`);
  if (description) url.searchParams.set("details", description);
  if (location) url.searchParams.set("location", location);

  window.open(url.toString(), "_blank");
}
