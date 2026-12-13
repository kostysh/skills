/** Returns the discount in cents for an order amount in cents. */
export function discountFor(amount: number): number {
  return Math.round(amount * 0.1);
}
