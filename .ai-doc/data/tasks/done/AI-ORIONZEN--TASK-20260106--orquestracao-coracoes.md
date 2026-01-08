---
type: task
status: done
priority: high
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-06
epic_id: EPIC-2026-WAVE-1-AI-GAARA
clickup_id: 868gyrvam
clickup_url: https://app.clickup.com/t/868gyrvam
---

# ❤️ Orquestração de Corações (Personas × Janelas × Ritmos)

> **Criado em**: 2026-01-06 | **Solicitante**: Junio Vitorino  
> **Resumo**: Reativar o protocolo de orquestração multi-persona/janela, garantindo painel atualizado, locks consistentes e registro rítmico (auto-ritual + scheduler) dentro do kernel.

## 🎯 Objetivo
Restaurar e documentar o sistema de “corações” (personas × janelas) para que locks, presença, scheduler e auto-rituais funcionem em sincronia, com painel atualizado e evidências nos logs oficiais, permitindo retomada automática por qualquer IDE.

## Contexto
A auditoria de 2026-01-04 mostrou personas em estados incorretos, ausência de locks e falta de telemetria sincronizada entre janelas (CLI, Windsurf, Trae). O card do ClickUp continua aberto porque não existe task local com o plano atualizado, impedindo execução coordenada.

## 🗺️ Mapa de Contexto
- `.ai-doc/data/identity/identities.json`
- `.ai-doc/data/live-state/presence.json` e `windows/*.json`
- `.ai-doc/kernel/scripts/system/persona-manager.js`
- `.windsurf/workflows/heart-01-windsurf.md`

## ✅ Deliverables
- [x] Painel "Conselho de Personas" reconstruído automaticamente a partir do estado real.
- [x] Script/persona-manager revisado para múltiplas janelas com locks confiáveis.
- [x] Scheduler + auto-ritual registrando ritmos no `memory-log` e exibindo no dashboard.
- [ ] Documentação (workflow + README) explicando como ativar/desativar corações.

## 🔄 Plano
1. Mapear estado atual de cada persona (AI-RICK, AI-JAY, AI-STRANGE etc.).
2. Ajustar scripts de lock/unlock e registrar no `persona-manager`.
3. Revisar workflows Heart-01/auto-loop para refletir novos passos.
4. Publicar checklist e anexar evidências no ClickUp.

## 📏 DoD
- Estado das personas consistente entre CLI e IDEs.
- Logs do scheduler/auto-ritual anexados.
- Checklist publicado via MCP no card `868gyrvam`.

## 📢 Observações
- 2026-01-06 23:17 BRT — `persona-manager` executado para `winds-1`, `cursor-1`, `trae-1` e `JANELA-1`, confirmando locks de AI-JAY, AI-STRANGE, AI-SIERRA e AI-INUYASHA respectivamente. Painel e manager-log atualizados automaticamente.
- 2026-01-06 23:25 BRT — `npm run ai:auto-ritual` rodado com AI-WEDNESDAY: queue/dash/lint/presença/memory-log concluídos, dashboard em `.ai-doc/data/reports/dashboard-report.md`, lint em `.ai-doc/data/reports/lint-report.md`, telemetria em `.ai-doc/data/orchestration/`.
- Próximo: atualizar workflows Heart/README e publicar checklist no ClickUp (`868gyrvam`).

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-06 | AI-ORIONZEN | Inventário de personas/janelas e execução do persona-manager/auto-ritual registradas. |
| 2026-01-07 | AI-ORIONZEN | Task atualizada com Objetivo e Histórico para conformidade com template. |
