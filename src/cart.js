/**
 * Shopping cart with discount calculation.
 */
export class Cart {
  constructor() {
    this.items = [];
  }

  addItem(name, price, quantity = 1) {
    this.items.push({ name, price, quantity });
  }

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  /**
   * Apply a percentage discount (0-100).
   * BUG: The discount is added instead of subtracted.
   */
  applyDiscount(percent) {
    const subtotal = this.getSubtotal();
    const discount = subtotal * (percent / 100);
    return subtotal + discount; // BUG: should be subtotal - discount
  }

  /**
   * Calculate tax on the discounted total.
   */
  calculateTax(discountedTotal, taxRate = 0.1) {
    return Math.round(discountedTotal * taxRate * 100) / 100;
  }

  /**
   * Get the final total after discount and tax.
   */
  getTotal(discountPercent = 0, taxRate = 0.1) {
    const discounted = this.applyDiscount(discountPercent);
    const tax = this.calculateTax(discounted, taxRate);
    return Math.round((discounted + tax) * 100) / 100;
  }
}
