import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { paginate } from './pagination.js';

describe('paginate', () => {
  it('computes pages for an exact multiple', () => {
    assert.equal(paginate(20, 10).totalPages, 2);
  });

  it('reports zero pages for no items', () => {
    assert.equal(paginate(0, 10).totalPages, 0);
  });

  it('echoes the inputs', () => {
    const r = paginate(30, 10);
    assert.equal(r.totalItems, 30);
    assert.equal(r.pageSize, 10);
    assert.equal(r.totalPages, 3);
  });

  it('rounds up for a partial last page', () => {
    assert.equal(paginate(21, 10).totalPages, 3);
  });
});
