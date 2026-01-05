---
type: response-template
name: Blueprint Proposal
description: Estrutura para apresentar soluções arquiteturais ou planos estratégicos.
---

{{> _partial-header.md }}

## 🗣️ Resumo da Proposta
{{BODY_CONTENT}}

## 📎 Referências
- {{REF_ITEM_1}}
- {{REF_ITEM_2}}

## ⚠️ Riscos / Trade-offs
- {{RISK_ITEM_1}}
- {{RISK_ITEM_2}}

## 🚀 Próximos Passos / Decisão
1. {{NEXT_STEP_1}}
2. {{NEXT_STEP_2}}

> **Widget – Próximo Passo Imediato**  
> Rodar POC local executando `php artisan queue:work --queue=lab_sync_high --once` para medir throughput inicial.

{{> _partial-footer.md }}
