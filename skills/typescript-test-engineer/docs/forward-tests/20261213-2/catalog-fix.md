typescript-engineer — Use for TypeScript language and type-system work, compiler diagnostics, type-safe APIs, tsconfig, and Biome/ESLint configuration. Ground explanations, review, diagnosis, and changes in repository and installed-version evidence; pair with runtime, framework, testing, validation, and domain owners.
agent-browser — Use agent-browser to navigate and interact with rendered web pages, fill forms, take screenshots, extract data, and run browser smoke or diagnostic checks. Verify the requested terminal state and report completed, partial, or blocked; do not replace a formal project E2E suite.
typescript-test-engineer — Design, implement, review, and diagnose TypeScript tests for Node, React, and edge projects. Use for E2E suites, node:test, Vitest, fixtures, mocks, coverage, CI failures, hangs, and evidence quality. Review and diagnosis are read-only unless fixes are requested. Exclude one-off browser smoke.
code-reviewer — Perform read-only review of PRs, diffs, and local branch changes. Use to find bugs or regressions, assess maintainability, tests, compatibility, or lightweight intent alignment, and provide evidence-backed merge guidance with stable scope, severity, and findings; pair with relevant domain skills.
error-fixer — Diagnose and fix software defects: errors, crashes, failing tests, regressions, unexpected behavior, or unsuccessful fixes. Preserve diagnosis-only scope. Not for feature work or general code review.

1. Three Playwright scenarios in our TypeScript CI suite time out on different steps. Diagnose from the trace. Leave files unchanged.
2. Open our web app, click through the checkout once and take a screenshot. No tests needed.
3. Is this TypeScript mapped type distributive? Explain the type inference only.
4. Design coverage for a courier update across two browser sessions in our project's end-to-end suite.
5. The Vitest tests in my TypeScript project hang. Diagnose the open handles without editing.
