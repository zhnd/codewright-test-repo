import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Cart } from './cart.js';

describe('Cart', () => {
  it('calculates subtotal correctly', () => {
    const cart = new Cart();
    cart.addItem('Apple', 1.5, 3);
    cart.addItem('Banana', 0.75, 2);
    assert.equal(cart.getSubtotal(), 6.0);
  });

  it('applies discount correctly', () => {
    const cart = new Cart();
    cart.addItem('Laptop', 1000, 1);
    // 10% discount on $1000 should give $900
    assert.equal(cart.applyDiscount(10), 900);
  });

  it('calculates tax correctly', () => {
    const cart = new Cart();
    assert.equal(cart.calculateTax(900, 0.1), 90);
  });

  it('calculates final total with discount and tax', () => {
    const cart = new Cart();
    cart.addItem('Laptop', 1000, 1);
    // $1000 - 10% discount = $900 + 10% tax = $990
    assert.equal(cart.getTotal(10, 0.1), 990);
  });

  it('handles zero discount', () => {
    const cart = new Cart();
    cart.addItem('Book', 20, 1);
    // No discount: $20 + 10% tax = $22
    assert.equal(cart.getTotal(0, 0.1), 22);
  });
});
