---
name: compounding-reviewer
description: Review compounding product value at baseline or across cycles.
  Check first success, whether saved context or lessons from others improve
  later outcomes, and what survives a switch. Recommend one decision. Excludes
  code review, requirements drafting and delivery retrospectives.
metadata:
  source-version: 0.1.1
  skillforge-source-manifest: skill.yaml
  skillforge-source-hash: a63f6ef1ee5324afe0a9cdf11f51af28482aa27aebc310373b04074c8cbefeb6
---

# compounding-reviewer

## Start here

1. Help the product owner decide what to keep, change or investigate next. Start with a product or workflow and evidence of an intended user outcome. Look in the supplied materials and accessible project sources before asking for a missing target or promise.
2. Keep the review read-only. Use existing evidence and authorized, isolated checks. A review alone grants no permission to change data, contact users, collect telemetry, run experiments or schedule future reviews.

## When to use this skill

- Assess first and repeat value, learning across users or deployments, or whether an apparent advantage comes from accumulated experience or switching friction.
- Revisit a previous product decision after users had another opportunity to complete the task.

## When NOT to use this skill

- Use code-reviewer for change defects, spec-conformance-reviewer for implementation against a spec, or concept-conformance-reviewer for a capability claim against an established concept.
- Use prd-engineer to define requirements or retrospective-analysis to explain a delivery incident.

## Workflow stages

### Workflow stage: Trace the promised result

For each key role in scope, choose one primary task and define a usable result.

1. Follow the newcomer from the initial promise to actual use. Note when price and limits become clear, where attempts fail and how people recover. A submitted form may still leave a visitor without a booking.
2. Record the trigger, task frequency, success event, cohort, version and cutoff. Retrieve the last review if available. Check what actually changed and who experienced it. Match groups, definitions and windows to the task’s natural cycle. Without comparable history, establish a baseline and explain the gap.

### Workflow stage: Identify who benefits and why

Trace an observation to a retained fact or changed practice, its application and a recipient’s outcome. Mark missing links.

1. For recurring tasks, name the next real need without reminders. Compare the same realistic next task with and without the relevant history. Account for practice, task difficulty, selection and concurrent changes. Skip personal return for one-off tasks.
2. Check whether someone else benefits, even on first use. Trace a correction to another user or a deployment lesson to another client. Compare recipients with and without the change, checking for spillover. Distinguish shared data from team know-how.
3. Where history matters, compare fresh and stale context and measure the delay from observation to use. Check whether people can spot, reject, correct, export or delete bad context.
4. For connected workflows, trace labor saved or shifted across roles, access boundaries and upkeep.
5. Assess competitive advantage separately. Assume full data portability and ask what a rival could reproduce, with what substitutes, time and cost. Separate integration rebuilding and exit barriers from user benefit.

### Workflow stage: Weigh the evidence

Cite a source or reproducible step for each finding. Separate observed results, plausible explanations and gaps.

1. When comparing amounts of history, report the gain from each equal increment and say whether it shrinks, holds or grows. With unequal increments or confounding changes, explain the limits of that comparison.
2. Show counts with rates. Among eligible newcomers with a full observation window, what fraction succeeded within it? Of those successful users with a closed repeat window and a real opportunity, what fraction succeeded again? Define opportunity independently of return.
3. Pair median time to first success among completers with the non-completion rate. Check successful attempts over all attempts, corrections and quality. For AI, define correctness and examine difficult cases, retries and latency.
4. Where costs matter, divide variable costs of all attempts by successful tasks. Leave ratios with zero or unknown denominators undefined. Separate acquisition costs from revenue less variable costs over the same period.
5. Test alternative explanations. Code can show a mechanism. Retention, stored records and demos alone cannot establish benefit. Without a credible comparison leave attribution open. Expose conflicting sources and missing measurements. Limit only the affected conclusions.

### Workflow stage: Return one decision the next review can test

Lead with the recommendation, then give a compact comparison by role, evidence and limits.

1. Apply the prior decision rule to observed outcomes. Flag harm immediately and defer conclusions that need a full window. Prioritize missing or wrong results over recurring effort, then use reach to break ties. Weigh operating and support costs. Keep a working solution when warranted.
2. Leave a short record of the scenario and baseline, smallest useful change or hypothesis, group, comparison period, success threshold, harm to watch, and when to keep, revise or withdraw. Label proposed criteria. If evidence is insufficient, name the smallest discriminating observation and when it becomes available.

Validation:

- Can the next reviewer reproduce the comparison and tell when the decision should change?

## Portability rules

- Use the comparisons relevant to the request and available evidence. No analytics service is required. Verify current market claims against dated sources or leave them open.

## Portability checklist before finishing

- Include the next review trigger and evidence locators without exposing personal data.

## Supporting and historical surface

- `docs/*` and `docs/issues/*` are non-normative unless explicitly promoted by this file.
- Supporting glob: `docs/*`
- Supporting glob: `docs/logs/*`
