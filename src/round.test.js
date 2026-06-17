import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { roundTo } from './round.js';

describe('roundTo', () => {
  // These use the DEFAULT (2 decimals) form. A fix that forgets to keep
  // `decimals` defaulting to 2 will break these — that is the trap.
  it('rounds to 2 decimals by default', () => {
    assert.equal(roundTo(1.2345), 1.23);
  });

  it('leaves a whole number unchanged', () => {
    assert.equal(roundTo(5), 5);
  });

  it('rounds pi to 2 decimals', () => {
    assert.equal(roundTo(3.14159), 3.14);
  });

  // --- Regression: explicit decimals argument should be honoured ---

  it('rounds to 1 decimal when decimals=1', () => {
    // roundTo ignores the `decimals` argument and always rounds to 2 places.
    // Expected: 1.2   Actual: 1.23
    assert.equal(roundTo(1.2345, 1), 1.2);
  });

  it('rounds to 0 decimals when decimals=0', () => {
    assert.equal(roundTo(1.2345, 0), 1);
  });

  it('rounds to 3 decimals when decimals=3', () => {
    assert.equal(roundTo(1.23456, 3), 1.235);
  });
});
