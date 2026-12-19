/** "from 1390$" → "From $1,390". Returns undefined when there is no number. */
export function formatTourPrice(label: string): string | undefined {
  const match = label.replace(/\s/g, "").match(/(\d[\d,]*)/);
  if (!match) return undefined;
  const amount = Number(match[1].replace(/,/g, ""));
  return `From $${amount.toLocaleString("en-US")}`;
}
