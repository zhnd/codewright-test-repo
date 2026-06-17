import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { median } from './stats.js';

describe('median', () => {
  it('returns the middle of an odd-length list', () => {
    assert.equal(median([3, 1, 2]), 2);
  });

  it('handles a single element', () => {
    assert.equal(median([5]), 5);
  });

  it('sorts before picking', () => {
    assert.equal(median([9, 1, 5, 3, 8]), 5);
  });

  it('averages the two middle values for even-length lists', () => {
    assert.equal(median([1, 2, 3, 4]), 2.5);
  });
});
