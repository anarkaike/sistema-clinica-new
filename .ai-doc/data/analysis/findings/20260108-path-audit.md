---
type: analysis-finding
title: Legacy Path Audit
created_at: 2026-01-08T04:29:35.808Z
status: closed
severity: medium
---

# 🧭 Legacy Path Audit — 2026-01-08

Audit automática para identificar referências a paths legados do kernel.

## 🎯 Escopo do Scanner
- `.ai-doc/tasks` → 0 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/tasks`.
- `.ai-doc/ai-manifest.json` → 0 ocorrência(s). Recomenda-se atualizar para `.ai-doc/ai-package.json`.
- `.ai-doc/changelog/` → 0 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/changelog/`.
- `.ai-doc/reports/` → 0 ocorrência(s). Recomenda-se atualizar para `.ai-doc/data/reports/`.
- `.ai-doc/templates/` → 0 ocorrência(s). Recomenda-se atualizar para `.ai-doc/ai-modules/___templates/assets/`.

## 📑 Resultados Detalhados
| # | Arquivo | Linha | Padrão | Trecho |
| - | ------- | ----- | ------ | ------ |
| - | - | - | - | Nenhuma ocorrência |

## ✅ Recomendações
- Substituir paths legados pelos apontados em `system-config.json`. *(Concluído — scanner retornou 0 ocorrências em 2026-01-08T04:29Z).*
- Após correções, executar `npm run ai:build` + `npm run ai:health` e atualizar este relatório. *(`npm run ai:health` executado com sucesso em 2026-01-08T04:30Z, sem warnings de paths).*

## 🧾 Evidências de encerramento
- `node .ai-doc/kernel/scripts/docs/scan-legacy-paths.mjs` → 0 ocorrências (2026-01-08T04:29Z).
- `npm run ai:health` → sucesso; lint/validate-identities OK (2026-01-08T04:30Z).
