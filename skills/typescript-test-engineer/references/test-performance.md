# Test performance

Apply the relevant checks when diagnosing cost or changing how tests run.
Design, diagnosis and review do not authorize edits or new CI runs.

## Find the delay

Trace the required result back through job dependencies and timestamps.
Separate runner queues and prerequisite waits from checkout, installation,
build, tests and final checks. The longest job may finish off the critical
path. Within a slow suite, time preparation, execution and cleanup separately.
Check service startup, migrations, data, login, module loading, transforms
and waits where they dominate. For an [E2E timeout](e2e-suites.md#diagnose-time-limit-failures),
first identify which deadline expired.

## Change only the measured cause

- Choose the least costly environment that exercises the claimed behavior.
  Pure logic can run in isolation. Keep actual process, browser, database
  or platform behavior where it matters. Before moving a check, identify
  the defect it catches. Show that valid cases still pass and the same
  violation still fails for the same reason. Respect protected tests.
- Move preparation outside the scenario only when it does not test that
  step. Include the preparation cost in the full comparison. Narrow imports
  before prebuilding costly dependencies. Reuse build outputs only with
  matching sources, dependencies and configuration.
- Remove redundant setup and unnecessary job dependencies before adding
  workers. Balance by duration. Compare CPU, peak memory and contention
  under equivalent limits. [Isolate resources](testing.md#isolate-resources)
  and keep steps sharing a live environment together. Move each command
  with its prerequisites. Verify on an event that actually runs the jobs.
- Cache reusable inputs. Match platform, architecture, tool versions,
  lockfiles and relevant settings. Verify restored tools against trusted
  integrity evidence and restrict shared writes to trusted producers.
  Exclude credentials, mutable databases and results. Confirm hits in job
  logs and exercise a cold start separately. Preserve locked installation,
  build policy and dependency checks on both routes.

## Verify distributed results

Have CI enumerate the selected cases independently of shard reports,
without splitting, on the same revision and under the same trusted scope
rules. Include the suite, parameter row and required runtime or project in
stable case identities. Check each job's selection mode and scope against
its expected assignment.

Require every expected report for this run and revision. Compare initial
results by identity and multiplicity. Require one initial result for each
expected case. Fail on missing, duplicate or unexpected cases even if totals
agree. Record skips and retries separately and reject unauthorized ones.
A later pass cannot supply a missing initial result or count as a
first-attempt pass.

When changing the split or aggregator, verify a complete run and show
that a missing shard, a duplicate replacing another case and conflicting
selections fail where applicable.

## Verify a speedup

Try independent changes on representative cases. For a substantial CI
claim, compare repeated full runs on the baseline and candidate. Reuse
comparable evidence. Match event, checks, runner limits and cache state
apart from the change under test. Record revisions, run links, sample
sizes, mean, median and range of successful durations. Include failures
in the first-attempt pass rate.
Separate elapsed time to the required result from total runner time across
jobs. If the gain is within normal variation, report it as inconclusive.
A faster run with weaker assertions or reduced isolation is not equivalent.
Ordinary edits keep the project's normal checks.
