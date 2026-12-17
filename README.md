# Skills

Focused workflows for AI coding agents: plan a feature, build it, review the
result, and maintain the project. Each skill includes instructions and the
references, scripts, or templates needed for its work.

Use the **`@kostysh/skills` CLI** to choose skills, install them for your agent
or a single project, and update them later.

[Browse the skills](skills/) · [Blind trial dashboard](docs/reviews/blind-trial-dashboard.md) ·
[CLI guide](cli/README.md) ·
[npm package](https://www.npmjs.com/package/@kostysh/skills) ·
[Skill releases](https://github.com/kostysh/skills/releases?q=skills-&expanded=true)

## Get started

Requires **Node.js 24 or later**. Run either command:

```sh
npx @kostysh/skills
```

```sh
pnpx @kostysh/skills
```

Choose **Install**, select skills, then choose an agent or **Custom path**.
Use the arrow keys to move, **Space** to toggle skills, and **Enter** to confirm.
Press **Ctrl-C** to cancel. The CLI shows the destination before installation.

To install skills only in your current project, choose **Custom path** and enter
a relative directory such as `.agents/skills` or `.claude/skills`.

## Find a skill

| Work | Skills |
| --- | --- |
| Agent coordination | [orchestrator](skills/orchestrator/) |
| Requirements and planning | [prd-engineer](skills/prd-engineer/), [requirements-approval](skills/requirements-approval/), [architecture-engineer](skills/architecture-engineer/), [spec-engineer](skills/spec-engineer/), [delivery-planner](skills/delivery-planner/) |
| Application development | [typescript-engineer](skills/typescript-engineer/), [node-engineer](skills/node-engineer/), [hono-engineer](skills/hono-engineer/), [react-spa-engineer](skills/react-spa-engineer/), [react-components-engineer](skills/react-components-engineer/), [nextjs](skills/nextjs/), [shadcn](skills/shadcn/), [payload](skills/payload/), [payload-migration](skills/payload-migration/), [supabase-engineer](skills/supabase-engineer/), [financial-calculations-engineer](skills/financial-calculations-engineer/) |
| Design | [web-ux-engineer](skills/web-ux-engineer/), [frontend-design](skills/frontend-design/) |
| Tools and delivery | [cli-engineer](skills/cli-engineer/), [electron-engineer](skills/electron-engineer/), [git-engineer](skills/git-engineer/), [gh-utility](skills/gh-utility/), [docusaurus-repo](skills/docusaurus-repo/), [agent-browser](skills/agent-browser/) |
| Reviews | [code-reviewer](skills/code-reviewer/), [compounding-reviewer](skills/compounding-reviewer/), [security-reviewer](skills/security-reviewer/), [spec-conformance-reviewer](skills/spec-conformance-reviewer/), [concept-conformance-reviewer](skills/concept-conformance-reviewer/), [gdpr-compliance](skills/gdpr-compliance/) |
| Testing and maintenance | [typescript-test-engineer](skills/typescript-test-engineer/), [error-fixer](skills/error-fixer/), [implementation-discipline](skills/implementation-discipline/), [retrospective-analysis](skills/retrospective-analysis/) |
| Documentation and skills | [documentation](skills/documentation/), [skill-source-compiler](skills/skill-source-compiler/), [skill-reviewer](skills/skill-reviewer/) |

Open a skill to read its scope and prerequisites. Some workflows require tools
or connected services; the installer installs skill files, and you configure
those tools separately.

For a product review, ask `compounding-reviewer` what a new teammate could
do better on their first task thanks to the team's previous work. See the
[review method and worked example in Russian](skills/compounding-reviewer/docs/compounding-value.md)
and the [blind trial results](docs/reviews/blind-trial-dashboard.md#compounding-reviewer).

Retired skills are kept in [deprecated/](deprecated/). The
[Pencil skill](deprecated/pencil-dev/SKILL.archived.md) was retired on
2026-11-19. [web-ui-reviewer](deprecated/web-ui-reviewer/SKILL.archived.md) was
retired on 2026-12-16. Archived entry points are named `SKILL.archived.md` so Codex
skips it during discovery. If you previously installed a retired skill,
`kskills update` keeps your copy and warns that the skill is absent from the
catalog. The command succeeds when no other errors occur.

## Install from the command line

Install one or more skills for your agent:

```sh
npx @kostysh/skills install code-reviewer typescript-test-engineer --target codex
```

Install in the current project:

```sh
npx @kostysh/skills install code-reviewer --target custom --path .claude/skills
```

| Target | Default directory |
| --- | --- |
| `codex` | `~/.agents/skills` |
| `claude-code` | `~/.claude/skills` |
| `opencode` | `~/.config/opencode/skills` |
| `pi` | `~/.pi/agent/skills` |
| `universal` | Enter a path; the menu suggests `~/.agents/skills` |
| `custom` | Enter a path; the menu suggests `.agents/skills` in the current project |

`--path` overrides any preset. Non-interactive `custom` and `universal` installs
require it. Relative paths resolve from the directory where you run the CLI.

The CLI downloads the selected skills from a stable GitHub skills release and
checks their SHA-256 hashes. It installs runtime instructions and resources;
development docs, tests, and source bundles are excluded. The npm package
contains the installer; skills are downloaded when you select them.

## Keep skills up to date

```sh
npx @kostysh/skills update
```

This checks all installations recorded in `~/.kskills/setup.json`. It updates
skills with newer versions and restores missing managed skill directories.
If a skill's destination contains local changes or an unmanaged directory, the
CLI preserves it and reports a conflict. The [CLI guide](cli/README.md) covers
errors and recovery.

For command syntax and exit codes:

```sh
npx @kostysh/skills --help
```

## For maintainers

This is a pnpm workspace. Runnable skills live in [`skills/`](skills/); each
skill declares its maintenance source. Start with the [repository instructions](AGENTS.md)
and [skill standard](docs/skill-standard.md). Record templates are in
[`docs/templates/`](docs/templates/). CLI development and release instructions
are in the [CLI guide](cli/README.md#development-and-releases).
The [v5 implementation record](docs/reviews/implementation-log-20261120-v5.md)
records the solo decision changes and archive verification.

For a paired skill audit, register the tasks and variants before dispatch.
Record each execution once and attach each assessor's rating to that execution.
The [comparison procedure](skills/skill-reviewer/references/forward-testing.md)
defines the outcomes. A [worked example](docs/reviews/audit-metrics-20261119/history/02.json)
includes both a lost pair and a later assessment of an existing answer.
Generate the Markdown report from one or more study files:

```sh
node scripts/audit-metrics.mjs docs/reviews/audit-metrics-20261119/history/02.json
```

Report links are relative to the directory where you run the command. The
[record format](docs/reviews/audit-metrics-20261119/history/README.md)
describes how to register incomplete pairs, repeated ratings and review times.
The [pilot log](docs/reviews/implementation-log-20261119-1.md) links the
registered tasks, original decisions and limits of the results.

The dashboard is a snapshot. To reflect a new or retired skill, a version
change or a completed review, finalize the audit records and version bindings,
then rebuild it from the repository root.

```sh
node scripts/blind-trial-dashboard.mjs
```

The command reads `skills/*/SKILL.md` and writes the linked dashboard in place.
It looks for `metrics.json`, `metrics-*.json` and `study.json` under
`docs/reviews/`, `skills/*/docs/reviews/` and `skills/*/docs/forward-tests/`.
In `forward-tests/` it also reads `forward-test-runs-*.json`. Other sources are
`skills/*/docs/logs/audit-*.json` and `docs/reviews/audit-metrics-*/history/*.json`.
A file can contain one study or an array of studies. Raw assignments in
`study.json` without a study or series are skipped.

In **Results by skill**, the indicator shows what needs attention in the current
catalog version. A failed audit or an open defect triggers **Needs attention**.
A repair submitted for individual review moves to **Recheck** if no other
defect remains open. A confirmed repair can return the same version to
**In good shape**. Earlier findings, trial outcomes and diagnostic repeats
remain in the history.

An individual `PASS` covers only the work reviewed. An outstanding decision,
requested follow-up or failed trial outside an accepted audit still triggers
**Recheck**. Missing or inconclusive individual evidence gives **Evidence needed**.

The generator recognizes version labels in comparisons and audit snapshots,
and matches a versioned acceptance observation to its decision time. The
[review index](docs/reviews/blind-trial-review-index.json) links older opaque
snapshots and named variants to their reviewed versions. It also cites decisions
recorded only in prose. Use `check` for a follow-up that the cited review leaves
open and `summary` for the history of a study. Add a binding when a new record
needs one.

For a repair, add `recheck` to the index entry for the reviewed version, study,
snapshot and source. Set `attempt` to the individual review attempt ID and
`defects` to the IDs of the findings it covers. See the `typescript-test-engineer`
entry. The handoff must follow each finding. The generator reads the final
decision from the audit record. Only a dated `PASS` at or after the handoff
closes the listed findings.
