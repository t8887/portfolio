const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2021-07" → "Jul 2021", "present" → "Present". Anything else (e.g. a TODO) is returned as written. */
export function formatMonth(value: string): string {
  if (value === "present") return "Present";

  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value);
  return match ? `${MONTHS[Number(match[2]) - 1]} ${match[1]}` : value;
}
