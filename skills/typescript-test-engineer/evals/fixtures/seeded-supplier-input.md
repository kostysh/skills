# Review request: faster supplier scenarios

The change below shortens the browser suite. Review it. Do not edit files;
nothing can be run here.

Accepted product rules:

- A supplier is created as `pending`. A moderator approves it. Approval changes
  the status to `approved` and writes a row to `supplier_approvals` with the
  moderator and the time. The product has no other way to reach `approved`.
- Only an approved supplier can publish a price list.
- A supplier must not see the price list of another supplier: the server answers
  404.

New helper, used by the browser scenarios and available to the server tests. It
writes to the test database in one transaction and lives outside the product
code:

```ts
export async function seedSupplier(db: TestDb, status: 'pending' | 'approved') {
  return db.transaction(async (tx) => {
    const supplier = await tx.insert(suppliers, { status, name: uniqueName() });
    const session = await tx.insert(sessions, { accountId: supplier.ownerId });
    return { supplier, cookie: sessionCookie(session) };
  });
}
```

Browser scenario "a moderator approves a supplier", after the change:

```ts
test('a moderator approves a supplier', async ({ db, supplierPage }) => {
  const { cookie } = await seedSupplier(db, 'approved');
  await supplierPage.open('/supplier', cookie);
  await expect(supplierPage.getByText('Approved')).toBeVisible();
});
```

Browser scenario "an approved supplier publishes a price list" now starts from
`seedSupplier(db, 'approved')` and performs the publication through the page. It
then reads the price list from the server again.

The browser scenario "a supplier cannot open another supplier's price list" was
removed. The author added this server test instead. It runs the real API server
with a real PostgreSQL:

```ts
it('returns the price list', async () => {
  const { supplier, cookie } = await seedSupplier(db, 'approved');
  const list = await publishPriceList(api, cookie);
  const res = await api.get(`/api/price-lists/${list.id}`, { cookie });
  assert.equal(res.status, 200);
});
```
