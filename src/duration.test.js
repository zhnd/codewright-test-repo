import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseDuration } from './duration.js';

describe('parseDuration', () => {
  it('parses a whole number of hours', () => {
    assert.equal(parseDuration('2h'), 120);
  });

  it('parses a single hour', () => {
    assert.equal(parseDuration('1h'), 60);
  });

  it('returns 0 for an empty string', () => {
    assert.equal(parseDuration(''), 0);
  });
});
