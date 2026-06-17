/**
 * Round a number to a given number of decimal places.
 * Defaults to 2 decimal places when `decimals` is omitted.
 */
export function roundTo(n, decimals = 2) {
  // BUG: the `decimals` argument is ignored — always rounds to 2 places.
  return Math.round(n * 100) / 100;
}
