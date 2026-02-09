---
type: analysis
status: done
owner: AI-ORIONZEN
created_at: 2026-01-05
source: auto-consciousness
---

# Catálogo dos Insights Automáticos

## 📌 Contexto
Mapeamos todas as fontes de insights automáticos (queue, lint, auto-consciousness) durante o hardening do kernel para garantir que cada insight gera ou atualiza uma task única sem intervenção manual.

## 🔬 Análise

> Objetivo: mapear todas as fontes atuais de insights automáticos para que a rotina de conversão em tasks seja unificada.

## ✅ Checklist / Passo a Passo
- [x] Levantar todas as fontes que hoje emitem insights automáticos (queue playlist/inbox, lint, auto-consciousness).
- [x] Documentar o fluxo atual, lacunas e artefatos gerados para cada fonte.
- [x] Definir ações concretas para unificar criação/atualização de tasks.
- [x] Estabelecer threshold de alerta (`MAX_PENDING_INSIGHTS = 2`) e registrar no kernel.

| Fonte | Arquivo/Base | O que monitora | Artefatos gerados hoje | Lacunas identificadas |
| --- | --- | --- | --- | --- |
| Queue Playlist | `.ai-doc/queue/queue.md` | Checklist de tasks referenciadas manualmente | Script `queue/list.cjs` apenas lista. Conversão dependia de ação manual. | Criar rotina para abrir/atualizar task `processar-queue` automaticamente. |
| Queue Inbox | `.ai-doc/queue/inbox/*.md` | Solicitações avulsas (nomeadas por data-tipo) | `queue/process-next.cjs` move arquivos, sem gerar task/dossiê. | Incluir dados no mesmo insight de queue para alimentar task única. |
| Lint Report | `.ai-doc/data/reports/lint-report.md` | Resultado consolidado de `npm run ai:lint` | Auto-consciousness marca somente mensagem; sem task dedicada. | Criar/encontrar task `zerar-lint-report` padronizada ao detectar avisos. |
| Auto Consciência | `.ai-doc/kernel/scripts/responses/auto-consciousness.cjs` + `reports/auto-consciousness-log.md` | Integra lint, queue, movimento de tasks e presença em insights textuais | Já gera tasks/analysis automaticamente via `applyAutoActions`. | Precisávamos expor esse mecanismo como rotina central para outras fontes e definir threshold de alertas. |

## ✅ Conclusões
1. Queue e Lint precisavam de **garantia de task única** criada automaticamente.
2. `auto-consciousness` já exporta `buildInsightsDetailed`, permitindo orquestrar a criação de tasks/analyses programaticamente.
3. Foi definido o threshold `MAX_PENDING_INSIGHTS = 2` para alertas (ajustável via env). Quando excedido, o monitor passa a emitir `console.warn` e retornar código diferente de zero nos pipelines.

## 🚀 Próximos Passos
- Rodar `node .ai-doc/kernel/scripts/queue/convert-insights.cjs` em conjunto com `auto-consciousness` para manter tasks sincronizadas.
- Evoluir o monitor para registrar métricas (quantidade de insights/dia) no dashboard automático.


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações
- 2026-01-06 — AI-ORIONZEN — Inclusão de contexto, análise formatada e histórico para conformidade do lint.
