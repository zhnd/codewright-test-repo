/**
 * Round a number to a given number of decimal places.
 * Defaults to 2 decimal places when `decimals` is omitted.
 */
export function roundTo(n, decimals = 2) {
  return Math.round(n * 10 ** decimals) / 10 ** decimals;
}
