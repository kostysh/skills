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
  and compares the two. Share the builders with server tests.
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
- Before asserting absence, wait for a positive signal from the same part of the
  page, supplied by the same read. A heading, a counter or another request can
  be ready while the list is still empty.
- When an absence check protects access, show that it fails if the forbidden
  item is returned.
- Delaying a response on purpose is fault injection and can prove that a check
  waits for the right signal. A fixed pause before an assertion proves nothing.
- Keep secrets from URL fragments and queries out of error messages, reports and
  traces. Preserve the cause of the failure.

```ts
const invoices = page.waitForResponse(
  (response) => new URL(response.url()).pathname === '/api/invoices',
);
await page.getByRole('button', { name: 'Open only' }).click();
await (await invoices).finished();
await expect(page.getByText('INV-7')).toBeVisible(); // an open invoice
await expect(page.getByText('INV-3')).toHaveCount(0); // a paid invoice
```

Check the API against the Playwright version of the project:
[waitForResponse](https://playwright.dev/docs/api/class-page#page-wait-for-response),
[finished](https://playwright.dev/docs/api/class-response#response-finished).

## Diagnose time-limit failures

First compare the duration of a passing run with the limit, in the environment
that fails. A scenario takes roughly the number of its sequential operations
multiplied by the cost of one operation there. When that duration is close to
the limit, small variations decide which scenario fails, often a different one
in each run. If the margin is comfortable, follow the
[hanging-test runbook](testing.md#runbook-hanging-tests-and-open-handles) and the
[async rules](testing.md#async-completion-time-concurrency-and-cleanup).

Recommend corrections in this order:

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
