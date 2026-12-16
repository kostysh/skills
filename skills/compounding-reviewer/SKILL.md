---
name: compounding-reviewer
description: Review compounding product value at baseline or across cycles.
  Trace first success, how experience is reused or lost across tasks and teams,
  and whether the benefit can last. Map opportunities and pick one decision.
  Excludes code review, requirements drafting and delivery retrospectives.
metadata:
  source-version: 0.2.1
  skillforge-source-manifest: skill.yaml
  skillforge-source-hash: 0a5d1fba0743c578113127426b768376af89fb439110c43fd4676c0d47b71db1
---

# compounding-reviewer

## Start here

1. Help the product owner see what works today, where experience could improve tomorrow's results and which decision matters next. Identify the product or workflow and intended outcome from the request and accessible sources. Ask only if a missing target or promise prevents useful work.
2. Treat an initial or recurring project review as a full review unless the request is narrower. Apply the reference triggers below. Keep the review read-only. Use existing evidence and authorized isolated checks. A review alone grants no permission to change data, contact users, collect telemetry, run experiments or schedule reviews.

## When to use this skill

- Assess first and repeat value, unused opportunities, learning across users or deployments, or apparent advantages from history or switching friction.
- Revisit a previous product decision after another opportunity to complete the task.

## When NOT to use this skill

- Use code-reviewer for change defects, spec-conformance-reviewer for implementation against a spec, or concept-conformance-reviewer for a capability claim against an established concept.
- Use prd-engineer to define requirements or retrospective-analysis to explain a delivery incident.

## Workflow stages

### Workflow stage: Trace first value

For each key role in scope, name a primary task, its natural trigger and frequency, and a usable result.

1. Follow a newcomer from the acquisition message through first use and payment. Compare the promise with the result. Where do limits, price or permissions surface? What can wait, what fails and how do people recover? Tie each proposed feature to friction, likely gain and upkeep.
2. Match the review to the evidence. At concept stage map possible benefits. In requirements and designs identify missing conditions. In a prototype or MVP follow real traces and unused signals. For a pilot define a comparison. With mature use examine costs, saturation and durability. Keep unobserved effects hypothetical.
3. Record version, cutoff, cohort and window. Retrieve the last review if available. Check what changed, who experienced it and when. Compare like tasks, groups and definitions over natural cycles. If they differ, explain the break and establish a baseline.

### Workflow stage: Test the contribution of experience

Cite a source or reproducible step per finding. Separate observed results, explanations, opportunities and gaps.

1. For recurring tasks, name the next real need without reminders. Compare the same realistic next task with and without relevant history. Skip personal return for one-off tasks. Equalize difficulty, proficiency and version. Check practice, selection, spillover and concurrent changes.
2. For equal increments of comparable history, report each gain and whether it shrinks, holds or grows. State limits for unequal steps or confounding changes. Code, demos, storage and retention alone cannot establish benefit. Expose conflicting evidence and leave unsupported attribution open.
3. Bind each effect to the observed cohort, unit, event and window. Keep independent samples separate. Distinguish the recipient, the task's place in their history and the attempt within that task. Report any demonstrated gain for newcomers. Leave the effect on their first task open unless that task was identified.
4. When measuring, show counts with rates. Of eligible newcomers with a full window, how many succeeded in time? Of those successful users with a closed repeat window and a real opportunity defined independently of return, how many succeeded again?
5. Pair median time to first success among completers with non-completion. Check usable results over all attempts, corrections and quality. For AI examine correctness on difficult cases, retries and latency. Divide variable costs of all attempts by successful tasks where relevant. Leave ratios with zero or unknown denominators undefined. Separate acquisition costs from revenue less variable costs over the same period.

### Workflow stage: Show the options and choose one priority

Lead with the main conclusion and decision. Group related findings, omit inapplicable topics and keep focused answers narrow.

1. In a full report cover value by role, first-use friction, sources of experience, feedback loops and breaks, fresh versus mature use, harmful accumulation and competitive prospects. On repeat, show changes and apply the prior rule. Flag harm immediately and defer conclusions needing a full window.
2. For a full review, map material opportunities separately from the decision, including unrealized ones. For each give the beneficiary, potential gain, evidence, constraint, horizon and smallest useful check. Avoid invented rankings. Prioritize missing or wrong results over recurring effort, then use reach to break ties. Weigh operating and support costs. Explain the choice over alternatives.
3. Leave one reusable decision record with scenario, baseline, smallest change or hypothesis, group, comparison, window, success threshold, harm limit and conditions to keep, revise or withdraw. Label proposed criteria. Keeping what works is valid. If evidence is insufficient, choose the smallest discriminating observation and say when it becomes available.

Validation:

- Can the next reviewer locate the evidence, tell what would improve for whom and reproduce or reverse the decision?

## Required active references
- [Value mechanisms](references/value-mechanisms.md) — Read for a full product review or when investigating how experience accumulates, transfers, goes unused or causes harm.
- [Competitive advantage](references/competitive-advantage.md) — Read for a full product review or to assess strategic potential, durability, imitation or switching.

## Portability rules

- No analytics service is required. Verify current market claims against dated sources or leave them open.

## Portability checklist before finishing

- Include the next review trigger and evidence locators without exposing personal data.

## Supporting and historical surface

- `docs/*` and `docs/issues/*` are non-normative unless explicitly promoted by this file.
- Supporting glob: `docs/*`
- Supporting glob: `docs/logs/*`
