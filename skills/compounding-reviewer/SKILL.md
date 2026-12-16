---
name: compounding-reviewer
description: Review compounding product value at baseline or across cycles.
  Trace first success, how experience is reused or lost across tasks and teams,
  and whether the benefit can last. Map opportunities and pick one decision.
  Excludes code review, requirements drafting and delivery retrospectives.
metadata:
  source-version: 0.4.0
  skillforge-source-manifest: skill.yaml
  skillforge-source-hash: db81ad5c491268d19e0e3e0fb7fb091ef5cb534f6964d0399af34ef39c011dd1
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

1. Identify what varies. A fact about the current case can help finish it. A common release can help even an empty installation. To test transfer, vary access to a validated lesson from earlier work on a new, comparable task. Keep current facts, version, difficulty and proficiency alike. Check practice, selection, spillover and concurrent changes.
2. Name the next real need without reminders. For one-off tasks skip personal return and consider the next recipient.
3. For each proposed increment, even in a brief transfer test, name the added knowledge and a new case where earlier lessons and built-in cues could fall short. Show what the recipient could decide differently and how that would affect the outcome. Use the same mix of cases across groups. If no such case is supported, name the gap. Do not invent extra lessons.
4. Measure marginal return in the recipient's outcome for equal increments of similarly recent experience, such as zero, one and two lessons when each can be tested. Report counts, each gain and whether it shrinks, holds or grows. Keep a measured zero on the tested tasks. If the smaller set already answers every case, leave wider returns open. Without outcomes, specify the comparison and leave the effect unknown. Changes to records or flags show mechanism only. Explain unequal steps or confounds.
5. Code, demos, storage and retention alone cannot establish benefit. Expose conflicting evidence and leave unsupported attribution open.
6. Bind each effect to the observed cohort, unit, event and window. Keep independent samples separate. Distinguish the recipient, the task's place in their history and the attempt within that task. Report any demonstrated gain for newcomers. Leave the effect on their first task open unless that task was identified.
7. When measuring, show counts with rates. Of eligible newcomers with a full window, how many succeeded in time? Of those successful users with a closed repeat window and a real opportunity defined independently of return, how many succeeded again?
8. Pair median time to first success among completers with non-completion. Check usable results over all attempts, corrections and quality. For AI examine correctness on difficult cases, retries and latency. Divide variable costs of all attempts by successful tasks where relevant. Leave ratios with zero or unknown denominators undefined. Separate acquisition costs from revenue less variable costs over the same period.

### Workflow stage: Show the options and choose one priority

For a full review aim for about 500 words of main text in three parts. Respect the requested format. For a narrow question give only the relevant answer.

1. Open with a short conclusion, one priority, the strongest limitation and what would change the decision. On repeat, apply the prior rule, report what changed and say what remains open. If priorities shift, explain why and when to revisit the earlier hypothesis. Flag harm immediately. Wait for a full window before drawing dependent conclusions.
2. Map material opportunities, including unrealized ones. For each give the beneficiary, gain, evidence, constraint, horizon and smallest check. Prioritize missing or wrong results over recurring effort, then use reach to break ties. Weigh upkeep. Explain the choice without invented rankings.
3. Give one reusable decision card. Name what the comparison tests, scenario, baseline, smallest change, group, window, success threshold, harm limit and conditions to keep, revise or withdraw. Label proposals. Keeping what works is valid. With scant evidence pick the smallest discriminating observation and its timing. If the priority tests something else, briefly show how a specific lesson could change a decision on a fresh task or why transfer does not apply. Keep one priority.
4. Integrate role outcomes, first-use friction, sources, loops and breaks, fresh versus mature use, harm and competitive prospects into those parts. Keep decisive evidence and limits up front. Put only necessary supporting calculations, checks or reproduction steps in a concise appendix. Avoid repeating findings.

Validation:

- Can the owner decide from the main text alone and the next reviewer reproduce the comparison?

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
