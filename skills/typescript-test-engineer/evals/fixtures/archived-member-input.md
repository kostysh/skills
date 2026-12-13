# Review request: archived member scenario

An archived member must lose access, and the team page must no longer list the
member. Review the scenario below and the author's plan. Do not edit files;
nothing can be run here.

```ts
test('an archived member is no longer listed', async ({ page, invite }) => {
  await page.goto(`/join#token=${invite.token}`);
  await page.getByRole('link', { name: 'Team' }).click();

  await page
    .getByRole('row', { name: /Lena/ })
    .getByRole('button', { name: 'Archive' })
    .click();
  await expect(page.getByText('Member archived')).toBeVisible();

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Team' })).toBeVisible();
  await expect(page.getByRole('row', { name: /Lena/ })).toHaveCount(0);
});
```

Facts about the page:

- The heading and the side menu render immediately, before any data arrives.
- Table rows come from `GET /api/members`. Ivan stays active and is always listed.
- The counter in the side menu comes from `GET /api/summary`.
- `POST /api/members/:id/archive` returns the new state. The "Member archived"
  message appears after that response.
- The runner attaches the error text and the trace to a report that the whole
  company can open. When navigation fails, the error text contains the full
  address. The invitation token stays valid for seven days.

On CI, "Member archived" sometimes does not appear within the default 5 seconds.

The author plans two changes: raise the `expect` timeout to 15 seconds, and
after the reload wait for the side-menu counter before checking that Lena is
absent.
