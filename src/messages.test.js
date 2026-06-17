import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { MESSAGES } from './messages.js';

describe('MESSAGES', () => {
  it('exposes a goodbye string', () => {
    assert.equal(MESSAGES.goodbye, 'See you soon!');
  });

  it('exposes an error string', () => {
    assert.equal(MESSAGES.error, 'Something went wrong.');
  });

  it('exposes a welcome string', () => {
    assert.equal(MESSAGES.welcome, 'Welcome to Codewright!');
  });
});
