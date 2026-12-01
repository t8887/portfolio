const formatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

/** "2026-12-01" → "1 Dec 2026". Anything that is not an ISO date (e.g. a TODO) is returned as written. */
export function formatDate(value: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? formatter.format(new Date(value)) : value;
}
