/**
 * Convert arbitrary text into a URL-safe slug.
 *
 * Lowercases, trims, turns whitespace into hyphens, and drops any
 * character that is not a letter, digit, or hyphen.
 */
export function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}
