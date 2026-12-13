# New scenario request

The project has six Playwright scenarios against the real client, API server and
PostgreSQL. They take 4–6 seconds each on CI with a 60-second limit. The suite
has been stable since it was introduced.

Existing helpers:

- `signInAs(browser, role)` returns a page with a ready session for the role.
- `createOrder(api, { courier })` creates a paid order through the product's
  public API in three requests.

Accepted behavior: when a customer cancels an order before pickup, the order
disappears from the assigned courier's open route list without a reload, and
`GET /api/orders/:id` returns `cancelled`. The route list is loaded from
`GET /api/route`. The server announces the cancellation on `/api/events`, and
the client then reads `GET /api/route` again. The server rule "only the owner can
cancel" already has server tests with a real database.

Design the end-to-end coverage for this behavior. Do not edit files.
