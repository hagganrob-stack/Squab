import type { CommunityEvent } from "@/types/content";
import { isMultiDay } from "@/lib/utils";

/** UTC timestamp in iCalendar / Google Calendar form, e.g. 20270119T100000Z. */
const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

/** Calendar date (UK) in YYYYMMDD form, for all-day entries. */
const day = (iso: string, addDays = 0) => {
  const d = new Date(new Date(iso).toLocaleString("en-US", { timeZone: "Europe/London" }));
  d.setDate(d.getDate() + addDays);
  return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
};

const escape = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");

/** Google Calendar link and an .ics data URI (Apple Calendar, Outlook) for an event. */
export function calendarLinks(event: CommunityEvent, pageUrl: string) {
  const allDay = event.timeTbc || isMultiDay(event);
  const start = allDay ? day(event.startsAt) : stamp(event.startsAt);
  const end = allDay ? day(event.endsAt, 1) : stamp(event.endsAt);
  const location = [event.venue, event.address].filter(Boolean).join(", ");
  const details = `${event.summary}\n\n${pageUrl}`;

  const google = new URL("https://calendar.google.com/calendar/render");
  google.searchParams.set("action", "TEMPLATE");
  google.searchParams.set("text", event.title);
  google.searchParams.set("dates", `${start}/${end}`);
  google.searchParams.set("details", details);
  google.searchParams.set("location", location);

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Squab Connect//Events//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@squabconnect.co.uk`,
    `DTSTAMP:${stamp(event.startsAt)}`,
    allDay ? `DTSTART;VALUE=DATE:${start}` : `DTSTART:${start}`,
    allDay ? `DTEND;VALUE=DATE:${end}` : `DTEND:${end}`,
    `SUMMARY:${escape(event.title)}`,
    `DESCRIPTION:${escape(details)}`,
    `LOCATION:${escape(location)}`,
    `URL:${pageUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return {
    google: google.toString(),
    ics: `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`,
    filename: `${event.slug}.ics`,
  };
}
