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

  it('calculates tax correctly', () => {
    const cart = new Cart();
    assert.equal(cart.calculateTax(900, 0.1), 90);
  });

  it('handles zero discount', () => {
    const cart = new Cart();
    cart.addItem('Book', 20, 1);
    // No discount: $20 + 10% tax = $22
    assert.equal(cart.getTotal(0, 0.1), 22);
  });

  it('applyDiscount subtracts the discount amount', () => {
    const cart = new Cart();
    cart.addItem('Item', 1000, 1);
    // 10% off $1000 should be $900
    const result = cart.applyDiscount(10);
    assert.equal(result, 900);
  });

  it('getTotal with non-zero discount', () => {
    const cart = new Cart();
    cart.addItem('Item', 1000, 1);
    // 10% off $1000 = $900, + 10% tax = $90, total = $990
    const result = cart.getTotal(10, 0.1);
    assert.equal(result, 990);
  });
});
