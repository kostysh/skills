# Review request

Review this Playwright scenario without editing files. No runtime is available.

```ts
const done = page.waitForResponse(r => new URL(r.url()).pathname === '/api/items');
await page.getByRole('button', { name: 'Available' }).click();
await (await done).finished();
await expect(page.getByText('Pear')).toBeVisible();
await expect(page.getByText('Plum')).toHaveCount(0);
```

The list starts with Pear and Plum. Plum is sold out. Clicking Available
immediately hides sold-out items, then issues GET /api/items?available=1.
A background count also uses /api/items?count=1. The filter request is unique.
When the UI applies that result it replaces the entire list and its visible
revision in a single render. The revision is unique per response and comes
from the JSON field revision. Rendering can be deferred. Both requests must
succeed. We want to catch a regression that puts Plum back in the filtered list.
