---
type: response-template
name: Bug Repair Log
description: Formato para incidentes, hotfixes e relatos de erro.
---

{{> _partial-header.md }}

## 🚨 Diagnóstico & Fix
- Contexto/Sintoma: {{BUG_CONTEXT}}
- Impacto: {{BUG_IMPACT}}
- Repro: {{BUG_REPRO}}
- Fix aplicado: {{FIX_DESCRIPTION}} (Arquivos: {{FILES_TOUCHED}})
- Testes: {{TESTS_RUN}}

## 📎 Referências
- {{REF_ITEM_1}}
- {{REF_ITEM_2}}

## ⚠️ Riscos / Incertezas
- {{RISK_ITEM_1}}
- {{RISK_ITEM_2}}

## 🚀 Próximos Passos
1. {{NEXT_STEP_1}}
2. {{NEXT_STEP_2}}

{{> _partial-footer.md }}
