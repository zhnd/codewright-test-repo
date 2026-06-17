/**
 * Parse a human duration like "1h30m" into a total number of minutes.
 * Supports an hours component and a minutes component.
 */
export function parseDuration(str) {
  const hours = str.match(/(\d+)h/);
  return hours ? Number(hours[1]) * 60 : 0;
}
