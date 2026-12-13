export interface Order {
  deliveredAt: Date | null;
  final: boolean;
}

/** The current behavior: every order is refundable. */
export function refundable(_order: Order, _now: Date): boolean {
  return true;
}
