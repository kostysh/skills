# Документация `typescript-test-engineer`

Эта папка содержит supporting и historical surface. Активные инструкции остаются в `SKILL.md` и явно подключенных `references/*`.

## Issues

| Issue | Status | Notes |
| --- | --- | --- |
| [issues/issue-20260425-1.md](issues/issue-20260425-1.md) | Implemented | Negative matrix для side-effecting/state-changing workflows и contract tests для fixtures/test doubles. |

## Implementation Plans

| Plan | Related issue | Status |
| --- | --- | --- |
| [issues/implementation-plan-20260425-1.md](issues/implementation-plan-20260425-1.md) | [issues/issue-20260425-1.md](issues/issue-20260425-1.md) | Implemented |

## Implementation Logs

| Log | Related issue | Status |
| --- | --- | --- |
| [logs/implementation-log-20261231-1.md](logs/implementation-log-20261231-1.md) | Прямое поручение оператора | 0.1.15, независимые ожидания, выбор техники и чувствительность тестов |
| [logs/implementation-log-20261213-2.md](logs/implementation-log-20261213-2.md) | Ревью PR #52 | Проверка исправлений 0.1.13 |
| [logs/implementation-log-20261213-1.md](logs/implementation-log-20261213-1.md) | Прямое поручение оператора | Подготовлена 0.1.13, не выпущена; сквозные тесты и защищённые тесты |
| [logs/implementation-log-20261118-1.md](logs/implementation-log-20261118-1.md) | Строка 16 общего плана | Проверка границы теста, Node, Vitest и передача Tally владельцу CLI |
| [logs/implementation-log-20261107-1.md](logs/implementation-log-20261107-1.md) | Прямое поручение оператора | 4/4 blind cases; instruction review and [public-record re-audit](reviews/review-20261107-public-records.md) PASS |
| [logs/implementation-log-20260425-1.md](logs/implementation-log-20260425-1.md) | [issues/issue-20260425-1.md](issues/issue-20260425-1.md) | PASS |
| [logs/implementation-log-20260429-1.md](logs/implementation-log-20260429-1.md) | None | PASS |
| [logs/implementation-log-20260601-1.md](logs/implementation-log-20260601-1.md) | None | PASS |
| [logs/implementation-log-20260611-1.md](logs/implementation-log-20260611-1.md) | Direct operator request | PASS |
| [logs/implementation-log-20260622-1.md](logs/implementation-log-20260622-1.md) | Direct operator request | PASS |
| [logs/implementation-log-20260708-1.md](logs/implementation-log-20260708-1.md) | Direct operator request | PASS |
| [logs/implementation-log-20260710-1.md](logs/implementation-log-20260710-1.md) | Direct operator request | PASS |
| [logs/implementation-log-20260727-1.md](logs/implementation-log-20260727-1.md) | Историческая работа | На ревью |
| [logs/implementation-log-20260820-1.md](logs/implementation-log-20260820-1.md) | Историческая работа | PASS |
| [logs/implementation-log-20260907-1.md](logs/implementation-log-20260907-1.md) | `TTE-B1`, G4 | Independent bounded PASS TTE-B1; [evidence](reviews/evidence/g4/README.md) |

## Forward Tests

| Evidence | Snapshot | Status |
| --- | --- | --- |
| [Разбор оценок и новая серия](forward-tests/20261213-2/README.md) | PR #52 до и после исправлений | 16 новых прогонов, 8 пар, 4 разногласия разрешены |
| [forward-tests/forward-test-evidence-20261213-1.md](forward-tests/forward-test-evidence-20261213-1.md) | Кандидат `0.1.13`: `8dfb6086`, `300de3db`, `11756c2f` | 30 прогонов, сравнение с `0.1.12`; случай 5 нестабилен |
| [forward-tests/20261107-async/trial-assessment.md](forward-tests/20261107-async/trial-assessment.md) | Local `0.1.11`, [hashes](forward-tests/20261107-async/snapshot.json) | 4/4 sampled blind cases PASS; [instruction review](reviews/review-20261107-async.md) and [public-record re-audit](reviews/review-20261107-public-records.md) PASS |
| [logs/forward-tests-20260710.md](logs/forward-tests-20260710.md) | `f601c74a...0ec35df` | 13/13 sampled cases PASS |
| [forward-tests/forward-test-evidence-20260727-1.md](forward-tests/forward-test-evidence-20260727-1.md) | initial candidate `0.1.8` | Blind FAIL after independent review |
| [forward-tests/forward-test-evidence-20260727-2.md](forward-tests/forward-test-evidence-20260727-2.md) | uncommitted P1 remediation candidate | Output PASS; snapshot identity incomplete |
| [forward-tests/forward-test-evidence-20260727-3.md](forward-tests/forward-test-evidence-20260727-3.md) | `7cc9a07a09bb6cb5712e4da66710cd057b8414a7` | Exact-snapshot fresh blind PASS |

## Обслуживание описания

- [implementation-log-20260715-1.md](logs/implementation-log-20260715-1.md) — описание сокращено до 300 code points; independent scoped PASS.
