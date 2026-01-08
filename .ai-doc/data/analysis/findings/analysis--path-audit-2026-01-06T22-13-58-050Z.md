---
type: analysis-finding
title: Legacy Path Audit
created_at: 2026-01-06T22:13:58.050Z
status: open
severity: medium
---

# 🧭 Legacy Path Audit — 2026-01-06

Scanner automático para identificar referências a paths legados do kernel.

## 🎯 Escopo do Scanner
- `.ai-doc/tasks` → 30 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/tasks`.
- `.ai-doc/ai-manifest.json` → 8 ocorrência(s). Recomenda-se atualizar para `.ai-doc/ai-package.json`.
- `.ai-doc/changelog/` → 11 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/changelog/`.
- `.ai-doc/reports/` → 4 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/reports/`.
- `.ai-doc/templates/` → 9 ocorrência(s). Recomenda-se atualizar para `.ai-doc/ai-modules/___templates/assets/`.

## 📑 Resultados Detalhados
| # | Arquivo | Linha | Padrão | Trecho |
| - | ------- | ----- | ------ | ------ |
| 1 | scripts/lib/scanners/paths-lint.mjs | 4 | `.ai-doc/tasks` | * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json, etc.). |
| 2 | scripts/lib/scanners/paths-lint.mjs | 22 | `.ai-doc/tasks` | { pattern: '.ai-doc/tasks', recommendation: '.ai-doc/data/tasks' }, |
| 3 | scripts/lib/scanners/paths-lint.mjs | 4 | `.ai-doc/ai-manifest.json` | * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json, etc.). |
| 4 | scripts/lib/scanners/paths-lint.mjs | 23 | `.ai-doc/ai-manifest.json` | { pattern: '.ai-doc/ai-manifest.json', recommendation: '.ai-doc/ai-package.json' }, |
| 5 | scripts/lib/scanners/paths-lint.mjs | 24 | `.ai-doc/changelog/` | { pattern: '.ai-doc/changelog/', recommendation: '.ai-doc/data/changelog/' }, |
| 6 | scripts/lib/scanners/paths-lint.mjs | 25 | `.ai-doc/reports/` | { pattern: '.ai-doc/reports/', recommendation: '.ai-doc/data/reports/' }, |
| 7 | scripts/lib/scanners/paths-lint.mjs | 26 | `.ai-doc/templates/` | { pattern: '.ai-doc/templates/', recommendation: '.ai-doc/ai-modules/___templates/assets/' }, |
| 8 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 4 | `.ai-doc/tasks` | * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json etc.) |
| 9 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 23 | `.ai-doc/tasks` | pattern: '.ai-doc/tasks', |
| 10 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 4 | `.ai-doc/ai-manifest.json` | * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json etc.) |
| 11 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 27 | `.ai-doc/ai-manifest.json` | pattern: '.ai-doc/ai-manifest.json', |
| 12 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 31 | `.ai-doc/changelog/` | pattern: '.ai-doc/changelog/', |
| 13 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 35 | `.ai-doc/reports/` | pattern: '.ai-doc/reports/', |
| 14 | .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs | 39 | `.ai-doc/templates/` | pattern: '.ai-doc/templates/', |
| 15 | .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md | 16 | `.ai-doc/tasks` | O usuário solicitou que o diagnóstico de melhorias estruturais do kernel fosse executado de ponta a ponta em uma única task, garantindo registro detalhado e conclusão segundo o pro |
| 16 | .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md | 23 | `.ai-doc/tasks` | - [x] Implementar scanner automático de caminhos legados (`.ai-doc/tasks`) gerando relatório em `.ai-doc/data/analysis/findings/YYYYMMDD-path-audit.md`. |
| 17 | .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md | 46 | `.ai-doc/tasks` | - `.ai-doc/kernel/scripts/docs/migrate-paths.js` (referência) – guiará novo scanner para detectar `.ai-doc/tasks`. |
| 18 | .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md | 67 | `.ai-doc/tasks` | - [ ] Procura por `**/.ai-doc/tasks/**/*.md`. |
| 19 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 13 | `.ai-doc/tasks` | > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos reais em `.ai-doc/data/...`, eliminando referências legadas como `.ai-doc/tasks/`, `.ai-doc/changelog/ |
| 20 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 16 | `.ai-doc/tasks` | Durante a auditoria do kernel e da central de documentação, identificamos que vários capítulos ainda apontam para caminhos antigos da época pré-migração (`.ai-doc/tasks`, `.ai-doc/ |
| 21 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 23 | `.ai-doc/tasks` | - [docs/40--tech-manual/README.md](../../docs/40--tech-manual/README.md) – Links de navegação ainda apontam para `.ai-doc/tasks`. |
| 22 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 59 | `.ai-doc/tasks` | - [ ] Nenhum arquivo em `/docs` referencia `.ai-doc/tasks` ou `.ai-doc/changelog`. |
| 23 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 13 | `.ai-doc/changelog/` | > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos reais em `.ai-doc/data/...`, eliminando referências legadas como `.ai-doc/tasks/`, `.ai-doc/changelog/ |
| 24 | .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md | 13 | `.ai-doc/templates/` | > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos reais em `.ai-doc/data/...`, eliminando referências legadas como `.ai-doc/tasks/`, `.ai-doc/changelog/ |
| 25 | .ai-doc/data/tasks/done/AI-STRANGE--TASK-20260105--ai-doc-hardening.md | 17 | `.ai-doc/changelog/` | A estrutura atual do `.ai-doc` cresceu organicamente e ainda contém caminhos divergentes (`.ai-doc/changelog/` vs `.ai-doc/data/changelog/`, `.ai-doc/templates/` vs `___templates/a |
| 26 | .ai-doc/data/tasks/done/AI-STRANGE--TASK-20260105--ai-doc-hardening.md | 17 | `.ai-doc/templates/` | A estrutura atual do `.ai-doc` cresceu organicamente e ainda contém caminhos divergentes (`.ai-doc/changelog/` vs `.ai-doc/data/changelog/`, `.ai-doc/templates/` vs `___templates/a |
| 27 | .ai-doc/data/reports/self-evolution/AE-20260105-01--snapshot-e-verificacao.md | 13 | `.ai-doc/tasks` | - [x] Persistem instruções/artefatos antigos apontando para paths legados (ex.: `.ai-doc/.ai-doc/.windsurfrules*` e `.cursor/rules` arquivados que ainda citam `.ai-doc/tasks`). |
| 28 | .ai-doc/data/reports/self-evolution/AE-20260105-03--paths-e-build.md | 12 | `.ai-doc/tasks` | - [x] Instruções das IDEs ainda citavam o caminho legado `.ai-doc/tasks/`. |
| 29 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 14 | `.ai-doc/tasks` | - `.ai-doc/tasks` → 12 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/tasks`. |
| 30 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 23 | `.ai-doc/tasks` | \| 1 \| .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs \| 4 \| `.ai-doc/tasks` \| * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json etc.) \| |
| 31 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 24 | `.ai-doc/tasks` | \| 2 \| .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs \| 23 \| `.ai-doc/tasks` \| pattern: '.ai-doc/tasks', \| |
| 32 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 25 | `.ai-doc/tasks` | \| 3 \| .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs \| 4 \| `.ai-doc/ai-manifest.json` \| * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json etc.) \| |
| 33 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 30 | `.ai-doc/tasks` | \| 8 \| .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md \| 16 \| `.ai-doc/tasks` \| O usuário solicitou que o diagnóstico de melhorias estruturais do kernel |
| 34 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 31 | `.ai-doc/tasks` | \| 9 \| .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md \| 21 \| `.ai-doc/tasks` \| - Criar um scanner de paths legados (`.ai-doc/tasks`) que gere um relató |
| 35 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 32 | `.ai-doc/tasks` | \| 10 \| .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md \| 44 \| `.ai-doc/tasks` \| - `.ai-doc/kernel/scripts/docs/migrate-paths.js` (referência) – guiará  |
| 36 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 33 | `.ai-doc/tasks` | \| 11 \| .ai-doc/data/tasks/AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md \| 65 \| `.ai-doc/tasks` \| - [ ] Procura por `**/.ai-doc/tasks/**/*.md`. \| |
| 37 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 34 | `.ai-doc/tasks` | \| 12 \| .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md \| 13 \| `.ai-doc/tasks` \| > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos reai |
| 38 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 35 | `.ai-doc/tasks` | \| 13 \| .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md \| 16 \| `.ai-doc/tasks` \| Durante a auditoria do kernel e da central de documentação, identificamos que vári |
| 39 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 36 | `.ai-doc/tasks` | \| 14 \| .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md \| 23 \| `.ai-doc/tasks` \| - [docs/40--tech-manual/README.md](../../docs/40--tech-manual/README.md) – Links d |
| 40 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 37 | `.ai-doc/tasks` | \| 15 \| .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md \| 49 \| `.ai-doc/tasks` \| - [ ] Nenhum arquivo em `/docs` referencia `.ai-doc/tasks` ou `.ai-doc/changelog`. |
| 41 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 38 | `.ai-doc/tasks` | \| 16 \| .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md \| 13 \| `.ai-doc/changelog/` \| > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos |
| 42 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 39 | `.ai-doc/tasks` | \| 17 \| .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md \| 13 \| `.ai-doc/templates/` \| > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos |
| 43 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 42 | `.ai-doc/tasks` | \| 20 \| .ai-doc/data/reports/self-evolution/AE-20260105-01--snapshot-e-verificacao.md \| 13 \| `.ai-doc/tasks` \| - [x] Persistem instruções/artefatos antigos apontando para paths lega |
| 44 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 43 | `.ai-doc/tasks` | \| 21 \| .ai-doc/data/reports/self-evolution/AE-20260105-03--paths-e-build.md \| 12 \| `.ai-doc/tasks` \| - [x] Instruções das IDEs ainda citavam o caminho legado `.ai-doc/tasks/`. \| |
| 45 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 15 | `.ai-doc/ai-manifest.json` | - `.ai-doc/ai-manifest.json` → 2 ocorrência(s). Recomenda-se atualizar para `.ai-doc/ai-package.json`. |
| 46 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 23 | `.ai-doc/ai-manifest.json` | \| 1 \| .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs \| 4 \| `.ai-doc/tasks` \| * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json etc.) \| |
| 47 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 25 | `.ai-doc/ai-manifest.json` | \| 3 \| .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs \| 4 \| `.ai-doc/ai-manifest.json` \| * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json etc.) \| |
| 48 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 26 | `.ai-doc/ai-manifest.json` | \| 4 \| .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs \| 27 \| `.ai-doc/ai-manifest.json` \| pattern: '.ai-doc/ai-manifest.json', \| |
| 49 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 16 | `.ai-doc/changelog/` | - `.ai-doc/changelog/` → 3 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/changelog/`. |
| 50 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 27 | `.ai-doc/changelog/` | \| 5 \| .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs \| 31 \| `.ai-doc/changelog/` \| pattern: '.ai-doc/changelog/', \| |
| 51 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 34 | `.ai-doc/changelog/` | \| 12 \| .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md \| 13 \| `.ai-doc/tasks` \| > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos reai |
| 52 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 38 | `.ai-doc/changelog/` | \| 16 \| .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md \| 13 \| `.ai-doc/changelog/` \| > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos |
| 53 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 39 | `.ai-doc/changelog/` | \| 17 \| .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md \| 13 \| `.ai-doc/templates/` \| > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos |
| 54 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 40 | `.ai-doc/changelog/` | \| 18 \| .ai-doc/data/tasks/done/AI-STRANGE--TASK-20260105--ai-doc-hardening.md \| 17 \| `.ai-doc/changelog/` \| A estrutura atual do `.ai-doc` cresceu organicamente e ainda contém cami |
| 55 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 41 | `.ai-doc/changelog/` | \| 19 \| .ai-doc/data/tasks/done/AI-STRANGE--TASK-20260105--ai-doc-hardening.md \| 17 \| `.ai-doc/templates/` \| A estrutura atual do `.ai-doc` cresceu organicamente e ainda contém cami |
| 56 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 17 | `.ai-doc/reports/` | - `.ai-doc/reports/` → 1 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/reports/`. |
| 57 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 28 | `.ai-doc/reports/` | \| 6 \| .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs \| 35 \| `.ai-doc/reports/` \| pattern: '.ai-doc/reports/', \| |
| 58 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 18 | `.ai-doc/templates/` | - `.ai-doc/templates/` → 3 ocorrência(s). Recomenda-se atualizar para `.ai-doc/ai-modules/___templates/assets/`. |
| 59 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 29 | `.ai-doc/templates/` | \| 7 \| .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs \| 39 \| `.ai-doc/templates/` \| pattern: '.ai-doc/templates/', \| |
| 60 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 39 | `.ai-doc/templates/` | \| 17 \| .ai-doc/data/tasks/AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md \| 13 \| `.ai-doc/templates/` \| > **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos |
| 61 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 40 | `.ai-doc/templates/` | \| 18 \| .ai-doc/data/tasks/done/AI-STRANGE--TASK-20260105--ai-doc-hardening.md \| 17 \| `.ai-doc/changelog/` \| A estrutura atual do `.ai-doc` cresceu organicamente e ainda contém cami |
| 62 | .ai-doc/data/analysis/findings/20260106-path-audit.md | 41 | `.ai-doc/templates/` | \| 19 \| .ai-doc/data/tasks/done/AI-STRANGE--TASK-20260105--ai-doc-hardening.md \| 17 \| `.ai-doc/templates/` \| A estrutura atual do `.ai-doc` cresceu organicamente e ainda contém cami |

## ✅ Recomendações
- Substituir paths legados pelos apontados em `system-config.json`.
- Após as correções, executar `npm run ai:build` + `npm run ai:health` e atualizar este relatório.

## 📜 Histórico de Alterações
- 2026-01-06 — AI-JAY — Auditoria automática de paths legados gerada pelo scanner.
- 2026-01-07 — AI-JAY — Template normalizado com histórico para cumprir lint report.
