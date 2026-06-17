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

  // FAIL_TO_PASS: The bug ignores the `decimals` argument and always
  // rounds to 2 places. This test will fail on the unpatched code
  // because roundTo(1.2345, 1) returns 1.23 instead of 1.2.
  it('respects an explicit decimals argument', () => {
    assert.equal(roundTo(1.2345, 1), 1.2);
  });
});
