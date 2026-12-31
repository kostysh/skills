# Документация `code-reviewer`

Эта папка содержит supporting и historical surface. Активные инструкции остаются в `SKILL.md` и явно подключенных `references/*`.

## Review Evidence

- [Проверки 2026-10-21](reviews/20261021-1/README.md): исходные данные, результаты, снимок и независимый отчёт.
- [Blind forward-test evidence — 2026-07-10](forward-test-evidence-20260710.md) — raw prompts/artifacts, evaluator identities, exact outputs, rubrics and evidence limits for the `0.4.0` remediation.

## Issues

| Issue | Status | Notes |
| --- | --- | --- |
| [issues/issue-20260424-1.md](issues/issue-20260424-1.md) | Implemented | Условные policy/admission merge-risk probes для replay/conflict, freshness, fail-closed persistence и active-scope concurrency. Plan: [issues/implementation-plan-20260424-1.md](issues/implementation-plan-20260424-1.md). Log: [logs/implementation-log-20260424-1.md](logs/implementation-log-20260424-1.md). |
| [issues/issue-20260428-1.md](issues/issue-20260428-1.md) | Implemented | Deployed runtime path и identity-binding checks для runtime-gating changes. Plan: [issues/implementation-plan-20260428-1.md](issues/implementation-plan-20260428-1.md). Log: [logs/implementation-log-20260428-1.md](logs/implementation-log-20260428-1.md). |

## Implementation Plans

| Plan | Related issue | Status |
| --- | --- | --- |
| [issues/implementation-plan-20260424-1.md](issues/implementation-plan-20260424-1.md) | [issues/issue-20260424-1.md](issues/issue-20260424-1.md) | Implemented |
| [issues/implementation-plan-20260428-1.md](issues/implementation-plan-20260428-1.md) | [issues/issue-20260428-1.md](issues/issue-20260428-1.md) | Implemented |

## Implementation Logs

- [2026-12-31 — проверка причин пропуска дефектов](logs/implementation-log-20261231-1.md) — 0.4.16, три слепых сценария и независимый аудит.
- [2026-11-23 — проверка содержимого перед рекомендацией](logs/implementation-log-20261123-4.md) — P1 на M-56 и основание решения о слиянии в версии 0.4.13.
- [2026-11-23 — происхождение идентификатора в заключении](logs/implementation-log-20261123-3.md) — возврат M-56, правило и шаблон версии 0.4.12.
- [2026-11-23 — предел ревью недоступного файла](logs/implementation-log-20261123-2.md) — разбор повторного P2, источник идентификаторов и правка 0.4.11.
- [2026-11-23 — основание обязательной проверки перед слиянием](logs/implementation-log-20261123-1.md) — исправление P2 из P-84 в версии 0.4.10.
- [2026-11-18 — охват и рекомендация на неполном diff](logs/implementation-log-20261118-1.md) — сравнение A/B и A/C, проверка архива 0.4.7 и два независимых стыка.
- [2026-10-21 — независимая модель и допустимые сценарии](logs/implementation-log-20261021-1.md) — независимый PASS; 5/5 слепых случаев.

| Log | Related issue | Status |
| --- | --- | --- |
| [logs/implementation-log-20260424-1.md](logs/implementation-log-20260424-1.md) | [issues/issue-20260424-1.md](issues/issue-20260424-1.md) | PASS |
| [logs/implementation-log-20260428-1.md](logs/implementation-log-20260428-1.md) | [issues/issue-20260428-1.md](issues/issue-20260428-1.md) | PASS |
| [logs/implementation-log-20260611-1.md](logs/implementation-log-20260611-1.md) | Direct operator request | PASS |
| [logs/implementation-log-20260622-1.md](logs/implementation-log-20260622-1.md) | Direct operator request | PASS |
| [logs/implementation-log-20260708-1.md](logs/implementation-log-20260708-1.md) | Direct operator request | PASS |
| [logs/implementation-log-20260710-1.md](logs/implementation-log-20260710-1.md) | Direct operator request | PASS |
| [logs/implementation-log-20260713-1.md](logs/implementation-log-20260713-1.md) | Direct operator request | Independent PASS after root-cause remediation |
| [logs/implementation-log-20260715-1.md](logs/implementation-log-20260715-1.md) | Direct operator request | Independent scoped PASS |
| [logs/implementation-log-20260727-1.md](logs/implementation-log-20260727-1.md) | Aequitas-ADR/app#226 | Independent PASS; bounded re-audit и outcome-first template |

## Ревизия G5-v1

- [Общий журнал реализации](../../../docs/implementation-log-20260908-methodology-group-5.md) — исходная оценка, изменения и свидетельства проверки группы; запись не является активной инструкцией.
