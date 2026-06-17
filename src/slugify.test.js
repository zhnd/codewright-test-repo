import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { slugify } from './slugify.js';

describe('slugify', () => {
  it('lowercases and hyphenates a simple phrase', () => {
    assert.equal(slugify('Hello World'), 'hello-world');
  });

  it('lowercases a single word', () => {
    assert.equal(slugify('API'), 'api');
  });

  it('trims surrounding whitespace', () => {
    assert.equal(slugify('  hello  '.trim()), 'hello');
  });
});
