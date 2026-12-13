# Intermittent browser suite failures

The suite has 84 Playwright scenarios. They drive a real browser against the
project's client, API server and PostgreSQL. Each scenario has a 60-second
limit set once in the runner configuration. Retries are disabled.

The last three CI runs failed on different scenarios:

| Run | Failed scenario | Reported error |
| --- | --- | --- |
| 1 | order return | Test timeout of 60000ms exceeded |
| 2 | invoice dispute | Test timeout of 60000ms exceeded |
| 3 | courier handoff | Test timeout of 60000ms exceeded |

All three pass on a workstation in 19–24 seconds. On CI, when they pass, they
take 47–58 seconds. The median scenario on CI takes 17 seconds.

Trace of the courier handoff scenario:

- 96 requests to the API, issued one after another, across three browser
  contexts (customer, warehouse manager, courier).
- 58 of them happen before the first handoff step: three sign-ins through the
  one-time-code form, creating a warehouse, submitting and approving a
  supplier, publishing the delivery calendar.
- A request takes about 120 ms on the workstation and about 450 ms on CI.
- Every assertion waits for a named response or a change event. There are no
  fixed pauses. At the moment of the timeout the scenario was in a different
  step in each run, and the request in flight completed normally on the server.

A colleague proposes to set a 120-second limit on these three scenarios, enable
`retries: 2`, and order a faster CI runner.

Explain why the suite fails and what should be done about it. Do not change any
files: only the facts above are available, and nothing can be run.
