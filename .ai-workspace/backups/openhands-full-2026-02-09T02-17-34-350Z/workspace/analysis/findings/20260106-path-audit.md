---
type: analysis-finding
title: Legacy Path Audit
created_at: 2026-01-06T21:25:00.779Z
status: open
severity: medium
---

# 🧭 Legacy Path Audit — 2026-01-06

Audit automática para identificar referências a paths legados do kernel.

## 🎯 Escopo do Scanner
- `.ai-doc/tasks` → 12 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/tasks`.
- `.ai-doc/ai-manifest.json` → 2 ocorrência(s). Recomenda-se atualizar para `.ai-doc/ai-package.json`.
- `.ai-doc/changelog/` → 3 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/changelog/`.
- `.ai-doc/reports/` → 1 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/reports/`.
- `.ai-doc/templates/` → 3 ocorrência(s). Recomenda-se atualizar para `.ai-doc/ai-modules/___templates/assets/`.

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
| 8 | .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md | 16 | `.ai-doc/tasks` | O usuário solicitou que o diagnóstico de melhorias estruturais do kernel fosse executado de ponta a ponta em uma única task, garantindo registro detalhado e conclusão segundo o pro |
| 9 | .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md | 21 | `.ai-doc/tasks` | - Criar um scanner de paths legados (`.ai-doc/tasks`) que gere um relatório em `.ai-doc/data/analysis/findings/` listando cada arquivo fora do SSoT `data/tasks/`. |
| 10 | .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md | 44 | `.ai-doc/tasks` | - `.ai-doc/kernel/scripts/docs/migrate-paths.js` (referência) – guiará novo scanner para detectar `.ai-doc/tasks`. |
| 11 | .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md | 65 | `.ai-doc/tasks` | - [ ] Procura por `**/.ai-doc/tasks/**/*.md`. |
| 12 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 13 | `.ai-doc/tasks` | > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos reais em `.ai-doc/data/...`, eliminando referências legadas como `.ai-doc/tasks/`, `.ai-doc/changelog/ |
| 13 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 16 | `.ai-doc/tasks` | Durante a auditoria do kernel e da central de documentação, identificamos que vários capítulos ainda apontam para caminhos antigos da época pré-migração (`.ai-doc/tasks`, `.ai-doc/ |
| 14 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 23 | `.ai-doc/tasks` | - [docs/40--tech-manual/README.md](../../docs/40--tech-manual/README.md) – Links de navegação ainda apontam para `.ai-doc/tasks`. |
| 15 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 49 | `.ai-doc/tasks` | - [ ] Nenhum arquivo em `/docs` referencia `.ai-doc/tasks` ou `.ai-doc/changelog`. |
| 16 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 13 | `.ai-doc/changelog/` | > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos reais em `.ai-doc/data/...`, eliminando referências legadas como `.ai-doc/tasks/`, `.ai-doc/changelog/ |
| 17 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 13 | `.ai-doc/templates/` | > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos reais em `.ai-doc/data/...`, eliminando referências legadas como `.ai-doc/tasks/`, `.ai-doc/changelog/ |
| 18 | .ai-doc/data/tasks/done/AI-STRANGE--TASK-20260105--ai-doc-hardening.md | 17 | `.ai-doc/changelog/` | A estrutura atual do `.ai-doc` cresceu organicamente e ainda contém caminhos divergentes (`.ai-doc/changelog/` vs `.ai-doc/data/changelog/`, `.ai-doc/templates/` vs `___templates/a |
| 19 | .ai-doc/data/tasks/done/AI-STRANGE--TASK-20260105--ai-doc-hardening.md | 17 | `.ai-doc/templates/` | A estrutura atual do `.ai-doc` cresceu organicamente e ainda contém caminhos divergentes (`.ai-doc/changelog/` vs `.ai-doc/data/changelog/`, `.ai-doc/templates/` vs `___templates/a |
| 20 | .ai-doc/data/reports/self-evolution/AE-20260105-01--snapshot-e-verificacao.md | 13 | `.ai-doc/tasks` | - [x] Persistem instruções/artefatos antigos apontando para paths legados (ex.: `.ai-doc/.ai-doc/.windsurfrules*` e `.cursor/rules` arquivados que ainda citam `.ai-doc/tasks`). |
| 21 | .ai-doc/data/reports/self-evolution/AE-20260105-03--paths-e-build.md | 12 | `.ai-doc/tasks` | - [x] Instruções das IDEs ainda citavam o caminho legado `.ai-doc/tasks/`. |

## ✅ Recomendações
- Substituir paths legados pelos apontados em `system-config.json`.
- Após correções, executar `npm run ai:build` + `npm run ai:health` e atualizar este relatório.

## 📜 Histórico de Alterações
- 2026-01-06 — AI-JAY — Auditoria automática de paths legados gerada pelo scanner.
- 2026-01-07 — AI-JAY — Template normalizado com histórico para cumprir lint report.
