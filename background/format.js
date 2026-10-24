// Display helpers for email text. Pure: no chrome.* — testable in Node.

const MONTH_ABBR = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const HAS_MONTH = /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d/i;

// Pin a relative status to the date it was resolved to when scraped.
// "Arriving Saturday" is meaningless in an email read days later, so it
// becomes "Arriving Saturday, Oct 17". Text already carrying a month+day is
// left alone; a trailing "(1 of 2 shipments delivered)" note stays last.
export function statusWithDate(statusRaw, arrivalDate) {
  const text = String(statusRaw || "");
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(arrivalDate || "");
  if (!text || !m || HAS_MONTH.test(text)) return text;
  // Built from the ISO parts, not Date.parse: "2026-10-17" parses as UTC
  // midnight and would print as the 16th west of Greenwich.
  const month = MONTH_ABBR[Number(m[2]) - 1];
  if (!month) return text;
  const label = `${month} ${Number(m[3])}`;
  const note = /^(.*?)(\s\([^()]*\))$/.exec(text);
  return note ? `${note[1]}, ${label}${note[2]}` : `${text}, ${label}`;
}
