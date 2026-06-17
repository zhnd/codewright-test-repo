/**
 * Statistical helpers.
 */

/** Return the median of a list of numbers. */
export function median(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted[mid];
}
