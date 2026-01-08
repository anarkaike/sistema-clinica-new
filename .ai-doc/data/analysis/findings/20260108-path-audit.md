---
type: analysis-finding
title: Legacy Path Audit
created_at: 2026-01-08T04:06:39.945Z
status: open
severity: medium
---

# 🧭 Legacy Path Audit — 2026-01-08

Audit automática para identificar referências a paths legados do kernel.

## 🎯 Escopo do Scanner
- `.ai-doc/tasks` → 3 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/tasks`.
- `.ai-doc/ai-manifest.json` → 3 ocorrência(s). Recomenda-se atualizar para `.ai-doc/ai-package.json`.
- `.ai-doc/changelog/` → 2 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/changelog/`.
- `.ai-doc/reports/` → 2 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/reports/`.
- `.ai-doc/templates/` → 2 ocorrência(s). Recomenda-se atualizar para `.ai-doc/ai-modules/___templates/assets/`.

## 📑 Resultados Detalhados
| # | Arquivo | Linha | Padrão | Trecho |
| - | ------- | ----- | ------ | ------ |
| 1 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 4 | `.ai-doc/tasks` | * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json etc.) |
| 2 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 23 | `.ai-doc/tasks` | pattern: '.ai-doc/tasks', |
| 3 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 4 | `.ai-doc/ai-manifest.json` | * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json etc.) |
| 4 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 27 | `.ai-doc/ai-manifest.json` | pattern: '.ai-doc/ai-manifest.json', |
| 5 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 31 | `.ai-doc/changelog/` | pattern: '.ai-doc/changelog/', |
| 6 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 35 | `.ai-doc/reports/` | pattern: '.ai-doc/reports/', |
| 7 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 39 | `.ai-doc/templates/` | pattern: '.ai-doc/templates/', |
| 8 | .ai-doc/data/reports/session-summary-20260108.md | 91 | `.ai-doc/tasks` | - `.ai-doc/data/tasks` (antes: `.ai-doc/tasks`) → 60 ocorrências |
| 9 | .ai-doc/data/reports/session-summary-20260108.md | 92 | `.ai-doc/ai-manifest.json` | - `.ai-doc/ai-package.json` (antes: `.ai-doc/ai-manifest.json`) → 21 ocorrências |
| 10 | .ai-doc/data/reports/session-summary-20260108.md | 93 | `.ai-doc/changelog/` | - `.ai-doc/data/changelog/` (antes: `.ai-doc/changelog/`) → 27 ocorrências |
| 11 | .ai-doc/data/reports/session-summary-20260108.md | 94 | `.ai-doc/reports/` | - `.ai-doc/data/reports/` (antes: `.ai-doc/reports/`) → 9 ocorrências |
| 12 | .ai-doc/data/reports/session-summary-20260108.md | 95 | `.ai-doc/templates/` | - `.ai-doc/ai-modules/___templates/assets/` (antes: `.ai-doc/templates/`) → 22 ocorrências |

## ✅ Recomendações
- Substituir paths legados pelos apontados em `system-config.json`.
- Após correções, executar `npm run ai:build` + `npm run ai:health` e atualizar este relatório.
