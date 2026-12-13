# Refund window

1. `refundable(order, now)` returns `true` when the order was delivered less than
   14 full days before `now`. At exactly 14 days it returns `false`.
2. An order that has not been delivered is refundable.
3. An order with `final: true` is never refundable.
4. `order.deliveredAt` and `now` are `Date` objects. `deliveredAt` is `null`
   before delivery.
