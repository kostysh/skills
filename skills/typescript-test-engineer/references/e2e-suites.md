# End-to-end suites

Read this when you design, change, review or diagnose a repository-defined suite
that drives the real stack through a browser or another client. Edits apply only
in implementation mode. In design, review and diagnose modes, report them as
recommendations.

Repository rules and values win. This file contains no accepted numbers. When a
limit, budget, schedule or pass rate would help and the repository has none,
propose how to measure it and leave the value to its owner. A small suite whose
scenarios finish far below their limit needs none of the cost measures below
before you add a scenario.

## Choose what belongs in the suite

- Name what only this scenario can check: the client, server and database
  working together, a change reaching another open page, or a real browser
  capability.
- Check a server rule, including an access rule, in a server test with the real
  database when that test detects the same defect. A check moved there must fail
  on the defect that the removed scenario caught. A test of the allowed case
  does not replace a check of the denial.
- Give each scenario one goal. Split independent assertions into separate
  scenarios. Keep causally dependent steps together.
- Observe the result through public surfaces: the screen of each role and a
  fresh read from the server.

## Prepare state outside the path under test

- Setup that the scenario does not verify may be written directly to the test
  database, with a session issued without the sign-in form. Keep the real
  sign-in where sign-in, sign-out, renewal or an invitation is the subject.
- The fixture prepares the start. The product performs the transition under
  test.
- Build only states that the product can reach, with every record its own
  operations would write. For each kind of state, call the product's write path
  or keep a server test that reaches the same state through product operations
  and compares the two. Apply this check to every proposed direct seed, even
  one that fills in all known fields. Share the builders with server tests.
- If a builder cannot create a state, use existing product operations. Do not
  add control routes to the product for tests.
- On a shared environment, remove what a scenario leaves in bounded lists and
  queues, also after a failure. After a bulk load into a fresh database, refresh
  its planner statistics, for example with PostgreSQL `ANALYZE`.

## Wait for the signal behind the assertion

- Create the wait before the navigation or action that triggers the response or
  event. When the next state depends on the response body, wait for the body.
- An assertion timeout only bounds the wait. It does not show that the server
  answered, so raising it does not establish readiness.
- Before asserting absence in the UI, prove the relevant block has applied
  this read. A completed response, an optimistic removal, an unrelated counter
  or a row already on screen cannot show that. After a reload, a known remaining
  row works if it appears only with the fresh list. For a live update, use a
  change unique to the result, rendered with the complete list. If the UI has
  no such observable signal, report the gap.
- When an absence check protects access, show that it fails if the forbidden
  item is returned.
- Delaying a response on purpose is fault injection and can prove that a check
  waits for the right signal. A fixed pause before an assertion proves nothing.
- Keep secrets from URL fragments and queries out of error messages, reports and
  traces. Preserve the cause of the failure.

Here only the click issues this filtered GET. Each response has a unique
revision. The app renders it in the table caption together with all rows in
one update. Both invoices start visible. The client can hide paid invoices
optimistically. These are example product facts, not required test hooks.

```ts
const table = page.getByRole('table');
const url = new URL('/api/invoices?status=open', page.url()).href;
const [response] = await Promise.all([
  page.waitForResponse(r => r.url() === url && r.request().method() === 'GET'),
  page.getByRole('button', { name: 'Open only' }).click(),
]);
expect(response.ok()).toBe(true);
const { revision } = await response.json();
await expect(table.getByText(`Revision ${revision}`, { exact: true })).toBeVisible();
await expect(table.getByText('INV-7', { exact: true })).toBeVisible();
await expect(table.getByText('INV-3', { exact: true })).toHaveCount(0);
```

Delay applying the response. The check must wait and then fail if the paid
invoice returns. If concurrent requests share the same URL and method, use
the actual action or request identity to disambiguate them.

Check the project's Playwright version against
[waitForResponse](https://playwright.dev/docs/api/class-page#page-wait-for-response),
[response.json](https://playwright.dev/docs/api/class-response#response-json)
and [timeouts](https://playwright.dev/docs/test-timeouts).

## Diagnose time-limit failures

Identify the expired timer from the error and trace. Compare passing and
failing runs in the same environment over the interval that timer covers.

- For an assertion, action or response wait, trace its start and the expected
  signal. Locate request, response, processing and render relative to that
  window. A late subscription can miss the signal entirely. Do not compare
  earlier navigation or the whole test with an assertion timeout.
- For a test timeout, compare the ordinary scenario duration (including any
  setup charged to the test) with the test limit. Estimate sequential cost
  from operation count and typical cost there. Near the limit, small variations
  can change which scenario fails. With ample margin, investigate the
  [hanging-test runbook](testing.md#runbook-hanging-tests-and-open-handles)
  and [async rules](testing.md#async-completion-time-concurrency-and-cleanup).

For a scenario short on time, recommend corrections in this order:

1. Move unverified setup out of the scenario, then split independent goals.
2. Measure the cost of one operation: queries, locks, connections and waits. The
   product often pays the same cost, and its owner decides on the fix.
3. Shorten a product interval through a product setting with the accepted
   default. Such a setting is ordinary configuration, not a test-only hook.
   First make one tick cheap. Otherwise the load moves to the server or
   database.

The time limit guards against hangs and is shared by a class of tests. Do not
raise it for one scenario. Use a retry only to classify a failure. A faster
runner or another driver leaves the number of operations unchanged, so the
failures return as the suite grows.

## Keep the cost visible

- Apply the repository's operation budget when it has one. A scenario that needs
  more declares its budget beside itself with the steps that require it.
- Without a budget, recommend a pilot for a suite that approaches its limits:
  count operations and duration before and after moving setup, with the
  assertions unchanged.
- In a sharded run, compare the executed tests with the full list. Apply the
  project's rules for missing, repeated, skipped and retried tests.
- When a test command moves to another CI job, move its preconditions too, and
  verify it on a route that runs that job.
